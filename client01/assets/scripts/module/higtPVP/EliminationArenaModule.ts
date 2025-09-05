import { ConstLO } from "../../config/ConstLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { BattlePlayBack_Battle_C2S, EBattleResult_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEliminationArenaStage_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { RoundBattleInfo2_EliminationArena_S2C, GetEliminationArenaInfoR_EliminationArena_S2C, GetBattleList_EliminationArena_C2S, GetBattleListR_EliminationArena_S2C, GetBattleScheduleListR_EliminationArena_S2C, BattleRecord_EliminationArena_S2C, TeamBattleRecord_EliminationArena_S2C, GetBetInfoR_EliminationArena_S2C, EliminationArenaBetR_EliminationArena_S2C, GetRanksR_EliminationArena_S2C, GetHistoryTopDataR_EliminationArena_S2C, EliminationArenaThumbsUpR_EliminationArena_S2C, GetServerArenaHistoryRanksR_EliminationArena_S2C, EliminationArenaBet_EliminationArena_C2S, GetRedPacketDataR_EliminationArena_S2C, ReceiveRedPacket_EliminationArena_C2S, ThumbsUpRecords_EliminationArena_S2C, TeamHeroList_EliminationArena_S2C, HiddenTeamR_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { BattleProxy } from "../../proxy/proxy/BattleProxy";
import { EliminationArenaProxy } from "../../proxy/proxy/EliminationArenaProxy";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { HighPVPPopView } from "./HighPVPPopView";
import { EliminationArenaEventType, HighPVPBattleData, HighPVPRankData, HighPVPScheduleData, HighPVPTimeFlow } from "./comp/EliminationArenaEventType";
import { HighPVPBattleListItemCompData } from "./comp/HighPVPBattleListItemComp";



@MVCRegister
export class EliminationArenaModule extends BaseModule<EliminationArenaEventType> {
    private static m_Ins: EliminationArenaModule;
    public static get Ins(): EliminationArenaModule {
        if (!this.m_Ins) {
            this.m_Ins = new EliminationArenaModule();
        }
        return this.m_Ins;
    }

    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    /**战斗信息字典  战斗类型---玩家id---战斗数据 */
    private _battleInfoDic: Dictionary<number, Dictionary<number, HighPVPBattleData>> = new Dictionary<number, Dictionary<number, HighPVPBattleData>>()

    /**排行榜信息，1-8是小组赛，9是淘汰赛 */
    private _rankInfoDic: Dictionary<number, HighPVPRankData> = new Dictionary<number, HighPVPRankData>()

    /**历史前3信息 */
    private _top3Info: GetHistoryTopDataR_EliminationArena_S2C = undefined
    get top3Info() {
        return this._top3Info
    }

    private _top3InfoDt: number = 0

    /**武神大会赛程信息 */
    private _pvpSchduleData: HighPVPScheduleData = undefined

    /**武神基本信息 */
    private _highPVPInfo: GetEliminationArenaInfoR_EliminationArena_S2C = undefined
    /**战斗回放信息 */
    private _highPVPBattleReplayInfo: TeamBattleRecord_EliminationArena_S2C = undefined

    /**竞技场排行榜信息 */
    private _serverRankInfo: GetServerArenaHistoryRanksR_EliminationArena_S2C = undefined

    /**红包信息 */
    private _pvpRedBagInfo: GetRedPacketDataR_EliminationArena_S2C = undefined

    /**竞猜信息 */
    private _pvpGuessInfo: GetBetInfoR_EliminationArena_S2C = undefined

    /**总定时器，每天晚上18点拉红包数据，每天晚上21点拉取总数据，周一早上6点拉数据 */
    private _timerMian: NodeJS.Timeout = undefined;

    /**自己队伍的隐藏 */
    private _teamHideList: List<number> = new List<number>()

    get pvpRedBagInfo() {
        return this._pvpRedBagInfo
    }




    onLoad(): void { }

    onEnterGame() {
        this._isPop = false
        this._useOnEnterGame()
    }
    private _clearInfo() {
        this._requiredModuleData = false;
        this._battleInfoDic.clear()
        this._highPVPInfo = undefined
        this._highPVPBattleReplayInfo = undefined

        this._pvpSchduleData = undefined
        this._rankInfoDic.clear()
        this._top3Info = undefined
        this._top3InfoDt = 0
        this._serverRankInfo = undefined

        this._pvpRedBagInfo = undefined
        this._pvpGuessInfo = undefined
        this._stopMainTimer();
        this._teamHideList.clear();
    }


    onUpdateData(): void {
        this._useOnEnterGame()
    }

    private _useOnEnterGame() {
        this._clearInfo()
        this.challageInfo();
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challageInfo, this);
        this._requestRedBagData()

        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.EliminationArena, false).allow) {
            EliminationArenaProxy.Ins.GetHistoryTopDataRequest();
        }
        NoticeMgr.Ins.setChildType(NoticeType.PVPEntranceRed, [NoticeType.PVPHisAddRed, NoticeType.PVPGuessRed])
        NoticeMgr.Ins.registerCB(NoticeType.PVPHisAddRed, this._pvpHisAddFun, this)
        NoticeMgr.Ins.registerCB(NoticeType.PVPGuessRed, this._pvpGuessRedFun, this)
        this._setHighMainTimer()
    }


    onExitGame(): void {
        this._clearInfo()
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challageInfo, this);
        NoticeMgr.Ins.removeCB(NoticeType.PVPHisAddRed)
        NoticeMgr.Ins.removeCB(NoticeType.PVPGuessRed)

    }

    private _stopMainTimer() {
        if (this._timerMian) {
            clearTimeout(this._timerMian);
            this._timerMian = undefined
        }
    }


    /**总定时器 */
    private _setHighMainTimer() {
        this._stopMainTimer();
        let curTime = TimerManager.Ins.getServerTime(false);
        //早6
        let time1 = (new Date(new Date(curTime * 1000).setHours(6, 0, 0)).getTime()) / 1000
        //晚18
        let time2 = time1 + (12 * 60 * 60);
        //晚21
        let time3 = time2 + (3 * 60 * 60);

        let passTime = undefined

        let isOpen = this.checkPVPIsOpen();

        let isRedBag = false

        if (curTime <= time1 && isOpen) {
            passTime = time1 - curTime;
        }
        else if (curTime <= time2) {
            let curStage = this.getPVPCurStage();
            if (curStage && curStage >= EEliminationArenaStage_Common_Enum.Elimination16) {
                passTime = time2 - curTime;
                isRedBag = true
            }
        }
        else if (curTime <= time3 && isOpen) {
            passTime = time3 - curTime;
        }

        if (passTime) {
            this._timerMian = setTimeout(() => {
                this._stopMainTimer()
                if (isRedBag) {
                    this._requestRedBagData()
                    this._setHighMainTimer()
                }
                else {
                    this._useOnEnterGame()
                }
            }, (passTime + 5) * 1000)
        }
    }


    /**拉取红包数据 */
    private _requestRedBagData() {
        let curStage = this.getPVPCurStage()
        if (curStage && curStage >= EEliminationArenaStage_Common_Enum.Elimination16) {
            EliminationArenaProxy.Ins.GetRedPacketDataRequest()
        }
    }


    private _isPop: boolean = false

    //拿不到数据？？？？？？
    private _openPopView() {
        if (this._isPop) return
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ServerArena, false).allow || !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SeasonArena, false).allow) {
            return
        }

        //审核服配置 最强鬼杀弹窗
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
			return
		}

        let openTips = UserCacheMgr.Ins.getTodayData('HighPVPPopView2')
        //@ts-ignore
        if ((!openTips || !openTips.isChecked) && this.checkPVPIsOpen()) {
            //弹出界面
            this._isPop = true
            UIMgr.Ins.open(HighPVPPopView, UILayerType.View)
        }
    }

    /**是否有可领取的红包 */
    public isHavePVPRedBag(): number {
        if (this._pvpRedBagInfo && this._pvpRedBagInfo.playerIds && this._pvpRedBagInfo.playerIds.length > 0) {
            //下午6点到晚上9点一定不显示
            let curTime = TimerManager.Ins.getServerTime(false);
            let date1 = (new Date(new Date(curTime * 1000).setHours(18, 0, 0)).getTime()) / 1000;
            let data2 = date1 + (3 * 60 * 60)
            if (curTime > date1 && curTime < data2) {
                return undefined
            }

            let leftTime = curTime - date1
            if (leftTime < 0) {
                leftTime += (24 * 60 * 60)
            }
            return leftTime
        }
        return undefined
    }


    /**竞猜红点 */
    private _pvpGuessRedFun(): boolean {
        if (this._pvpGuessInfo && this._pvpGuessInfo.playerInfo) {
            if (this._pvpGuessInfo.playerInfo.betPlayerId) {
                let dic = this._pvpGuessInfo.playerInfo.betPlayerId
                for (let i = 0; i < dic.length; i++) {
                    if (dic.getValueByIndex(i) > 0) {
                        return false
                    }
                }
                return true
            }
        }
        else {
            return false
        }
    }

    /**点赞红点 */
    private _pvpHisAddFun(): boolean {
        if (this._top3Info && this._top3Info.historyTopData && this._top3Info.historyTopData.length > 0) {
            let myAddRecord = this._highPVPInfo?.thumbsUpRecords
            let allNum = 0
            if (myAddRecord && myAddRecord.length > 0) {
                for (let i = 0; i < myAddRecord.length; i++) {
                    let value = myAddRecord.get(i);
                    allNum += (value.thumbsUpRecord.length ?? 0)
                }
            }


            return allNum < 3

        }
        return false
    }


    //隐藏队伍请求
    public hideTeamRequest(teamId: number) {

        //存在就移除掉，不存在就加入
        if (this._teamHideList.contains(teamId)) {
            this._teamHideList.remove(teamId)
        }
        else {
            if (this._teamHideList.length >= 2) {
                PopMgr.Ins.show('已有两支队伍隐藏布阵')
                // this.dispatchEvent(EliminationArenaEventType.hideTeam);
                return
            }


            this._teamHideList.push(teamId)
        }
        EliminationArenaProxy.Ins.HiddenTeamRequest({ teamIds: this._teamHideList })


    }

    //隐藏队伍返回
    public hideTeamBack(s2c: HiddenTeamR_EliminationArena_S2C) {
        this._teamHideList.clear();
        if (s2c?.teamIds && s2c.teamIds.length > 0) {
            this._teamHideList = s2c.teamIds
        }
        this.dispatchEvent(EliminationArenaEventType.hideTeam)
    }

    //该队伍是否隐藏
    public isHideTeam(id: number): boolean {
        if (this._teamHideList && this._teamHideList.length > 0) {
            return this._teamHideList.contains(id)
        }
        return false
    }



    private challageInfo() {
        if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.EliminationArena, false).allow) {
            EliminationArenaProxy.Ins.GetEliminationArenaInfoRequest()
            this._requiredModuleData = true;

        }
    }

    /**全服红包信息返回 */
    public redPacketDataBack(s2c: GetRedPacketDataR_EliminationArena_S2C) {
        this._pvpRedBagInfo = s2c;
        this.dispatchEvent(EliminationArenaEventType.redBagInfoUpdate)
    }

    /**领取红包 */
    public receiveRedPacketRequest(s2c: ReceiveRedPacket_EliminationArena_C2S) {
        EliminationArenaProxy.Ins.ReceiveRedPacketRequest(s2c, [s2c.playerId])
    }

    /*领取红包数据返回 */
    public receiveRedPackBack(args) {
        if (args && args[0]) {
            let removeId = args[0];
            if (this._pvpRedBagInfo && this._pvpRedBagInfo.playerIds) {
                this._pvpRedBagInfo.playerIds.remove(removeId)
            }
            this.dispatchEvent(EliminationArenaEventType.redBagInfoUpdate)
        }
    }



    //请求战斗回放
    public requestBattleReplay(data: TeamBattleRecord_EliminationArena_S2C) {
        this._highPVPBattleReplayInfo = data
        let c2s: BattlePlayBack_Battle_C2S = new BattlePlayBack_Battle_C2S();
        c2s.uuids = new List<string>().add(data.battleUuid);
        BattleProxy.Ins.BattlePlayBackRequest(c2s, []);
    }


    public getBattleReplayInfo(): TeamBattleRecord_EliminationArena_S2C {
        return this._highPVPBattleReplayInfo
    }

    /**拿到自己所在小组 */
    public getSelfGroup() {
        return this._highPVPInfo.groupId
    }

    //登录基本信息返回
    public highPVPInfoBack(info: GetEliminationArenaInfoR_EliminationArena_S2C) {
        if (info) {
            this._highPVPInfo = {
                stage: info.stage,
                selfStage: info.selfStage,
                groupId: info.groupId,
                score: info.score,
                thumbsUpRecords: new List<ThumbsUpRecords_EliminationArena_S2C>(),
                season: info.season,
                teamIds: info?.teamIds
            }
            if (info?.teamIds) {
                this._teamHideList = info.teamIds
            }

            if (info?.thumbsUpRecords) {
                this._highPVPInfo.thumbsUpRecords = info.thumbsUpRecords
            }
            this._setHighMainTimer()
            NoticeMgr.Ins.updateNotice(NoticeType.PVPHisAddRed)
            this.dispatchEvent(EliminationArenaEventType.DataUpdate)
            this._openPopView()
        }
    }



    /**
     * 
     * @param playerId 玩家id
     * @param stage 当前阶段。淘汰赛，小组赛
     * @param force 强制调用
     */
    public getPlayerBattleList(playerId: number, stage: number, force?: boolean) {
        let info = this._battleInfoDic.getValue(stage)
        if (info && !force) {
            let cData = info.getValue(playerId)
            if (cData) {
                if (!this._isNeedRequestBattleList(stage, cData.dt, playerId)) {
                    //this.dispatchEvent(EliminationArenaEventType.GetBattleList, cData)
                    return cData
                }
            }
        }

        let proData: GetBattleList_EliminationArena_C2S = {
            playerId: playerId,
            stage: stage
        }
        EliminationArenaProxy.Ins.GetBattleListRequest(proData, [proData])
    }

    //服务器返回战斗列表数据
    public getBattleListR(s2c: GetBattleListR_EliminationArena_S2C, args: any[]) {
        let dataList: HighPVPBattleData = undefined
        if (s2c && s2c.roundBattleInfos) {
            let c: GetBattleList_EliminationArena_C2S = args[0]
            let stage = c.stage
            let playerId = c.playerId
            let info = this._battleInfoDic.getValue(stage)
            if (!info) {
                info = new Dictionary<number, HighPVPBattleData>()
            }
            let curTime = TimerManager.Ins.getServerTime(false)
            let saveData: HighPVPBattleData = {
                dt: curTime,
                battleInfo: s2c
            }
            info.setValue(playerId, saveData);
            this._battleInfoDic.setValue(stage, info)
            dataList = saveData
        }
        this.dispatchEvent(EliminationArenaEventType.GetBattleList, dataList)
    }

    /**处理战斗信息--将战斗数据变成列表显示--自动隐藏时间戳超过10分钟的战斗（因为只能看见本场的下一场）----未排序 */
    public dealBattleInfo(info: GetBattleListR_EliminationArena_S2C, myPlayerId: number): HighPVPBattleListItemCompData[] {
        //小组赛的话，info.roundBattleInfos里面只有一个数据,   淘汰赛会分为64.32、、、等组数据给我
        let dataList: HighPVPBattleListItemCompData[] = []
        if (info.roundBattleInfos && info.roundBattleInfos.length > 0) {
            let records = info.roundBattleInfos.get(0).records

            if (records && records.length > 0) {
                let curTime = TimerManager.Ins.getServerTime(false)
                let playerInfoDic = new Dictionary<number, BaseInfo_GameDef_S2C>()
                info.baseInfos.forEach((playerInfo) => {
                    playerInfoDic.setValue(playerInfo.playerId, playerInfo)
                })


                info.roundBattleInfos.forEach((value) => {
                    let stage = value.stage
                    value?.records?.forEach((battleInfo) => {
                        let leftId = battleInfo.challenger
                        let rightId = battleInfo.beChallenger
                        let battleDt = battleInfo.battleDt
                        if (battleInfo.round && battleInfo.round != 1 && battleDt - curTime > (60 * 10)) {
                            return
                        }
                        let useResult = this.checkResult2(battleInfo.teamBattleRecords);
                        let teamLheroList = battleInfo.teamHeroList.clone();

                        let teamBattleRecords = battleInfo?.teamBattleRecords?.clone();

                        if (battleInfo.challenger != myPlayerId) {
                            //位置不对，交换胜负，交换玩家id，交换阵容,交换隐藏
                            leftId = battleInfo.beChallenger;
                            rightId = battleInfo.challenger
                            if (useResult) useResult = 3 - useResult;
                            let useList = new List<TeamHeroList_EliminationArena_S2C>()
                            teamLheroList.forEach((useOneTeamInfo) => {
                                let c: TeamHeroList_EliminationArena_S2C = {
                                    beChallengerTeam: useOneTeamInfo.challengerTeam,
                                    challengerTeam: useOneTeamInfo.beChallengerTeam,
                                    teamId: useOneTeamInfo.teamId,
                                    challengerHidden: useOneTeamInfo.beChallengerHidden,
                                    beChallengerHidden: useOneTeamInfo.challengerHidden
                                }
                                useList.push(c)
                            })
                            teamLheroList = useList;

                            if (teamBattleRecords) {
                                //战报里面也交换；
                                let newTeamBattleRecords = new List<TeamBattleRecord_EliminationArena_S2C>();
                                teamBattleRecords.forEach((value) => {
                                    let c: TeamBattleRecord_EliminationArena_S2C = {
                                        battleUuid: value.battleUuid,
                                        teamId: value.teamId,
                                        result: (3 - value.result),
                                        beChallengerHurt: value.challengerHurt,
                                        challengerHurt: value.beChallengerHurt
                                    }
                                    newTeamBattleRecords.push(c);
                                })
                                teamBattleRecords = newTeamBattleRecords;
                            }

                        }

                        let useData: HighPVPBattleListItemCompData = {
                            leftPlayer: playerInfoDic.getValue(leftId),
                            rightPlayer: playerInfoDic.getValue(rightId),
                            battleDt: battleInfo.battleDt,
                            round: battleInfo.round,
                            teamBattleRecords: teamBattleRecords,
                            stage: stage,
                            teamHeroList: teamLheroList,
                            leftRank: info.playerRankMap.getValue(leftId),
                            rightRank: info.playerRankMap.getValue(rightId),
                            battleResult: useResult
                        }
                        dataList.push(useData)
                    })
                })
            }

        }
        return dataList
    }


    /**只看胜负，不管时间 */
    public checkResult2(data: List<TeamBattleRecord_EliminationArena_S2C>) {
        if (data && data.length > 0) {
            let win = 0
            data.forEach((value) => {
                if (value.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                    win++
                }
                else if (value.result == EBattleResult_Battle_Enum.EBattleResultLose) {
                    win--
                }
            })
            return win > 0 ? EBattleResult_Battle_Enum.EBattleResultWin : EBattleResult_Battle_Enum.EBattleResultLose
        }
        return undefined

    }



    /**获取赛程安排(淘汰赛) */
    public getPVPScheduleInfo() {
        let isNeedRequestData = this.isNeedRequestScheduleInfo()
        if (isNeedRequestData) {
            EliminationArenaProxy.Ins.GetBattleScheduleListRequest()
        }
        else {
            this.dispatchEvent(EliminationArenaEventType.GetScheduleinfo)
        }
    }

    /**拿到赛程信息 */
    public scheduleInfo(): List<RoundBattleInfo2_EliminationArena_S2C> {
        if (this._pvpSchduleData.scheduleInfo) {
            return this._pvpSchduleData.scheduleInfo
        }
    }

    /**拿到赛程信息里面的玩家信息 */
    public getSchedulePlayerInfoById(id: number): BaseInfo_GameDef_S2C {
        if (this._pvpSchduleData.schedulePlayerDic) {
            return this._pvpSchduleData.schedulePlayerDic.getValue(id)
        }
    }


    /**服务器返回赛程 */
    public scheduleDataBack(s2c: GetBattleScheduleListR_EliminationArena_S2C) {
        if (s2c && s2c.battleScheduleInfos && s2c.battleScheduleInfos.length > 0) {
            let curTime = TimerManager.Ins.getServerTime(false);
            let data = s2c.battleScheduleInfos.get(0);
            let cData: HighPVPScheduleData = {
                dt: curTime,
                scheduleInfo: data.roundBattleInfos,
                schedulePlayerDic: new Dictionary<number, BaseInfo_GameDef_S2C>()
            }
            s2c.baseInfos?.forEach((value) => {
                cData.schedulePlayerDic.setValue(value.playerId, value)
            })
            this._pvpSchduleData = cData
        }
        this.dispatchEvent(EliminationArenaEventType.GetScheduleinfo)
    }


    /**
     * 
     * @param data 根据战斗数据计算结果 返回胜负，如果返回平，代表战斗还没开始
     */
    public checkBattleResult(data: BattleRecord_EliminationArena_S2C): EBattleResult_Battle_Enum {
        let result = EBattleResult_Battle_Enum.EBattleResultDraw
        //淘汰赛的结果都是在开始战斗后的一个小时,才会显示
        let isTime = false
        if (data?.battleDt) {
            let curTime = TimerManager.Ins.getServerTime(false);
            if (curTime - data.battleDt >= 60 * 60) {
                isTime = true
            }
        }
        if (!isTime) return result
        if (data.teamBattleRecords && data.battleDt) {
            let winNum = 0
            data.teamBattleRecords.forEach((value) => {
                if (value.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                    winNum++
                } else {
                    winNum--
                }
            })
            result = winNum > 0 ? EBattleResult_Battle_Enum.EBattleResultWin : EBattleResult_Battle_Enum.EBattleResultLose
        }
        return result
    }


    /**获取服务器竞猜数据 */
    public getPVPGuessInfo() {
        EliminationArenaProxy.Ins.GetBetInfoRequest()
    }

    /**竞猜数据返回 */
    public proxyGuessInfoBack(s2c: GetBetInfoR_EliminationArena_S2C) {
        this._pvpGuessInfo = s2c
        NoticeMgr.Ins.updateNotice(NoticeType.PVPGuessRed)
        this.dispatchEvent(EliminationArenaEventType.GetGuessInfo, s2c)
    }

    /**下注 */
    public betProxyPVP(betData: EliminationArenaBet_EliminationArena_C2S) {

        EliminationArenaProxy.Ins.EliminationArenaBetRequest(betData, [betData])
    }

    /**下注数据返回 */
    public betInfoBack(s2c: EliminationArenaBetR_EliminationArena_S2C, args) {
        // if (args && args[0]) {
        //     //修改掉这个玩家的数据；
        //     let preBetData: EliminationArenaBet_EliminationArena_C2S = args[0];
        // }
        // this.dispatchEvent(EliminationArenaEventType.betInfoUpdate, s2c, args);
        if (s2c) {
            PopMgr.Ins.show('下注成功')
        }
        this.getPVPGuessInfo()
    }

    /**获取服务器排行榜信息 */
    public getPVPRankInfo(group: number) {
        let loaclInfo = this._rankInfoDic.getValue(group);
        if (loaclInfo && !this.isNeedRequestRankInfo(loaclInfo)) {
            this.dispatchEvent(EliminationArenaEventType.getRankInfo, loaclInfo.rankInfo)
            return
        }
        EliminationArenaProxy.Ins.GetRanksRequest({ groupId: group }, [group])
    }

    //服务器返回排行榜
    public rankInfoBack(s2c: GetRanksR_EliminationArena_S2C, args: any[]) {
        let group = args[0];
        let data: HighPVPRankData = {
            group: group,
            dt: TimerManager.Ins.getServerTime(false),
            rankInfo: s2c
        }
        this._rankInfoDic.setValue(group, data);
        this.dispatchEvent(EliminationArenaEventType.getRankInfo, s2c)
    }

    /**获取历史前3信息 */
    public getHisTop3Info() {
        if (this._top3Info) {
            let curTime = TimerManager.Ins.getServerTime(false);
            if (curTime - this._top3InfoDt < 120) {
                this.dispatchEvent(EliminationArenaEventType.getTop3Info)
                return
            }
        }
        EliminationArenaProxy.Ins.GetHistoryTopDataRequest()
    }

    public hisTopInfoBack(s2c: GetHistoryTopDataR_EliminationArena_S2C) {
        this._top3Info = s2c
        NoticeMgr.Ins.updateNotice(NoticeType.PVPHisAddRed)
        this.dispatchEvent(EliminationArenaEventType.getTop3Info)
    }


    /**是否被点赞过 */
    public isPlayerAdd(playerId: number, seaNum: number): boolean {
        if (this._highPVPInfo?.thumbsUpRecords) {
            let cList = this._highPVPInfo?.thumbsUpRecords
            for (let i = 0; i < cList.length; i++) {
                let one = cList.get(i);
                if (one.season == seaNum) {
                    if (one.thumbsUpRecord && one.thumbsUpRecord.getValue(playerId)) {
                        return true
                    }
                }
            }
        }
        return false
    }

    /**点赞请求 */
    public topAddRequest(playerId: number, seaNum: number) {
        EliminationArenaProxy.Ins.EliminationArenaThumbsUpRequest({ playerId: playerId, times: 1, season: seaNum }, [seaNum])
    }

    /**点赞数据返回 */
    public topAddInfoBack(s2c: EliminationArenaThumbsUpR_EliminationArena_S2C, args) {
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
        this._highPVPInfo.thumbsUpRecords = s2c.thumbsUpRecords


        //修改本地数据
        let seaNum = args[0];
        let playerId = s2c.rankThumbsUpRecordMap.getKeyByIndex(0)
        let tubNum = s2c.rankThumbsUpRecordMap.getValueByIndex(0);
        if (seaNum) {
            let hisData = this._top3Info.historyTopData;
            for (let i = 0; i < hisData.length; i++) {
                let seaInfo = hisData.get(i)
                if (seaInfo.season == seaNum) {
                    let seaPlayers = seaInfo.topDataInfo
                    for (let j = 0; j < seaPlayers.length; j++) {
                        if (seaPlayers.get(j).playerId == playerId) {
                            seaPlayers.get(j).thumbsUpTimes = tubNum
                            break
                        }
                    }
                    break
                }
            }
        }
        NoticeMgr.Ins.updateNotice(NoticeType.PVPHisAddRed)
        this.dispatchEvent(EliminationArenaEventType.topAddUpdate, s2c.rankThumbsUpRecordMap)
    }



    /**请求前四周排行榜数据 */
    public requestServerArenaHistoryRank() {
        EliminationArenaProxy.Ins.GetServerArenaHistoryRanksRequest()
    }

    public serverRankInfoBack(s2c: GetServerArenaHistoryRanksR_EliminationArena_S2C) {
        this._serverRankInfo = s2c
        this.dispatchEvent(EliminationArenaEventType.getSeaverRankInfo)
    }

    /**拿到前四周排行榜信息 */
    public serverRankInfo(): GetServerArenaHistoryRanksR_EliminationArena_S2C {
        return this._serverRankInfo
    }

    //////////////////////////////////////////////////信息获取/////////////////////////////////////////////////////////////

    /**获取自己的身份，路人、小组赛、淘汰赛（个人）*/
    public getSelfStage() {
        if (this._highPVPInfo && this._highPVPInfo.selfStage) {
            return this._highPVPInfo.selfStage
        }
        return undefined
    }


    /**获取赛季 */
    public getPVPSeason(): string {
        return `S${this.getPVPSeasonNum()}`
    }

    /**获取当前赛季 */
    public getPVPSeasonNum(): number {
        return this._highPVPInfo?.season

    }


    /**现在处于什么阶段,返回当前赛程的枚举 （全部的，非个人）*/
    public getPVPCurStage(): EEliminationArenaStage_Common_Enum {
        if (this._highPVPInfo && this._highPVPInfo.stage) return this._highPVPInfo.stage
        let curTime = TimerManager.Ins.getServerTime(false);
        return this._getCurStageByTime(curTime)
    }


    /**
     * 
     * @param useDt 根据时间，获取现在所处的阶段
     * @returns 返回该时间对应的阶段
     */
    private _getCurStageByTime(curTime: number): EEliminationArenaStage_Common_Enum {
        let openTime = this.getPVPOpenTime();
        if (!openTime) return
        let passTime = curTime - openTime
        if (passTime >= 0) {
            let day = 24 * 60 * 60
            if (passTime < (day * 1 - 3 * 60 * 60)) {
                return EEliminationArenaStage_Common_Enum.GroupStage
            }
            else if (passTime < (day * 2 - 3 * 60 * 60)) {
                return EEliminationArenaStage_Common_Enum.Elimination64
            }
            else if (passTime < day * 3 - 3 * 60 * 60) {
                return EEliminationArenaStage_Common_Enum.Elimination32
            }
            else if (passTime < day * 4 - 3 * 60 * 60) {
                return EEliminationArenaStage_Common_Enum.Elimination16
            }
            else if (passTime < day * 5 - 3 * 60 * 60) {
                return EEliminationArenaStage_Common_Enum.Elimination8
            }
            else if (passTime < day * 6 - 3 * 60 * 60) {
                return EEliminationArenaStage_Common_Enum.SemifinalStage
            }
            else if (passTime < day * 7 - 3 * 60 * 60) {
                return EEliminationArenaStage_Common_Enum.FinalStage
            }
        }
    }


    /**根据配置获取时间阶段 (赛程大阶段)*/
    public getPVPStageNameByConst(): string {
        let index = this.getPVPCurStage();

        switch (index) {
            case EEliminationArenaStage_Common_Enum.GroupStage:
                return i18n('小组赛')
            case EEliminationArenaStage_Common_Enum.Elimination64:
                return i18n('三十二强淘汰赛')
            case EEliminationArenaStage_Common_Enum.Elimination32:
                return i18n('十六强淘汰赛')
            case EEliminationArenaStage_Common_Enum.Elimination16:
                return i18n('八强淘汰赛')
            case EEliminationArenaStage_Common_Enum.Elimination8:
                return i18n('四强淘汰赛')
            case EEliminationArenaStage_Common_Enum.SemifinalStage:
                return i18n('淘汰赛半决赛')
            case EEliminationArenaStage_Common_Enum.FinalStage:
                return i18n('淘汰赛总决赛')
        }
    }

    /**获取精准的阶段，包括分组和战斗(枚举) */
    public getPVPPrecisionStageEnum(): HighPVPTimeFlow {
        let openTime = this.getPVPOpenTime();
        if (openTime) {
            let curTime = TimerManager.Ins.getServerTime(false);
            let passTime = curTime - openTime
            //周一0点到9点看不见数据，显示分组中
            if (passTime >= 0) {
                if (passTime < 6 * 60 * 60) {
                    return HighPVPTimeFlow.GroupStageGrouping
                }
                else if (passTime < 21 * 60 * 60) {
                    return HighPVPTimeFlow.GroupStageBattle
                }
                else if (passTime >= 21 * 60 * 60) {
                    //进入淘汰赛阶段；
                    ///21点到18点布阵  6到8锁和竞猜     8-9战斗
                    let oriT = passTime - (21 * 60 * 60);
                    oriT = oriT % (24 * 60 * 60)
                    if (oriT <= 60 * 60 * 21) {
                        return HighPVPTimeFlow.EliminationGrouping
                    }
                    else if (oriT < (60 * 60 * 23)) {
                        return HighPVPTimeFlow.EliminationLockAndGuess
                    }
                    else if (oriT < (24 * 60 * 60)) {
                        return HighPVPTimeFlow.EliminationBattle
                    }
                }
            }
        }
    }

    /**武神大会是否开始 */
    public checkPVPIsOpen(): boolean {
        if (this._highPVPInfo && this._highPVPInfo.stage) {
            return true
        }

        let pvpOpenTime = this.getPVPOpenTime()
        let curTime = TimerManager.Ins.getServerTime(false);
        let passTime = curTime - pvpOpenTime
        if (passTime >= 0 && passTime <= (7 * 24 * 60 * 60)) {
            //正式开始
            return true

        }
        return false

    }



    //单位秒（11月27号之后，周期变化为2周一次）;
    private _transitionTime: number = 1701014400;

    /**获取开启时间戳 */
    public getPVPOpenTime(): number {
        let curTime = TimerManager.Ins.getServerTime(false);
        if (curTime >= this._transitionTime) {
            return this._newOpenTime();
        }

        let confgTime = ConstLO.get('EliminationArenaEntranceTime');
        if (confgTime && confgTime.constValue) {
            let useConfig = JSON.parse(confgTime.constValue);
            let origStartTime = useConfig[0] - (7 * 24 * 60 * 60);

            //过去多少个整数天
            let passDay = Math.floor((curTime - origStartTime) / (24 * 60 * 60));
            let roundNum = Math.floor(passDay / 28);
            let pvpOpenTime = origStartTime + ((roundNum + 1) * 28 * 24 * 60 * 60);


            //判断是否在上一次开启中
            let preTimeUse = origStartTime + ((roundNum) * 28 * 24 * 60 * 60);
            let prePassTime = curTime - preTimeUse;
            if (prePassTime > 0 && prePassTime < (7 * 24 * 60 * 60)) {
                return preTimeUse
            }
            return pvpOpenTime
        }
        return undefined
    }

    //超过某个时间，周期改变
    private _newOpenTime(): number {
        let curTime = TimerManager.Ins.getServerTime(false);
        let oriTime = this._transitionTime;
        let passTime = curTime - oriTime;
        let time7 = 7 * 24 * 60 * 60;
        if (passTime >= 0 && passTime < time7) {
            //上一期还在打
            return oriTime;
        }
        else {
            let week = 2;
            let passDay = Math.floor((passTime) / (24 * 60 * 60));
            let roundNum = Math.floor(passDay / 14);
            let pvpOpenTime = oriTime + ((roundNum + 1) * week * time7);

            //判断是不是上一次中
            let preTimeUse = oriTime + (roundNum * week * time7);
            let prePassTime = curTime - preTimeUse;
            if (prePassTime > 0 && prePassTime < time7) {
                return preTimeUse;
            }
            return pvpOpenTime;
        }
    }

    /*获取收集的周数 */
    public getPVPCollectWeek() {
        let openTime = this.getPVPOpenTime();
        let curTime = TimerManager.Ins.getServerTime(false);
        let passTime = curTime - openTime;
        if (passTime < 0) {
            if (curTime >= this._transitionTime) {
                passTime += (14 * 24 * 60 * 60);
            }
            else {
                passTime += (28 * 24 * 60 * 60);
            }
        }
        let passDay = Math.floor((passTime) / (24 * 60 * 60));
        let roundNum = Math.floor(passDay / 7)
        return roundNum + 1
    }


    /**是否需要拉取排行榜信息(返回真代表需要拉取) */
    private isNeedRequestRankInfo(data: HighPVPRankData): boolean {
        let preDt = data.dt;
        let curTime = TimerManager.Ins.getServerTime(false)
        // let openTime = this.getPVPOpenTime();
        if (data.group == 9) {
            let preStage = this._getCurStageByTime(preDt);
            let curStage = this._getCurStageByTime(curTime)
            return curStage != preStage
        }
        else {
            //小组赛，一分钟一次；
            let passTime = curTime - preDt;
            return passTime > 60;
        }
    }

    /**是否需要拉取赛程信息(返回真代表需要拉取) */
    private isNeedRequestScheduleInfo(): boolean {
        if (this._pvpSchduleData) {
            let preGetDt = this._pvpSchduleData.dt;
            let preStage = this._getCurStageByTime(preGetDt);
            let curTime = TimerManager.Ins.getServerTime(false);
            let curStage = this._getCurStageByTime(curTime);
            return curStage != preStage
        }
        return true
    }

    /**是否需要拉取对战数据 */
    private _isNeedRequestBattleList(stage: number, dt: number, playerId: number): boolean {
        if (playerId == PlayerModule.Ins.playerInfo.playerId) {
            let curTime = TimerManager.Ins.getServerTime(false)
            let spanTime = 10;
            return (curTime - dt) > spanTime
        }
        else {
            //别人的跟随排行榜走，因为都是历史
            let groupId = 1
            if (stage != EEliminationArenaStage_Common_Enum.GroupStage) {
                groupId = 9
            }
            return this.isNeedRequestRankInfo({ dt: dt, group: groupId, rankInfo: undefined })
        }

    }




}


