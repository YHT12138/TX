/*
 * @Author: yg
 * @Date: 2023/05/10
 * @Description: gvg模块
 */

import { ConstLO } from "../../config/ConstLO";
import { RankingRewardLO } from "../../config/RankingRewardLO";
import { GameMgr } from "../../core/manager/GameMgr";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { SortType } from "../../extension/basecore/SortType";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { GuildBaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { AOIMemberInfo_GuildFortress_S2C, CheckInInfoR_GuildFortress_S2C, ContinueKillBroadcastP_GuildFortress_S2C, EActivityState_GuildFortress_Enum, GetGuildMembersR_GuildFortress_S2C, GetRankInfoR_GuildFortress_S2C, GetRoundTimeR_GuildFortress_S2C, GetWarFieldsInfoR_GuildFortress_S2C, GridInfo_GuildFortress_S2C, GuildDefeatedP_GuildFortress_S2C, RecoverNLockTeamR_GuildFortress_S2C, ShutdownBroadcastP_GuildFortress_S2C, StateInfo_GuildFortress_S2C, WarfieldActivityEndP_GuildFortress_S2C } from "../../proxy/proto/GuildFortressProto";
import { EGuildPositionType_Guild_Enum } from "../../proxy/proto/GuildProto";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { GuildFortressProxy } from "../../proxy/proxy/GuildFortressProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { IEntityData } from "../common/entites/base/IEntityData";
import { GuildModule } from "../guild/GuildModule";
import { GuildModuleEventType } from "../guild/types/GuildModuleEventType";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { RankShowRewardDataInfo } from "../rank/components/RankShowRewardDataComponent";
import { CommonRankAndRewardPanelViewType, RankAndRewardConfig, RankRewardConfig } from "../rank/types/RankEnumType";
import { GuildFortressBattleMgr } from "./battle/GuildFortressBattleMgr";
import { GuildFortressBattlePlayerState } from "./battle/types/GuildFortressBattleEnum";
import { GuildFortressBattleEvent } from "./battle/types/GuildFortressBattleEvent";
import { GuildFortressFightType, GuildFortressGameState, GuildFortressState } from "./types/GuildFortressModuleEnum";
import { GuildFortressModuleEventType } from "./types/GuildFortressModuleEventType";
import { GuildFortressUtil } from "./utils/GuildFortressUtil";
import { GuildFortressEntryView } from "./views/GuildFortressEntryView";
import { GuildFortressRankView } from "./views/GuildFortressRankView";
import { GuildFortressResultView } from "./views/GuildFortressResultView";

@RefClass
@MVCRegister
export class GuildFortressModule extends BaseModule<GuildFortressModuleEventType> {
    private static _instance: GuildFortressModule;
    public static get Ins(): GuildFortressModule {
        if (!GuildFortressModule._instance) {
            GuildFortressModule._instance = new GuildFortressModule();
        }
        return GuildFortressModule._instance;
    }

    private _gameStateInfo: GuildFortressGameState = { state: GuildFortressState.Close, serverStartDt: -1, serverEndDt: -1 };
    /**玩法状态 */
    public get gameStateInfo(): GuildFortressGameState {
        return this._gameStateInfo;
    }

    private _isGuildRegister: boolean = false;
    public set isGuildRegister(value: boolean) {
        if (this._isGuildRegister != value) {
            this._isGuildRegister = value;
            this.dispatchEvent(GuildFortressModuleEventType.GuildRegisterChange);
        }
    }
    /**公会是否已报名 */
    public get isGuildRegister(): boolean {
        return this._isGuildRegister;
    }

    private _isPlayerRegisterInit: boolean = false;
    private _isPlayerRegister: boolean = false;
    /**玩家是否参战 */
    public get isPlayerRegister(): boolean {
        return this._isPlayerRegister;
    }

    /**精力图标配置 */
    public get powerItem(): IEntityData {
        return { type: EEntityType_Common_Enum.EEntityTypeItem, code: 30000114 };
    }

    /**复活道具配置 */
    public get rebornCost(): number[][] {
        return JSON.parse(ConstLO.get('GuildFortressRecoverCost').constValue);
    }

    /**移动一格消耗时间，单位：s */
    public get oneGirdMoveCostTime(): number {
        return +ConstLO.get('GuildFortressMoveTime').constValue;
    }

    /**当前轮次信息 */
    private _warRoundInfo: GetRoundTimeR_GuildFortress_S2C | undefined;
    public get warRoundInfo(): GetRoundTimeR_GuildFortress_S2C | undefined {
        return this._warRoundInfo;
    }

    /**多少轮一个赛季 */
    public get roundPerSeason(): number {
        return +ConstLO.get('GuildFortressRoundCount').constValue;
    }

    /**战场id */
    private _warFieldId: number = 0;
    private set warFieldId(value: number) {
        if (this._warFieldId != value) {
            this._warFieldId = value;
            this.dispatchEvent(GuildFortressModuleEventType.WarFieldIdUpdate);
        }
    }
    public get warFieldId(): number {
        return this._warFieldId;
    }

    /**报名公会列表 */
    private _registerGuildListDic = new Dictionary<GuildFortressFightType, List<GuildBaseInfo_GameDef_S2C>>();
    public get curFightRegisterGuildList(): List<GuildBaseInfo_GameDef_S2C> {
        let fightType = this.curFightType;
        return this._registerGuildListDic.getValue(fightType) || new List<GuildBaseInfo_GameDef_S2C>();
    }

    /**报名信息字典 */
    private _checkInInfoDic = new Dictionary<GuildFortressFightType, CheckInInfoR_GuildFortress_S2C>();
    public get checkInInfoDic(): Dictionary<GuildFortressFightType, CheckInInfoR_GuildFortress_S2C> {
        return this._checkInInfoDic;
    }

    /**月赛公会列表 */
    public get monthRegisterGuildList(): List<GuildBaseInfo_GameDef_S2C> {
        let fightType = GuildFortressFightType.Month;
        return this._registerGuildListDic.getValue(fightType) || new List<GuildBaseInfo_GameDef_S2C>();
    }

    /**自动报名状态 */
    private _autoCheckInState: boolean = false;
    public set autoCheckInState(value: boolean) {
        let state = !!value;
        if (this._autoCheckInState !== state) {
            this._autoCheckInState = state;
            this.dispatchEvent(GuildFortressModuleEventType.AutoCheckInStateUpdate);
        }
    }
    public get autoCheckInState(): boolean {
        return this._autoCheckInState;
    }

    /**战场是否开启 */
    private _warOpen: boolean = false;
    private set warOpen(value: boolean) {
        let state = !!value;
        if (this._warOpen !== state) {
            this._warOpen = state;
            this.dispatchEvent(GuildFortressModuleEventType.WarOpenStateUpdate);
        }
    }
    public get warOpen(): boolean {
        return this._warOpen;
    }

    /**攻打玩家消耗精力值 */
    public get attackPlayerCostPower(): number {
        return +ConstLO.get('GuildFortressFightCostPowerPVP').constValue;
    }

    /**攻打建筑消耗精力值 */
    public get attackBuildCostPower(): number {
        return +ConstLO.get('GuildFortressFightCostPowerPVE').constValue;
    }

    /**攻打玩家消耗时间，单位：s */
    public get attackPlayerCostTime(): number {
        return +ConstLO.get('GuildFortressFightCD').constValue;
    }

    /**攻打建筑消耗时间，单位：s */
    public get attackBuildCostTime(): number {
        return +ConstLO.get('GuildFortressFightPVECD').constValue;
    }

    /**大本营保护期时间，单位：s */
    public get homeProtectTime(): number {
        if (this.curFightType == GuildFortressFightType.Month) {
            return +ConstLO.get('GuildFortressMonthFightProtectInterval').constValue;
        } else {
            return +ConstLO.get('GuildFortressFightProtectInterval').constValue;
        }
    }

    /**加速行军消耗 */
    public get speedUpCost(): number[][] {
        return JSON.parse(ConstLO.get('GuildFortressMoveSpeedUpCost').constValue);
    }

    /**加速行军时间缩短百分比 */
    public get speedUpTimeReduce(): number {
        return +ConstLO.get('GuildFortressMoveSpeedUpPercent').constValue;
    }

    /**地图路径 */
    public get mapPath(): string {
        if (this.curFightType == GuildFortressFightType.Month) {
            return `guildFortress/maps/${ConstLO.get('GuildFortressMonthMapName').constValue}`;
        } else {
            return `guildFortress/maps/${ConstLO.get('GuildFortressMapName').constValue}`;
        }
    }

    /**报名要求人数 */
    public get registerMemberNeed(): number {
        return +ConstLO.get('GuildFortressEntryLimitMemberCount').constValue;
    }

    /**报名要求战力 */
    public get registerFightNeed(): number {
        return +ConstLO.get('GuildFortressEntryLimitCapability').constValue;
    }

    /**报名要求签到 */
    public get registerSignNeed(): number {
        return +ConstLO.get('GuildFortressEntryLimitSign').constValue;
    }

    /**战斗精力上限 */
    public get fightMaxPower(): number {
        return +ConstLO.get('GuildFortressPower').constValue;
    }

    /**战斗生命上限 */
    public get fightMaxLife(): number {
        return +ConstLO.get('GuildFortressLifes').constValue;
    }

    /**复活所需时间 */
    public get rebornTime(): number {
        return +ConstLO.get('GuildFortressRecoverTime').constValue;
    }

    /**时间少于多久不能加速行军，单位：s */
    public get speedUpProtectTime(): number {
        return +ConstLO.get('GuildFortressMoveSpeedUpNeedTime').constValue;
    }

    /**可提前进入战场的时间，单位：s */
    public get watchFightTime(): number {
        return +ConstLO.get('GuildFortressPreviewWarfieldTime').constValue;
    }

    /**战场提示持续时间，单位：s */
    public get warShowInfoTime(): number {
        return +ConstLO.get('GuildFortressTipsLastTime').constValue;
    }

    /**连杀状态展示最小连杀数 */
    public get continueKillStateMinKillNum(): number {
        let arr: number[] = JSON.parse(ConstLO.get('GuildFortressFightBroadcastContinueKill').constValue);
        return arr[0];
    }

    /**战场匹配阶段时间，单位：s */
    public get warMatchTime(): number {
        if (this.curFightType == GuildFortressFightType.Month) {
            // 月赛没有匹配阶段
            return 0;
        } else {
            return +ConstLO.get('GuildFortressMatchTime').constValue;
        }
    }

    /**地图缩放灵敏度 */
    public GuildFortressTouch: number = 20000;

    /**堡垒战排名数据 */
    private _guildFortressRankData: { [key: string]: { dt: number, data: GetRankInfoR_GuildFortress_S2C } } = {};

    private _requiredModuleData: boolean;
    private _timer: number;

    private _warResult: WarfieldActivityEndP_GuildFortress_S2C;
    public get warResult(): WarfieldActivityEndP_GuildFortress_S2C | undefined {
        return this._warResult;
    }

    private _curFightType: GuildFortressFightType = GuildFortressFightType.None;
    public get curFightType(): GuildFortressFightType {
        return this._curFightType;
    }

    public get curGameId(): number {
        return this._warRoundInfo?.gameId ?? 0;
    }

    public constructor() {
        super();
    }

    public onEnterGame(): void {
        this._getModuleData();
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);
        GuildModule.Ins.addListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._getModuleData, this);

        this.addListener(GuildFortressModuleEventType.GameStateChange, this._onGameStateChange, this);
        this.addListener(GuildFortressModuleEventType.GuildRegisterChange, this._updateRegisterRed, this);
        GuildModule.Ins.addListener(GuildModuleEventType.GuildDetailUpdate, this._updateRegisterRed, this);
        GuildModule.Ins.addListener(GuildModuleEventType.MemberUpdate, this._updateRegisterRed, this);
        this.addListener(GuildFortressModuleEventType.WarFieldIdUpdate, this._updateFormationRed, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.MyPlayerStateUpdate, this._updateFormationRed, this);

        JumpMgr.Ins.addModuleJumpConfig(GuildFortressUtil.ModuleId, this._jumpToGuildFortressView);

        NoticeMgr.Ins.setChildType(NoticeType.GuildMain, [NoticeType.GuildFortress]);
        NoticeMgr.Ins.setChildType(NoticeType.GuildFortress, [
            NoticeType.GuildFortressRegister,
            NoticeType.GuildFortressFormation,
        ]);
        NoticeMgr.Ins.registerCB(NoticeType.GuildFortressRegister, this._checkRegisterRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.GuildFortressFormation, this._checkPlayerFormationRed, this);

        let newBattleConfig = new BattleModuleConfig();
        newBattleConfig.name = i18n("蝶屋堡垒战");
        newBattleConfig.isModal = true;
        newBattleConfig.openResultView = this._openBattleResultView.bind(this);
        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeGuldFortress, newBattleConfig);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeGuldFortress, this._startBattle, this);
    }

    public onExitGame(): void {
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);
        GuildModule.Ins.removeListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._getModuleData, this);

        this.removeListener(GuildFortressModuleEventType.GameStateChange, this._onGameStateChange, this);
        this.removeListener(GuildFortressModuleEventType.GuildRegisterChange, this._updateRegisterRed, this);
        GuildModule.Ins.removeListener(GuildModuleEventType.GuildDetailUpdate, this._updateRegisterRed, this);
        GuildModule.Ins.removeListener(GuildModuleEventType.MemberUpdate, this._updateRegisterRed, this);
        this.removeListener(GuildFortressModuleEventType.WarFieldIdUpdate, this._updateFormationRed, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.MyPlayerStateUpdate, this._updateFormationRed, this);

        JumpMgr.Ins.remoModuleJumpConfig(GuildFortressUtil.ModuleId, this._jumpToGuildFortressView);

        NoticeMgr.Ins.removeCB(NoticeType.GuildFortressRegister);
        NoticeMgr.Ins.removeCB(NoticeType.GuildFortressFormation);

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeGuldFortress);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeGuldFortress, this._startBattle, this);

        this._clear();
        GuildFortressBattleMgr.Ins.clear();
    }

    private _startBattle(target: BattleMgr, args: any[]): void {
        let uuid = args[0];
        if (uuid) {
            BattleMgr.Ins.showBattleResulet(uuid);
        } else {
            BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeGuldFortress);
        }
    }

    private _openBattleResultView(): boolean {
        return false;
    }

    private _onGameStateChange(): void {
        this._updateRegisterRed();
        this._updateFormationRed();
    }

    private _updateRegisterRed(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.GuildFortressRegister);
    }

    private _updateFormationRed(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.GuildFortressFormation);
    }

    public onLoad(): void {

    }

    public onUpdateData(): void {
        this._requiredModuleData = false;
        this._getModuleData();
    }

    private _getModuleData(): void {
        if (!this._requiredModuleData && GuildFortressUtil.isUnlock()) {
            if (GuildModule.Ins.isJoinGuild()) {
                GuildFortressProxy.Ins.GetRoundTimeRequest();
                this._requiredModuleData = true;
            }
        }
    }

    private _clear(): void {
        this._gameStateInfo.state = GuildFortressState.Close;
        this._gameStateInfo.serverStartDt = -1;
        this._gameStateInfo.serverEndDt = -1;
        this._isGuildRegister = false;
        this._warRoundInfo = undefined;
        this._warFieldId = 0;
        this._isPlayerRegisterInit = false;
        this._isPlayerRegister = false;
        this._guildFortressRankData = {};
        this._requiredModuleData = false;
        this._curFightType = GuildFortressFightType.None;
        this._registerGuildListDic.clear();
        this._checkInInfoDic.clear();

        // 清理自动攻击建筑状态
        GuildFortressBattleMgr.Ins.autoFightBuild = false;
        GuildFortressBattleMgr.Ins.autoFightPlayer = false;

        this._clearTimer();
    }

    private _clearTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
        }
    }

    private _onTimeUpdate(): void {
        if (this._gameStateInfo?.serverEndDt) {
            let serverTime = TimerManager.Ins.getServerTime();
            if (serverTime > this._gameStateInfo.serverEndDt) {
                let oldState = this._gameStateInfo.state;
                this._updateGameStateInfo(this._warRoundInfo?.stateInfos);
                let newState = this._gameStateInfo.state;
                if (newState != oldState) {
                    if (newState == GuildFortressState.MatchWatch) {
                        // 获取战场所有公会信息及战场ID
                        this.getCurGameCheckInInfo();
                    } else if (newState == GuildFortressState.FightWatch) {
                        // 拉取战场信息
                        this._checkGetWarInfo();
                    } else if (newState == GuildFortressState.FightNormal) {
                        // 更新保护罩状态
                        GuildFortressBattleMgr.Ins.onFightProtectEnd();
                    } else if (newState == GuildFortressState.FightEnd) {
                        GuildFortressBattleMgr.Ins.onFightEnd();
                    }
                } else {
                    // 异常数据
                    this._clearTimer();
                }
            }
        }
    }

    private _jumpToGuildFortressView(): void {
        if (GuildFortressUtil.isUnlock(true)) {
            UIMgr.Ins.open(GuildFortressEntryView, UILayerType.View);
        }
    }

    private _getRankDataKey(gameId: number, rankType: RankingType_Ranking_Enum): string {
        return `${gameId}_${rankType}`;
    }

    /**更新排名数据 */
    public updateRankData(gameId: number, rankType: RankingType_Ranking_Enum, data: GetRankInfoR_GuildFortress_S2C, doneCb?: (s2c: GetRankInfoR_GuildFortress_S2C) => any): void {
        let curTime = Math.floor(new Date().getTime() / 1000);
        let dataKey = this._getRankDataKey(gameId, rankType);
        this._guildFortressRankData[dataKey] = {
            dt: curTime,
            data: data,
        };
        doneCb?.(data);
        this.dispatchEvent(GuildFortressModuleEventType.GuildFortressRankDataReturn, gameId, rankType, data);
    }

    /**获取堡垒战排行榜数据，gameId传0表示拉当前战场实时数据 */
    public getGuildFortessRankData(gameId: number, rankType: RankingType_Ranking_Enum, cacheTime = 60, doneCb?: (s2c: GetRankInfoR_GuildFortress_S2C) => any): void {
        let dataKey = this._getRankDataKey(gameId, rankType);
        let info = this._guildFortressRankData[dataKey];
        if (info) {
            let curTime = Math.floor(new Date().getTime() / 1000);
            if (info.dt && (info.dt + cacheTime > curTime)) {
                doneCb?.(info.data);
                this.dispatchEvent(GuildFortressModuleEventType.GuildFortressRankDataReturn, gameId, rankType, info.data);
                return;
            }
        }

        GuildFortressProxy.Ins.GetRankInfoRequest({ gameId: gameId, rankType: rankType }, [gameId, rankType, doneCb]);
    }

    /**更新本轮时间信息 */
    public updateRoundInfo(s2c: GetRoundTimeR_GuildFortress_S2C): void {
        this._warRoundInfo = s2c;
        this._updateFightType();
        this._updateGameStateInfo(s2c.stateInfos);
        this.dispatchEvent(GuildFortressModuleEventType.RoundInfoUpdate);

        this.getCurGameCheckInInfo();

        this._clearTimer();
        this._timer = TimeMgr.Ins.callInterval(1, this._onTimeUpdate.bind(this));

        this._checkGetWarInfo();
    }

    /**拉取当前比赛报名信息 */
    public getCurGameCheckInInfo(): void {
        let curFightType = GuildFortressModule.Ins.curFightType;
        GuildFortressProxy.Ins.CheckInInfoRequest({ isMonth: curFightType == GuildFortressFightType.Month }, [curFightType]);
    }

    private _updateFightType(): void {
        let find = false;
        let curGameId = this.curGameId;
        if (curGameId) {
            let roundList = this.warRoundInfo?.roundInfos;
            for (let i = 0; i < roundList?.length; ++i) {
                let info = roundList.get(i);
                if (info.gameId == curGameId) {
                    this._curFightType = info.isMonth ? GuildFortressFightType.Month : GuildFortressFightType.Week;
                    find = true;
                    break;
                }
            }
        }
        if (!find) this._curFightType = GuildFortressFightType.None;
        this.dispatchEvent(GuildFortressModuleEventType.FightTypeUpdate);
    }

    /**检查是否需要拉取地图信息 */
    private _checkGetWarInfo(): void {
        if (!this.warFieldId) return;

        let passState = [
            GuildFortressState.FightWatch,
            GuildFortressState.FightProtect,
            GuildFortressState.FightNormal,
        ]
        if (passState.includes(this._gameStateInfo.state)) {
            // 这里可以考虑登陆后只拉取一次战场信息
            // 因为暂时还没写容错机制，所以暂时每次打开界面都拉取战场信息吧（打开入口界面会拉取报名信息，然后触发这里的更新）
            GuildFortressProxy.Ins.GetWarFieldsInfoRequest();
        }
    }

    /**更新报名列表信息 */
    public updateCheckInInfo(s2c: CheckInInfoR_GuildFortress_S2C, fightType: GuildFortressFightType): void {
        this._checkInInfoDic.setValue(fightType, s2c);
        if (this.curFightType == fightType) {
            this.isGuildRegister = !!s2c.isCheckIn;
            this.warFieldId = s2c.warfieldId;
            this.autoCheckInState = s2c.isAutoCheckIn;
            this.warOpen = s2c.isOpen;
        }
        this._updateRegisterGuildList(s2c.info, fightType);

        this._checkGetWarInfo();

        // 判断玩家是否参战
        if (this.isGuildRegister && !this._isPlayerRegisterInit) {
            let passState = [
                GuildFortressState.MatchWatch,
                GuildFortressState.FightWatch,
                GuildFortressState.FightProtect,
                GuildFortressState.FightNormal,
            ]
            if (!passState.includes(this._gameStateInfo.state)) {
                // 后端在等待匹配结果阶段后才能准备好数据
                return;
            }
            let guild = GuildModule.Ins.playerGuild;
            if (guild) {
                GuildFortressProxy.Ins.GetGuildMembersRequest({ guildId: guild.guildId, isMonth: this.curFightType == GuildFortressFightType.Month }, [(s2c: GetGuildMembersR_GuildFortress_S2C) => {
                    let playerInfo = PlayerModule.Ins.playerInfo;
                    this._isPlayerRegisterInit = true;
                    for (let i = 0; i < s2c?.infos?.length; ++i) {
                        let info = s2c.infos.get(i);
                        if (info.playerId == playerInfo.playerId) {
                            this._isPlayerRegister = true;
                            this.dispatchEvent(GuildFortressModuleEventType.PlayerRegisterChange);
                            break;
                        }
                    }
                }])
            }
        }
    }

    /**更新战场信息 */
    public updateWarFieldInfo(s2c: GetWarFieldsInfoR_GuildFortress_S2C): void {
        let myPlayerInfo = PlayerModule.Ins.playerInfo;
        GuildFortressBattleMgr.Ins.init(myPlayerInfo.playerId, this.mapPath, s2c, this.curFightType);
    }

    /**更新玩家数据 */
    public updatePlayerInfo(s2c: AOIMemberInfo_GuildFortress_S2C): void {
        GuildFortressBattleMgr.Ins.updatePlayerInfo(s2c);
    }

    /**更新格子数据 */
    public updateGridInfo(s2c: GridInfo_GuildFortress_S2C): void {
        GuildFortressBattleMgr.Ins.updateGridInfo(s2c);
    }

    /**战斗结束下推 */
    public onWarfieldActivityEndPPush(s2c: WarfieldActivityEndP_GuildFortress_S2C): void {
        this._warResult = s2c;
        UIMgr.Ins.open(GuildFortressResultView, UILayerType.View);
        this.dispatchEvent(GuildFortressModuleEventType.warResultPush);
    }

    /**公会被淘汰 */
    public onGuildDefeatedPPush(s2c: GuildDefeatedP_GuildFortress_S2C): void {
        GuildFortressBattleMgr.Ins.onGuildDefeatedPPush(s2c);
    }

    /**连杀数据下推 */
    public onContinueKillBroadcastPPush(s2c: ContinueKillBroadcastP_GuildFortress_S2C): void {
        GuildFortressBattleMgr.Ins.onContinueKillBroadcastPPush(s2c);
    }

    /**终结连杀数据下推 */
    public onShutdownBroadcastPPush(s2c: ShutdownBroadcastP_GuildFortress_S2C): void {
        GuildFortressBattleMgr.Ins.onShutdownBroadcastPPush(s2c);
    }

    /**更新当前报名公会列表 */
    private _updateRegisterGuildList(guilds: List<GuildBaseInfo_GameDef_S2C>, fightType: GuildFortressFightType): void {
        this._registerGuildListDic.setValue(fightType, guilds);
        this.dispatchEvent(GuildFortressModuleEventType.RegisterGuildListUpdate);
    }

    /**更新游戏状态 */
    private _updateGameStateInfo(stateInfos: List<StateInfo_GuildFortress_S2C>): void {
        if (!stateInfos?.length) return;

        // 匹配阶段时间（state 1），准备阶段时间（state 2），战斗阶段时间（state 3）
        let fightRoundInfo = stateInfos.filter((info) => info.state == EActivityState_GuildFortress_Enum.Fight).get(0);
        if (!fightRoundInfo) {
            this.logError('找不到战斗阶段时间数据');
            return;
        }
        let pendingRoundInfo = stateInfos.filter((info) => info.state == EActivityState_GuildFortress_Enum.Pending).get(0);
        if (!pendingRoundInfo) {
            this.log('找不到准备阶段时间数据，尝试依据战斗阶段时间生成');
            pendingRoundInfo = new StateInfo_GuildFortress_S2C();
            pendingRoundInfo.state = EActivityState_GuildFortress_Enum.Pending;
            pendingRoundInfo.startDt = fightRoundInfo.startDt;
            pendingRoundInfo.endDt = fightRoundInfo.startDt;
        }
        let matchRoundInfo = stateInfos.filter((info) => info.state == EActivityState_GuildFortress_Enum.Match).get(0);
        if (!matchRoundInfo) {
            this.logError('找不到匹配阶段时间数据，尝试依据准备阶段时间生成');
            matchRoundInfo = new StateInfo_GuildFortress_S2C();
            matchRoundInfo.state = EActivityState_GuildFortress_Enum.Match;
            matchRoundInfo.startDt = pendingRoundInfo.startDt;
            matchRoundInfo.endDt = pendingRoundInfo.startDt;
        }

        let newState = this._getGameState(matchRoundInfo, pendingRoundInfo, fightRoundInfo);
        let curState = this._gameStateInfo;
        if (curState.state != newState.state || curState.serverStartDt != newState.serverStartDt || curState.serverEndDt != newState.serverEndDt) {
            this._gameStateInfo.state = newState.state;
            this._gameStateInfo.serverStartDt = newState.serverStartDt;
            this._gameStateInfo.serverEndDt = newState.serverEndDt;
            this.dispatchEvent(GuildFortressModuleEventType.GameStateChange);
        }
    }

    private _getGameState(matchRoundInfo: StateInfo_GuildFortress_S2C, pendingRoundInfo: StateInfo_GuildFortress_S2C, fightRoundInfo: StateInfo_GuildFortress_S2C): GuildFortressGameState {
        let curServerTime = TimerManager.Ins.getServerTime();
        if (curServerTime < matchRoundInfo.startDt) {
            // 周一0点开始
            let date = new Date(GameMgr.Ins.changeLocalTime(matchRoundInfo.startDt) * 1000);
            date.setHours(0, 0, 0);
            let dayInWeek = date.getDay();
            let oneDay = 24 * 60 * 60 * 1000;
            date.setTime(date.getTime() - (dayInWeek - 1) * oneDay);
            let startDt = Math.floor(date.getTime() / 1000);
            return { state: GuildFortressState.Close, serverStartDt: startDt, serverEndDt: matchRoundInfo.startDt };
        } else if (curServerTime > fightRoundInfo.endDt) {
            // 周日24点结束
            let date = new Date(GameMgr.Ins.changeLocalTime(fightRoundInfo.endDt) * 1000);
            date.setHours(0, 0, 0);
            let dayInWeek = date.getDay();
            let oneDay = 24 * 60 * 60 * 1000;
            date.setTime(date.getTime() + (7 - dayInWeek) * oneDay);
            let endDt = Math.floor(date.getTime() / 1000);
            return { state: GuildFortressState.FightEnd, serverStartDt: fightRoundInfo.endDt, serverEndDt: endDt };
        } else {
            let checkIn = (info: StateInfo_GuildFortress_S2C) => {
                return curServerTime >= info.startDt && curServerTime < info.endDt;
            }
            if (checkIn(matchRoundInfo)) {
                return { state: GuildFortressState.Register, serverStartDt: matchRoundInfo.startDt, serverEndDt: matchRoundInfo.endDt };
            } else if (checkIn(pendingRoundInfo)) {
                let clientMatchEndDt = pendingRoundInfo.startDt + this.warMatchTime;
                if (curServerTime < clientMatchEndDt) {
                    return { state: GuildFortressState.WaitMatch, serverStartDt: pendingRoundInfo.startDt, serverEndDt: clientMatchEndDt };
                } else {
                    let watchFightStartDt = pendingRoundInfo.endDt - this.watchFightTime;
                    if (curServerTime < watchFightStartDt) {
                        return { state: GuildFortressState.MatchWatch, serverStartDt: clientMatchEndDt, serverEndDt: watchFightStartDt };
                    } else {
                        return { state: GuildFortressState.FightWatch, serverStartDt: watchFightStartDt, serverEndDt: pendingRoundInfo.endDt };
                    }
                }
            } else if (checkIn(fightRoundInfo)) {
                let fightProtectEndDt = fightRoundInfo.startDt + this.homeProtectTime;
                if (curServerTime < fightProtectEndDt) {
                    return { state: GuildFortressState.FightProtect, serverStartDt: fightRoundInfo.startDt, serverEndDt: fightProtectEndDt };
                } else {
                    return { state: GuildFortressState.FightNormal, serverStartDt: fightProtectEndDt, serverEndDt: fightRoundInfo.endDt };
                }
            } else {
                // 错误数据
                this.logError('获取不到正确的玩法状态');
                return { state: GuildFortressState.Close, serverStartDt: 0, serverEndDt: 0 };
            }
        }
    }

    /**检查是否满足报名条件 */
    public checkRegisterCondition(): boolean {
        if (!GuildModule.Ins.isJoinGuild()) return false;

        let guildMemberNum = GuildModule.Ins.memberList.length;
        let needMember = GuildFortressModule.Ins.registerMemberNeed;
        if (guildMemberNum < needMember) return false;

        let guildFightCap = GuildModule.Ins.playerGuildDetail?.guild?.fightCap ?? 0;
        let needFight = GuildFortressModule.Ins.registerFightNeed;
        if (guildFightCap < needFight) return false;

        let guildSignNum = GuildModule.Ins.playerGuildDetail?.weekDevotes ?? 0;
        let needSign = GuildFortressModule.Ins.registerSignNeed;
        if (guildSignNum < needSign) return false;

        return true;
    }

    /**获取排行榜配置数据，这里仅针对游戏内排行榜 */
    public getGuildFortressRankConfig(): (RankAndRewardConfig | RankRewardConfig)[] {
        let config: (RankAndRewardConfig | RankRewardConfig)[] = [];
        let guildRank: RankingType_Ranking_Enum;
        let personalRank: RankingType_Ranking_Enum;
        if (this.warFieldId == 1) {
            if (this.curFightType == GuildFortressFightType.Month) {
                guildRank = RankingType_Ranking_Enum.RankingTypeGuildFortressMonthGuild;
                personalRank = RankingType_Ranking_Enum.RankingTypeGuildFortressMonthPersonal;
            } else {
                guildRank = RankingType_Ranking_Enum.RankingTypeGuildFortressGuild;
                personalRank = RankingType_Ranking_Enum.RankingTypeGuildFortressPersonal;
            }
        } else {
            guildRank = RankingType_Ranking_Enum.RankingTypeGuildFortressGuild2;
            personalRank = RankingType_Ranking_Enum.RankingTypeGuildFortressPersonal2;
        }
        // 蝶屋排行
        config.push({
            viewType: CommonRankAndRewardPanelViewType.RANK,
            rankType: guildRank,
            titleStr: "蝶屋排行",
            tabTxt: "蝶屋排行",
            viewClass: GuildFortressRankView,
        })
        // 个人排行
        config.push({
            viewType: CommonRankAndRewardPanelViewType.RANK,
            rankType: personalRank,
            titleStr: "个人排行",
            tabTxt: "个人排行",
            viewClass: GuildFortressRankView,
        })
        // 蝶屋奖励
        config.push({
            viewType: CommonRankAndRewardPanelViewType.REWARD,
            rankType: guildRank,
            titleStr: "蝶屋奖励",
            tabTxt: "蝶屋结算",
            
            getCustomRank: (rankType, rankSubType, doneCb) => {
                this.getGuildFortessRankData(0, rankType, 0, (s2c) => {
                    let selfRank = s2c?.myRanks?.rank ?? 0;
                    doneCb({ selfRank: { rank: selfRank } });
                });
            }
        })
        // 个人奖励
        config.push({
            viewType: CommonRankAndRewardPanelViewType.REWARD,
            rankType: personalRank,
            titleStr: "个人奖励",
            tabTxt: "个人结算",
            
            getCustomRank: (rankType, rankSubType, doneCb) => {
                this.getGuildFortessRankData(0, rankType, 0, (s2c) => {
                    let selfRank = s2c?.myRanks?.rank ?? 0;
                    doneCb({ selfRank: { rank: selfRank } });
                });
            }
        })
        return config;
    }

    /**获取排行榜奖励 */
    public getRankReward(type: RankingType_Ranking_Enum): RankShowRewardDataInfo[] {
        let ret: RankShowRewardDataInfo[] = [];
        let rankRewards = RankingRewardLO.store.getValues();
		let config = rankRewards.filter((e) => {
			return e.type == type;
		});
        config.SortBy(SortType.Upper, 'rankUpper');
		config.forEach((item, index) => {
            let data: RankShowRewardDataInfo = {
				targetDesc: item.rankUpper == item.rankLower ? `${item.rankUpper}` : `${item.rankUpper}-${item.rankLower}`,
				rewards: this._getRewardByString(item.rewards),
				isReceive: false,
			};
            ret.push(data);
		});
        return ret;
    }

    private _getRewardByString(rewardsStr: string): { type: number; code: number; num: number }[] {
        let rewards: { type: number; code: number; num: number }[] = [];
		(JSON.parse(rewardsStr) as number [][])?.forEach((e) => {
			rewards.push({
				type: e[0],
				code: e[1],
				num: e[2],
			});
		})
        return rewards;
	}

    public checkRegisterPermission(): boolean {
        let position = GuildModule.Ins.playerGuild.position;
        let canRegister = position == EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident || position == EGuildPositionType_Guild_Enum.EGuildPositionTypePresident;
        return canRegister;
    }

    private _checkRegisterRed(): boolean {
        if (!GuildFortressUtil.isUnlock()) return false;

        if (GuildModule.Ins.isJoinGuild()) {
            let passState = [
                GuildFortressState.Register,
            ]
            if (passState.includes(this._gameStateInfo.state)) {
                if (!this.isGuildRegister && this.checkRegisterCondition()) {
                    return this.checkRegisterPermission();
                }
            }
        }

        return false;
    }

    private _checkPlayerFormationRed(): boolean {
        if (!GuildFortressUtil.isUnlock()) return false;

        if (GuildModule.Ins.isJoinGuild() && this.warFieldId) {
            let passState = [
                GuildFortressState.FightProtect,
                GuildFortressState.FightNormal,
            ]
            if (passState.includes(this._gameStateInfo.state)) {
                let myInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
                if (myInfo?.curState == GuildFortressBattlePlayerState.Init) {
                    return true;
                }
            }
        }

        return false;
    }
}