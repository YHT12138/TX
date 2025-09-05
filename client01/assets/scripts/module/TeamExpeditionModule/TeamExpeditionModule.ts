import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { TeamExpeditionInfo_TeamExpedition_S2C, TeamInfo_TeamExpedition_S2C, TeamType_TeamExpedition_Enum, CreateTeam_TeamExpedition_C2S, ApplyTeam_TeamExpedition_C2S, TickMember_TeamExpedition_C2S, QuitTeam_TeamExpedition_C2S, ApplyRecords_TeamExpedition_S2C, ApplyRecord_TeamExpedition_S2C, PlayerApplyListInfoP_TeamExpedition_S2C } from "../../proxy/proto/TeamExpeditionProto";
import { TeamExpeditionProxy } from "../../proxy/proxy/TeamExpeditionProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleTeamResultView } from "../battle/view/BattleTeamResultView";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleVo } from "../battle/vos/BattleVo";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { TeamExpeditionModuleEventType } from "./TeamExpeditionModuleEventType";
import { TeamPlayerState } from "./TeamHallMainView";




@RefClass
@MVCRegister
export class TeamExpeditionModule extends BaseModule<TeamExpeditionModuleEventType> {
    private static m_Ins: TeamExpeditionModule;


    /**通过队伍类型缓存队伍数据 */
    private _myTeamInfoDictionary: Dictionary<number, TeamExpeditionInfo_TeamExpedition_S2C> = new Dictionary<number, TeamExpeditionInfo_TeamExpedition_S2C>()


    /**自己收到邀请的字典 */
    public unTeam_InvitedDiction: Dictionary<number, List<TeamInfo_TeamExpedition_S2C>> = new Dictionary<number, List<TeamInfo_TeamExpedition_S2C>>()

    /**自己主动申请的列表 */
    public unTeam_ApplyDiction: Dictionary<number, Dictionary<number, number>> = new Dictionary<number, Dictionary<number, number>>()

    /**队长收到申请列表 */
    public captain_ApplyDic: Dictionary<number, List<ApplyRecord_TeamExpedition_S2C>> = new Dictionary<number, List<ApplyRecord_TeamExpedition_S2C>>()

    /**好友邀请列表 */
    public inviteFriendListDic: Dictionary<number, List<number>> = new Dictionary<number, List<number>>();

    /**工会邀请列表 */
    public inviteGuildListDic: Dictionary<number, List<number>> = new Dictionary<number, List<number>>();

    /**好友列表上次拉取时间 */
    private _friendListRequestTime: { [key: number]: number } = {};



    /**工会列表上次拉取时间 */
    private _guildListRequestTime: { [key: number]: number } = {};



    private _isGetProxy: boolean = false
    public static get Ins(): TeamExpeditionModule {
        if (!this.m_Ins) {
            this.m_Ins = new TeamExpeditionModule();
        }
        return this.m_Ins;
    }


    private clearInfo() {
        this._myTeamInfoDictionary.clear()
        this.unTeam_InvitedDiction.clear()
        this.unTeam_ApplyDiction.clear()
        this.captain_ApplyDic.clear()
        this.inviteFriendListDic.clear()
        this.inviteGuildListDic.clear();
        this._friendListRequestTime = {};
        this._guildListRequestTime = {};


        this._isGetProxy = false
        this.removeRed()
    }

    onLoad(): void { }



    onEnterGame() {
        this.clearInfo()
        // TeamExpeditionProxy.Ins.GetTeamExpeditionInfoRequest({ teamType: 0 })
        this.registerRed()

        // 战斗相关 战斗枚举 -- EBattleTypeTeamExpedition = 34
        let newBattleConfigWithBattle34 = new BattleModuleConfig();
        // newBattleConfigWithBattle34.jumpFun = this._onBattleEndReturn34.bind(this);
        newBattleConfigWithBattle34.name = i18n("组队挑战");
        newBattleConfigWithBattle34.isModal = false;
        newBattleConfigWithBattle34.keepOnlyOne = false;
        newBattleConfigWithBattle34.keepOnlyOneGroup = false;
        newBattleConfigWithBattle34.openView = this.openBattleView34.bind(this);
        newBattleConfigWithBattle34.openResultView = this.openBattleResultView34.bind(this);
        newBattleConfigWithBattle34.autoNext = 10;
        // newBattleConfigWithBattle34.closeView = this.closeBattleView34.bind(this);

        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeTeamExpedition, newBattleConfigWithBattle34);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeTeamExpedition, this.battleStar34, this);
        BattleModule.Ins.addListener(BattleModuleEventType.BattleDataRemoved, this.battleEnd34, this);
    }

    onExitGame(): void {
        this.clearInfo()

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeTeamExpedition, this.battleStar34, this);
        BattleModule.Ins.removeListener(BattleModuleEventType.BattleDataRemoved, this.battleEnd34, this);

    }

    /**获取自己该类型的队伍数据 */
    public getTeamInfo(teamType: TeamType_TeamExpedition_Enum): TeamExpeditionInfo_TeamExpedition_S2C {
        return this._myTeamInfoDictionary.getValue(teamType)
    }


    /**拉取服务端数据 */
    public getProxyData() {
        if (!this._isGetProxy) {
            TeamExpeditionProxy.Ins.GetTeamExpeditionInfoRequest({ teamType: 0 })
            this._isGetProxy = true
        }
    }

    onUpdateData(): void {
        TeamExpeditionProxy.Ins.GetTeamExpeditionInfoRequest({ teamType: 0 })
    }

    /**
     * 
     * @param teamType 获取自己的身份通过type
     */
    public getSelfState(teamType: TeamType_TeamExpedition_Enum): TeamPlayerState {
        let team = this._myTeamInfoDictionary.getValue(teamType)
        if (team && team.teamInfo && team.teamInfo.team) {
            let captainId = team.teamInfo.team.leader;
            let myId = PlayerModule.Ins.playerInfo.playerId;
            if (myId == captainId) return TeamPlayerState.captain
            return TeamPlayerState.TeamMember
        }
        return TeamPlayerState.unTeam
    }



    //////////////////////统一调用入口/////////////////////

    //----------------------------无队伍篇---------------------------//


    /**创建队伍统一入口 */
    public createTeamRequest(info: CreateTeam_TeamExpedition_C2S) {
        TeamExpeditionProxy.Ins.CreateTeamRequest(info)
    }

    /**申请入队（无队伍） */
    public applyTeamRequest(info: ApplyTeam_TeamExpedition_C2S, fun: Function) {
        TeamExpeditionProxy.Ins.ApplyTeamRequest(info, [fun, info])
    }

    /**队员拒接入队接口 */
    public memberRejectTeamRequest(type: TeamType_TeamExpedition_Enum, teamId: number) {

        TeamExpeditionProxy.Ins.RefuseInviteRequest({ teamType: type, teamId: teamId }, [type, teamId])
    }

    /**队员同意入队接口 */
    public memberAgreeTeamRequest(type: TeamType_TeamExpedition_Enum, teamId: number) {
        TeamExpeditionProxy.Ins.ApplyTeamRequest({ id: teamId, teamType: type, isInvite: true }, [type])
    }

    /**获取组队大厅列表数据 */
    public getTeamListRequest(type: TeamType_TeamExpedition_Enum) {
        TeamExpeditionProxy.Ins.GetTeamListRequest({ teamType: type })
    }

    /**无队伍拉取自己被邀请的队伍列表 */
    public unTeamGetApplyRequest(type: TeamType_TeamExpedition_Enum) {
        return this.unTeam_InvitedDiction.getValue(type)
    }


    //----------------------------大队长篇---------------------------//
    /**踢人操作 */
    public tickMemberRequest(info: TickMember_TeamExpedition_C2S) {
        if (info.playerId == PlayerModule.Ins.playerInfo.playerId) {
            PopMgr.Ins.show('不可以踢自己')
            return
        }
        TeamExpeditionProxy.Ins.TickMemberRequest(info)
    }

    //转移队长
    public transLeaderRequest(type: TeamType_TeamExpedition_Enum, playerId: number) {
        TeamExpeditionProxy.Ins.TransferLeaderRequest({ teamType: type, playerId: playerId })
    }

    /**离队操作（队员队长都可以） */
    public quitTeamRequest(info: QuitTeam_TeamExpedition_C2S) {

        TeamExpeditionProxy.Ins.QuitTeamRequest(info, [info.teamType])
    }


    /**队长拒接成员入队接口 */
    public captainRejectMemberRequest(type: TeamType_TeamExpedition_Enum, playerId: number) {
        TeamExpeditionProxy.Ins.RefuseMemberRequest({ playerId: playerId, teamType: type }, [type])
    }

    /**队长同意成员入队接口 */
    public captainAgreeMemberRequest(type: TeamType_TeamExpedition_Enum, playerId: number) {
        TeamExpeditionProxy.Ins.AgreeMemberRequest({ playerId: playerId, teamType: type }, [type])
    }


    /**邀请好友入队 */
    public inviteFriendRequest(type: TeamType_TeamExpedition_Enum, playerId: number, args: Function) {
        TeamExpeditionProxy.Ins.InviteFriendRequest({ invitePlayerId: playerId, teamType: type }, [playerId, type, args])
    }



    public getFriendList(type: TeamType_TeamExpedition_Enum): List<number> {
        let useFlag = this._friendListRequestTime[type];
        if (useFlag) {
            let cur = TimerManager.Ins.getServerTime()
            if (cur - useFlag > 120) {
                //拉取数据
                TeamExpeditionProxy.Ins.GetInviteFriendIdsRequest({ teamType: type }, [type])
                return undefined
            }
            else {
                return this.inviteFriendListDic.getValue(type)
            }
        }
        else {
            //拉取数据
            TeamExpeditionProxy.Ins.GetInviteFriendIdsRequest({ teamType: type }, [type])
            return undefined
        }
    }

    /**修改队伍的顺序，只有队长可以调用 */
    public changeTeamIndex(teamType: TeamType_TeamExpedition_Enum, teamList: List<number>) {
        let state = this.getSelfState(teamType);
        if (state == TeamPlayerState.captain) {
            TeamExpeditionProxy.Ins.ChangeFormationRequest({ teamType: teamType, playerIds: teamList });
        }
    }


    public getGuildList(type: TeamType_TeamExpedition_Enum): List<number> {
        let useFlag = this._guildListRequestTime[type];
        if (useFlag) {
            let cur = TimerManager.Ins.getServerTime()
            if (cur - useFlag > 120) {
                //拉取数据
                TeamExpeditionProxy.Ins.GetInviteGuildPlayerIdsRequest({ teamType: type }, [type])
                return undefined
            }
            else {
                return this.inviteGuildListDic.getValue(type)
            }
        }
        else {
            //拉取数据
            TeamExpeditionProxy.Ins.GetInviteGuildPlayerIdsRequest({ teamType: type }, [type])
            return undefined
        }
    }


    ////////////////////////////////////////////////////////////////统一回调入口///////////////////////////////////////////////////////////////

    public getFriendListRResponse(List: List<number>, type: TeamType_TeamExpedition_Enum) {
        this._friendListRequestTime[type] = TimerManager.Ins.getServerTime();
        this.inviteFriendListDic.setValue(type, List);
        this.dispatchEvent(TeamExpeditionModuleEventType.UpdateFriendList, type)
    }

    public getGuildListRResponse(List: List<number>, type: TeamType_TeamExpedition_Enum) {
        this._guildListRequestTime[type] = TimerManager.Ins.getServerTime();
        this.inviteGuildListDic.setValue(type, List);
        this.dispatchEvent(TeamExpeditionModuleEventType.UpdateGuildList, type)
    }


    //拒接邀请，清除本地的邀请信息
    public refuseInviteRResponse(arg1: any[]) {
        let type = arg1[0]
        let teamId = arg1[1]

        let a = this.unTeam_InvitedDiction.getValue(type);
        for (let i = 0; i < a.length; i++) {
            let one = a.get(i)
            if (one.team.id == teamId) {
                a.remove(one)
                break
            }
        }
        this.dispatchEvent(TeamExpeditionModuleEventType.UnTeamInviteList, type)
        this.updateRedByType(type)

    }


    /**无队伍的时候，自己收到的申请列表更新 */
    public updateUnTeamInviteList(list: List<TeamInfo_TeamExpedition_S2C>) {
        if (list) {
            list.forEach((value) => {
                let myList = this.unTeam_InvitedDiction.getValue(value.teamType) || new List<TeamInfo_TeamExpedition_S2C>()
                myList.push(value)
                this.unTeam_InvitedDiction.setValue(value.teamType, myList)
            })
            this.dispatchEvent(TeamExpeditionModuleEventType.UnTeamInviteList, list.get(0).teamType)
            this.updateRedByType(list.get(0).teamType)

        }


    }

    /**下推一个被邀请数据 */
    public updateUnTeamInviteOne(value: TeamInfo_TeamExpedition_S2C, isDelete?: boolean) {
        if (value) {
            let myList = this.unTeam_InvitedDiction.getValue(value.teamType) || new List<TeamInfo_TeamExpedition_S2C>()
            for (let i = 0; i < myList.length; i++) {
                let one = myList.get(i);
                if (one.team.id == value.team.id) {
                    return
                }
            }
            myList.push(value)
            this.unTeam_InvitedDiction.setValue(value.teamType, myList)
            this.dispatchEvent(TeamExpeditionModuleEventType.UnTeamInviteList, value.teamType)
            this.updateRedByType(value.teamType)

        }
    }

    /**自己申请入队的记录 */
    public updateSelfApplyList(list: List<ApplyRecords_TeamExpedition_S2C>) {
        if (list) {
            list.forEach((value) => {
                let type = value.teamType;
                this.unTeam_ApplyDiction.setValue(type, value.list)
            })
        }

    }


    /**登录游戏回调，更新全部的队伍信息(收到回调后，如果是队长，去拉取自己队伍的申请列表) */
    public updateAllTeamInfo(list: List<TeamExpeditionInfo_TeamExpedition_S2C>) {
        if (!list) return
        list.forEach((value) => {
            let teamType = value?.teamInfo?.teamType
            if (!teamType) return

            this._myTeamInfoDictionary.setValue(teamType, value)
            let state = this.getSelfState(teamType);
            if (state == TeamPlayerState.captain) {
                TeamExpeditionProxy.Ins.GetApplyRecordRequest({ teamType: teamType }, [teamType])
            }
        })
    }


    /**创建回调（队长才能收到） */
    public createTeamRResponse(team: TeamInfo_TeamExpedition_S2C) {
        if (!team) return
        let type = team.teamType;

        //清除记录
        let list = this.captain_ApplyDic.getValue(team.teamType)
        if (list) {
            list.clear()
        }

        let oldTeam = this._myTeamInfoDictionary.getValue(type)
        if (!oldTeam) {
            let newTeam: TeamExpeditionInfo_TeamExpedition_S2C = {
                teamType: type,
                teamInfo: team,
                challengeList: undefined,
                // 已领取成就奖励
                targeted: undefined,
            }
            this._myTeamInfoDictionary.setValue(type, newTeam)
        } else {
            oldTeam.teamInfo = team;
            this._myTeamInfoDictionary.setValue(type, oldTeam)
        }
        this.dispatchEvent(TeamExpeditionModuleEventType.CreateTeam, type)
        this.updateRedByType(type)
    }



    /**拉取组队大厅列表回调 */
    public getTeamListRResponse(list: List<TeamInfo_TeamExpedition_S2C>) {
        this.dispatchEvent(TeamExpeditionModuleEventType.GetTeamHallList, list)
    }



    /**申请入队回调，只要不报错，就是成功 */
    public onApplyTeamRResponse(args: any[]) {
        if (!args || args.length == 0) {
            return
        }
        let a: ApplyTeam_TeamExpedition_C2S = args[1]
        if (a) {
            //申请而已
            this.saveApplyTeam(a.teamType, a.id)
            if (args[0] instanceof Function) args[0]();
        }
        else {
            //同意入队，直接清除收到邀请的列表
            let type = args[0]
            let list = this.unTeam_InvitedDiction.getValue(type)
            list.clear()
            // this.dispatchEvent(TeamExpeditionModuleEventType.UnTeamInviteList, type)
        }
    }

    /**更新申请入队列表（队长用） */
    public refreshApplyListFun(list: List<ApplyRecord_TeamExpedition_S2C>, teamType: TeamType_TeamExpedition_Enum) {
        this.captain_ApplyDic.setValue(teamType, list)
        this.dispatchEvent(TeamExpeditionModuleEventType.RefreshApplyList, teamType)
        this.updateRedByType(teamType)

    }

    //邀请回调
    public onInviteFriendRResponse(args: any[]) {
        let type = args[1]
        let playerid = args[0]
        this.savePlayerInvited(type, playerid)
        if (args[2] instanceof Function) args[2]();
    }

    ////////////////////////////////////////////////////////////////统一下推入口///////////////////////////////////////////////////////////////

    //玩家入队后，清除之前申请入队的记录（队长收到）
    public onClearApplyRecordPPush(type: TeamType_TeamExpedition_Enum, playerId: number) {
        let list = this.captain_ApplyDic.getValue(type);
        if (list) {
            for (let i = 0; i < list.length; i++) {
                let one = list.get(i);
                if (one.member.baseInfo.playerId == playerId) {
                    list.removeAt(i)
                    this.dispatchEvent(TeamExpeditionModuleEventType.RefreshApplyList, type)
                    this.updateRedByType(type)
                    return
                }
            }
        }
    }


    //增量更新（目前用于同意入队失败，刷新被邀请列表）
    public updateUnTeamBeInviteList(type: TeamType_TeamExpedition_Enum, teamId: number) {
        let beList = this.unTeam_InvitedDiction.getValue(type);
        if (beList) {
            for (let i = 0; i < beList.length; i++) {
                let one = beList.get(i);
                if (one.team.id == teamId) {
                    //移除掉
                    beList.removeAt(i)
                    this.dispatchEvent(TeamExpeditionModuleEventType.UnTeamInviteList, one.teamType)
                    return
                }
            }
        }
    }


    //增量更新
    public onApplyRecordPPush(one: ApplyRecord_TeamExpedition_S2C, teamType: TeamType_TeamExpedition_Enum) {
        let list = this.captain_ApplyDic.getValue(teamType) || new List<ApplyRecord_TeamExpedition_S2C>()
        list.push(one)
        this.captain_ApplyDic.setValue(teamType, list)
        this.dispatchEvent(TeamExpeditionModuleEventType.RefreshApplyList, teamType)
        this.updateRedByType(teamType)

    }


    /**自己申请的队伍列表更新 */
    public updteSelfApplyListOne(info: PlayerApplyListInfoP_TeamExpedition_S2C) {
        if (info && info.applyRecord) {
            this.unTeam_ApplyDiction.setValue(info.applyRecord.teamType, info.applyRecord.list)
            this.dispatchEvent(TeamExpeditionModuleEventType.UdpateUnTeamApplyList, info.applyRecord.teamType)
        }
    }

    /**更新队伍的信息，减少成员，增加成员需要同步全部的成员 */
    public updateOneTeamInfo(team: TeamInfo_TeamExpedition_S2C) {
        let type = team.teamType
        let a = this._myTeamInfoDictionary.getValue(type);
        if (a) {
            a.teamInfo = team
        }
        if (!team.team) {
            //清除记录
            let list = this.captain_ApplyDic.getValue(team.teamType)
            if (list) {
                list.clear()
            }
        }
        this.dispatchEvent(TeamExpeditionModuleEventType.UdpateTeamInfo, type)
        this.updateRedByType(type)
    }


    //队伍数据刷新全员同步
    public onTeamExpeditionInfoPPush(info: TeamExpeditionInfo_TeamExpedition_S2C) {
        if (!info.teamInfo) {
            return
        }
        let teamType = info.teamInfo.teamType
        //队伍信息变更
        this._myTeamInfoDictionary.setValue(teamType, info)
        if (!info.teamInfo.team) {
            //清除记录
            let list = this.captain_ApplyDic.getValue(teamType)
            if (list) {
                list.clear()
            }
        }
        this.dispatchEvent(TeamExpeditionModuleEventType.UdpateTeamInfo, teamType)
        this.updateRedByType(teamType)
    }


    /////////////////////////////////////////////本地存储邀请状态/////////////////////////////////////////////

    /**保存邀请时间 */
    public savePlayerInvited(type: TeamType_TeamExpedition_Enum, playerId: number) {
        let stringKey = `teamSave_${type}`
        let time = TimerManager.Ins.getServerTime()
        let list: Dictionary<number, number> = UserCacheMgr.Ins.getData(stringKey) || new Dictionary<number, number>()
        list.setValue(playerId, time)
        UserCacheMgr.Ins.saveData(stringKey, list)
    }

    /**检查这个玩家是否被邀请过，返回真代表邀请过了 */
    public checkPlayerIsInvite(type: TeamType_TeamExpedition_Enum, playerId: number) {
        let stringKey = `teamSave_${type}`
        let list: Dictionary<number, number> = UserCacheMgr.Ins.getData(stringKey)
        if (list) {
            let pretime = list.getValue(playerId)
            if (!pretime) return false
            let curTime = TimerManager.Ins.getServerTime()
            return curTime - pretime < 60
        }
        return false
    }


    /***
     * 检查队伍是否申请过，true代表申请过
     */
    public checkTeamHadApply(type: TeamType_TeamExpedition_Enum, teamId: number) {
        let dic = this.unTeam_ApplyDiction.getValue(type)
        if (dic) {
            let time = dic.getValue(teamId)
            if (!time) return false
            let curTime = TimerManager.Ins.getServerTime()

            return curTime - time < 60 * 60
        }
        return false
    }

    /***申请成功更新列表 */
    public saveApplyTeam(type: TeamType_TeamExpedition_Enum, teamId: number) {
        let dic = this.unTeam_ApplyDiction.getValue(type) || new Dictionary<number, number>();
        let time = TimerManager.Ins.getServerTime()
        dic.setValue(teamId, time)
        this.unTeam_ApplyDiction.setValue(type, dic)
    }

    /////////////////////////////////////////////战斗相关/////////////////////////////////////////////
    /**
     * 战斗相关
     */

    private _onBattleEndReturn34(): void {

    }

    private battleStar34(target: any, args: any[]) {
        let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeTeamExpedition)
        if (runtime.isInBattle || runtime.isFocus) {
            let isChanged = BattleMgr.Ins.clearBattleExpectNewOneGroup(runtime);
            if (isChanged) {
                BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
            }
        } else {
            BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
        }
    }

    public battleEnd34(target: any, args: any[]) {

        let battleInfo = args[0] as BattleVo;
        if (battleInfo && battleInfo.battleType == EBattleType_Battle_Enum.EBattleTypeTeamExpedition) {
            let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeTeamExpedition)
            if (runtime.hasBattle()) {
                BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
            } else {
                //没了
                TeamExpeditionModule.Ins.dispatchEvent(TeamExpeditionModuleEventType.BATTLE_END, EBattleType_Battle_Enum.EBattleTypeTeamExpedition)
            }
        }
    }

    public closeBattleView34() {

        // TimeMgr.Ins.callLater(1, ()=>{
        //     let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeTeamExpedition)
        //     if(runtime.hasBattle()){
        //         BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
        //     }else{
        //         ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BATTLE_END, EBattleType_Battle_Enum.EBattleTypeTeamExpedition)
        //     }
        // })
    }

    private openBattleView34() {

        if (!ActivityModule.Ins.isViewHasOpen(EActivityType_Activity_Enum.TeamBoss)) {
            let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeTeamExpedition);
            if (runtime) {
                if (runtime.isLoaded) {
                    runtime.start();
                }
            }
        } else {
            this.dispatchEvent(TeamExpeditionModuleEventType.BATTLE_START, EBattleType_Battle_Enum.EBattleTypeTeamExpedition)
        }
    }

    private openBattleResultView34(uuid: string) {
        let statse = this.getSelfState(TeamType_TeamExpedition_Enum.TeamBoss);
        let isView = ActivityModule.Ins.isViewHasOpen(EActivityType_Activity_Enum.TeamBoss)
        if (statse == TeamPlayerState.captain || isView) {
            if (UIMgr.Ins.isOpen(BattleTeamResultView)) {
                // this.log("战斗6：加入了结算缓存", uuid);
                // BattleModule.Ins.cacheShowResult(uuid);
                BattleModule.Ins.dispatchEvent(BattleModuleEventType.ForceCloseBattleResultView);
                setTimeout(() => {
                    UIMgr.Ins.open(BattleTeamResultView, UILayerType.View, { uuid: uuid });
                }, 200);
            } else {
                UIMgr.Ins.open(BattleTeamResultView, UILayerType.View, { uuid: uuid });
            }
            return true;
        } else {
            return false;
        }
    }


    /////////////////////////////////////////////入口红点/////////////////////////////////////////////


    public getTeamHaveRedByType(type: TeamType_TeamExpedition_Enum) {
        let myState = this.getSelfState(type);
        if (myState == TeamPlayerState.unTeam) {
            let cur = this.unTeam_InvitedDiction.getValue(type);
            return cur && cur.length > 0
        }
        else {
            let team = this._myTeamInfoDictionary.getValue(type);
            let cur = team.teamInfo.team.members.length;
            let max = 5;
            if (type == TeamType_TeamExpedition_Enum.TeamBoss) max = 3
            return cur < max
        }
    }


    public updateRedByType(type: TeamType_TeamExpedition_Enum) {
        if (type == TeamType_TeamExpedition_Enum.TeamBoss) {
            NoticeMgr.Ins.updateNotice(NoticeType.TeamBoss)
            NoticeMgr.Ins.updateNotice(NoticeType.TeamBossReward)
        }
        else if (type == TeamType_TeamExpedition_Enum.TeamHangUp) {
            NoticeMgr.Ins.updateNotice(NoticeType.TeamHangUp)
        }
        else if (type == TeamType_TeamExpedition_Enum.TeamRecharge) {
            NoticeMgr.Ins.updateNotice(NoticeType.TeamReachStandard)
        }
    }

    public teamBossRed() {
        return this.getTeamHaveRedByType(TeamType_TeamExpedition_Enum.TeamBoss)
    }

    public teamHangUpRed() {
        return this.getTeamHaveRedByType(TeamType_TeamExpedition_Enum.TeamHangUp)

    }

    public teamReachStandardRed() {
        return this.getTeamHaveRedByType(TeamType_TeamExpedition_Enum.TeamRecharge)
    }

    // private teambossRewardRed() {

    //     let ret = false;
    //     let info = this.myTeamInfoDictionary.getValue(TeamType_TeamExpedition_Enum.TeamBoss);
    //     let actInfo = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.TeamBoss)
    //     if (info && actInfo) {
    //         let targets = info.targeted || new List<number>();
    //         for (let i = 0; i < actInfo.config.length; i++) {
    //             let value = actInfo.config[i];
    //             if (info.sectionId >= value[0] && targets.indexOf(value[0]) < 0) {
    //                 ret = true;
    //                 break;
    //             }
    //         }
    //     }

    //     return ret;
    // }

    public registerRed() {
        NoticeMgr.Ins.registerCB(NoticeType.TeamBoss, this.teamBossRed, this)
        NoticeMgr.Ins.registerCB(NoticeType.TeamHangUp, this.teamHangUpRed, this)
        NoticeMgr.Ins.registerCB(NoticeType.TeamReachStandard, this.teamReachStandardRed, this)
        // NoticeMgr.Ins.registerCB(NoticeType.TeamBossReward, this.teambossRewardRed, this)
    }

    public removeRed() {
        NoticeMgr.Ins.removeCB(NoticeType.TeamBoss)
        NoticeMgr.Ins.removeCB(NoticeType.TeamHangUp)
        NoticeMgr.Ins.removeCB(NoticeType.TeamReachStandard)
        NoticeMgr.Ins.removeCB(NoticeType.TeamBossReward)
    }


    //申请列表红点
    public checkCaptainAppListHas(type: TeamType_TeamExpedition_Enum) {
        let list = TeamExpeditionModule.Ins.captain_ApplyDic.getValue(type)
        //寻找未过期的申请
        if (list) {
            let cur = TimerManager.Ins.getServerTime()
            let starandTime = 60 * 60
            for (let i = list.length - 1; i >= 0; i--) {
                let one = list.get(i);
                let startTime = one.dt;
                let pass = cur - startTime;
                if (pass > starandTime) {
                    //过期
                    list.removeAt(i);
                    this.dispatchEvent(TeamExpeditionModuleEventType.UpdateTeamHelpRed, type)
                }
                else {
                    return true
                }
            }
        }
        return false

    }


}