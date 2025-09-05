import { BaseItem } from "../../../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../../../component/ui/list/ScrollerListComponent";
import { TimerManager } from "../../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../../extension/game/GameButton";
import { GameLabel } from "../../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { RoleSpine } from "../../../../../extension/game/RoleSpine";
import { UILayerType } from "../../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../../proxy/proto/ActivityProto";
import { TeamMember_GameDef_S2C } from "../../../../../proxy/proto/GameDefProto";
import { QuitTeam_TeamExpedition_C2S, TeamType_TeamExpedition_Enum } from "../../../../../proxy/proto/TeamExpeditionProto";
import { ActivityProxy } from "../../../../../proxy/proxy/ActivityProxy";
import { CreatorTeamView } from "../../../../TeamExpeditionModule/CreatorTeamView";
import { TeamExpeditionModule } from "../../../../TeamExpeditionModule/TeamExpeditionModule";
import { TeamPlayerState, TeamHallMainViewData, TeamHallMainView } from "../../../../TeamExpeditionModule/TeamHallMainView";
import { TeamHelpComp } from "../../../../TeamExpeditionModule/TeamHelpComp";
import { TeamHelpCompEvent } from "../../../../TeamExpeditionModule/TeamHelpCompEvent";
import { TeamMemberItem, TeamMemberItemData } from "../../../../TeamExpeditionModule/TeamMemberItem";
import { CommonButtonComponent } from "../../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../../common/entites/base/IEntityData";
import { PlayerModule } from "../../../../player/PlayerModule";
import { SummonerUtils } from "../../../../summoner/utils/SummonerUtils";
import { ActivityModule } from "../../../ActivityModule";
import { ActivityBaseView } from "../../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../../types/ActivityModuleEventType";



/**
 * 组队挂机主界面
 */
@RefClass
export class ActView372 extends ActivityBaseView {
    private _teamParentNode: cc.Node;
    private _TeamMainNode: TeamHelpComp;
    private _haveTeamNode_372: cc.Node;
    private _unTeamNode_372: cc.Node;
    private _ScrollView_reward: ScrollerListComponent<IEntityData>;
    private _btn_help: GameButton;
    private _lb_time: cc.Label;
    private _myModule: RoleSpine;
    private _myName1: cc.Label;
    private _scoreLb1: cc.Label;
    private _teamHangupNum: cc.Label;
    private _hangUp_time: cc.Label;
    private _getRewBtn: GameButton;
    private _teamMainName: cc.Label;
    private _ProgressBar: cc.ProgressBar;
    private _img_icon_full: GameSprite;

    //////////////////////////////////////////
    private _ActView372Item1: TeamMemberItem;
    private _ActView372Item2: TeamMemberItem;
    private _ActView372Item3: TeamMemberItem;
    private _ActView372Item4: TeamMemberItem;
    private _ActView372Item5: TeamMemberItem;
    private teamType = TeamType_TeamExpedition_Enum.TeamHangUp


    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/teamAct/372/ActView372'
    }

    public init(root: cc.Node): void {
        super.init(root)
        this._teamParentNode = this.ResBase.getNode("teamParentNode");
        this._teamParentNode.children.forEach((value, index) => {
            let num = index + 1
            this[`_ActView372Item${num}`] = value.getComponent(TeamMemberItem)
        })
        this._ScrollView_reward = this.ResBase.getComponent("ScrollView_reward", ScrollerListComponent);
        this._ScrollView_reward.setItemComponent(BaseItem)
        this._btn_help = this.ResBase.getComponent("btn_help", GameButton);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._myName1 = this.ResBase.getComponent("myName1", cc.Label);
        this._scoreLb1 = this.ResBase.getComponent("scoreLb1", cc.Label);
        this._myModule = this.ResBase.getComponent("myModule", RoleSpine);
        this._TeamMainNode = this.ResBase.getComponent("TeamMainNode", TeamHelpComp);
        this._TeamMainNode.init({ teamType: this.teamType })
        this._unTeamNode_372 = this.ResBase.getNode("unTeamNode_372");
        this._haveTeamNode_372 = this.ResBase.getNode("haveTeamNode_372");
        this._teamHangupNum = this.ResBase.getComponent("teamHangupNum", cc.Label);
        this._hangUp_time = this.ResBase.getComponent("hangUp_time", cc.Label);
        this._getRewBtn = this.ResBase.getComponent("getRewBtn", GameButton);
        this._teamMainName = this.ResBase.getComponent("teamMainName", cc.Label);
        this._ProgressBar = this.ResBase.getComponent("ProgressBar", cc.ProgressBar);
        this._img_icon_full = this.ResBase.getComponent("img_icon_full", GameSprite);

    }


    addEvents() {
        super.addEvents()
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._TeamMainNode.addListener(TeamHelpCompEvent.updateInfo, this._updateInfo, this)
        this._getRewBtn.addListener(BtnEventType.OnTouchEnd, this._getRewFun, this)
        this._haveTeamNode_372.on(cc.Node.EventType.TOUCH_END, this._closeDetail, this)
      
    }

    removeEvents() {
        super.removeEvents()
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)
        this._TeamMainNode.removeListener(TeamHelpCompEvent.updateInfo, this._updateInfo, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._getRewBtn.removeListener(BtnEventType.OnTouchEnd, this._getRewFun, this)
        this._haveTeamNode_372.off(cc.Node.EventType.TOUCH_END, this._closeDetail, this)
        this.stopTime_372()
    }

    private _closeDetail() {
        for (let i = 0; i < 5; i++) {
            let num = i + 1;
            let comp: TeamMemberItem = this[`_ActView372Item${num}`]
            if (comp.data.playerInfo && comp.btnNode.active) {
                comp.btnNode.active = false
            }
        }

    }


    //活动刷新只会更新奖励界面
    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {

            this._updateRewardList()
        }
    }





    updateView(params?: any) {
        super.updateView(params);
        this.decorateTimer(this._lb_time, '活动倒计时:');
        this._updateInfo()
        let dataList: IEntityData[] = []
        this.info.config[0].forEach((value) => {
            let a: IEntityData = {
                type: value[0][0],
                code: value[0][1],
                num: value[0][2],
            }
            dataList.push(a)
        })
        this._ScrollView_reward.dataProvider = dataList
    }


    //组队刷新要全部更新
    private _updateInfo() {
        let player = this._TeamMainNode.getSelfState()
        //确定身份
        if (player == TeamPlayerState.unTeam) {
            this._unTeamNode_372.active = true;
            this._haveTeamNode_372.active = false
            this._myModule.source = SummonerUtils.getSummonerSkinPath()
            this._myName1.string = PlayerModule.Ins.playerInfo.name
        }
        else {
            this._unTeamNode_372.active = false;
            this._haveTeamNode_372.active = true
            this._updateTeamList()
        }
        this._updateRewardList()
    }







    /**
     * 组队队员列表更新
     */
    private _updateTeamList() {
        let team = this._TeamMainNode.getTeamInfo().teamInfo.team
        this._teamMainName.string = `${team.name}`
        let captainId = team.leader;
        let teamList = team.members
        let captainArr: TeamMember_GameDef_S2C[] = []
        let teamArr: TeamMember_GameDef_S2C[] = []
        teamList.forEach((value) => {
            if (value.baseInfo.playerId == captainId) {
                captainArr.push(value)
            }
            else {
                teamArr.push(value)
            }
        })
        let mainArr: TeamMember_GameDef_S2C[] = captainArr.concat(teamArr);
        for (let i = 0; i < 5; i++) {
            let info = mainArr[i]
            let itemData: TeamMemberItemData = {
                playerInfo: undefined,
                teamType: this.teamType
            }
            let num = i + 1;
            let comp: TeamMemberItem = this[`_ActView372Item${num}`]
            if (info) itemData.playerInfo = info.baseInfo
            comp.data = itemData
        }
    }



    private _timer372: NodeJS.Timeout = undefined


    private stopTime_372() {
        if (this._timer372) {
            clearInterval(this._timer372)
            this._timer372 = undefined
        }
    }

    /**
     * 挂机奖励更新
     */
    private _updateRewardList() {
        this.stopTime_372()
        //上一次领取的时间戳
        let preTime = this.data

        let members = 1
        if (this._TeamMainNode.getSelfState() != TeamPlayerState.unTeam) {
            let team = this._TeamMainNode.getTeamInfo().teamInfo.team
            members = team.members.length;
        }
        this._teamHangupNum.string = `挂机效率：${this.info.config[1][members - 1][2]}%`

        this._scoreLb1.string = `${this.info.config[1][members - 1][2]}%`

        let max = this.info.config[2]
        let timeIs = TimerManager.Ins.getServerTime();
        let passTime = timeIs - preTime

        if (passTime > max) {
            passTime = max
            this._hangUp_time.string = TimerManager.Ins.getFormatBySecond1(passTime)
            this._ProgressBar.progress = 1
        }
        else {
            this._hangUp_time.string = TimerManager.Ins.getFormatBySecond1(passTime)
            this._ProgressBar.progress = passTime / max
            this._timer372 = setInterval(() => {
                passTime++
                if (passTime > max) {
                    //满了用这个
                    this._getRewBtn.node.children[1].getComponent(GameSprite).source = 'activity/ui/teamAct/auto/qdhd_img_ziy1'
                    this._img_icon_full.node.opacity = 255
                    this._ProgressBar.progress = 1
                    this.stopTime_372()
                }
                else {
                    this._getRewBtn.node.children[1].getComponent(GameSprite).source = 'activity/ui/teamAct/auto/qdhd_img_ziy2'
                    this._img_icon_full.node.opacity = 0
                    this._hangUp_time.string = TimerManager.Ins.getFormatBySecond1(passTime)
                    this._ProgressBar.progress = passTime / max
                }
            }, 1000)
        }

    }


    //领取奖励
    private _getRewFun() {
        let preTime = this.data
        let timeIs = TimerManager.Ins.getServerTime();
        let passTime = timeIs - preTime
        let min = this.info.config[3];

        if (passTime < min) {
            PopMgr.Ins.show('挂机时间太短，不可领取奖励')
        }
        else {
            ActivityModule.Ins.doCommonOperation({ code: this.code })
        }
    }

}