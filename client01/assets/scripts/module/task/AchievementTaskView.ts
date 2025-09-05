import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { TaskModule } from "./TaskModule";
import { TaskModuleEventType } from "./types/TaskModuleEventType";
import { TaskType_Task_Enum, Task_Task_S2C } from "../../proxy/proto/TaskProto";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { SecondAchievementLevelLO } from "../../config/SecondAchievementLevelLO";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { UIMgr } from "../../core/manager/UIMgr";
import { CommonRewardPreviewView } from "../common/entites/view/CommonRewardPreviewView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { TaskVO } from "./Vos/TaskVO";
import { TaskItemVo } from "./Vos/TaskItemVo";
import { TaskItem } from "./component/TaskItem";
import { SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { List } from "../../extension/basecore/List";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";

@RefClass
export class AchievementTaskView extends BaseView {
	private list_items: ScrollerListComponent<TaskItemVo>;
	private grade_lb1: cc.Label;
	private grade_lb2: cc.Label;
	private taskProgressBar: commonProgressBar;
	private icon: cc.Node;
	private cur_level_lb: cc.Label;
	private level_reward_rp_img: cc.Node;

	private proxy: TaskModule = TaskModule.Ins;
	// 箱子缓动动画
	private _boxTw: cc.Tween = undefined;
	// 成就任务等级奖励缓存库
	private _clientRewardCacheStore: List<SClientReward_GameDef_S2C> = new List<SClientReward_GameDef_S2C>();

	constructor() {
		super();
		this.skinName = "task/prefabs/view/achievement_task_view";
	}

	public init(root: cc.Node) {
		super.init(root, false);
		this.list_items = this.ResBase.getComponent("sl_root", ScrollerListComponent);
		this.list_items.setItemComponent(TaskItem);
		this.grade_lb1 = this.ResBase.getComponent("grade_lb1", cc.Label);
		this.grade_lb2 = this.ResBase.getComponent("grade_lb2", cc.Label);
		this.taskProgressBar = this.ResBase.getComponent("taskProgressBar", commonProgressBar);
		this.icon = this.ResBase.getNode("icon");
		this.cur_level_lb = this.ResBase.getComponent("cur_level_lb", cc.Label);
		this.level_reward_rp_img = this.ResBase.getNode("level_reward_rp_img");
	}

	public initRunData() {
		super.initRunData();

		this._boxTw = cc.tween(this.icon).repeatForever(cc.tween(this.icon).to(1, { scaleY: 1, scaleX: 1.05 }).to(1, { scaleY: 1.05, scaleX: 1 }));

		this._initListAchievement();
		this._updateTopProgress();
		this._boxRp();
	}

	private _initListAchievement() {
		let dataProvider = [];
		let taskInfo = TaskModule.Ins.taskAllInfo.getValue(TaskType_Task_Enum.SecondAchievement);
		taskInfo.foreach((code: number, taskVo: TaskVO, index: number) => {
			let vo: TaskItemVo = {
				isShowBaseItem: true,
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

		this.list_items.dataProvider = dataProvider;
	}

	protected addEvents() {
		super.addEvents();
		this.icon.on(cc.Node.EventType.TOUCH_END, this._onIconTouchEndHandler, this);

		this.proxy.addListener(TaskModuleEventType.UpdateAchievementViewByTaskRefresh, this._updataListAchievement, this);
		this.proxy.addListener(TaskModuleEventType.UpdateAchievementInfo, this._updateAchievementInfoHandler, this);
		this.proxy.addListener(TaskModuleEventType.GetSecondAchievementLevelRewardRResponse, this._onGetSecondAchievementLevelRewardRResponseHandler, this);
		CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onCloseCommonRewardHadle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.icon.off(cc.Node.EventType.TOUCH_END, this._onIconTouchEndHandler, this);

		this.proxy.removeListener(TaskModuleEventType.UpdateAchievementViewByTaskRefresh, this._updataListAchievement, this);
		this.proxy.removeListener(TaskModuleEventType.UpdateAchievementInfo, this._updateAchievementInfoHandler, this);
		this.proxy.removeListener(TaskModuleEventType.GetSecondAchievementLevelRewardRResponse, this._onGetSecondAchievementLevelRewardRResponseHandler, this);
		CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onCloseCommonRewardHadle, this);
	}

	/**
	 * 点击宝箱
	 */
	private _onIconTouchEndHandler() {
		let getLevel = this.proxy.getReceiveLevel();

		if (getLevel == 0) {
			let nextLevel = this.proxy.secAchInfo.level + 1;
			let lastCfg: SecondAchievementLevelLO = SecondAchievementLevelLO.store.getValueByIndex(SecondAchievementLevelLO.store.length - 1);
			if (nextLevel > lastCfg.level) {
				return;
			}
			let nextCfg = SecondAchievementLevelLO.store.getValue(nextLevel);
			UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, { entityList: nextCfg.rewards });
			return;
		}

		this.proxy.GetSecondAchievementLevelReward(getLevel);
	}

	/**
	 * 更新任务item
	 * @param target
	 * @param args
	 */
	private _updataListAchievement(target: TaskModule, args: [List<Task_Task_S2C>]) {
		let tasks: List<Task_Task_S2C> = args[0];
		if (!tasks || tasks.length == 0) {
			return;
		}

		// 排序前的index
		let indexBeforeSort = -1;
		for (let i = 0, len = this.list_items.dataProvider.length; i < len; i++) {
			let data = this.list_items.dataProvider[i];
			if (data.taskVo.code == tasks.get(0).code) {
				indexBeforeSort = i;
				break;
			}
		}

		// 排序
		this.list_items.dataProvider.sort((a: TaskItemVo, b: TaskItemVo) => {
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
		for (let i = 0, len = this.list_items.dataProvider.length; i < len; i++) {
			let data = this.list_items.dataProvider[i];
			if (data.taskVo.code == tasks.get(0).code) {
				indexAfterSort = i;
				break;
			}
		}

		// 如果刷新时前后顺序有变化则刷新所有item，否则更新数据变化项
		if (indexBeforeSort == indexAfterSort) {
			let vo = this.list_items.dataProvider[indexBeforeSort];
			this.list_items.updateItem(indexBeforeSort, vo);
		} else {
			this.list_items.dataProvider.forEach((vo: TaskItemVo, index: number) => {
				indexAfterSort;
				this.list_items.updateItem(index, vo);
			});
		}
	}

	private _updateAchievementInfoHandler() {
		this._updateTopProgress();
		this._boxRp();
	}

	/**
	 * 成就等级奖励领取成功回调
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onGetSecondAchievementLevelRewardRResponseHandler(target: TaskModule, args: [SClientReward_GameDef_S2C]) {
		let clientReward = args[0];
		if (!clientReward) {
			return;
		}

		// 展示奖励界面
		if (UIMgr.Ins.isOpen(CommonRewardView)) {
			this._clientRewardCacheStore.add(clientReward);
		} else {
			EntityDataParser.Ins.handleClientRewardAndCost(clientReward);
		}
	}

	/**
	 * 通用奖励界面关闭回调
	 */
	private _onCloseCommonRewardHadle() {
		if (this._clientRewardCacheStore.length == 0) {
			return;
		}
		let clientReward = this._clientRewardCacheStore.shift();
		EntityDataParser.Ins.handleClientRewardAndCost(clientReward);
	}

	/**
	 * 更新顶部奖励箱子
	 */
	public _updateTopProgress() {
		//////////////// !!!新号就是第一级 ///////////////////

		// 当前领到的等级
		let levelTargetedLen = this.proxy.secAchInfo.levelTargeted.length;
		let curLevel = this.proxy.secAchInfo.levelTargeted.get(levelTargetedLen - 1);
		this.cur_level_lb.string = curLevel + "";

		// 当前已达到的等级配置
		let curTargetedCfg: SecondAchievementLevelLO = SecondAchievementLevelLO.get(this.proxy.secAchInfo.level);
		// 最后一级配置
		let lastCfg: SecondAchievementLevelLO = SecondAchievementLevelLO.store.getValueByIndex(SecondAchievementLevelLO.store.length - 1);
		// 下一可领取的配置
		let nextCfg: SecondAchievementLevelLO = curLevel < lastCfg.level ? SecondAchievementLevelLO.get(curLevel + 1) : null;

		// 计算累积得到的经验
		let totalExp = 0;
		for (let i = 1; i < this.proxy.secAchInfo.level; i++) {
			let cfgTmp = SecondAchievementLevelLO.store.getValue(i);
			totalExp += cfgTmp.exp;
		}
		totalExp += this.proxy.secAchInfo.exp;

		// 领下一级需要消耗的经验
		let costExp = 0;
		for (let level = 1, maxLevel = nextCfg ? nextCfg.level : this.proxy.secAchInfo.level; level < maxLevel; level++) {
			costExp += SecondAchievementLevelLO.get(level).exp;
		}

		// 是否最高级
		if (lastCfg.level == this.proxy.secAchInfo.level) {
			// 满级
			this.grade_lb1.string = i18n("成就奖励已全部领取！");
			this.grade_lb2.string = i18n`成就积分：${totalExp}/${costExp}`;

			this.taskProgressBar.maxValue = curTargetedCfg.exp;
			this.taskProgressBar.curValue = curTargetedCfg.exp;
		} else {
			if (totalExp >= costExp) {
				// 可领
				this.grade_lb1.string = i18n`距离成就奖励领取还差0积分`;

				this.taskProgressBar.maxValue = curTargetedCfg.exp;
				this.taskProgressBar.curValue = curTargetedCfg.exp;

				this.grade_lb2.string = i18n`成就积分：${totalExp}/${costExp}`;
			} else {
				// 不可领
				let maxValue = costExp;
				let curValue = totalExp;

				this.grade_lb1.string = i18n`距离成就奖励领取还差${maxValue - curValue}积分`;

				// 进度条不从零开始
				// this.taskProgressBar.maxValue = maxValue;
				// this.taskProgressBar.curValue = curValue;

				// 进度条从零开始
				this.taskProgressBar.maxValue = curTargetedCfg.exp;
				this.taskProgressBar.curValue = curTargetedCfg.exp - (maxValue - curValue);

				this.grade_lb2.string = i18n`成就积分：${curValue}/${maxValue}`;
			}
		}

		this.icon.active = false;
		if (lastCfg.level != this.proxy.secAchInfo.level) {
			this.icon.active = true;
			let getLevel = this.proxy.getReceiveLevel();
			if (getLevel != 0) {
				this._boxTw.start();
				this.icon.getComponent(GrayEffect).enabled = false;
			} else {
				this._boxTw.stop();
				this.icon.getComponent(GrayEffect).enabled = true;
			}
		}
	}

	private _boxRp() {
		this.level_reward_rp_img.active = this.proxy.checkAchievementLevelRp();
	}

	public hide(): void {
		super.hide();
		if (this._boxTw) {
			this._boxTw.stop();
			this._boxTw = undefined;
		}

		if (this._clientRewardCacheStore.length > 0) {
			EntityDataParser.Ins.handleClientRewardAndCost(this._clientRewardCacheStore);
			this._clientRewardCacheStore.clear();
		}
	}
}
