import { TabBarComponent, ITabBarItemData } from "../../component/ui/tabbar/TabBarComponent";

import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { TeamType_TeamExpedition_Enum } from "../../proxy/proto/TeamExpeditionProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { NoticeMgr } from "../notice/NoticeMgr";
import { TeamCaptainApplyView } from "./TeamCaptainApply/TeamCaptainApplyView";
import { TeamCaptainInviteView, viewTypeinvite } from "./TeamCaptainInvite/TeamCaptainInviteView";
import { TeamExpeditionModule } from "./TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "./TeamExpeditionModuleEventType";
import { TeamTeamMemberAddViewData, TeamTeamMemberAddViewType, TeamTeamMemberAddView } from "./TeamTeamMemberAdd/TeamTeamMemberAddView";



export enum TeamPlayerState {
    /**队长 */
    captain = 1,
    /**队员 */
    TeamMember = 2,
    /**无队伍 */
    unTeam = 3
}




export interface TeamHallMainViewData {
    teamType: TeamType_TeamExpedition_Enum,
    //队长不传的话默认打开邀请界面，传的话打开申请入队界面
    captainArgs?: boolean,
    /**组队挑战大厅标题 */
    TeamChallengeTitleStr?: string
}

/**
 * 组队通用界面（活动）需要传入TeamHallMainViewData
 */
@RefClass
export class TeamHallMainView extends BasePanel {
    public bottomTabbar: TabBarComponent;
    public titleLb: cc.Label;
    public backBtn: CommonButtonComponent;
    private gp_content: ViewStackComponent;

    /**当前选中 */
    private curSelectIndex: number = 0
    /**玩家身份 */
    private _player_curState: TeamPlayerState = TeamPlayerState.captain

    private _teamType: TeamType_TeamExpedition_Enum = TeamType_TeamExpedition_Enum.TeamBoss
    private _captainArgs: boolean = false

    constructor() {
        super();
        this.skinName = 'TeamExpedition/prefabs/TeamHallMainView'
    }

    public init(root: cc.Node) {
        super.init(root);

        this.bottomTabbar = this.ResBase.getComponent("bottomTabbar", TabBarComponent);
        this.gp_content = this.ResBase.getComponent("gp_content", ViewStackComponent);
        this.titleLb = this.ResBase.getComponent("titleLb", cc.Label);
        this.backBtn = this.ResBase.getComponent("backBtn", CommonButtonComponent);
    }

    public initRunData(args: TeamHallMainViewData): void {
        if (!args) return
        this._teamType = args.teamType;
        this._captainArgs = args?.captainArgs ?? false
        this._player_curState = TeamExpeditionModule.Ins.getSelfState(this._teamType)
        this.curSelectIndex = 9999

        if (this._teamType == TeamType_TeamExpedition_Enum.TeamBoss) {
            this.titleLb.string = '组队挑战大厅'
            if (args.TeamChallengeTitleStr) {
                this.titleLb.string = args.TeamChallengeTitleStr
            }
        }
        else if (this._teamType == TeamType_TeamExpedition_Enum.TeamHangUp) {
            this.titleLb.string = '组队挂机大厅'
        }
        else if (this._teamType == TeamType_TeamExpedition_Enum.TeamRecharge) {
            this.titleLb.string = '组队达标大厅'
        }

        if (this._player_curState != TeamPlayerState.unTeam) this.titleLb.string = '添加队友'

        if (this._captainArgs && this._player_curState == TeamPlayerState.captain) this.titleLb.string = '申请列表'

        this.initTabbar();
    }

    protected addEvents() {
        super.addEvents();

        this.backBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.RefreshApplyList, this._updateAllView, this)
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UnTeamInviteList, this._updateAllView, this)


    }

    protected removeEvents() {
        super.removeEvents();

        this.backBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.RefreshApplyList, this._updateAllView, this)
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UnTeamInviteList, this._updateAllView, this)


    }



    private _updateAllView(source: TeamExpeditionModule, args: any[]) {
        if (args && args[0] && args[0] == this._teamType) this._udpateRed();
    }



    private _udpateRed() {

        if (this._player_curState == TeamPlayerState.captain && this._captainArgs) {
            let node = this.bottomTabbar.node.children[0].children[2]
            let a = TeamExpeditionModule.Ins.checkCaptainAppListHas(this._teamType);
            if (a) {
                NoticeMgr.Ins.addNoticeImg(node)

            }
            else {
                NoticeMgr.Ins.removeNoticeImg(node)

            }
        }
        else if (this._player_curState == TeamPlayerState.unTeam) {
            let node = this.bottomTabbar.node.children[1].children[2]
            let a = TeamExpeditionModule.Ins.unTeam_InvitedDiction.getValue(this._teamType);
            if (a && a.length > 0) {
                NoticeMgr.Ins.addNoticeImg(node)
            }
            else {
                NoticeMgr.Ins.removeNoticeImg(node)
            }
        }
        else {
            this.bottomTabbar.node.children.forEach((value) => {
                let node = value.children[2]
                NoticeMgr.Ins.removeNoticeImg(node)
            })
        }


    }



    public onTabbarTap(index: number) {
        if (index == this.curSelectIndex) {
            return;
        }
        this.curSelectIndex = index;
        if (this._player_curState == TeamPlayerState.captain) {
            if (this._captainArgs) {
                this.gp_content.open(TeamCaptainApplyView, this._teamType)
            }
            else {
                if (this.curSelectIndex == 0) {
                    this.gp_content.open(TeamCaptainInviteView, { viewType_invite: viewTypeinvite.friend, teamType: this._teamType })
                }
                else if (this.curSelectIndex == 1) {
                    this.gp_content.open(TeamCaptainInviteView, { viewType_invite: viewTypeinvite.union, teamType: this._teamType })
                }
            }
        }
        else if (this._player_curState == TeamPlayerState.unTeam) {
            let viewData: TeamTeamMemberAddViewData = {
                teamType: this._teamType,
                unTeamViewType: TeamTeamMemberAddViewType.ReceiveInvitation
            }
            if (this.curSelectIndex == 0) {
                viewData.unTeamViewType = TeamTeamMemberAddViewType.applyTeam
            }
            this.gp_content.open(TeamTeamMemberAddView, viewData)
        }
        else if (this._player_curState == TeamPlayerState.TeamMember) {
            if (this.curSelectIndex == 0) {
                //好友邀请
                this.gp_content.open(TeamCaptainInviteView, { viewType_invite: viewTypeinvite.friend, teamType: this._teamType })
            }
            else {
                //蝶屋邀请
                this.gp_content.open(TeamCaptainInviteView, { viewType_invite: viewTypeinvite.union, teamType: this._teamType })
            }
        }
        this._udpateRed()
    }

    private initTabbar() {
        let a = [];
        if (this._player_curState == TeamPlayerState.captain) {
            if (this._captainArgs) {
                a = ['申\n请\n列\n表']
            }
            else {
                a = ['好\n友', '联\n盟']
            }
        }
        else if (this._player_curState == TeamPlayerState.unTeam) {
            a = ['推\n荐\n队\n伍', '收\n到\n邀\n请']
        }
        else if (this._player_curState == TeamPlayerState.TeamMember) {
            a = ['好\n友', '联\n盟']
        }
        let dataList = []
        a.forEach((value, index) => {
            let iData: ITabBarItemData = {
                text: value,
                background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
                backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
                index: index
            }
            dataList.push(iData)
        })
        this.bottomTabbar.onItemSelectCallback = this.onTabbarTap.bind(this);
        this.bottomTabbar.setData(dataList);
        this.bottomTabbar.setIndex(0);
    }

    public destroy(): void {
        if (this.gp_content != null) {
            this.gp_content.dispose();
            this.gp_content = null;
        }
        super.destroy();
    }
}
