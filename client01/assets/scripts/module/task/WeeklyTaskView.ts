import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { TaskModule } from "./TaskModule";
import { TaskModuleEventType } from "./types/TaskModuleEventType";
import { ReceieveWeekTaskBoxReward_Task_C2S, TaskType_Task_Enum, Task_Task_S2C } from "../../proxy/proto/TaskProto";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { DailyTaskRewardBoxComp } from "./component/DailyTaskRewardBoxComp";
import { DailyTaskRewardBox, DailyTaskRewardBoxCompVo } from "./Vos/DailyTaskRewardBoxCompVo";
import { List } from "../../extension/basecore/List";
import { TaskProxy } from "../../proxy/proxy/TaskProxy";
import { TaskVO } from "./Vos/TaskVO";
import { TaskItemVo } from "./Vos/TaskItemVo";
import { TaskItem } from "./component/TaskItem";
import { WeekTaskBoxRewardLO } from "../../config/WeekTaskBoxRewardLO";
import { GameLabel } from "../../extension/game/GameLabel";

@RefClass
export class WeeklyTaskView extends BaseView {
	// view01相关节点组件
	public sl_root: ScrollerListComponent<TaskItemVo>;
	public taskProgressBar: commonProgressBar;
	private reward_box_01: DailyTaskRewardBoxComp;
	private reward_box_02: DailyTaskRewardBoxComp;
	private reward_box_03: DailyTaskRewardBoxComp;
	private reward_box_04: DailyTaskRewardBoxComp;
	private reward_box_05: DailyTaskRewardBoxComp;
	private activation_lb: cc.Label;

	private proxy: TaskModule = TaskModule.Ins;

	constructor() {
		super();
		this.skinName = "task/prefabs/view/daily_task_view";
	}

	public init(root: cc.Node) {
		super.init(root, false);

		this.sl_root = this.ResBase.getComponent("sl_root", ScrollerListComponent);
		this.sl_root.setItemComponent(TaskItem);
		this.taskProgressBar = this.ResBase.getComponent("taskProgressBar", commonProgressBar);
		this.reward_box_01 = this.ResBase.getComponent("reward_box_01", DailyTaskRewardBoxComp);
		this.reward_box_02 = this.ResBase.getComponent("reward_box_02", DailyTaskRewardBoxComp);
		this.reward_box_03 = this.ResBase.getComponent("reward_box_03", DailyTaskRewardBoxComp);
		this.reward_box_04 = this.ResBase.getComponent("reward_box_04", DailyTaskRewardBoxComp);
		this.reward_box_05 = this.ResBase.getComponent("reward_box_05", DailyTaskRewardBoxComp);
		this.activation_lb = this.ResBase.getComponent("activation_lb", cc.Label);

		this.ResBase.getComponent("typeTotalNameLabel",GameLabel).string = "周活跃";
	}

	public initRunData() {
		super.initRunData();

		this._initListTask();
		this.updateTopProgress();
	}

	public _initListTask() {
		let dataProvider = [];
		let taskInfo = TaskModule.Ins.taskAllInfo.getValue(TaskType_Task_Enum.Week);
		taskInfo.foreach((code: number, taskVo: TaskVO, index: number) => {
			let vo: TaskItemVo = {
				isShowBaseItem: false,
				taskVo: taskVo,
			};
			dataProvider.push(vo);
		});

		dataProvider.sort((a: TaskItemVo, b: TaskItemVo) => {
			if (a.taskVo.isTarget != b.taskVo.isTarget) {
				return a.taskVo.isTarget ? 1 : -1;
			}
			if (a.taskVo.isDone != b.taskVo.isDone) {
				return a.taskVo.isDone ? -1 : 1;
			}
			return a.taskVo.code - b.taskVo.code;
		});
		this.sl_root.dataProvider = dataProvider;
	}

	protected addEvents() {
		super.addEvents();
		this.reward_box_01.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
		this.reward_box_02.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
		this.reward_box_03.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
		this.reward_box_04.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
		this.reward_box_05.node.on(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);

		this.proxy.addListener(TaskModuleEventType.WeekTaskListInfoUpdate, this._updateListTask, this);
		this.proxy.addListener(TaskModuleEventType.WeekTaskBaseInfoUpdate, this._onDailyTaskInfoUpdateHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.reward_box_01.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
		this.reward_box_02.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
		this.reward_box_03.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
		this.reward_box_04.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);
		this.reward_box_05.node.off(cc.Node.EventType.TOUCH_END, this._onTouchRewardBoxHandler, this);

		this.proxy.removeListener(TaskModuleEventType.WeekTaskListInfoUpdate, this._updateListTask, this);
		this.proxy.removeListener(TaskModuleEventType.WeekTaskBaseInfoUpdate, this._onDailyTaskInfoUpdateHandler, this);
	}

	private _onDailyTaskInfoUpdateHandler() {
		this.updateTopProgress();
	}

	private _updateListTask(target: TaskModule, args: [List<Task_Task_S2C>]) {
		let tasks: List<Task_Task_S2C> = args[0];
		if (!tasks || tasks.length == 0) {
			return;
		}

		// 排序前的index
		let indexBeforeSort = -1;
		for (let i = 0, len = this.sl_root.dataProvider.length; i < len; i++) {
			let data = this.sl_root.dataProvider[i];
			if (data.taskVo.code == tasks.get(0).code) {
				indexBeforeSort = i;
				break;
			}
		}

		// 排序
		this.sl_root.dataProvider.sort((a: TaskItemVo, b: TaskItemVo) => {
			if (a.taskVo.isTarget != b.taskVo.isTarget) {
				return a.taskVo.isTarget ? 1 : -1;
			}
			if (a.taskVo.isDone != b.taskVo.isDone) {
				return a.taskVo.isDone ? -1 : 1;
			}
			return a.taskVo.code - b.taskVo.code;
		});

		// 排序后的index
		let indexAfterSort = -1;
		for (let i = 0, len = this.sl_root.dataProvider.length; i < len; i++) {
			let data = this.sl_root.dataProvider[i];
			if (data.taskVo.code == tasks.get(0).code) {
				indexAfterSort = i;
				break;
			}
		}

		// 如果刷新时前后顺序有变化则刷新所有item，否则更新数据变化项
		if (indexBeforeSort == indexAfterSort) {
			let vo = this.sl_root.dataProvider[indexBeforeSort];
			this.sl_root.updateItem(indexBeforeSort, vo);
		} else {
			this.sl_root.dataProvider.forEach((vo: TaskItemVo, index: number) => {
				indexAfterSort;
				this.sl_root.updateItem(index, vo);
			});
		}
	}

	/**点中箱子 */
	private _onTouchRewardBoxHandler(e: cc.Event.EventTouch) {
		let cutTarget = e.currentTarget;
		if (!cutTarget) {
			return;
		}
		let item = cutTarget.getComponent(DailyTaskRewardBoxComp);
		if (!item) {
			return;
		}
		let vo: DailyTaskRewardBoxCompVo = item.data;
		if (vo.status == DailyTaskRewardBox.Achieve) {
			// 领取奖励
			let c2s: ReceieveWeekTaskBoxReward_Task_C2S = new ReceieveWeekTaskBoxReward_Task_C2S();
			c2s.type = TaskType_Task_Enum.Week;
			c2s.pros = new List<number>().push(vo.cfg.progress);
			TaskProxy.Ins.ReceieveWeekTaskBoxRewardRequest(c2s, []);
		} else {
			// 预览奖励
		}
	}

	/**
	 * 更新顶部奖励箱子
	 */
	public updateTopProgress() {
		this.activation_lb.string = this.proxy.weekTask.exp + "";

		this.taskProgressBar.maxValue = WeekTaskBoxRewardLO.store.getValueByIndex(TaskModule.BOX_NUM - 1).progress;
		this.taskProgressBar.curValue = this.proxy.weekTask.exp;

		for (let i = 0; i < TaskModule.BOX_NUM; i++) {
			let box: DailyTaskRewardBoxComp = this[`reward_box_0${i + 1}`];

			let vo: DailyTaskRewardBoxCompVo = box.data ?? new DailyTaskRewardBoxCompVo();
			vo.cfg = WeekTaskBoxRewardLO.store.getValueByIndex(i);

			vo.status = DailyTaskRewardBox.UnAchieve;
			if (this.proxy.weekTask.exp >= vo.cfg.progress) {
				if (this.proxy.weekTask.boxTargeted.indexOf(vo.cfg.progress) == -1) {
					vo.status = DailyTaskRewardBox.Achieve;
				} else {
					vo.status = DailyTaskRewardBox.Geted;
				}
			}

			box.data = vo;
		}
	}

	public onClose() {
		super.onClose();
	}
}
