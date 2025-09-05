/*
 * @Author: yg
 * @Date: 2023/07/05
 * @Description: 秘境boss模块
 */

import { ConstLO } from "../../config/ConstLO";
import { ProfBossLO } from "../../config/ProfBossLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ProfBossInfo_ProfBoss_S2C } from "../../proxy/proto/ProfBossProto";
import { ProfBossProxy } from "../../proxy/proxy/ProfBossProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { TrialBossBattleShellView } from "../trial_boss/TrialBossBattleShellView";
import { TrialBossChallSuccView } from "../trial_boss/TrialBossChallSuccView";
import { TrialBossMainView } from "../trial_boss/TrialBossMainView";
import { TrialBossNewRecordView } from "../trial_boss/TrialBossNewRecordView";
import { TrialBossChallSuccViewVo } from "../trial_boss/vos/TrialBossChallSuccViewVo";
import { TrialBossMainViewVo } from "../trial_boss/vos/TrialBossMainViewVo";
import { ProfBossModuleEventType } from "./types/ProfBossModuleEventType";

@RefClass
@MVCRegister
export class ProfBossModule extends BaseModule<ProfBossModuleEventType> {
    private static _instance: ProfBossModule;
    public static get Ins(): ProfBossModule {
        if (!ProfBossModule._instance) {
            ProfBossModule._instance = new ProfBossModule();
        }
        return ProfBossModule._instance;
    }

    private _requiredModuleData: boolean;

    private _info: ProfBossInfo_ProfBoss_S2C;
    public get info(): ProfBossInfo_ProfBoss_S2C | undefined {
        return this._info;
    }

    private _battleUuid: string = "";
    public get battleUuid(): string {
		return this._battleUuid;
	}
	public set battleUuid(battleUuid: string) {
		this._battleUuid = battleUuid;
	}

    private _isNewRecord: boolean = false;
    public get isNewRecord(): boolean {
		return this._isNewRecord;
	}
	public set isNewRecord(isNewRecord: boolean) {
		this._isNewRecord = isNewRecord;
	}

    public isFighting: boolean = false;

    public get MaxChallengeTimes(): number {
        return +(ConstLO.get('ProfBossChallengeTimes')?.constValue ?? 0);
    }

    public get curDayCfg(): ProfBossLO {
        let date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let curDay = date.getDay();
        curDay = curDay == 0 ? 7 : curDay;
        return ProfBossLO.get(curDay);
    }

    public get curBossIndex(): number {
        let cfg = this.curDayCfg;
        let creepList: number[][][] = JSON.parse(cfg?.creep);
        if (creepList.length > 1) {
            return this._info?.selectedBossIdx ?? 0;
        } else {
            return 1;
        }
    }

    public get curBossFormationInfo(): { moduleId: number, profession: number[] } {
        let bossIndex = this.curBossIndex;
        if (bossIndex) {
            let cfg = this.curDayCfg;
            let bossList: number[][] = JSON.parse(cfg?.profession);
            if (bossList && bossList[bossIndex - 1]) {
                let info = bossList[bossIndex - 1];
                return {
                    moduleId: info[0],
                    profession: info.slice(1),
                };
            }
        }

        return {
            moduleId: 0,
            profession: [],
        };
    }

    private _redTimer: number = 0;

    public constructor() {
        super();
    }

    public onEnterGame(): void {
        this._getModuleData();

        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        //  战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this._openProfBossMainView.bind(this);
		newBattleConfig.name = i18n("秘境boss");
		newBattleConfig.openView = this._openBattleView.bind(this);
		newBattleConfig.closeView = this._closeBattleView.bind(this);
		newBattleConfig.viewPrefab = "trial_boss/prefabs/view/trial_boss_battle_view";
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeProfessionBoss, newBattleConfig);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeProfessionBoss, this._battleRecived, this);
		BattleModule.Ins.addListener(BattleModuleEventType.CustomResultView, this._onCustomResultViewHandler, this);

        NoticeMgr.Ins.registerCB(NoticeType.ProfBoss, this._checkProfBossRed, this);

        this._setRedTimer();
    }

    public onExitGame(): void {
        this._clear();
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeProfessionBoss);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeProfessionBoss, this._battleRecived, this);
		BattleModule.Ins.removeListener(BattleModuleEventType.CustomResultView, this._onCustomResultViewHandler, this);

        NoticeMgr.Ins.removeCB(NoticeType.ProfBoss);
    }

    public onLoad(): void {
        
    }

    public onUpdateData(): void {
        this._requiredModuleData = false;
        this._getModuleData();
        this._setRedTimer();
    }

    private _clear(): void {
        this._info = null;
        this._battleUuid = '';
        this._isNewRecord = false;
        this.isFighting = false;
        this._requiredModuleData = false;

        this._clearRedTimer();
    }

    private _getModuleData(): void {
		if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfBoss, false).allow) {
			ProfBossProxy.Ins.GetProfBossInfoRequest([]);
			this._requiredModuleData = true;
		}
	}

    private _clearRedTimer(): void {
        if (this._redTimer) {
            TimeMgr.Ins.remove(this._redTimer);
            this._redTimer = 0;
        }
    }

    private _setRedTimer(): void {
        this._clearRedTimer();

        let surTime = this._getEndLeftTime();
        if (surTime > 0) {
            // 这里加下延时吧，时间可能有误差
            this._redTimer = TimeMgr.Ins.callLater(surTime + 1, () => {
                NoticeMgr.Ins.updateNotice(NoticeType.ProfBoss);
                this.dispatchEvent(ProfBossModuleEventType.CurBossClose);
            })
        } else {
            NoticeMgr.Ins.updateNotice(NoticeType.ProfBoss);
        }
    }

    private _openProfBossMainView(): void {
		if (!UIMgr.Ins.isOpen(TrialBossMainView)) {
			UIMgr.Ins.closeByLayerType(UILayerType.View);
			let vo = new TrialBossMainViewVo();
			vo.module = MODULE_Common_Enum.ProfBoss;
			UIMgr.Ins.open(TrialBossMainView, UILayerType.FullScreen, vo);
		}
	}

    private _openBattleView(): void {
		UIMgr.Ins.open(TrialBossBattleShellView, UILayerType.Battle);
	}

    private _closeBattleView(): void {
		UIMgr.Ins.close(TrialBossBattleShellView);
	}

    private _battleRecived(target: any, args: any[]): void {
		let uuid = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (battleVo.battleType != EBattleType_Battle_Enum.EBattleTypeProfessionBoss) {
			return;
		}

		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeProfessionBoss);
	}

    private _onCustomResultViewHandler(target: BattleModule, args: [string]) {
		let uuid = args[0];
		let battleUuid = this.battleUuid;
		if (!battleUuid || battleUuid != uuid) {
			return;
		}

		let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeProfessionBoss);
		if (runtime.isFocus) {
			return;
		}

		if (this.isNewRecord) {
			let viewVo = new TrialBossChallSuccViewVo();
			viewVo.module = MODULE_Common_Enum.ServerBoss;
			UIMgr.Ins.open(TrialBossNewRecordView, UILayerType.View, viewVo);
		} else {
			let viewVo = new TrialBossChallSuccViewVo();
			viewVo.module = MODULE_Common_Enum.ServerBoss;
			UIMgr.Ins.open(TrialBossChallSuccView, UILayerType.View, viewVo);
		}
	}

    private _checkProfBossRed(): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfBoss, false).allow) return false;

        if (this.isOpen()) {
            return this.getSurplusChallengeTimes() > 0;
        }

        return false;
    }

    public getSurplusChallengeTimes(): number {
        if (this._info) {
            let challengeTimes = this._info.times ?? 0;
            let buyTimes = this._info.buyTimes ?? 0;
            return this.MaxChallengeTimes + buyTimes - challengeTimes;
        }
        return 0;
    }

    public updateInfo(info: ProfBossInfo_ProfBoss_S2C): void {
        let oldDamage = this._info?.damage ?? 0;
        let newDamage = info?.damage ?? 0;
        if (this._info && newDamage > oldDamage) {
            this._isNewRecord = true;
        } else {
            this._isNewRecord = false;
        }
        this._info = info;
        this.dispatchEvent(ProfBossModuleEventType.InfoUpdate);
        NoticeMgr.Ins.updateNotice(NoticeType.ProfBoss);
    }

    public isOpen(): boolean {
        let surTime = this._getEndLeftTime();
        return surTime > 0;
    }

    private _getEndLeftTime(): number {
        let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let overDate = new Date(curDate);
		let openTimeJsonString = ConstLO.get('ProfBossEntryOpenTime')?.constValue ?? '';
		let openTimeConfig: number[][] = JSON.parse(openTimeJsonString);
		overDate.setHours(openTimeConfig[1][0], openTimeConfig[1][1], openTimeConfig[1][2]);
		let surplusTime = Math.ceil((overDate.getTime() - curDate.getTime()) / 1000);
        return Math.max(surplusTime, 0);
    }
}