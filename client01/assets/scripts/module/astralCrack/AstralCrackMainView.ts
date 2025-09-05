import { UIMgr } from "../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { TeamType_TeamExpedition_Enum } from "../../proxy/proto/TeamExpeditionProto";
import { CreatorTeamView } from "../TeamExpeditionModule/CreatorTeamView";
import { TeamExpeditionModule } from "../TeamExpeditionModule/TeamExpeditionModule";
import { TeamHallMainView, TeamHallMainViewData } from "../TeamExpeditionModule/TeamHallMainView";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { AstralCrackTeamDetailView } from "./AstralCrackTeamDetailView";



@RefClass
export class AstralCrackMainView extends BaseView {
    private _titleLb: GameLabel;
    private _remainTime: cc.Label;
    private _helpBtn: CommonButtonComponent;
    private _unTeamNode: cc.Node;
    private _rankBtn: CommonButtonComponent;
    private _rewardBtn: CommonButtonComponent;
    private _closeBtn: GameButton;
    private _achievementsBtn: CommonButtonComponent;
    private _haveTeamNode: cc.Node;
    private _teamHallBtn: CommonButtonComponent;
    private _creatorTeamBtn: CommonButtonComponent;
    private _teamMainBtn: CommonButtonComponent;

    private _teamName: GameLabel;


    private _teamFighCap: cc.Label;


    private teamType: TeamType_TeamExpedition_Enum = undefined;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyingMainView";
        this.isOpaque = true;
        this.ignoreWidgetTopAdjust = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._titleLb = this.ResBase.getComponent("titleLb", GameLabel);
        this._remainTime = this.ResBase.getComponent("remainTime", cc.Label);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._achievementsBtn = this.ResBase.getComponent("achievementsBtn", CommonButtonComponent);
        this._rewardBtn = this.ResBase.getComponent("rewardBtn", CommonButtonComponent);
        this._rankBtn = this.ResBase.getComponent("rankBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._unTeamNode = this.ResBase.getNode("unTeamNode");
        this._haveTeamNode = this.ResBase.getNode("haveTeamNode");
        this._teamHallBtn = this.ResBase.getComponent("teamHallBtn", CommonButtonComponent);
        this._creatorTeamBtn = this.ResBase.getComponent("creatorTeamBtn", CommonButtonComponent);
        this._teamMainBtn = this.ResBase.getComponent("teamMainBtn", CommonButtonComponent);
        this._teamFighCap = this.ResBase.getComponent("teamHangupNum", cc.Label);
        this._teamName = this.ResBase.getComponent("teamName", GameLabel);

    }


    public initRunData(args?: any): void {

        this._updateTeamInfo();
    }

    private _updateTeamInfo() {
        let teamInfo = TeamExpeditionModule.Ins.getTeamInfo(this.teamType);
        if (teamInfo && teamInfo.teamInfo && teamInfo.teamInfo.team) {
            //有队伍
            this._haveTeamNode.active = true;
            this._unTeamNode.active = false;
            this._teamFighCap.string = NumberFormatUtils.formatNumStyle1(teamInfo.teamInfo.team.fightCap);
            this._teamName.string = teamInfo.teamInfo.team.name;



        }
        else {
            //没有队伍
            this._haveTeamNode.active = false;
            this._unTeamNode.active = true;
        }
    }




    protected addEvents(): void {
        this._teamMainBtn.addListener(BtnEventType.OnTouchEnd, this._openTeamDetailView, this);
        this._teamHallBtn.addListener(BtnEventType.OnTouchEnd, this._openTeamHallView, this);
        this._creatorTeamBtn.addListener(BtnEventType.OnTouchEnd, this._creatorTeam, this);
        this._closeBtn.addListener(BtnEventType.OnTouchEnd, this.closeFun, this);


    }

    protected removeEvents(): void {
        this._teamMainBtn.removeListener(BtnEventType.OnTouchEnd, this._openTeamDetailView, this);
        this._teamHallBtn.removeListener(BtnEventType.OnTouchEnd, this._openTeamHallView, this);
        this._creatorTeamBtn.removeListener(BtnEventType.OnTouchEnd, this._creatorTeam, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchEnd, this.closeFun, this);

    }

    private _openTeamDetailView() {
        UIMgr.Ins.open(AstralCrackTeamDetailView, UILayerType.View, this.teamType)
    }

    private _openTeamHallView() {
        let a: TeamHallMainViewData = {
            teamType: this.teamType,
            // captainArgs: true,
            // TeamChallengeTitleStr: this._data.TeamChallengeTitleStr
        }
        UIMgr.Ins.open(TeamHallMainView, UILayerType.View, a)
    }

    private _creatorTeam() {
        UIMgr.Ins.open(CreatorTeamView, UILayerType.View, this.teamType)
    }

    protected closeFun(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close()
    }

}