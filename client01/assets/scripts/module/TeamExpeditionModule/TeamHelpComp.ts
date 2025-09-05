
import { UIMgr } from "../../core/manager/UIMgr";
import { ConstListRender } from "../../core/render/ConstListRender";

import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ComponentListener } from "../../extension/eventListener/ComponentListener";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { TeamType_TeamExpedition_Enum, TeamExpeditionInfo_TeamExpedition_S2C, QuitTeam_TeamExpedition_C2S } from "../../proxy/proto/TeamExpeditionProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ICommonTipsDialogData, CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { NoticeMgr } from "../notice/NoticeMgr";
import { CreatorTeamView } from "./CreatorTeamView";
import { TeamExpeditionModule } from "./TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "./TeamExpeditionModuleEventType";
import { TeamPlayerState, TeamHallMainView, TeamHallMainViewData } from "./TeamHallMainView";
import { TeamHelpCompEvent } from "./TeamHelpCompEvent";



const { ccclass, property } = cc._decorator;

export interface TeamHelpCompData {
    teamType: TeamType_TeamExpedition_Enum,
    /**组队挑战大厅标题 */
    TeamChallengeTitleStr?: string
}


@ccclass
export class TeamHelpComp extends ComponentListener<TeamHelpCompEvent, TeamHelpComp> {

    @property(cc.Node)
    unTeamNode: cc.Node = undefined

    @property(cc.Node)
    haveTeamNode: cc.Node = undefined

    @property(CommonButtonComponent)
    creatorTeamBtn: CommonButtonComponent = undefined

    @property(CommonButtonComponent)
    oepnTeamHallBtn: CommonButtonComponent = undefined

    @property(CommonButtonComponent)
    quitTeamBtn: CommonButtonComponent = undefined

    @property(CommonButtonComponent)
    teamInfoBtn: CommonButtonComponent = undefined

    private _data: TeamHelpCompData

    private teamType: TeamType_TeamExpedition_Enum

    init(value: TeamHelpCompData) {
        this._data = value
        this.teamType = this._data.teamType
        this.updateView()
        this.teamInfoBtn.string = '申请信息'
    }

    private updateView() {
        let playerState = this.getSelfState()
        //确定身份
        if (playerState == TeamPlayerState.unTeam) {
            this.unTeamNode.active = true;
            this.haveTeamNode.active = false
        }
        else {
            this.unTeamNode.active = false;
            this.haveTeamNode.active = true
        }
        this.teamInfoBtn.node.active = playerState == TeamPlayerState.captain
        this.updateViewRed()
    }


    getSelfState(): TeamPlayerState {
        return TeamExpeditionModule.Ins.getSelfState(this._data.teamType)
    }


    protected onEnable(): void {
        let comp = this.oepnTeamHallBtn.node.parent.getComponent(ConstListRender)
        if (comp) comp.enabled = false
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.CreateTeam, this._updateAllView, this)
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UdpateTeamInfo, this._updateAllView, this)
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.RefreshApplyList, this.updateTeamInfoRed, this)
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UnTeamInviteList, this.updateTeamInfoRed, this)
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UpdateTeamHelpRed, this.updateTeamInfoRed, this)

        this.creatorTeamBtn.addListener(BtnEventType.OnTouchEnd, this._creatorTeam, this)
        this.quitTeamBtn.addListener(BtnEventType.OnTouchEnd, this._quitFun, this)
        this.oepnTeamHallBtn.addListener(BtnEventType.OnTouchEnd, this._enterTeamHall, this)
        this.teamInfoBtn.addListener(BtnEventType.OnTouchEnd, this._enterTeamHall, this)

    }


    protected onDisable(): void {
        let comp = this.oepnTeamHallBtn.node.parent.getComponent(ConstListRender)
        if (comp) comp.enabled = false
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.CreateTeam, this._updateAllView, this)
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UdpateTeamInfo, this._updateAllView, this)
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.RefreshApplyList, this.updateTeamInfoRed, this)
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UnTeamInviteList, this.updateTeamInfoRed, this)
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UpdateTeamHelpRed, this.updateTeamInfoRed, this)

        this.creatorTeamBtn.removeListener(BtnEventType.OnTouchEnd, this._creatorTeam, this)
        this.quitTeamBtn.removeListener(BtnEventType.OnTouchEnd, this._quitFun, this)
        this.oepnTeamHallBtn.removeListener(BtnEventType.OnTouchEnd, this._enterTeamHall, this)
        this.teamInfoBtn.removeListener(BtnEventType.OnTouchEnd, this._enterTeamHall, this)
    }

    private _enterTeamHall() {
        let a: TeamHallMainViewData = {
            teamType: this.teamType,
            captainArgs: true,
            TeamChallengeTitleStr: this._data.TeamChallengeTitleStr
        }
        UIMgr.Ins.open(TeamHallMainView, UILayerType.View, a)
    }


    private _creatorTeam() {
        UIMgr.Ins.open(CreatorTeamView, UILayerType.View, this.teamType)
    }

    private _updateAllView(source: TeamExpeditionModule, args: any[]) {
        if (args && args[0]) {
            let type = args[0]
            if (type == this._data.teamType) {
                if (UIMgr.Ins.isOpen(TeamHallMainView)) {
                    UIMgr.Ins.close(TeamHallMainView)
                }
                this.updateView()
                this.dispatchEvent(TeamHelpCompEvent.updateInfo)
                this.updateViewRed()
            }
        }
    }

    public getTeamInfo(): TeamExpeditionInfo_TeamExpedition_S2C {
        return TeamExpeditionModule.Ins.getTeamInfo(this._data.teamType);
    }


    //离队
    public _quitFun() {
        let needTp: ICommonTipsDialogData = {
            commonTips: '是否离开当前队伍',
            clickCB: (ret: { type: number }) => {
                if (ret.type == 1) {
                    let _data: QuitTeam_TeamExpedition_C2S = {
                        teamType: this._data.teamType
                    }
                    TeamExpeditionModule.Ins.quitTeamRequest(_data)
                }
            }

        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, needTp)

    }

    private updateViewRed() {
        let state = this.getSelfState();
        if (state == TeamPlayerState.unTeam) {
            let beInvite = TeamExpeditionModule.Ins.unTeam_InvitedDiction.getValue(this.teamType)
            if (beInvite && beInvite.length > 0) {
                NoticeMgr.Ins.addNoticeImg(this.oepnTeamHallBtn.node)
            }
            else {
                NoticeMgr.Ins.removeNoticeImg(this.oepnTeamHallBtn.node)
            }
        }
        else if (state == TeamPlayerState.captain) {
            let a = TeamExpeditionModule.Ins.checkCaptainAppListHas(this.teamType);
            if (a) {
                NoticeMgr.Ins.addNoticeImg(this.teamInfoBtn.node)

            }
            else {
                NoticeMgr.Ins.removeNoticeImg(this.teamInfoBtn.node)
            }
        }
        else if (state == TeamPlayerState.TeamMember) {

        }
    }


    private updateTeamInfoRed(source: TeamExpeditionModule, args: any[]) {
        if (args && args[0]) {
            let type = args[0]
            if (type == this._data.teamType) {
                this.updateViewRed()
            }
        }
    }


}
