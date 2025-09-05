import { ListView } from "../../../../../component/ui/list/ListView";
import { TimerManager } from "../../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../../core/manager/UIMgr";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../../extension/game/GameButton";
import { GameLabel } from "../../../../../extension/game/GameLabel";
import { RoleSpine } from "../../../../../extension/game/RoleSpine";
import { UILayerType } from "../../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../../proxy/proto/ActivityProto";
import { TeamMember_GameDef_S2C } from "../../../../../proxy/proto/GameDefProto";
import { TeamType_TeamExpedition_Enum } from "../../../../../proxy/proto/TeamExpeditionProto";

import { TeamPlayerState } from "../../../../TeamExpeditionModule/TeamHallMainView";
import { TeamHelpComp, TeamHelpCompData } from "../../../../TeamExpeditionModule/TeamHelpComp";
import { TeamHelpCompEvent } from "../../../../TeamExpeditionModule/TeamHelpCompEvent";
import { TeamMemberItem, TeamMemberItemData } from "../../../../TeamExpeditionModule/TeamMemberItem";
import { CommonButtonComponent } from "../../../../common/component/CommonButtonComponent";
import { CommonProgressRewardsComp } from "../../../../common/component/CommonProgressRewardsComp";
import { CommonRewardsDetailComp } from "../../../../common/component/CommonRewardsDetailComp";
import { IEntityData } from "../../../../common/entites/base/IEntityData";
import { PlayerModule } from "../../../../player/PlayerModule";
import { SummonerUtils } from "../../../../summoner/utils/SummonerUtils";
import { ActivityModule } from "../../../ActivityModule";
import { ActivityBaseView } from "../../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../../types/ActivityModuleEventType";

import { RewardScrItemComp, rewardScrItemCompData } from "../RewardScrItemComp";
import { ActView371RewardItemCompData } from "./ActView371RewardItemComp";
import { ActView371RewardView } from "./ActView371RewardView";



/**
 * 组队达标界面
 */
@RefClass
export class ActView371 extends ActivityBaseView {
    private _teamParentNode: cc.Node;
    private _haveTeamNode_371: cc.Node;
    private _unTeamNode_371: cc.Node;
    private _btn_help: GameButton;
    private _lb_time: GameLabel;
    private _myModule: RoleSpine;
    private _myName1: cc.Label;
    private _scoreLb1: cc.Label;
    private _btn_reward: CommonButtonComponent;
    private _rewardsList: ListView;
    private _scrollView: CommonProgressRewardsComp;
    private _TeamMainNode: TeamHelpComp;
    private _teamMainName: cc.Label;
    private _commonRewardsDetailComp: CommonRewardsDetailComp;

    ////////////////////////////////////////////////////////
    private _ActView372Item1: TeamMemberItem;
    private _ActView372Item2: TeamMemberItem;
    private _ActView372Item3: TeamMemberItem;
    private _ActView372Item4: TeamMemberItem;
    private _ActView372Item5: TeamMemberItem;

    public code: EActivityType_Activity_Enum = EActivityType_Activity_Enum.TeamRecharge

    private teamType = TeamType_TeamExpedition_Enum.TeamRecharge



    private allNum = 0
    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/teamAct/371/ActView371'
    }

    public init(root: cc.Node): void {
        super.init(root)
        this._teamParentNode = this.ResBase.getNode("teamParentNode");
        this._teamParentNode.children.forEach((value, index) => {
            let num = index + 1
            this[`_ActView372Item${num}`] = value.getComponent(TeamMemberItem)
        })

        this._btn_help = this.ResBase.getComponent("btn_help", GameButton);
        this._btn_reward = this.ResBase.getComponent("btn_reward", CommonButtonComponent);
        this._TeamMainNode = this.ResBase.getComponent("TeamMainNode", TeamHelpComp);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._myModule = this.ResBase.getComponent("myModule", RoleSpine);
        this._myName1 = this.ResBase.getComponent("myName1", cc.Label);
        this._scoreLb1 = this.ResBase.getComponent("scoreLb1", cc.Label);
        this._rewardsList = this.ResBase.getComponent("rewardsList", ListView);
        this._rewardsList.setItemComponent(RewardScrItemComp)
        this._scrollView = this.ResBase.getComponent("scrollView", CommonProgressRewardsComp);
        this._teamMainName = this.ResBase.getComponent("teamMainName", cc.Label);

        let data: TeamHelpCompData = {
            teamType: this.teamType,
        }
        this._TeamMainNode.init(data)
        this._unTeamNode_371 = this.ResBase.getNode("unTeamNode_371");
        this._haveTeamNode_371 = this.ResBase.getNode("haveTeamNode_371");
        this._commonRewardsDetailComp = this.ResBase.getComponent("commonRewardsDetailComp", CommonRewardsDetailComp);


    }


    addEvents() {
        super.addEvents()
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._btn_reward.addListener(BtnEventType.OnTouchEnd, this._openRewardview, this)
        this._TeamMainNode.addListener(TeamHelpCompEvent.updateInfo, this._updateInfo, this)
        this._haveTeamNode_371.on(cc.Node.EventType.TOUCH_END, this._closeDetail, this)

    }

    removeEvents() {
        super.removeEvents()
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._btn_reward.removeListener(BtnEventType.OnTouchEnd, this._openRewardview, this)
        this._TeamMainNode.removeListener(TeamHelpCompEvent.updateInfo, this._updateInfo, this)
        this._haveTeamNode_371.off(cc.Node.EventType.TOUCH_END, this._closeDetail, this)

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



    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.updateView()
        }
    }


    private _openRewardview() {
        let dataList: ActView371RewardItemCompData[] = []
        this.info.config[0].forEach((value) => {
            let b: IEntityData[] = []
            value[2].forEach((rew) => {
                b.push({ type: rew[0], code: rew[1], num: rew[2] })
            })
            let a: ActView371RewardItemCompData = {
                rank: `${value[1]}分`,
                dataList: b,
            }
            dataList.push(a)
        })


        UIMgr.Ins.open(ActView371RewardView, UILayerType.View, dataList)
    }


    //顶部达标领取
    private rewardClick(data: rewardScrItemCompData, pos: cc.Vec3) {



        this._commonRewardsDetailComp.showRewards(data.itemData, pos, cc.v2(0, 0))



    }


    updateView(params?: any) {
        super.updateView(params);
        this.decorateTimer(this._lb_time, '活动倒计时:');

        this._updateInfo()
    }




    //组队信息更新必须刷新全部界面
    private _updateInfo() {
        let player = this._TeamMainNode.getSelfState()
        //确定身份
        if (player == TeamPlayerState.unTeam) {
            this._unTeamNode_371.active = true;
            this._haveTeamNode_371.active = false
            this._myModule.source = SummonerUtils.getSummonerSkinPath()
            this._myName1.string = PlayerModule.Ins.playerInfo.name
            //拿个人达标的数据显示
            this._scoreLb1.string = ActivityModule.Ins.getData(EActivityType_Activity_Enum.PersonalRecharge)?.score ?? 0
        }
        else {
            this._unTeamNode_371.active = false;
            this._haveTeamNode_371.active = true
            this._updateTeamList()

            this._updateRewardList()
        }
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

        this.allNum = 0

        let mainArr: TeamMember_GameDef_S2C[] = captainArr.concat(teamArr);
        let myId = PlayerModule.Ins.playerInfo.playerId
        for (let i = 0; i < 5; i++) {
            let info = mainArr[i]
            let itemData: TeamMemberItemData = {
                playerInfo: undefined,
                labelStr: '积分：0',
                teamType: this.teamType
            }
            let num = i + 1;
            let comp: TeamMemberItem = this[`_ActView372Item${num}`]
            if (info) {
                itemData.playerInfo = info.baseInfo
                let useNum = info.key ?? 0
                if (myId == info.baseInfo.playerId) {
                    useNum = ActivityModule.Ins.getData(EActivityType_Activity_Enum.PersonalRecharge)?.score ?? 0
                }
                itemData.labelStr = `积分：${useNum}`
                this.allNum += useNum
            }
            comp.data = itemData
        }
    }

    /**
     * 组队奖励更新
     */
    private _updateRewardList() {
        let dataList: rewardScrItemCompData[] = []
        let needNum = []

        this.info.config[0].forEach((value) => {
            let b: IEntityData[] = []
            value[2].forEach((rew) => {
                b.push({ type: rew[0], code: rew[1], num: rew[2] })
            })

            let a: rewardScrItemCompData = {
                itemData: b,
                num: value[1],
                onClick: this.rewardClick.bind(this),
                closeImg: value[3][0],
                openImg: value[3][1],
            }
            dataList.push(a)
            needNum.push(value[1])

        })
        this._scrollView.setListData(dataList);
        this._scrollView.setSections(needNum);
        //全部加起来的
        this._scrollView.setProgress(this.allNum);
        this._scrollView.scrollToProgress(this.allNum);

    }





}