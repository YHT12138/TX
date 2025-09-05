import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { List } from "../../../extension/basecore/List";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { TeamMember_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { TeamType_TeamExpedition_Enum, ApplyTeam_TeamExpedition_C2S } from "../../../proxy/proto/TeamExpeditionProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { TeamExpeditionModule } from "../TeamExpeditionModule";
import { TeamTeamMemberAddTeamMemberComp, TeamTeamMemberAddTeamMemberCompData } from "./TeamTeamMemberAddMemberComp";
import { TeamTeamMemberAddViewType } from "./TeamTeamMemberAddView";



const { ccclass, property } = cc._decorator;


export interface TeamTeamMemberAddListItemCompData {
    teamName: string,
    teamLimit: string,
    /**玩家数据列表 */
    teamDataList: List<TeamMember_GameDef_S2C>,
    /**队伍id。用于加入队伍 */
    teamId: number,
    viewType: TeamTeamMemberAddViewType,
    fightNum: number,
    teamType: TeamType_TeamExpedition_Enum
}

/**
 *
 * 组队活动--无队伍--大厅推荐||收到邀请列表itemComp
 */
@ccclass
export class TeamTeamMemberAddListItemComp extends BaseComponent implements IListItem {

    @property(cc.Label)
    teamNameLb: cc.Label = null;

    @property(cc.Label)
    fightLb: cc.Label = null;

    @property(cc.Label)
    LimitLb: cc.Label = null;

    @property(CommonButtonComponent)
    addBtn: CommonButtonComponent = null;

    //忽略按钮（收到邀请忽略）
    @property(GameButton)
    ignoreBtn: GameButton = null;

    @property(ListView)
    teamList: ListView = null;

    public index: number;

    private _data: TeamTeamMemberAddListItemCompData = undefined
    set data(value: TeamTeamMemberAddListItemCompData) {
        this._data = value
        this.teamList.setItemComponent(TeamTeamMemberAddTeamMemberComp)
        this.teamNameLb.string = this._data.teamName
        this.LimitLb.string = this._data.teamLimit
        this.fightLb.string = `队伍战力:${NumberFormatUtils.formatNumStyle1(this._data.fightNum)}`

        let captainArr: TeamTeamMemberAddTeamMemberCompData[] = []
        let teamArr: TeamTeamMemberAddTeamMemberCompData[] = []
        let myId = PlayerModule.Ins.playerInfo.playerId
        this._data.teamDataList.forEach((value) => {
            let one: TeamTeamMemberAddTeamMemberCompData = {
                PlayerHeadInfo: value.baseInfo
            }
            if (myId != value.baseInfo.playerId) {
                teamArr.push(one)
            }
            else {
                captainArr.push(one)
            }
        })
        let main: TeamTeamMemberAddTeamMemberCompData[] = captainArr.concat(teamArr)
        let curLength = main.length
        let max = 5
        if (this._data.teamType == TeamType_TeamExpedition_Enum.TeamBoss) max = 3
        if (curLength < max) {
            for (let i = 0; i < max - curLength; i++) {
                main.push({ PlayerHeadInfo: undefined })
            }
        }
        this.teamList.dataProvider = main





        if (this._data.viewType == TeamTeamMemberAddViewType.ReceiveInvitation) {
            this.ignoreBtn.node.active = true
            this.addBtn.string = '同意'
            this.addBtn.color = BTN_COLOR.YELLOW

        }
        else {
            this.ignoreBtn.node.active = false
            this.addBtn.string = '申请'
            this.addBtn.color = BTN_COLOR.YELLOW

        }

        if (this._data.viewType == TeamTeamMemberAddViewType.applyTeam && TeamExpeditionModule.Ins.checkTeamHadApply(this._data.teamType, this._data.teamId)) {
            this.addBtn.string = '已申请'
            this.addBtn.color = BTN_COLOR.GRAY

        }


    }
    get data() {
        return this._data
    }

    protected onEnable(): void {
        this.addBtn.addListener(BtnEventType.OnTouchEnd, this._addTeamFun, this)
        this.ignoreBtn.addListener(BtnEventType.OnTouchEnd, this.ignoreFun, this)

    }

    protected onDisable(): void {
        this.addBtn.removeListener(BtnEventType.OnTouchEnd, this._addTeamFun, this)
        this.ignoreBtn.removeListener(BtnEventType.OnTouchEnd, this.ignoreFun, this)

    }

    //申请 //或者同意入队
    private _addTeamFun() {
        if (this._data.viewType == TeamTeamMemberAddViewType.ReceiveInvitation) {
            //收到邀请
            TeamExpeditionModule.Ins.memberAgreeTeamRequest(this._data.teamType, this._data.teamId)
        }
        else {
            //申请加入
            if (this.addBtn.string == '已申请') {
                PopMgr.Ins.show('已申请')
                return
            }

            let fun = () => {
                this.addBtn.string = '已申请'
                this.addBtn.color = BTN_COLOR.GRAY
            }
            let info: ApplyTeam_TeamExpedition_C2S = {
                id: this._data.teamId,
                teamType: this._data.teamType
            }
            TeamExpeditionModule.Ins.applyTeamRequest(info, fun)
        }
    }

    //忽略(队员收到邀请拒接入队)
    private ignoreFun() {
        TeamExpeditionModule.Ins.memberRejectTeamRequest(this._data.teamType, this._data.teamId)
    }


}
