/*
 * @Author: yg
 * @Date: 2023/07/10
 * @Description: 职业塔
 */

import { ConstLO } from "../../config/ConstLO";
import { ProfPagodaLO } from "../../config/ProfPagodaLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ChallengeInfo_ProfPagoda_S2C, ProfPagodaInfo_ProfPagoda_S2C } from "../../proxy/proto/ProfPagodaProto";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { ProfPagodaProxy } from "../../proxy/proxy/ProfPagodaProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleShellView } from "../battle/view/BattleShellView";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleVo } from "../battle/vos/BattleVo";
import { ChampionModule } from "../champion/ChampionModule";
import { ChampionModuleEventType } from "../champion/types/ChampionModuleEventType";
import { CommonModule } from "../common/CommonModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { RankModule } from "../rank/RankModule";
import { IProfTowerViewData, ProfTowerView } from "./ProfTowerView";
import { ProfTowerInfo1 } from "./configs/ProfTowerInfo1";
import { ProfTowerInfo2 } from "./configs/ProfTowerInfo2";
import { ProfTowerInfo3 } from "./configs/ProfTowerInfo3";
import { ProfTowerInfoBase } from "./configs/ProfTowerInfoBase";
import { ProfTowerCfgInfo } from "./types/ProfTowerModuleEnum";
import { ProfTowerModuleEventType } from "./types/ProfTowerModuleEventType";
import { ProfTowerUnlockView } from "./views/ProfTowerUnlockView";


@RefClass
@MVCRegister
export class ProfTowerModule extends BaseModule<ProfTowerModuleEventType> {
    private static _instance: ProfTowerModule;
    public static get Ins(): ProfTowerModule {
        if (!ProfTowerModule._instance) {
            ProfTowerModule._instance = new ProfTowerModule();
        }
        return ProfTowerModule._instance;
    }

    private _info = new Dictionary<number,ProfPagodaInfo_ProfPagoda_S2C>();
    private _towerInfoMap: { [moduleId: number]: { openDays: number[] } };

	/**爬塔可恢复最大挑战次数 */
	private _maxChallengeCount: number;
	public get maxChallengeCount(): number | undefined {
		if (!this._maxChallengeCount) {
			this._maxChallengeCount = +ConstLO.get("ProfPagodaMaxCount").constValue || 10;
		}
		return this._maxChallengeCount;
	}

	/**爬塔恢复挑战次数cd */
	private _profTowerRecoveryCD: number;
	public get profTowerRecoveryCD(): number | undefined {
		if (!this._profTowerRecoveryCD) {
			this._profTowerRecoveryCD = +ConstLO.get("ProfPagodaRecoveryCD").constValue || 1800;
		}
		return this._profTowerRecoveryCD;
	}

    private _requiredModuleData: boolean;

    private readonly ModuleInfoConfig: { [moduleId: number]: ProfTowerInfoBase } = {
        [MODULE_Common_Enum.ProfPagodaTeam1]: new ProfTowerInfo1(MODULE_Common_Enum.ProfPagodaTeam1),
        [MODULE_Common_Enum.ProfPagodaTeam2]: new ProfTowerInfo2(MODULE_Common_Enum.ProfPagodaTeam2),
        [MODULE_Common_Enum.ProfPagodaTeam3]: new ProfTowerInfo3(MODULE_Common_Enum.ProfPagodaTeam3),
    }

    /**当前挑战关卡id */
	public curChallengeId: number;
    /**当前挑战模块id */
	public curChallengeModuleId: number;

    /**继续挑战下一关 */
	private _challengeNext: boolean = false;

    /**是否需要展示解锁界面 */
    private _needShowUnlockView: boolean = false;
    /**是否第一次更新爬塔关卡信息 */
    private _isFirstUpdateChampionInfo: boolean = true;

	private _timer: number;
	private readonly SameChallengeMaxGetDataTimes = 3;

    public constructor() {
        super();
    }

    public onEnterGame(): void {
        this._initTowerInfoMap();

        this._getModuleData();
        ChampionModule.Ins.addListener(ChampionModuleEventType.ChampionInfoUpdate, this._onChampionInfoUpdate, this);

        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ProfPagodaTeam1, this._openTower1View);
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ProfPagodaTeam2, this._openTower2View);
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ProfPagodaTeam3, this._openTower3View);

        this.addListener(ProfTowerModuleEventType.TowerInfoUpdata, this._updateTowerRed, this);

        //战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.name = i18n("职业之塔");
		newBattleConfig.frameClass = 'ChampionBattleFrame';
		newBattleConfig.viewPrefab = 'champion/prefabs/championBattleView';
		newBattleConfig.getCampFightCap = (camp) => {
            return this.ModuleInfoConfig[this.curChallengeModuleId]?.getTowerCfg(this.curChallengeId)?.fightCapacity ?? 0
		}
        newBattleConfig.closeView = this._closeBattleView.bind(this);
		newBattleConfig.isResultShowNextBattleBtn = this._isShowNextBattleBtn.bind(this);
		newBattleConfig.resultClickNextBattleBtnHandle = this._onNextBattleClick.bind(this);
		newBattleConfig.openView = this._openBattleView.bind(this);
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeProfPagoda, newBattleConfig);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeProfPagoda, this._battleStar, this);

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

		NoticeMgr.Ins.setChildType(NoticeType.TowerEntrance, [NoticeType.ProfTower1, NoticeType.ProfTower2, NoticeType.ProfTower3]);
        NoticeMgr.Ins.setChildType(NoticeType.ProfTower1, [NoticeType.ProfTower1ChallengeTimes, NoticeType.ProfTower1ReceiveReward]);
        NoticeMgr.Ins.setChildType(NoticeType.ProfTower2, [NoticeType.ProfTower2ChallengeTimes, NoticeType.ProfTower2ReceiveReward]);
        NoticeMgr.Ins.setChildType(NoticeType.ProfTower3, [NoticeType.ProfTower3ChallengeTimes, NoticeType.ProfTower3ReceiveReward]);
		NoticeMgr.Ins.registerCB(NoticeType.ProfTower1ChallengeTimes, this._checkTower1ChallengeRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.ProfTower1ReceiveReward, this._checkTower1RewardRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.ProfTower2ChallengeTimes, this._checkTower2ChallengeRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.ProfTower2ReceiveReward, this._checkTower2RewardRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.ProfTower3ChallengeTimes, this._checkTower3ChallengeRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.ProfTower3ReceiveReward, this._checkTower3RewardRed, this);

        for (let key in this.ModuleInfoConfig) {
            let moduelInfo = this.ModuleInfoConfig[key];
            moduelInfo.lastChallenge = 0;
            moduelInfo.tryGetDataTimes = 0;
        }
		this._clearTimer();
		this._timer = TimeMgr.Ins.callInterval(1, this._onTimeUpdate.bind(this));
    }

    public onExitGame(): void {
        ChampionModule.Ins.removeListener(ChampionModuleEventType.ChampionInfoUpdate, this._onChampionInfoUpdate, this);

        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.ProfPagodaTeam1, this._openTower1View);
        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.ProfPagodaTeam2, this._openTower2View);
        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.ProfPagodaTeam3, this._openTower3View);

        this.removeListener(ProfTowerModuleEventType.TowerInfoUpdata, this._updateTowerRed, this);

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeProfPagoda);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeProfPagoda, this._battleStar, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        NoticeMgr.Ins.removeCB(NoticeType.ProfTower1ChallengeTimes);
        NoticeMgr.Ins.removeCB(NoticeType.ProfTower1ReceiveReward);
        NoticeMgr.Ins.removeCB(NoticeType.ProfTower2ChallengeTimes);
        NoticeMgr.Ins.removeCB(NoticeType.ProfTower2ReceiveReward);
        NoticeMgr.Ins.removeCB(NoticeType.ProfTower3ChallengeTimes);
        NoticeMgr.Ins.removeCB(NoticeType.ProfTower3ReceiveReward);

        this._clear();
    }

    public onLoad(): void {
        
    }

    public onUpdateData(): void {
        this._requiredModuleData = false;
        this._getModuleData();
    }

    private _initTowerInfoMap(): void {
        this._towerInfoMap = {};
        ProfPagodaLO.store.foreach((day, cfg) => {
            let bossList: number[][] = JSON.parse(cfg.profession);
            if (bossList?.length) {
                bossList.forEach((boss, index) => {
                    let bossModuleId = boss[0];
                    if (!this._towerInfoMap[bossModuleId]) {
                        this._towerInfoMap[bossModuleId] = {
                            openDays: [],
                        }
                    }
                    this._towerInfoMap[bossModuleId].openDays.push(day);
                });
            }
        });
    }

    private _clear(): void {
        this._info.clear();
		this._requiredModuleData = false;
        this._towerInfoMap = null;
        this._needShowUnlockView = false;
        this._isFirstUpdateChampionInfo = true;

        this._clearTimer();
	}

    private _clearTimer(): void {
		if (this._timer) {
			TimeMgr.Ins.remove(this._timer);
		}
	}

    private _onTimeUpdate(): void {
        let needRequire = false;
        for (let key in this.ModuleInfoConfig) {
            let moduelInfo = this.ModuleInfoConfig[key];
            if (moduelInfo.autoRecoverPower) {
                let moduleID = +key;
                let info = this.getTowerInfo(moduleID);
                if (info) {
                    let curCanChallengeNum = info.challengeInfo?.count ?? 0;
                    if (curCanChallengeNum < this.maxChallengeCount) {
                        if (moduelInfo.tryGetDataTimes < this.SameChallengeMaxGetDataTimes) {
                            let serverTime = TimerManager.Ins.getServerTime();
                            let lrcd = info.challengeInfo?.lRCD ?? 0;
                            let left = this.profTowerRecoveryCD - (serverTime - lrcd);
                            if (left < 0) {
                                let curChallenge = info.challengeInfo?.count ?? 0;
                                if (moduelInfo.lastChallenge == curChallenge) {
                                    moduelInfo.tryGetDataTimes++;
                                } else {
                                    moduelInfo.lastChallenge = curChallenge;
                                    moduelInfo.tryGetDataTimes = 0;
                                }
                                needRequire = true;
                            }
                        }
                    }
                }   
            }
        }
        if (needRequire) {
            this._requiredModuleData = false;
            this._getModuleData();
        }
	}

    private _getModuleData(): void {
		if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfPagoda, false).allow) {
			ProfPagodaProxy.Ins.ProfPagodaRequest([]);
			this._requiredModuleData = true;
		}
	}

    private _battleStar(target: any, args: any[]): void {
		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeProfPagoda);
	}

    private _closeBattleView(): void {
		let normalClose = true;

		if (this._challengeNext) {
			this._challengeNext = false;
            let moduleId = this.curChallengeModuleId;
			if (!this.isPassAllFloor(moduleId)) {
				normalClose = false;

                let towerInfo = ProfTowerModule.Ins.getTowerInfo(moduleId);
                let curId = towerInfo?.id ?? 1;
				if (this.checkCurLayerCanGet(moduleId)) {
					ProfPagodaProxy.Ins.ProfPagodaAchievementRequest({ moduleId: moduleId, id: curId });
				} else {
                    ProfTowerModule.Ins.curChallengeId = curId;
                    ProfTowerModule.Ins.curChallengeModuleId = moduleId;
                    ProfPagodaProxy.Ins.ProfPagodaBattleRequest({ moduleId: moduleId });
				}
			}
		}

		if (normalClose) {
			let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeProfPagoda);
			if (runtime) {
				if (runtime.isFocus) {
					UIMgr.Ins.close(BattleShellView, true);
				} else {
					runtime.destory();
				}
			}
		}
	}

	private _isShowNextBattleBtn(uuid: string): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ChampionNextBattle, false).allow) return false;

        let vo = BattleModule.Ins.getBattleByUUID(uuid);
		if (vo?.result != EBattleResult_Battle_Enum.EBattleResultWin) return false;

        let moduleId = this.curChallengeModuleId;

		if (this.isPassAllFloor(moduleId)) return false;

		if (this.checkCurLayerCanGet(moduleId)) return false;

        let towerInfo = ProfTowerModule.Ins.getTowerInfo(moduleId);
		let challengeTimes = towerInfo?.challengeInfo?.count ?? 0;
		if (challengeTimes <= 0) return false;

		return true;
	}

	private _onNextBattleClick(): void {
        let moduleId = this.curChallengeModuleId;
        
		if (this.isPassAllFloor(moduleId)) {
			PopMgr.Ins.show(i18n('已通关'));
		}
		if (this.checkCurLayerCanGet(moduleId)) {
			PopMgr.Ins.show(i18n('请先领取奖励'));
		}
        let towerInfo = ProfTowerModule.Ins.getTowerInfo(moduleId);
		if (towerInfo?.challengeInfo?.count > 0) {
			this._challengeNext = true;
		} else {
			PopMgr.Ins.show(i18n('挑战次数不足'));
		}
	}

	private _openBattleView(): void {
		let battleType = EBattleType_Battle_Enum.EBattleTypeProfPagoda;
		if (!UIMgr.Ins.isOpenAndShowed(BattleShellView)) {
			let config = BattleModule.Ins.getConfig(battleType);
			if (config.isModal) {
				UIMgr.Ins.open(BattleShellView, UILayerType.View, { battleType: battleType});
			} else {
				UIMgr.Ins.open(BattleShellView, UILayerType.Battle, { battleType: battleType});
			}
		} else {
			let runtime = BattleModule.Ins.getRuntime(battleType);
			if (runtime) {
				if (runtime.isLoaded) {
					runtime.start();
				}
			}
			this.dispatchEvent(ProfTowerModuleEventType.RefreshBattleTowerInfo);
		}
	}

    private _onChampionInfoUpdate(): void {
        this._getModuleData();

        if (this._isFirstUpdateChampionInfo) {
            // 这里只在进游戏判断一次是否已解锁
            this._needShowUnlockView = !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfPagoda, false).allow;
            this._isFirstUpdateChampionInfo = false;
        }
    }

    private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        if (!this._needShowUnlockView) return;

        let battleVo: BattleVo = args[0];
        if (battleVo?.battleType == EBattleType_Battle_Enum.EBattleTypeChampion) {
            if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfPagoda, false).allow) return;

            if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                UIMgr.Ins.open(ProfTowerUnlockView, UILayerType.View);
                this._needShowUnlockView = false;
            }
        }
    }

    private _openTower1View(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);

        let param: IProfTowerViewData = {
            moduleId: MODULE_Common_Enum.ProfPagodaTeam1,
        };
		UIMgr.Ins.open(ProfTowerView, UILayerType.FullScreen, param);
	}

    private _openTower2View(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);

        let param: IProfTowerViewData = {
            moduleId: MODULE_Common_Enum.ProfPagodaTeam2,
        };
		UIMgr.Ins.open(ProfTowerView, UILayerType.FullScreen, param);
	}

    private _openTower3View(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);

        let param: IProfTowerViewData = {
            moduleId: MODULE_Common_Enum.ProfPagodaTeam3,
        };
		UIMgr.Ins.open(ProfTowerView, UILayerType.FullScreen, param);
	}

    private _checkTower1ChallengeRed(): boolean {
        return !!this.ModuleInfoConfig[MODULE_Common_Enum.ProfPagodaTeam1]?.checkTowerChallengeRed();
	}

    private _checkTower1RewardRed(): boolean {
        return !!this.ModuleInfoConfig[MODULE_Common_Enum.ProfPagodaTeam1]?.checkTowerRewardRed();
	}

    private _checkTower2ChallengeRed(): boolean {
        return !!this.ModuleInfoConfig[MODULE_Common_Enum.ProfPagodaTeam2]?.checkTowerChallengeRed();
	}

    private _checkTower2RewardRed(): boolean {
        return !!this.ModuleInfoConfig[MODULE_Common_Enum.ProfPagodaTeam2]?.checkTowerRewardRed();
	}

    private _checkTower3ChallengeRed(): boolean {
        return !!this.ModuleInfoConfig[MODULE_Common_Enum.ProfPagodaTeam3]?.checkTowerChallengeRed();
	}

    private _checkTower3RewardRed(): boolean {
        return !!this.ModuleInfoConfig[MODULE_Common_Enum.ProfPagodaTeam3]?.checkTowerRewardRed();
	}

    public updataTowerInfoByDic(info: Dictionary<number,ProfPagodaInfo_ProfPagoda_S2C>, isFull = false): void {
        if (isFull) this._info.clear();

        let updateModuleIds: number[] = [];
        info.foreach((moduleId, tempInfo) => {
            this.updateTowerInfo(moduleId, tempInfo, false);
            updateModuleIds.push(moduleId);
        })

        if (updateModuleIds.length) {
            this.dispatchEvent(ProfTowerModuleEventType.TowerInfoUpdata, ...updateModuleIds);
        }
    }

    public updateTowerInfo(moduleId: MODULE_Common_Enum, info: ProfPagodaInfo_ProfPagoda_S2C, dispatchEvent = true): void {
        if (!moduleId || !info) return;

        this._info.add(moduleId, info);
        RankModule.Ins.clearLocalRankList(RankingType_Ranking_Enum.RankingTypeChampion);

        if (dispatchEvent) {
            this.dispatchEvent(ProfTowerModuleEventType.TowerInfoUpdata, moduleId);
        }
    }

    public updateTowerChallengeInfo(moduleId: MODULE_Common_Enum, info: ChallengeInfo_ProfPagoda_S2C): void {
        let towerInfo = this.getTowerInfo(moduleId);
		if (!towerInfo) return;

		towerInfo.challengeInfo = info;
		RankModule.Ins.clearLocalRankList(RankingType_Ranking_Enum.RankingTypeChampion);
		this.dispatchEvent(ProfTowerModuleEventType.TowerInfoUpdata, moduleId);
	}

    private _updateTowerRed(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.ProfTower1ChallengeTimes);
        NoticeMgr.Ins.updateNotice(NoticeType.ProfTower2ChallengeTimes);
        NoticeMgr.Ins.updateNotice(NoticeType.ProfTower3ChallengeTimes);
        NoticeMgr.Ins.updateNotice(NoticeType.ProfTower1ReceiveReward);
        NoticeMgr.Ins.updateNotice(NoticeType.ProfTower2ReceiveReward);
        NoticeMgr.Ins.updateNotice(NoticeType.ProfTower3ReceiveReward);
    }

    /**获取塔信息 */
    public getTowerInfo(moduleId: MODULE_Common_Enum): ProfPagodaInfo_ProfPagoda_S2C | undefined {
        return this._info.getValue(moduleId);
    }

    /**获取塔配置信息 */
    public getTowerCfg(moduleId: MODULE_Common_Enum, id: number): ProfTowerCfgInfo | undefined {
        return this.ModuleInfoConfig[moduleId]?.getTowerCfg(id);
    }

    /**是否通关了所有塔 */
    public isPassAllFloor(moduleId: MODULE_Common_Enum): boolean {
        return !!this.ModuleInfoConfig[moduleId]?.isPassAllFloor();
    }

    /**获取塔的最大ID */
    public getMaxFloorId(moduleId: MODULE_Common_Enum): number {
        return this.ModuleInfoConfig[moduleId]?.getMaxFloorId() ?? 0;
    }

    /**检查当前是否有宝箱奖励可领取 */
	public checkCurLayerCanGet(moduleId: MODULE_Common_Enum): boolean {
        return !!this.ModuleInfoConfig[moduleId]?.checkCurLayerCanGet();
	}

	/**判断对应关卡奖励是否已领取宝箱奖励 */
	public isRewardReveiced(moduleId: MODULE_Common_Enum, id: number): boolean {
        return !!this.ModuleInfoConfig[moduleId]?.isRewardReveiced(id);
	}

    /**判断对应塔今日是否开启 */
    public isTowerOpenToday(moduleId: MODULE_Common_Enum): boolean {
        let openDays = this._towerInfoMap[moduleId]?.openDays ?? [];
        let date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let curDay = date.getDay();
        curDay = curDay == 0 ? 7 : curDay;
        return openDays.includes(curDay);
    }
}