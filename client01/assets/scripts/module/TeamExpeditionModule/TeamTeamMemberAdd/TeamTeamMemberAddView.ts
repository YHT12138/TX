import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";

import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { TeamType_TeamExpedition_Enum, TeamInfo_TeamExpedition_S2C } from "../../../proxy/proto/TeamExpeditionProto";
import { TeamExpeditionModule } from "../TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "../TeamExpeditionModuleEventType";
import { TeamTeamMemberAddListItemCompData, TeamTeamMemberAddListItemComp } from "./TeamTeamMemberAddListItemComp";


/**
 * 1推荐大厅列表，2.收到邀请列表（有忽略按钮）
 */
export enum TeamTeamMemberAddViewType {
	//申请入队，没有忽略按钮
	applyTeam = 1,
	//收到邀请
	ReceiveInvitation = 2
}

export interface TeamTeamMemberAddViewData {
	unTeamViewType: TeamTeamMemberAddViewType
	teamType: TeamType_TeamExpedition_Enum
}


/**
 * 无队伍---推荐列表和收到邀请（需要传入Team_TeamMember_AddViewData）
 */
@RefClass
export class TeamTeamMemberAddView extends BaseView {

	private _sl_root: ScrollerListComponent<TeamTeamMemberAddListItemCompData>;

	private _unTeamViewType: TeamTeamMemberAddViewType
	private teamType: TeamType_TeamExpedition_Enum

	constructor() {
		super();
		this.skinName = 'TeamExpedition/prefabs/Team_TeamMember_AddView'
	}

	public init(root: cc.Node) {
		super.init(root, false);
		this._sl_root = this.ResBase.getComponent("sl_root", ScrollerListComponent);
		this._sl_root.setItemComponent(TeamTeamMemberAddListItemComp)

	}

	public initRunData(args: TeamTeamMemberAddViewData) {
		this._unTeamViewType = args.unTeamViewType
		this.teamType = args.teamType
		if (this._unTeamViewType == TeamTeamMemberAddViewType.applyTeam) {
			//组队大厅列表
			TeamExpeditionModule.Ins.getTeamListRequest(this.teamType)
		}
		else {
			//收到邀请列表
			let list = TeamExpeditionModule.Ins.unTeamGetApplyRequest(this.teamType)
			this.updateList(undefined, [list])
		}
	}

	//更新整个列表
	private updateList(args: TeamExpeditionModule, arg1: any[]) {
		let dataList: TeamTeamMemberAddListItemCompData[] = []
		if (arg1 && arg1[0]) {
			let listDataAll: List<TeamInfo_TeamExpedition_S2C> = arg1[0]
			listDataAll.forEach((value) => {
				let teamInfo = value.team
				let right: any = (teamInfo.hangUpSectionId)
				if (!teamInfo.hangUpSectionId || teamInfo.hangUpSectionId == 0) right = '无'
				let fightString = `关卡限制：${right}`;
				let allFight: number = 0
				teamInfo.members.forEach((value) => {
					allFight += value.baseInfo.fightCap
				})
				let one: TeamTeamMemberAddListItemCompData = {
					teamName: teamInfo.name,
					teamId: teamInfo.id,
					teamLimit: fightString,
					viewType: this._unTeamViewType,
					teamType: this.teamType,
					teamDataList: teamInfo.members,
					fightNum: allFight
				}
				dataList.push(one)
			})
		}

		if (dataList.length > 1) {
			dataList.sort((a: TeamTeamMemberAddListItemCompData, b: TeamTeamMemberAddListItemCompData) => {
				let aL = a.teamDataList.length;
				let bL = b.teamDataList.length
				if (aL != bL) {
					return -(aL - bL)
				}
				return -(a.fightNum - b.fightNum)
			})
		}



		this._sl_root.replaceAll(dataList)
	}


	protected addEvents() {
		super.addEvents();
		TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.GetTeamHallList, this.updateList, this);

		TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UnTeamInviteList, this.updateList_invite, this);

		TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.UdpateUnTeamApplyList, this._updateApplyList, this);

	}

	protected removeEvents() {
		super.removeEvents();
		TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.GetTeamHallList, this.updateList, this);
		TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UnTeamInviteList, this.updateList_invite, this);
		TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.UdpateUnTeamApplyList, this._updateApplyList, this);

	}

	private updateList_invite() {
		if (this._unTeamViewType == TeamTeamMemberAddViewType.ReceiveInvitation) {
			let list = TeamExpeditionModule.Ins.unTeam_InvitedDiction.getValue(this.teamType)
			this.updateList(undefined, [list])
		}
	}

	//更新组队大厅
	private _updateApplyList(arg0, args) {
		if (args && args[0]) {
			let type = args[0]
			if (type == this.teamType) {
				if (this._unTeamViewType == TeamTeamMemberAddViewType.applyTeam) {
					//组队大厅列表
					TeamExpeditionModule.Ins.getTeamListRequest(this.teamType)
				}
			}
		}

	}

}
