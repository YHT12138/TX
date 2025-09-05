/*
 * @Author: yg
 * @Date: 2023/08/02
 * @Description: 角斗场模块
 */

import { ConstLO } from "../../config/ConstLO";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { AbattoirHero_Abattoir_S2C, AbattoirInfo_Abattoir_S2C, ChallengeInfo_Abattoir_S2C, ChoseHeroList_Abattoir_S2C, CountInfo_Abattoir_S2C, PlayerEntytyInfo_Abattoir_S2C } from "../../proxy/proto/AbattoirProto";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { AbattoirProxy } from "../../proxy/proxy/AbattoirProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { Act382ConfigType } from "../activity/types/ActivityClientEnum";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { RankShowRewardDataInfo } from "../rank/components/RankShowRewardDataComponent";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { AbattoirStatus } from "./types/AbattoirEnum";
import { AbattoirModuleEventType } from "./types/AbattoirModuleEventType";

@RefClass
@MVCRegister
export class AbattoirModule extends BaseModule<AbattoirModuleEventType> {
    private static _instance: AbattoirModule;
    public static get Ins(): AbattoirModule {
        if (!AbattoirModule._instance) {
            AbattoirModule._instance = new AbattoirModule();
        }
        return AbattoirModule._instance;
    }

    /**次数信息 */
    private _countInfo: CountInfo_Abattoir_S2C;
    public get countInfo() {
        return this._countInfo;
    }
    /**挑战信息 */
    private _challengeInfo: ChallengeInfo_Abattoir_S2C;
    public get challengeInfo() {
        return this._challengeInfo;
    }
    /**自身信息 */
    private _selfInfo: PlayerEntytyInfo_Abattoir_S2C;
    public get selfInfo() {
        return this._selfInfo;
    }
    /**挑战目标信息 */
    private _targetInfo: PlayerEntytyInfo_Abattoir_S2C;
    public get targetInfo() {
        return this._targetInfo;
    }

    /**主公战斗最大技能数 */
    public readonly BattleSkillMaxNum = 4;

    /**主公战斗位置与技能code映射表 */
    private _battleSkillMap = new Dictionary<number, number>();
    public get battleSkillMap(): Dictionary<number, number> {
        return this._battleSkillMap;
    }

    /**主公战斗位置与id映射表 */
    public get destinySlot(): Dictionary<number, number> {
        return this._selfInfo?.destinySlot ?? new Dictionary<number, number>();
    }

    public get AbattoirMaxLoseCount(): number {
        return +ConstLO.get("AbattoirMaxLoseCount").constValue;
    }

    public get AbattoirMaxWinCount(): number {
        return +ConstLO.get("AbattoirMaxWinCount").constValue;
    }

    public get AbattoirChalChoseHero(): number[] {
        return JSON.parse(ConstLO.get("AbattoirChalChoseHero").constValue);
    }

    public get AbattoirInitChoseHero(): number[] {
        return JSON.parse(ConstLO.get("AbattoirInitChoseHero").constValue);
    }

    public get AbattoirBattlePrepareTime(): number {
        return +ConstLO.get("AbattoirBattlePrepareTime").constValue;
    }

    public readonly AbattoirActCode = EActivityType_Activity_Enum.Abattoir;

    public lastScore: number = 0;

    private _requiredModuleData: boolean;

    public constructor() {
        super();
    }

    public onEnterGame(): void {
        this._getModuleData();

        if (this.AbattoirActCode) {
            ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onActDataUpdate, this);
        }

        let newBattleConfig = new BattleModuleConfig();
        newBattleConfig.isModal = true;
        newBattleConfig.name = i18n("天下争霸");
        newBattleConfig.showStrongWay = false;
        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeAbattoir, newBattleConfig);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeAbattoir, this._startBattle, this);

        NoticeMgr.Ins.registerCB(NoticeType.Abattoir, this._checkAbattoirRed, this);

        this.addListener(AbattoirModuleEventType.CountInfoUpdate, this._updateRed, this);
        this.addListener(AbattoirModuleEventType.ChanllengeInfoUpdate, this._updateRed, this);
    }

    public onExitGame(): void {
        this._clear();

        if (this.AbattoirActCode) {
            ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onActDataUpdate, this);
        }

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeAbattoir);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeAbattoir, this._startBattle, this);

        NoticeMgr.Ins.removeCB(NoticeType.Abattoir);

        this.removeListener(AbattoirModuleEventType.CountInfoUpdate, this._updateRed, this);
        this.removeListener(AbattoirModuleEventType.ChanllengeInfoUpdate, this._updateRed, this);
    }

    public onLoad(): void {

    }

    public onUpdateData(): void {
        this._requiredModuleData = false;
        this._getModuleData();
    }

    private _clear(): void {
        this.lastScore = 0;
        this._requiredModuleData = false;
        this._countInfo = undefined;
        this._challengeInfo = undefined;
        this._selfInfo = undefined;
        this._targetInfo = undefined;
        this._battleSkillMap.clear();
    }

    private _onActDataUpdate(target: ActivityModule, args: any[]): void {
        let code = args && args[0];
        if (!code || code != this.AbattoirActCode) return;

        this._getModuleData();
    }

    private _startBattle(): void {
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeAbattoir);
    }

    private _getModuleData(): void {
        if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Abattoir, false).allow) {
            let code = this.AbattoirActCode;
            if (code && !ActivityModule.Ins.isOpen(code)) return;

            AbattoirProxy.Ins.GetAbattoirInfoRequest({ code: code });
            this._requiredModuleData = true;
        }
    }

    private _updateRed(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.Abattoir);
    }

    private _checkAbattoirRed(): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Abattoir, false).allow) return false;

        let stateInfo = this.caculateStatus();
        if (stateInfo.status == AbattoirStatus.Account) return true;

        return this.countInfo?.count > 0;
}

    public updateCountInfo(info: CountInfo_Abattoir_S2C): void {
        this.lastScore = this._countInfo?.score ?? 0;
        this._countInfo = info;
        this.dispatchEvent(AbattoirModuleEventType.CountInfoUpdate);
    }

    public updateChallengeInfo(info: ChallengeInfo_Abattoir_S2C): void {
        this._challengeInfo = info;
        this.dispatchEvent(AbattoirModuleEventType.ChanllengeInfoUpdate);
    }

    public updateSelfInfo(info: PlayerEntytyInfo_Abattoir_S2C): void {
        this._selfInfo = info;
        this._battleSkillMap.clear();
        this._selfInfo?.destinySlot?.foreach((pos, id) => {
            this._battleSkillMap.add(pos, SummonerUtils.getDestinySkillCode(id));
        })
        this.dispatchEvent(AbattoirModuleEventType.SlefInfoUpdate);
    }

    public updateTargetInfo(info: PlayerEntytyInfo_Abattoir_S2C): void {
        this._targetInfo = info;
        this.dispatchEvent(AbattoirModuleEventType.TargetInfoUpdate);
    }

    public updateByAbattoirInfo(info: AbattoirInfo_Abattoir_S2C): void {
        this.updateCountInfo(info?.countInfo);
        this.updateChallengeInfo(info?.challengeInfo);
        this.updateSelfInfo(info?.selfInfo);
        this.updateTargetInfo(info?.targetInfo);
    }

    public updateChooseHeroList(choseHeroList: ChoseHeroList_Abattoir_S2C): void {
        this._challengeInfo.choseHeroList = choseHeroList;
        this.updateChallengeInfo(this._challengeInfo);
    }

    public updateSelfHeroList(heroList: List<AbattoirHero_Abattoir_S2C>): void {
        if (!heroList?.length) return;

        if (!this._selfInfo.heroList) this._selfInfo.heroList = new List<AbattoirHero_Abattoir_S2C>();

        let map: { [uuid: string]: number } = {};
        this._selfInfo.heroList.forEach(((e, index) => {
            map[e.uuid] = index;
        }))
        heroList.forEach(e => {
            let index = map[e.uuid];
            if (index != undefined) {
                this._selfInfo.heroList.set(index, e);
            } else {
                this._selfInfo.heroList.push(e);
            }
        })

        this.updateSelfInfo(this._selfInfo);
    }

    public updateSelfDestinySlot(destinySlot: Dictionary<number,number>): void {
        this._selfInfo.destinySlot = destinySlot;

        this.updateSelfInfo(this._selfInfo);
    }

    public caculateStatus(): { status: AbattoirStatus } {
        let ret = {
            status: AbattoirStatus.UnOpen
        }

        let code = this.AbattoirActCode;
        if (code) {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) {
                ret.status = AbattoirStatus.UnOpen
                return ret
            }
        }

        if (!this._selfInfo) {
            ret.status = AbattoirStatus.UnStart
            return ret
        }

        let AbattoirMaxLoseCount = this.AbattoirMaxLoseCount;
        let AbattoirMaxWinCount = this.AbattoirMaxWinCount;
        if (this._challengeInfo.winCount >= AbattoirMaxWinCount || this._challengeInfo.loseCount >= AbattoirMaxLoseCount) {
            ret.status = AbattoirStatus.Account
            return ret
        }
        let AbattoirChalChoseHero = this.AbattoirChalChoseHero;
        let AbattoirInitChoseHero = this.AbattoirInitChoseHero;
        let choseHeroList = this._challengeInfo && this._challengeInfo.choseHeroList
        if (choseHeroList.heroCodes.length > 0) {
            if (choseHeroList.num == AbattoirChalChoseHero[1]) {
                ret.status = AbattoirStatus.SelectHero
                return ret
            } else if (choseHeroList.num == AbattoirInitChoseHero[1]) {
                ret.status = AbattoirStatus.UnInit
                return ret
            }
        }
        if (this._targetInfo) {
            ret.status = AbattoirStatus.Challenge
            return ret
        } else {
            ret.status = AbattoirStatus.UnMatch
            return ret
        }
    }

    public getShowRewardList(): RankShowRewardDataInfo[] {
		let dataList: Array<RankShowRewardDataInfo> = [];
        let config: Act382ConfigType = ActivityModule.Ins.getInfo(this.AbattoirActCode)?.config;
        if (config) {
            let rewardConfig = config.t_const.accountRewards;
            for (let i = 0; i < rewardConfig.length; i++) {
                let rewards: Array<{ code: number; type: number; num: number }> = [];
                rewardConfig[i].forEach((value) => {
                    rewards.push({ type: value[0], code: value[1], num: value[2] });
                });
                if (rewards.length) {
                    dataList.push({
                        targetDesc: `${i}场`,
                        rewards: rewards,
                        isReceive: false,
                    })
                }
            }
        }

		return dataList;
	}

    public getSkillBattlePos(skillCode: number): number {
        let battleSkillMap = this.battleSkillMap;
        for (let i = 0; i < battleSkillMap.length; ++i) {
            if (skillCode == battleSkillMap.getValueByIndex(i)) {
                return battleSkillMap.getKeyByIndex(i);
            }
        }
        return 0;
    }
}