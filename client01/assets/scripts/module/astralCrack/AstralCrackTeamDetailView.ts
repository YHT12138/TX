
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../config/ConstLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { TeamType_TeamExpedition_Enum } from "../../proxy/proto/TeamExpeditionProto";
import { TeamCaptainApplyView } from "../TeamExpeditionModule/TeamCaptainApply/TeamCaptainApplyView";
import { TeamExpeditionModule } from "../TeamExpeditionModule/TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "../TeamExpeditionModule/TeamExpeditionModuleEventType";
import { TeamPlayerState } from "../TeamExpeditionModule/TeamHallMainView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { PlayerModule } from "../player/PlayerModule";
import { AstralCrackTeamDetailItemComp, AstralCrackTeamDetailItemCompData } from "./comp/AstralCrackTeamDetailItemComp";





/**
 * 队伍详情界面
 * 
 */
@RefClass
export class AstralCrackTeamDetailView extends BasePanel {
    private _content: ScrollerListComponent<AstralCrackTeamDetailItemCompData>;
    private _quitTeamBtn: GameButton;
    private _changCaptainBtn: GameButton;
    private _applyListBtn: GameButton;
    private _changeTeamNode: cc.Node;


    private _img_avatarleft11: GameSprite;
    private _img_avatarleft22: GameSprite;
    private _nameLeft: GameLabel;
    private _nameRight: GameLabel;
    private _chooseNode: cc.Node;
    private _btnConfirm: CommonButtonComponent;
    private _btnCancle: CommonButtonComponent;


    private _choosePlayerId: number = undefined;
    private _playerId1 = undefined;
    private _playerId2 = undefined;

    private _teamType: TeamType_TeamExpedition_Enum = undefined;
    private _teamIndexList = new List<number>()

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetChallengePanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(AstralCrackTeamDetailItemComp);
        this._applyListBtn = this.ResBase.getComponent("applyListBtn", GameButton);
        this._changeTeamNode = this.ResBase.getNode("changeTeamNode");
        this._img_avatarleft11 = this.ResBase.getComponent("img_avatarleft11", GameSprite);
        this._img_avatarleft22 = this.ResBase.getComponent("img_avatarleft22", GameSprite);
        this._nameLeft = this.ResBase.getComponent("nameLeft", GameLabel);
        this._nameRight = this.ResBase.getComponent("nameRight", GameLabel);
        this._chooseNode = this.ResBase.getNode("chooseNode");
        this._btnConfirm = this.ResBase.getComponent("btnConfirm", CommonButtonComponent);

        this._btnCancle = this.ResBase.getComponent("btnCancle", CommonButtonComponent);

        this._changCaptainBtn = this.ResBase.getComponent("changCaptainBtn", GameButton);
        this._quitTeamBtn = this.ResBase.getComponent("quitTeamBtn", GameButton);
    }


    public initRunData(args: TeamType_TeamExpedition_Enum): void {
        if (!args) return;
        this._cancelFun();
        this._teamType = args;
        this._teamIndexList.clear();
        this._updateAllView();
    }

    private _updateAllView() {
        this._updataBtn();
        this._updataTeamList();
    }

    private _updataTeamList() {
        this._teamIndexList.clear();
        let dataList: AstralCrackTeamDetailItemCompData[] = []
        let teamInfo = TeamExpeditionModule.Ins.getTeamInfo(this._teamType);
        if (teamInfo && teamInfo.teamInfo && teamInfo.teamInfo.team && teamInfo.teamInfo.team.members) {
            teamInfo.teamInfo.team.members.forEach((value, index) => {
                let ccc: AstralCrackTeamDetailItemCompData = {
                    pos: index + 1,
                    changeFun: this._changeTeamPos.bind(this),
                    playerInfo: value.baseInfo,
                    isShowChangePos: index != 1,
                    isShowKickPos: false,
                    kickFun: this._kickPlayer.bind(this)
                }
                this._teamIndexList.push(value.baseInfo.playerId);
                dataList.push(ccc);
            })
        }

        let state = TeamExpeditionModule.Ins.getSelfState(this._teamType);
        if (state == TeamPlayerState.captain) {
            //踢出按钮更新；
            let myId = PlayerModule.Ins.playerInfo.playerId;
            dataList.forEach((value) => {
                if (value.playerInfo.playerId != myId) {
                    value.isShowKickPos = true;
                }
            })
        }

        this._content.replaceAll(dataList);
    }

    /**改变顺序 */
    private _changeTeamPos(pos: number) {
        //pos==2   12换
        //pos==3   23换
        //必须12和23同时存在才能交换；
        let pos1 = this._teamIndexList.get(0);
        let pos2 = this._teamIndexList.get(1);
        let pos3 = this._teamIndexList.get(1);
        let newList = new List<number>();
        if (pos == 2 && pos1 && pos2) {
            newList.push(pos2);
            newList.push(pos1);
            if (pos3) newList.push(pos3);
        }
        else if (pos == 3 && pos2 && pos3) {
            newList.push(pos1);
            newList.push(pos3);
            newList.push(pos2);
        }
        if (newList.length > 0) {
            TeamExpeditionModule.Ins.changeTeamIndex(this._teamType, newList);
        }
    }

    /**踢出玩家 */
    private _kickPlayer(id: number, name: string) {
        let needTp: ICommonTipsDialogData = {
            commonTips: `是否将${name}逐出队伍？`,
            btnStyle: { cancel: { text: '取消', color: BTN_COLOR.PURPLE }, confirm: { text: '确认', color: BTN_COLOR.YELLOW } },
            clickCB: (ret: { type: number }) => {
                if (ret.type == 1) {
                    TeamExpeditionModule.Ins.tickMemberRequest({ teamType: this._teamType, playerId: id });
                }
            }
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, needTp)
    }

    private _updataBtn() {
        let state = TeamExpeditionModule.Ins.getSelfState(this._teamType);
        let showChangeBtn = false;
        let showApplyBtn = false;

        if (state == TeamPlayerState.captain) {
            showChangeBtn = true;
            showApplyBtn = true;
        }

        UIUtils.setGrey(this._changCaptainBtn.node, !showChangeBtn);
        UIUtils.setGrey(this._applyListBtn.node, !showApplyBtn);
    }



    private _openApplyListView() {
        let state = TeamExpeditionModule.Ins.getSelfState(this._teamType);
        if (state == TeamPlayerState.captain) {
            //满人不让点击；
            let teamInfo = TeamExpeditionModule.Ins.getTeamInfo(this._teamType);
            if (teamInfo.teamInfo.team.members.length >= 3) {
                PopMgr.Ins.show('队伍已满');
                return
            }
            UIMgr.Ins.open(TeamCaptainApplyView, UILayerType.View, this._teamType);
        }
        else {
            PopMgr.Ins.show('您不是队长');
        }
    }

    private _quitTeamFun() {
        TeamExpeditionModule.Ins.quitTeamRequest({ teamType: this._teamType });
    }

    /**打开转移队长界面 */
    private _openChangeCaptainFun() {
        let state = TeamExpeditionModule.Ins.getSelfState(this._teamType);
        let teamInfo = TeamExpeditionModule.Ins.getTeamInfo(this._teamType);
        let length = teamInfo.teamInfo.team.members.length;
        if (state == TeamPlayerState.captain) {
            if (length <= 1) {
                PopMgr.Ins.show('暂无转让对象')
                return
            }
            this._choosePlayerId = undefined;
            this._changeTeamNode.active = true;
            this._chooseNode.active = false;
            this._playerId1 = undefined;
            this._playerId1 = undefined;

            let player1: BaseInfo_GameDef_S2C = undefined;
            let player2: BaseInfo_GameDef_S2C = undefined;


            let myId = PlayerModule.Ins.playerInfo.playerId;
            teamInfo.teamInfo.team.members.forEach((value) => {
                if (myId != value.baseInfo.playerId) {
                    if (!player1) {
                        player1 = value.baseInfo;
                        return
                    }
                    else if (!player2) {
                        player2 = value.baseInfo;
                    }
                }
            })


            if (player1) {
                this._nameLeft.node.parent.active = true;
                this._nameLeft.string = player1.name;
                this._img_avatarleft11.source = this.avatar(player1);
            }
            else {
                this._nameLeft.node.parent.active = false;
            }

            if (player2) {
                this._nameRight.node.parent.active = true;
                this._nameRight.string = player2.name;
                this._img_avatarleft22.source = this.avatar(player2);
            }
            else {
                this._nameRight.node.parent.active = false;
            }
            this._playerId1 = player1;
            this._playerId2 = player2;

        }
        else {
            PopMgr.Ins.show('您不是队长')
        }
    }


    private avatar(player: BaseInfo_GameDef_S2C): string {
        let avatar = player?.avatar
        if (!avatar) avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]
        if (avatar.indexOf("https://") >= 0) {
            return avatar

        } else {
            return ResPathUtils.getShuzhiPath(avatar)
        }
    }


    /**全量更新队伍信息 */
    private _teamDataUpdate() {
        let state = TeamExpeditionModule.Ins.getSelfState(this._teamType);
        if (state == TeamPlayerState.unTeam) {
            //离队了，关闭界面
            this.close();
        }
        else {
            this._updateAllView();
        }
    }

    private _choose11() {
        this._choosePlayerId = this._playerId1;
        this._chooseNode.active = true;

        //坐标转移
        let pos = this._img_avatarleft11.node.parent.convertToWorldSpaceAR(this._img_avatarleft11.node.getPosition())
        pos = this._chooseNode.parent.convertToNodeSpace(pos);
        this._chooseNode.setPosition(pos);
    }
    private _choose22() {
        this._choosePlayerId = this._playerId2;
        this._chooseNode.active = true;

        //坐标转移
        let pos = this._img_avatarleft22.node.parent.convertToWorldSpaceAR(this._img_avatarleft22.node.getPosition())
        pos = this._chooseNode.parent.convertToNodeSpace(pos);
        this._chooseNode.setPosition(pos);
    }

    private _confirmFun() {
        if (this._choosePlayerId) {
            TeamExpeditionModule.Ins.transLeaderRequest(this._teamType, this._choosePlayerId);
        }
        else {
            PopMgr.Ins.show('请选择转移玩家')
        }
    }

    private _cancelFun() {
        this._changeTeamNode.active = false;
        this._chooseNode.active = false;
        this._choosePlayerId = undefined;
        this._playerId1 = undefined;
        this._playerId1 = undefined;
    }

    protected addEvents(): void {
        super.addEvents();
        this._quitTeamBtn.addListener(BtnEventType.OnTouchEnd, this._quitTeamFun, this);
        this._changCaptainBtn.addListener(BtnEventType.OnTouchEnd, this._openChangeCaptainFun, this);
        this._applyListBtn.addListener(BtnEventType.OnTouchEnd, this._openApplyListView, this);

        this._img_avatarleft11.node.on(cc.Node.EventType.TOUCH_END, this._choose11, this);
        this._img_avatarleft22.node.on(cc.Node.EventType.TOUCH_END, this._choose22, this);

        this._btnConfirm.addListener(BtnEventType.OnTouchEnd, this._confirmFun, this);
        this._btnCancle.addListener(BtnEventType.OnTouchEnd, this._cancelFun, this);


        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UdpateTeamInfo, this._teamDataUpdate, this);

    }

    protected removeEvents(): void {
        super.removeEvents();

        this._quitTeamBtn.removeListener(BtnEventType.OnTouchEnd, this._quitTeamFun, this);
        this._changCaptainBtn.removeListener(BtnEventType.OnTouchEnd, this._openChangeCaptainFun, this);
        this._applyListBtn.removeListener(BtnEventType.OnTouchEnd, this._openApplyListView, this);

        this._img_avatarleft11.node.off(cc.Node.EventType.TOUCH_END, this._choose11, this);
        this._img_avatarleft22.node.off(cc.Node.EventType.TOUCH_END, this._choose22, this);


        this._btnConfirm.removeListener(BtnEventType.OnTouchEnd, this._confirmFun, this);
        this._btnCancle.removeListener(BtnEventType.OnTouchEnd, this._cancelFun, this);

        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UdpateTeamInfo, this._teamDataUpdate, this);
        this._teamIndexList.clear();
    }

}