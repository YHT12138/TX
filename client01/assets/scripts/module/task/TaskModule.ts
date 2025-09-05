import { DailyTaskBoxRewardLO } from "../../config/DailyTaskBoxRewardLO";
import { SecondAchievementTaskLO } from "../../config/SecondAchievementTaskLO";
import { TaskLO } from "../../config/TaskLO";
import { WeekTaskBoxRewardLO } from "../../config/WeekTaskBoxRewardLO";
import { RANKING_TASK } from "../../core/constant/ClientEnum";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { DailyTask_Task_S2C, GetDailyTask_Task_C2S, GetSecondAchievementLevelReward_Task_C2S, GetTargetTaskInfo_Task_C2S, GetTaskAllReward_Task_C2S, GetTaskDone_Task_C2S, GetTaskInfoR_Task_S2C, GetTaskInfo_Task_C2S, GetTaskReward_Task_C2S, GetWeekTask_Task_C2S, STargetTask_Task_S2C, TaskSubType_Task_Enum, TaskType_Task_Enum, Task_Task_S2C, WeekTask_Task_S2C } from "../../proxy/proto/TaskProto";
import { TaskProxy } from "../../proxy/proxy/TaskProxy";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { CommonModule } from "../common/CommonModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { TaskPopMsgView } from "./TaskPopMsgView";
import { TaskView } from "./TaskView";
import { TaskModuleEventType } from "./types/TaskModuleEventType";
import { TaskViewType } from "./types/TaskViewType";
import { SecondAchievementInfoVO } from "./Vos/SecondAchievementInfoVO";
import { TaskAchievePopInfoVo, TaskPopType } from "./Vos/TaskAchievePopInfoVo";
import { TaskVO } from "./Vos/TaskVO";

@RefClass
@MVCRegister
export class TaskModule extends BaseModule<TaskModuleEventType> {
	public static readonly BOX_NUM: number = 5;

	private static _instance: TaskModule;
	public static get Ins(): TaskModule {
		if (!TaskModule._instance) {
			TaskModule._instance = new TaskModule();
		}
		return TaskModule._instance;
	}
	private constructor() {
		super();
	}

	public secAchInfo: SecondAchievementInfoVO = null;
	// 任务完成提示缓存库
	private _taskPopInfoCacheStore: Dictionary<number, List<TaskAchievePopInfoVo>> = new Dictionary<number, List<TaskAchievePopInfoVo>>();
	// 任务完成提示队列
	public taskPopInfoQueue: List<TaskAchievePopInfoVo> = new List<TaskAchievePopInfoVo>();
	// 任务数据
	public taskAllInfo: Dictionary<number, Dictionary<number, TaskVO>> = new Dictionary<number, Dictionary<number, TaskVO>>();
	// 缓存未弹出完成提示的成就任务目标
	private _unPopTask: Dictionary<number, Dictionary<number, List<TaskLO | SecondAchievementTaskLO>>> = new Dictionary<number, Dictionary<number, List<TaskLO | SecondAchievementTaskLO>>>();

	onLoad(): void { }

	onEnterGame() {
		this.secAchInfo = new SecondAchievementInfoVO();

		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Task, this._openTaskView);

		// start 注册红点
		NoticeMgr.Ins.setChildType(NoticeType.Task_Main, [NoticeType.Task_SecondAchievemen, NoticeType.Task_Daily, NoticeType.Task_Weekly]);
		NoticeMgr.Ins.registerCB(NoticeType.Task_SecondAchievemen, TaskModule.Ins.SecondAchievemenTaskRp, TaskModule.Ins, MODULE_Common_Enum.Task);
		NoticeMgr.Ins.registerCB(NoticeType.Task_Daily, TaskModule.Ins.checkDailyTaskRp, TaskModule.Ins, MODULE_Common_Enum.Task);
		NoticeMgr.Ins.registerCB(NoticeType.Task_Weekly, TaskModule.Ins.checkWeeklyTaskRp, TaskModule.Ins, MODULE_Common_Enum.Task);
		// end 注册红点

		BattleModule.Ins.addListener(BattleModuleEventType.OneBattleOver, this._onOneBattleOverHandler, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
	}

	onExitGame() {
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Task, this._openTaskView);

		// start 注销红点
		NoticeMgr.Ins.removeCB(NoticeType.Task_Daily);
		NoticeMgr.Ins.removeCB(NoticeType.Task_Weekly);
		NoticeMgr.Ins.removeCB(NoticeType.Task_SecondAchievemen);
		// end 注销红点

		BattleModule.Ins.removeListener(BattleModuleEventType.OneBattleOver, this._onOneBattleOverHandler, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);

		// 清除缓存数据
		this.taskPopInfoQueue.clear();
		this._taskPopInfoCacheStore.clear();
		this.secAchInfo = null;
		this._dailyTaskInfo = undefined;
		this._weekTask = undefined;
		this.taskAllInfo.clear();
		this._unPopTask.clear();
	}

	onUpdateData(): void {
		if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Task, false).allow) {
			return;
		}
		this._requestServerInfo();
	}

	private _requestServerInfo() {
		this.fetch(TaskType_Task_Enum.Daily);
		this.fetch(TaskType_Task_Enum.SecondAchievement);
		this.fetch(TaskType_Task_Enum.Week);
		this.fetch(TaskType_Task_Enum.FishingDaily);
		this.fetch(TaskType_Task_Enum.FishingGearBreakthrough);

		this.GetSecondAchievementTask();

		let dailyInfoC2S: GetDailyTask_Task_C2S = new GetDailyTask_Task_C2S();
		dailyInfoC2S.type = TaskType_Task_Enum.Daily;
		TaskProxy.Ins.GetDailyTaskRequest(dailyInfoC2S, []);

		let weekInfoC2S: GetWeekTask_Task_C2S = new GetWeekTask_Task_C2S();
		weekInfoC2S.type = TaskType_Task_Enum.Week;
		TaskProxy.Ins.GetWeekTaskRequest(weekInfoC2S, []);
	}

	private _openTaskView(): void {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
		JumpMgr.Ins.jumpTo(TaskView);
	}

	/**
	 * 某场战斗播完
	 * @param target
	 * @param args
	 */
	private _onOneBattleOverHandler(target: BattleModule, args: [string]) {
		let uuid = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);

		if (!battleVo || !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Task, false).allow) {
			return;
		}

		// 战斗播完后弹出任务完成飘字
		if (this._taskPopInfoCacheStore.getValue(battleVo.battleType)?.length > 0) {
			let vos = this._taskPopInfoCacheStore.getValue(battleVo.battleType);
			while (vos.length > 0) {
				this.showPop(vos.shift());
			}
		}
	}

	/**
	 * 监听挂机数据更新
	 */
	private ChallengeInfoUpdate() {
		if (this.dailyTaskInfo || this.weekTask || !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Task, false).allow) {
			return;
		}
		this._requestServerInfo();
	}

	/**
	 * 初始化任务数据
	 * @param tasks
	 */
	public initTaskData(tasks: Dictionary<number, GetTaskInfoR_Task_S2C>) {
		tasks.foreach((type: number, taskInfo: GetTaskInfoR_Task_S2C) => {
			TaskModule.Ins.update(taskInfo.tasks, type);
		});

		this._initUnPopRecord();
	}

	private _initUnPopRecord() {
		let typeMap2Key = new Dictionary<number, number>();
		this.taskAllInfo.getValue(TaskType_Task_Enum.SecondAchievement).foreach((code: number, taskVo: TaskVO) => {
			typeMap2Key.setValue(taskVo.config.subType, taskVo.key);
		});

		this._unPopTask.clear();
		SecondAchievementTaskLO.store.foreach((code: number, cfg: SecondAchievementTaskLO) => {
			let taskVo = this.taskAllInfo.getValue(cfg.type).getValue(cfg.code);
			let isAchieve = false;
			if (taskVo) {
				let isFinish = false;
				let target = cfg.target.get(0);
				let current = taskVo.key;
				if (RANKING_TASK.indexOf(cfg.subType) == -1) {
					isFinish = current >= target;
				} else {
					isFinish = current <= target;
				}
				isAchieve = !taskVo.isTarget && isFinish;
			} else {
				if (RANKING_TASK.indexOf(cfg.subType) == -1) {
					if (cfg.target.get(0) < typeMap2Key.getValue(cfg.subType)) {
						isAchieve = true;
					} else {
						isAchieve = false;
					}
				} else {
					if (cfg.target.get(0) >= typeMap2Key.getValue(cfg.subType)) {
						isAchieve = true;
					} else {
						isAchieve = false;
					}
				}
			}

			if (!isAchieve) {
				if (this._unPopTask.contains(cfg.type)) {
					let unPopTaskDic = this._unPopTask.getValue(cfg.type);
					if (unPopTaskDic.contains(cfg.subType)) {
						unPopTaskDic.getValue(cfg.subType).add(cfg);
					} else {
						unPopTaskDic.add(cfg.subType, new List<TaskLO | SecondAchievementTaskLO>().add(cfg));
					}
				} else {
					this._unPopTask.add(cfg.type, new Dictionary<number, List<TaskLO | SecondAchievementTaskLO>>().add(cfg.subType, new List<TaskLO | SecondAchievementTaskLO>().add(cfg)));
				}
			}
		});
	}

	public update(tasks: List<Task_Task_S2C>, type?: number, isPush: boolean = false) {
		if (!type) {
			let code = tasks.get(0).code;
			let config = TaskLO.get(code) || SecondAchievementTaskLO.get(code);
			if (!config) {
				this.logWarning("找不到任务配置，任务code = ", code);
				return;
			}
			type = config.type;
		}

		if (!this.taskAllInfo.contains(type)) {
			this.taskAllInfo.add(type, new Dictionary<number, TaskVO>());
		}

		if (type == TaskType_Task_Enum.FishingDaily && this.taskAllInfo.contains(type)) {
			// 钓鱼每日任务可刷新，只保留三个，每次刷新任务都清掉旧的数据
			if (tasks.length == 3) {
				this.taskAllInfo.getValue(type).clear();
			}
		}

		tasks.forEach((task: Task_Task_S2C) => {
			if (this.taskAllInfo.getValue(type).getValue(task.code)) {
				let taskVo = this.taskAllInfo.getValue(type).getValue(task.code);
				taskVo.update(task, type);
				isPush && this.createTaskTipInfo(taskVo, task);
			} else {
				let taskVO = new TaskVO();
				taskVO.update(task, type);
				this.taskAllInfo.getValue(type).add(taskVO.code, taskVO);
			}
		});

		switch (type) {
			case TaskType_Task_Enum.Daily: {
				this.dispatchEvent(TaskModuleEventType.UpdateTaskViewByTaskRefresh, tasks);
				NoticeMgr.Ins.updateNotice(NoticeType.Task_Daily);
				break;
			}
			case TaskType_Task_Enum.Week: {
				this.dispatchEvent(TaskModuleEventType.WeekTaskListInfoUpdate, tasks);
				NoticeMgr.Ins.updateNotice(NoticeType.Task_Weekly);
				break;
			}
			case TaskType_Task_Enum.SecondAchievement: {
				this.dispatchEvent(TaskModuleEventType.UpdateAchievementViewByTaskRefresh, tasks);
				NoticeMgr.Ins.updateNotice(NoticeType.Task_SecondAchievemen);
				tasks.forEach((task: Task_Task_S2C) => {
					let taskVo = this.taskAllInfo.getValue(type).getValue(task.code);
					if (taskVo.isDone) {
						SDKMgr.Ins.nodeRecord(ReportType.AchievementFinish);
					}
				})
				break;
			}
			case TaskType_Task_Enum.FishingDaily: {
				this.dispatchEvent(TaskModuleEventType.FishingDailyTaskInfoUpdate, tasks);
				NoticeMgr.Ins.updateNotice(NoticeType.FishingDailyTask)
				break;
			}
			case TaskType_Task_Enum.FishingGearBreakthrough: {
				this.dispatchEvent(TaskModuleEventType.FishingEquipTaskInfoUpdate, tasks);
				break;
			}
			case TaskType_Task_Enum.FisherBreakthrough: {
				this.dispatchEvent(TaskModuleEventType.FishingLevelTaskInfoUpdate, tasks);
				break;
			}
		}
	}

	private createTaskTipInfo(item: TaskVO, task: Task_Task_S2C) {
		let taskConfig: TaskLO | SecondAchievementTaskLO = item.config;
		let type = taskConfig.type;
		let target = taskConfig.target.get(0);
		let current = item.key;
		let desc = taskConfig.desc;

		// 先检测是否需要弹出
		let isNeedPop = true;
		let unPopTaskList = this._unPopTask.getValue(item.type)?.getValue(item.config.subType);
		if (unPopTaskList?.length > 0) {
			let targetCfgTmp = unPopTaskList.get(0);
			let targetTmp = targetCfgTmp.target.get(0);
			// 是否完成了
			if (current >= targetCfgTmp.target.get(0)) {
				target = targetTmp;
				desc = targetCfgTmp.desc;
				unPopTaskList.remove(targetCfgTmp);
				isNeedPop = true;
			} else {
				isNeedPop = false;
			}
		} else {
			isNeedPop = false;
		}

		if (!isNeedPop) {
			return;
		}

		let isFinish = false;
		if (RANKING_TASK.indexOf(taskConfig.subType) != -1) {
			isFinish = current <= target;
		} else {
			isFinish = current >= target;
		}

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Task, false).allow && !task.isTarget && isFinish) {
			let vo = PoolMgr.Ins.impl(TaskAchievePopInfoVo);
			if (type == TaskType_Task_Enum.SecondAchievement) {
				vo.titleStr = i18n("成就任务");
				vo.jumpCode = TaskViewType.Achievement;
			} else {
				vo.titleStr = taskConfig.name;
				if (type == TaskType_Task_Enum.Daily) {
					vo.jumpCode = TaskViewType.DailyTask;
				} else {
					vo.jumpCode = TaskViewType.WeeklyTask;
				}
			}
			vo.descStr = desc;
			vo.code = task.code;
			vo.popType = TaskPopType.Task;
			vo.curValue = current;
			vo.maxValue = target;

			////// 如果是战斗类型的任务，则等待战斗打完才调出飘字 //////
			if (!taskConfig.battleType) {
				this.showPop(vo);
			} else {
				if (this._taskPopInfoCacheStore.contains(taskConfig.battleType)) {
					this._taskPopInfoCacheStore.getValue(taskConfig.battleType).add(vo);
				} else {
					this._taskPopInfoCacheStore.add(taskConfig.battleType, new List<TaskAchievePopInfoVo>().add(vo));
				}
			}
		}
	}

	public fetch(type: number, cb?) {
		if (!this.taskAllInfo.contains(type)) {
			this.taskAllInfo.add(type, new Dictionary<number, TaskVO>());
		}

		let callback = (s2c: GetTaskInfoR_Task_S2C, params: GetTaskInfo_Task_C2S) => {
			let getTaskInfoParams: GetTaskInfo_Task_C2S = params;
			TaskModule.Ins.update(s2c.tasks, getTaskInfoParams.type);

			this._initUnPopRecord();

			cb && cb();
		};

		let c2s: GetTaskInfo_Task_C2S = new GetTaskInfo_Task_C2S();
		c2s.type = type;
		TaskProxy.Ins.GetTaskInfoRequest(c2s, [c2s, callback]);
	}

	public showPop(vo: TaskAchievePopInfoVo) {
		this.taskPopInfoQueue.add(vo);
		UIMgr.Ins.open(TaskPopMsgView, UILayerType.PopTip);
	}

	public testshowPop(descStr, titleStr, popType, code, curValue, maxValue) {
		let vo = new TaskAchievePopInfoVo();
		vo.descStr = descStr;
		vo.titleStr = titleStr;
		vo.popType = popType;
		vo.code = code;
		vo.curValue = curValue;
		vo.maxValue = maxValue;
		this.showPop(vo);
	}

	/**
	 * 一键领取
	 * @param type
	 * @param onGetPanelCloseCB
	 * @param extParams
	 */
	public GetTaskAllReward(type: number) {
		let getTaskAllRewardParams: GetTaskAllReward_Task_C2S = new GetTaskAllReward_Task_C2S();
		getTaskAllRewardParams.type = type;

		TaskProxy.Ins.GetTaskAllRewardRequest(getTaskAllRewardParams, [getTaskAllRewardParams]);
	}

	/**
	 * 获取任务奖励
	 * @param type 任务type
	 * @param code 任务code
	 * @param isShowRewardView 是否展示奖励界面
	 */
	public GetTaskReward(type: number, code: number, isShowRewardView: boolean = true) {
		let c2s: GetTaskReward_Task_C2S = new GetTaskReward_Task_C2S();
		c2s.code = code;
		c2s.type = type;

		TaskProxy.Ins.GetTaskRewardRequest(c2s, [c2s, isShowRewardView]);
	}

	//--------------------------sec achievement---------------------------------
	public GetSecondAchievementTask() {
		TaskProxy.Ins.GetSecondAchievementTaskRequest([]);
	}

	public GetSecondAchievementLevelReward(level: number) {
		let getSecondAchievementLevelRewardParams: GetSecondAchievementLevelReward_Task_C2S = new GetSecondAchievementLevelReward_Task_C2S();
		getSecondAchievementLevelRewardParams.level = level;
		TaskProxy.Ins.GetSecondAchievementLevelRewardRequest(getSecondAchievementLevelRewardParams, []);
	}

	/**检测成就任务红点 */
	public SecondAchievemenTaskRp() {
		// 成就任务是否可以领取
		let taskList = this.taskAllInfo.getValue(TaskType_Task_Enum.SecondAchievement);

		for (let i = 0, len = taskList.length; i < len; i++) {
			let taskInfo = taskList.getValueByIndex(i);
			let config = SecondAchievementTaskLO.get(taskInfo.code);
			let target = config.target.get(0);

			if (taskInfo.isTarget) {
				continue;
			}

			if (RANKING_TASK.indexOf(config.subType) != -1 && taskInfo.key <= target) {
				return true;
			} else if (taskInfo.key >= target) {
				return true;
			}
		}

		return this.checkAchievementLevelRp();
	}

	/**
	 * 检测成就等级红点
	 */
	public checkAchievementLevelRp(): boolean {
		return this.getReceiveLevel() != 0;
	}

	/**
	 * 获取当前可领取的等级
	 * @returns 非零代表可领等级；等于零代表没有可领等级；
	 */
	public getReceiveLevel(): number {
		let getLevel = 0;

		for (let i = 1, len = this.secAchInfo.level; i <= len; i++) {
			if (this.secAchInfo.levelTargeted.indexOf(i) == -1) {
				getLevel = i;
				break;
			}
		}

		return getLevel;
	}
	//--------------------------sec achievement end-----------------------------

	/***********日常任务***********/
	private _dailyTaskInfo: DailyTask_Task_S2C = undefined;
	public set dailyTaskInfo(info: DailyTask_Task_S2C) {
		this._dailyTaskInfo = info;
		NoticeMgr.Ins.updateNotice(NoticeType.Task_Daily);
		this.dispatchEvent(TaskModuleEventType.DailyTaskInfoUpdate);
	}
	public get dailyTaskInfo() {
		return this._dailyTaskInfo;
	}

	//////////////////////////////////周常任务////////////////////////////////////////
	// 周常任务进度
	private _weekTask?: WeekTask_Task_S2C = undefined;
	public get weekTask() {
		return this._weekTask;
	}
	public set weekTask(weekTask: WeekTask_Task_S2C) {
		this._weekTask = weekTask;
		NoticeMgr.Ins.updateNotice(NoticeType.Task_Weekly);
		this.dispatchEvent(TaskModuleEventType.WeekTaskBaseInfoUpdate);
	}

	/**检测每日任务红点 */
	public checkDailyTaskRp() {
		if (!this.dailyTaskInfo) {
			return false;
		}

		// 日常副本是否可领取
		let dailyTaskInfo = this.taskAllInfo.getValue(TaskType_Task_Enum.Daily);

		for (let i = 0, len = dailyTaskInfo.length; i < len; i++) {
			let taskInfo = dailyTaskInfo.getValueByIndex(i);
			if (!taskInfo.isTarget && taskInfo.isDone) {
				return true;
			}
		}

		// 顶部箱子是否可领
		for (let i = 0; i < TaskModule.BOX_NUM; i++) {
			let cfg = DailyTaskBoxRewardLO.store.getValueByIndex(i);
			if (cfg && this.dailyTaskInfo.exp >= cfg.progress && this.dailyTaskInfo.boxTargeted.indexOf(cfg.progress) == -1) {
				return true;
			}
		}
	}

	/**检测每周任务红点 */
	public checkWeeklyTaskRp() {
		if (!this.weekTask) {
			return false;
		}

		// 周常任务是否可领取
		let weekTaskInfo = this.taskAllInfo.getValue(TaskType_Task_Enum.Week);

		for (let i = 0, len = weekTaskInfo.length; i < len; i++) {
			let taskInfo = weekTaskInfo.getValueByIndex(i);
			if (!taskInfo.isTarget && taskInfo.isDone) {
				return true;
			}
		}

		// 顶部箱子是否可领
		for (let i = 0; i < TaskModule.BOX_NUM; i++) {
			let cfg = WeekTaskBoxRewardLO.store.getValueByIndex(i);
			if (cfg && this.weekTask.exp >= cfg.progress && this.weekTask.boxTargeted.indexOf(cfg.progress) == -1) {
				return true;
			}
		}

		return false;
	}

	/*///////////////////////////*/

	public getFishingDailyTask() {
		return this.taskAllInfo.getValue(TaskType_Task_Enum.FishingDaily)
	}
}
