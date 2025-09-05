import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { commonProgressBar } from "../../../component/ui/progressBar/commonProgressBar";
import { SecondAchievementTaskLO } from "../../../config/SecondAchievementTaskLO";
import { TaskLO } from "../../../config/TaskLO";
import { BTN_COLOR, ON_SHOW_DATA_TYPE, RANKING_TASK } from "../../../core/constant/ClientEnum";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { UIMgr } from "../../../core/manager/UIMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { TaskSubType_Task_Enum } from "../../../proxy/proto/TaskProto";
import { FriendProxy } from "../../../proxy/proxy/FriendProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RewardList } from "../../common/entites/base/RewardList";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { TaskModule } from "../TaskModule";
import { TaskModuleEventType } from "../types/TaskModuleEventType";
import { TaskItemVo } from "../Vos/TaskItemVo";
import { TaskVO } from "../Vos/TaskVO";

const { ccclass, property } = cc._decorator;
@ccclass
export class TaskItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	root_noode: cc.Node = undefined;

	@property(cc.Node)
	base_item_node: cc.Node = undefined;

	@property(cc.Label)
	lb_info: cc.Label = undefined;

	@property(commonProgressBar)
	progress_bar: commonProgressBar = undefined;

	@property(cc.Node)
	gone_img: cc.Node = undefined;

	@property(CommonButtonComponent)
	go_btn: CommonButtonComponent = undefined;

	@property(cc.Label)
	grade_lb: cc.Label = undefined;

	@property(cc.Node)
	grade_img: cc.Node = undefined;

	@property(cc.Label)
	exp_lb: cc.Label = undefined;

	private _data: TaskItemVo;
	public get data() {
		return this._data;
	}
	public set data(data: TaskItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private _dirty: boolean = false;
	private _baseItem: BaseItem = null;

	protected onLoad(): void {
		this._baseItem = this.base_item_node.getComponent(BaseItem);
		this._baseItem.touchEnable = true;
		this._baseItem.actionType = EntityActionType.Detial;
	}

	protected onEnable(): void {
		this.go_btn.addListener(BtnEventType.OnTouchTap, this._onGoBtnTouchEndHandler, this);
		TaskModule.Ins.addListener(TaskModuleEventType.UpdateOneTaskInfo, this._updateAchievementInfoHandler, this);
	}

	protected update(dt: number): void {
		if (this._dirty) {
			this._dirty = false;

			let taskCfg: SecondAchievementTaskLO | TaskLO = this.data.taskVo.config;
			let reward: RewardList = taskCfg.rewards;

			this.base_item_node.active = false;
			this.grade_img.active = false;
			this.grade_lb.node.active = false;
			if (this.exp_lb) {
				this.exp_lb.node.active = false;
			}
			let rewardEntity = reward.entites.get(0);
			if (this.data.isShowBaseItem) {
				this.base_item_node.active = true;
				this._baseItem.loader = rewardEntity;

				let expRewardEntity = reward.entites.get(1);
				if (expRewardEntity && this.exp_lb) {
					this.exp_lb.node.active = true;
					this.exp_lb.string = i18n`成就积分+${expRewardEntity.num}`;
				}
			} else {
				this.grade_img.active = true;
				this.grade_lb.node.active = true;
				this.grade_lb.string = `${rewardEntity.name}\n+${rewardEntity.num}`;
			}

			this.lb_info.string = taskCfg.desc;

			let curValue = 0;
			let maxValue = 0;
			if (RANKING_TASK.indexOf(taskCfg.subType) != -1) {
				if (this.data.taskVo.isDone) {
					curValue = 1;
					maxValue = 1;
				} else {
					curValue = 0;
					maxValue = 1;
				}
			} else {
				curValue = this.data.taskVo.key;
				maxValue = this.data.taskVo.target;
			}

			this.progress_bar.init(curValue, maxValue);

			// 按钮显隐
			if (this.data.taskVo.isTarget) {
				this.go_btn.node.active = false;
				this.gone_img.active = true;
			} else {
				this.gone_img.active = false;
				this.go_btn.node.active = true;

				// 按钮状态
				if (!taskCfg.jumpModule && !this.data.taskVo.isDone && taskCfg.subType != TaskSubType_Task_Enum.FriendShare) {
					this.go_btn.label.string = i18n("未达成");
					this.go_btn.color = BTN_COLOR.TASK_DAILY2;
					// this.go_btn.label.node.color = new cc.Color().fromHEX("#342310");
				} else if (this.data.taskVo.isDone) {
					this.go_btn.label.string = i18n("领取");
					this.go_btn.color = BTN_COLOR.TASK_DAILY;
					// this.go_btn.label.node.color = new cc.Color().fromHEX("#342310");
				} else {
					this.go_btn.label.string = i18n("前往");
					this.go_btn.color = BTN_COLOR.TASK_DAILY;
					// this.go_btn.label.node.color = new cc.Color().fromHEX("#342310");
				}
			}

			// 两帧后才显示出来，避免出现按钮、baseitem闪一闪的效果
			// TimeMgr.Ins.callLater(dt * 2, () => {
			// 	if (this.root_noode) {
			// 		this.root_noode.opacity = 255;
			// 	}
			// });
		}
	}

	protected onDisable(): void {
		this.go_btn.removeListener(BtnEventType.OnTouchTap, this._onGoBtnTouchEndHandler, this);
		TaskModule.Ins.removeListener(TaskModuleEventType.UpdateOneTaskInfo, this._updateAchievementInfoHandler, this);
	}

	protected onDestroy(): void {
		this._baseItem = null;
	}

	private _onGoBtnTouchEndHandler() {
		if (this.data.taskVo.isTarget) {
			return;
		}

		let taskCfg: SecondAchievementTaskLO | TaskLO = this.data.taskVo.config;

		if (this.data.taskVo.isDone) {
			TaskModule.Ins.GetTaskReward(taskCfg.type, taskCfg.code);
		} else {
			if (!taskCfg.jumpModule && taskCfg.subType != TaskSubType_Task_Enum.FriendShare) {
				return;
			}

			// 拉起分享界面就算完成任务
			if (taskCfg.subType == TaskSubType_Task_Enum.FriendShare) {
				SDKMgr.Ins.sdk.share({
					type: ON_SHOW_DATA_TYPE.None,
				});
				TimeMgr.Ins.callLater(2, () => {
					FriendProxy.Ins.FakeFriendShareRequest([]);
				})
				// UIMgr.Ins.close("TaskView");
				return;
			}

			if (UnlockMgr.Ins.checkPass(taskCfg.jumpModule, true).allow) {
				UIMgr.Ins.close("TaskView");
				JumpMgr.Ins.jumpTo(taskCfg.jumpModule);
			}
		}
	}

	private _updateAchievementInfoHandler(target: TaskModule, args: [TaskVO]) {
		let vo = args[0];
		if (vo.type != this._data.taskVo.type) {
			return;
		}

		// if (this.root_noode) {
		// 	this.root_noode.opacity = 0;
		// }
	}
}
