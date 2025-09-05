/*
 * @Author: yg
 * @Date: 2022/10/18
 * @Description: 跨服竞技场模块
 */

import { ConstLO } from "../../config/ConstLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum, ServerArenaType_Common_Enum } from "../../proxy/proto/CommonProto";
import { SChalInfo_ServerArena_S2C, SServerArenaInfo_ServerArena_S2C } from "../../proxy/proto/ServerArenaProto";
import { ServerArenaProxy } from "../../proxy/proxy/ServerArenaProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleResultView } from "../battle/view/BattleResultView";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { CommonModule } from "../common/CommonModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { ISeasonArenaMainViewData, SeasonArenaMainView, SeasonArenaSubViewType } from "../season_arena/SeasonArenaMainView";
import { SeasonBattleExtInfo } from "../season_arena/types/SeasonBattleExtInfo";
import { ServerArenaModuleEventType } from "./types/ServerArenaModuleEventType";


@RefClass
@MVCRegister
export class ServerArenaModule extends BaseModule<ServerArenaModuleEventType> {
    private static _instance: ServerArenaModule;
    public static get Ins(): ServerArenaModule {
        if (!ServerArenaModule._instance) {
            ServerArenaModule._instance = new ServerArenaModule();
        }
        return ServerArenaModule._instance;
    }

    /**基础数据 */
    private _serverArenaInfo: SServerArenaInfo_ServerArena_S2C;
    public get serverArenaInfo(): SServerArenaInfo_ServerArena_S2C | undefined {
        return this._serverArenaInfo;
    }

    /**是否参赛 */
    private _inWar: boolean;
    public get inWar(): boolean {
        return this._inWar;
    }
    public set inWar(value: boolean) {
        if (value !== this._inWar) {
            this._inWar = value;
            NoticeMgr.Ins.updateNotice(NoticeType.ServerArena);
            this.dispatchEvent(ServerArenaModuleEventType.inWarStateUpdate);
        }
    }

    /**赛区类型 */
    private _warType: ServerArenaType_Common_Enum;
    public get warType(): ServerArenaType_Common_Enum {
        return this._warType;
    }
    public set warType(value: ServerArenaType_Common_Enum) {
        if (value !== this._warType) {
            this._warType = value;
            this.dispatchEvent(ServerArenaModuleEventType.warTypeUpdate);
        }
    }

    /**挑战列表 */
    private _chalList: List<SChalInfo_ServerArena_S2C>;
    public get chalList(): List<SChalInfo_ServerArena_S2C> {
        if (!this._chalList) {
            this._chalList = new List<SChalInfo_ServerArena_S2C>();
        }
        return this._chalList;
    }

    /**战斗额外信息 */
    private _extInfo: SeasonBattleExtInfo;
    public get extInfo(): SeasonBattleExtInfo | undefined {
        return this._extInfo;
    }

    /**跳过战斗 */
    private _isSkipBattle: boolean = false;
    public get isSkipBattle(): boolean {
        return this._isSkipBattle;
    }
    public set isSkipBattle(value: boolean) {
        if (this._isSkipBattle != value) {
            this._isSkipBattle = value;
            this.dispatchEvent(ServerArenaModuleEventType.skipBattleUpdate);
        }
    }

    /**旧版挑战消耗道具 */
    private _challengeCostLoader: IEntityDataLoader;
    public get challengeCostLoader(): IEntityDataLoader | undefined {
        if (!this._challengeCostLoader) {
            let ServerArenaChallengeCosts: Array<Array<number>> = JSON.parse(ConstLO.get("ServerArenaChallengeCosts").constValue);
            this._challengeCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(ServerArenaChallengeCosts[0][0], ServerArenaChallengeCosts[0][1]);
        }
        return this._challengeCostLoader;
    }

    /**每日免费挑战次数 */
    private _dailyFreeChallengeCount: number;
    public get dailyFreeChallengeCount(): number | undefined {
        if (!this._dailyFreeChallengeCount) {
            this._dailyFreeChallengeCount = +ConstLO.get("ServerArenaDailyChallengeCount").constValue || 1;
        }
        return this._dailyFreeChallengeCount;
    }

    /**每日最大可购买挑战次数 */
    private _dailyMaxBuyChallengeCount: number;
    public get dailyMaxBuyChallengeCount(): number | undefined {
        if (!this._dailyMaxBuyChallengeCount) {
            this._dailyMaxBuyChallengeCount = +ConstLO.get("ServerArenaMaxDailyBuyCount")?.constValue || 10;
        }
        return this._dailyMaxBuyChallengeCount;
    }

    /**拉取数据时间 */
    private _getNewDataTime: number;
    private get getNewDataTime(): number {
        if (!this._getNewDataTime) {
            let timeCfg = EntranceTimeLO.get(MODULE_Common_Enum.ServerArena);
            let serverArenaTimeCfg: number[][][] = JSON.parse(timeCfg?.timeConfig);
            // 后端也是定死去拿第一个配置的
            let targetDay = 1;
            let targetHour = serverArenaTimeCfg ? serverArenaTimeCfg[0][0][0] : 1;
            let targetMinute = serverArenaTimeCfg ? serverArenaTimeCfg[0][0][1] : 0;
            let targetSecond = serverArenaTimeCfg ? serverArenaTimeCfg[0][0][2] : 0;
            let serverTime = TimerManager.Ins.getServerTime(false) * 1000;
            let tempDate = new Date(serverTime);
            let today = tempDate.getDay();
            today = today == 0 ? 7 : today;
            tempDate.setHours((targetHour || 0) - (today - targetDay) * 24, targetMinute || 0, targetSecond || 0);
            if (tempDate.getTime() <= serverTime) {
                // 下一周期开启时间
                tempDate.setHours((targetHour || 0) + 7 * 24);
            }
            this._getNewDataTime = Math.floor(tempDate.getTime() / 1000);
        }
        return this._getNewDataTime;
    }

    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;
    /**计时器，服务器不太好推送数据，这里客户端自己拉取 */
    private _timer: number;

    public constructor() {
        super();
    }

    private _clear(): void {
        this._requiredModuleData = false;
        this._serverArenaInfo = undefined;
        this._chalList = undefined;
        this._extInfo = undefined;
        this._challengeCostLoader = undefined;
    }

    private _clearTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
        }
    }

    private _getModuleData(refreshChallengeList = true): void {
        if (!this._requiredModuleData) {
            let openInfo = UnlockMgr.Ins.getOpenInfo(MODULE_Common_Enum.ServerArena);
            if (openInfo.allow && openInfo.isOpen) {
                ServerArenaProxy.Ins.GetServerArenaInfoRequest([{ refreshChallengeList: refreshChallengeList }]);
            }
            this._requiredModuleData = true;
        }
    }

    public onEnterGame(): void {
        this._getModuleData();

        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ServerArena, this._jumpToServerArenaView);

        //战斗相关
        let newBattleConfig = new BattleModuleConfig();
        newBattleConfig.jumpFun = this._jumpToServerArenaView.bind(this);
        newBattleConfig.name = i18n("跨服竞技场");
        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeServerArena, newBattleConfig);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeServerArena, this._battleStar, this);

        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        NoticeMgr.Ins.setChildType(NoticeType.ArenaMain, [NoticeType.ServerArena]);
        NoticeMgr.Ins.registerCB(NoticeType.ServerArena, this._checkServerArenaRed, this, MODULE_Common_Enum.ServerArena);

        this._clearTimer();
        this._timer = TimeMgr.Ins.callInterval(1, this._onTimeUpdate.bind(this));
    }

    public onExitGame(): void {
        this._clear();

        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.ServerArena, this._jumpToServerArenaView);

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeServerArena);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeServerArena, this._battleStar, this);

        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        NoticeMgr.Ins.removeCB(NoticeType.ServerArena);

        this._clearTimer();
    }

    public onLoad(): void {

    }

    public onUpdateData(): void {
        this._requiredModuleData = false;
        this._getModuleData(false);
    }

    private _onTimeUpdate(): void {
        let serverTime = TimerManager.Ins.getServerTime();
        // 客户端和服务端时间有误差，这里延迟两秒再拉数据
        if (serverTime > (this.getNewDataTime + 1)) {
            this._requiredModuleData = false;
            this._getModuleData();
            this._getNewDataTime = undefined;
        }
    }

    public updateServerArenaInfo(info: SServerArenaInfo_ServerArena_S2C): void {
        this._serverArenaInfo = info;
        NoticeMgr.Ins.updateNotice(NoticeType.ServerArena);
        this.dispatchEvent(ServerArenaModuleEventType.serverInfoUpdate);
    }

    public updateChalList(chalList: List<SChalInfo_ServerArena_S2C>, isFull = true): void {
        if (isFull) {
            this._chalList = chalList;
        } else {
            this._chalList.addRange(chalList);
        }
        this.dispatchEvent(ServerArenaModuleEventType.chalListUpdate);
    }

    public updateExtInfo(extInfo: SeasonBattleExtInfo): void {
        this._extInfo = extInfo;

        if (this._isSkipBattle && BattleModule.Ins.getBattleByUUID(this._extInfo.battleUuid)) {
            UIMgr.Ins.open(BattleResultView, UILayerType.View, { uuid: this._extInfo.battleUuid });
        }
        this.dispatchEvent(ServerArenaModuleEventType.extInfoUpdate);
    }

    private _battleStar(target: BattleMgr, args: any[]) {
        if (!this._isSkipBattle) {
            BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeServerArena);
        }
    }

    private _jumpToServerArenaView(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);
        let param: ISeasonArenaMainViewData = {
            subViewType: SeasonArenaSubViewType.ServerArena
        }
        UIMgr.Ins.open(SeasonArenaMainView, UILayerType.FullScreen, param);
    }

    private _checkServerArenaRed(): boolean {
        if (!this._serverArenaInfo) return false;
        if (!this.inWar) return false;

        if (this._serverArenaInfo.dailyCount > 0) {
            return true;
        }

        return false;
    }
}