/*
 * @Author: yg
 * @Date: 2022/11/22
 * @Description: 排位赛模块
 */

import { ConstLO } from "../../config/ConstLO";
import { QualifyingBattleTimesLO } from "../../config/QualifyingBattleTimesLO";
import { QualifyingHLevelLO } from "../../config/QualifyingHLevelLO";
import { QualifyingIsRewardLO } from "../../config/QualifyingIsRewardLO";
import { GameMgr } from "../../core/manager/GameMgr";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { Mathf } from "../../extension/basecore/Mathf";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BattleRecord_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GetRankByAreaIdR_Qualifying_S2C, SPlayer_Qualifying_S2C } from "../../proxy/proto/QualifyingProto";
import { QualifyingProxy } from "../../proxy/proxy/QualifyingProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleVo } from "../battle/vos/BattleVo";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { QualifyingStage } from "./types/QualifyingEnum";
import { QualifyingModuleEventType } from "./types/QualifyingModuleEventType";
import { QualifyingUtils } from "./utils/QualifyingUtils";
import { QualifyingLevelUpdateView } from "./views/QualifyingLevelUpdateView";
import { QualifyingMainView } from "./views/QualifyingMainView";
import { AutoCloseTime, MatchAnimTime } from "./views/QualifyingMatchView";

@RefClass
@MVCRegister
export class QualifyingModule extends BaseModule<QualifyingModuleEventType> {
    private static _instance: QualifyingModule;
    public static get Ins(): QualifyingModule {
        if (!QualifyingModule._instance) {
            QualifyingModule._instance = new QualifyingModule();
        }
        return QualifyingModule._instance;
    }

    private _oldInfo: SPlayer_Qualifying_S2C;
    public get oldInfo(): SPlayer_Qualifying_S2C | undefined {
        return this._oldInfo;
    }

    private _info: SPlayer_Qualifying_S2C;
    public get info(): SPlayer_Qualifying_S2C | undefined {
        return this._info;
    }

    private _requiredModuleData: boolean;

    private _curBattleUuid: string;
    private _curBattleTimer: number;

    private _hangUpRewardTimer: number;

    /**每日免费挑战次数 */
    private _dailyFreeChallengeCount: number;
    public get dailyFreeChallengeCount(): number | undefined {
        if (!this._dailyFreeChallengeCount) {
            this._dailyFreeChallengeCount = +ConstLO.get("QualifyingBattleTimes").constValue || 1;
        }
        return this._dailyFreeChallengeCount;
    }

    /**排位赛初始时间 */
    private _qualifyingInitTime: number;
    public get qualifyingInitTime(): number | undefined {
        if (!this._qualifyingInitTime) {
            this._getCycleTimeInfo();
        }
        return this._qualifyingInitTime;
    }

    /**排位赛周期时间 */
    private _qualifyingCycleTime: number;
    public get qualifyingCycleTime(): number | undefined {
        if (!this._qualifyingCycleTime) {
            this._getCycleTimeInfo();
        }
        return this._qualifyingCycleTime;
    }

    /**排位赛周期间隔时间 */
    private _qualifyingCycleIntervalTime: number;
    public get qualifyingCycleIntervalTime(): number | undefined {
        if (!this._qualifyingCycleIntervalTime) {
            this._getCycleTimeInfo();
        }
        return this._qualifyingCycleIntervalTime;
    }

    public tempShowEntrance = false;
    /**是否显示入口 */
    public get isShowEntrance(): boolean {
        return true;
        return this.tempShowEntrance || !!QualifyingIsRewardLO.store.getValueByIndex(0)?.isReward;
    }

    /**是否显示排行 */
    public get isShowRank(): boolean {
        return false;
        return !!QualifyingIsRewardLO.store.getValueByIndex(0)?.isReward;
    }

    /**玩家所在赛区 */
    private _qualifyingArea: number;
    public get qualifyingArea(): number {
        return this._qualifyingArea ?? 1;
    }

    /**排位赛赛区总数 */
    private _qualifyingAreaTotalNum: number;
    public get qualifyingAreaTotalNum(): number {
        return this._qualifyingAreaTotalNum ?? 0;
    }

    private _qualifyingAreaRankData: { [areaId: number]: { dt: number, data: GetRankByAreaIdR_Qualifying_S2C } } = {};

    public constructor() {
        super();
    }

    private _clear(): void {
        this._info = undefined;
        this._qualifyingAreaRankData = {};
        this._requiredModuleData = false;
        this._historyAddList.clear()
    }

    private _clearBattleTimer(): void {
        if (this._curBattleTimer) {
            TimeMgr.Ins.remove(this._curBattleTimer);
            this._curBattleTimer = undefined;
        }
    }

    private _clearHangUpRewardRedTimer(): void {
        if (this._hangUpRewardTimer) {
            TimeMgr.Ins.remove(this._hangUpRewardTimer);
            this._hangUpRewardTimer = undefined;
        }
    }

    private _getModuleData(): void {
        if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Qualifying, false).allow) {
            if (QualifyingUtils.getQualifyingOpenInfo().stage == QualifyingStage.Open) {
                QualifyingProxy.Ins.GetClientInfoRequest([]);
            } else {
                // 未开启，清除旧数据
                this._info = undefined;
                this._oldInfo = undefined;
            }
            this._requiredModuleData = true;
        }
    }

    private _getCycleTimeInfo(): void {
        let info: number[] = JSON.parse(ConstLO.get("ServerQualifyingDt").constValue);
        let initTime = GameMgr.Ins.changeLocalTime(info[0]);
        let initDate = new Date(initTime * 1000);
        initDate.setHours(0, 0, 0);
        this._qualifyingInitTime = Math.floor(initDate.getTime() / 1000);
        this._qualifyingCycleTime = info[1] * 24 * 60 * 60;
        this._qualifyingCycleIntervalTime = info[2] * 24 * 60 * 60;
    }

    private _onReceiveBattle(target: BattleMgr, args: any[]): void {
        let uuid = args[0];
        if (uuid) {
            this._curBattleUuid = uuid;
            this._clearBattleTimer();
            // 这里设定计时器，保证即使在匹配界面出问题时也可进入战斗
            this._curBattleTimer = TimeMgr.Ins.callLater(AutoCloseTime + MatchAnimTime + 2, () => {
                this._startBattle(BattleMgr.Ins, [uuid]);
            });
        }
    }

    private _startBattle(target: any, args: any[]): void {
        let uuid = args[0];
        if (uuid == this._curBattleUuid) {
            this._clearBattleTimer();
            BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeQualifying);
            this._curBattleUuid = undefined;
        }
    }

    public onEnterGame(): void {
        this._getModuleData();

        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Qualifying, this._openQualifyingView);

        //战斗相关
        let newBattleConfig = new BattleModuleConfig();
        newBattleConfig.jumpFun = this._openQualifyingView;
        newBattleConfig.name = i18n("排位赛");
        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeQualifying, newBattleConfig);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeQualifying, this._onReceiveBattle, this);

        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        this.addListener(QualifyingModuleEventType.StartBattle, this._startBattle, this);

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        NoticeMgr.Ins.setChildType(NoticeType.Qualifying, [
            NoticeType.QualifyingDailyChallengeReward,
            NoticeType.QualifyingHLevelReward,
            NoticeType.QualifyingChallengeTimes,
            NoticeType.QualifyingHangUpRewardReward,
            NoticeType.QualifyingAddRed
        ]);
        NoticeMgr.Ins.setChildType(NoticeType.QualifyingRewardEntrance, [
            NoticeType.QualifyingHLevelReward,
        ]);
        NoticeMgr.Ins.registerCB(NoticeType.QualifyingDailyChallengeReward, this._checkDailyChallengeRewardRed, this, MODULE_Common_Enum.Qualifying);
        NoticeMgr.Ins.registerCB(NoticeType.QualifyingHLevelReward, this._checkHLevelRewardRed, this, MODULE_Common_Enum.Qualifying);
        NoticeMgr.Ins.registerCB(NoticeType.QualifyingChallengeTimes, this._checkChallengeTimesRed, this, MODULE_Common_Enum.Qualifying);
        NoticeMgr.Ins.registerCB(NoticeType.QualifyingHangUpRewardReward, this._checkHangUpRewardMaxRed, this, MODULE_Common_Enum.Qualifying);
        NoticeMgr.Ins.registerCB(NoticeType.QualifyingAddRed, this._checkQualifyingAddRed, this, MODULE_Common_Enum.Qualifying);


        this._clearHangUpRewardRedTimer();
        this._hangUpRewardTimer = TimeMgr.Ins.callInterval(5, () => {
            NoticeMgr.Ins.updateNotice(NoticeType.QualifyingHangUpRewardReward);
        });
    }

    public onExitGame(): void {
        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Qualifying, this._openQualifyingView);

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeQualifying);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeQualifying, this._onReceiveBattle, this);

        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        this.removeListener(QualifyingModuleEventType.StartBattle, this._startBattle, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        NoticeMgr.Ins.removeCB(NoticeType.QualifyingDailyChallengeReward);
        NoticeMgr.Ins.removeCB(NoticeType.QualifyingHLevelReward);
        NoticeMgr.Ins.removeCB(NoticeType.QualifyingChallengeTimes);
        NoticeMgr.Ins.removeCB(NoticeType.QualifyingHangUpRewardReward);

        this._clear();
        this._clearBattleTimer();
        this._clearHangUpRewardRedTimer();
        QualifyingUtils.clearCache();
    }

    public onLoad(): void {

    }

    public onUpdateData(): void {
        this._requiredModuleData = false;
        this._getModuleData();
    }

    private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeQualifying) {
            let oldLevel = this.oldInfo?.level ?? 1;
            let newLevel = this.info?.level ?? 1;
            // 等级变化且界面不在显示则直接打开
            if (oldLevel != newLevel && !(UIMgr.Ins.isOpen(QualifyingMainView) || ActivityModule.Ins.isViewHasOpen(EActivityType_Activity_Enum.QualifyingActivity))) {
                UIMgr.Ins.open(QualifyingLevelUpdateView, UILayerType.View);
            }
        }
    }

    private _openQualifyingView(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);
        UIMgr.Ins.open(QualifyingMainView, UILayerType.FullScreen);
    }

    public updateOldInfo(info: SPlayer_Qualifying_S2C): void {
        this._oldInfo = info;
    }

    public updateInfo(info: SPlayer_Qualifying_S2C): void {
        this._info = info;
        this.dispatchEvent(QualifyingModuleEventType.InfoUpdate);
        NoticeMgr.Ins.updateNotice(NoticeType.QualifyingDailyChallengeReward);
        NoticeMgr.Ins.updateNotice(NoticeType.QualifyingHLevelReward);
        NoticeMgr.Ins.updateNotice(NoticeType.QualifyingChallengeTimes);
        NoticeMgr.Ins.updateNotice(NoticeType.QualifyingHangUpRewardReward);
        // 刷新副本入口界面排名数据
        CommonModule.Ins.dispatchEvent(CommonModuleEventType.RefreshCommonEntranceView);
    }

    public updateArea(area: number): void {
        this._qualifyingArea = area;
    }

    public updateAreaTotalNum(totalNum: number): void {
        this._qualifyingAreaTotalNum = totalNum;
    }

    public addBattleRecord(battleRecord: BattleRecord_GameDef_S2C): void {
        if (!battleRecord) return;

        if (this._info) {
            if (!this._info.battleRecordL) this._info.battleRecordL = new List<BattleRecord_GameDef_S2C>();
            this._info.battleRecordL.push(battleRecord);
            this.dispatchEvent(QualifyingModuleEventType.BattleRecordUpdate, battleRecord);
        } else {
            this.logWarning('未初始化信息前尝试增添条件战斗记录数据');
        }
    }

    public updateRankData(areaId: number, data: GetRankByAreaIdR_Qualifying_S2C): void {
        let curTime = Math.floor(new Date().getTime() / 1000);
        this._qualifyingAreaRankData[areaId] = {
            dt: curTime,
            data: data,
        };
        this.dispatchEvent(QualifyingModuleEventType.QualifyingAreaRankDataReturn, areaId, data);
    }

    /**获取排位赛赛区排行榜数据 */
    public getQualifyingAreaRankData(areaId: number, cacheTime = 60): void {
        if (!areaId) return;

        let info = this._qualifyingAreaRankData[areaId];
        if (info) {
            let curTime = Math.floor(new Date().getTime() / 1000);
            if (info.dt && (info.dt + cacheTime > curTime)) {
                this.dispatchEvent(QualifyingModuleEventType.QualifyingAreaRankDataReturn, areaId, info.data);
                return;
            }
        }

        QualifyingProxy.Ins.GetRankByAreaIdRequest({ areaId: areaId }, [areaId]);
    }

    /**判断每日挑战奖励是否领取过 */
    public isDailyChallengeRewardReceived(code: number): boolean {
        if (this._info?.dailyBattleTimesTargeted) {
            return this._info.dailyBattleTimesTargeted.indexOf(code) !== -1;
        }
        return false;
    }

    /**判断段位奖励是否领取过 */
    public isHLevelRewardReceived(code: number): boolean {
        if (this._info?.hLevelTargeted) {
            return this._info.hLevelTargeted.indexOf(code) !== -1;
        }
        return false;
    }

    private _checkHLevelRewardRed(): boolean {
        if (this.info) {
            let hLevel = this.info.hLevel ?? 0;
            let allCfgs = QualifyingHLevelLO.store;
            for (let i = 0; i < allCfgs.length; ++i) {
                let cfg = allCfgs.getValueByIndex(i);
                if (cfg.key <= hLevel && !this.isHLevelRewardReceived(cfg.code)) {
                    return true;
                }
            }
        }
        return false;
    }

    private _checkDailyChallengeRewardRed(): boolean {
        // if (this.info) {
        //     let todayChallengeTime = this.info.hDailyBattleTimes ?? 0;
        //     let allCfgs = QualifyingBattleTimesLO.store;
        //     for (let i = 0; i < allCfgs.length; ++i) {
        //         let cfg = allCfgs.getValueByIndex(i);
        //         if (cfg.key <= todayChallengeTime && !this.isDailyChallengeRewardReceived(cfg.code)) {
        //             return true;
        //         }
        //     }
        // }
        return false;
    }

    private _checkChallengeTimesRed(): boolean {
        if (this.info) {
            let canBattleTime = this.info.cBattleTimes ?? 0;
            return canBattleTime > 0;
        }
        return false;
    }

    private _checkHangUpRewardMaxRed(): boolean {
        if (this.info) {
            let level = this.info.level ?? 1;
            let cfg = QualifyingUtils.getLevelCfg(level);
            let maxHangUpTime = cfg?.hangUpMaxDuration ?? 0;
            if (maxHangUpTime > 0) {
                let lHangUpTargetedDt = this.info.lHangUpTargetedDt ?? Number.MAX_SAFE_INTEGER;
                let serverTime = TimerManager.Ins.getServerTime();
                let hangUpTime = Mathf.clamp(serverTime - lHangUpTargetedDt, 0, maxHangUpTime);
                return hangUpTime >= maxHangUpTime;
            }
        }
        return false;
    }

    private _checkQualifyingAddRed(): boolean {
        let all = JSON.parse(ConstLO.get('QualifyingThumbsUp').constValue)[0]
        let have = all - QualifyingModule.Ins.getAddNum()
        return have > 0
    }

    ////////////////////点赞////////////////////
    private _historyAddList = new List<number>()

    /**true代表点过 */
    public checkHasAddPlayerById(id: number): boolean {
        return this._historyAddList.indexOf(id) != -1
    }

    public getAddNum(): number {
        return this._historyAddList.length
    }

    public updateAddHistoryList(hid: Dictionary<number, number>) {
        this._historyAddList.clear();
        if (!hid) {
            NoticeMgr.Ins.updateNotice(NoticeType.QualifyingAddRed)
            return
        }
        this._historyAddList = hid.getKeys()
        NoticeMgr.Ins.updateNotice(NoticeType.QualifyingAddRed)
    }

    public updateAddInfo(historyList: Dictionary<number, number>, curAddInfo: Dictionary<number, number>, args: any[]) {
        this._historyAddList.clear()
        this._historyAddList = historyList.getKeys()
        if (args && args[0]) {
            let areaId = args[0]
            let info = this._qualifyingAreaRankData[areaId];
            if (info) {
                if (info.data.rankThumbsUpRecordMap) {
                    let map = info.data.rankThumbsUpRecordMap
                    let upPlayerId = curAddInfo.getKeyByIndex(0)
                    for (let i = 0; i < map.length; i++) {
                        let playerId = map.getKeyByIndex(i);
                        if (playerId == upPlayerId) {
                            let newNum = curAddInfo.getValueByIndex(0)
                            info.data.rankThumbsUpRecordMap.setValue(playerId, newNum)
                            break
                        }
                    }
                }
            }
        }
        this.dispatchEvent(QualifyingModuleEventType.AddInfoProxy, curAddInfo)
        NoticeMgr.Ins.updateNotice(NoticeType.QualifyingAddRed)

    }

}