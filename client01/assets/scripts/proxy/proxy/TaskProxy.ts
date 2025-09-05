// 此代码自动生成,只允许修改处理方法. @version:24;
import { UIMgr } from "../../core/manager/UIMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { TaskModule } from "../../module/task/TaskModule";
import { TaskView } from "../../module/task/TaskView";
import { TaskModuleEventType } from "../../module/task/types/TaskModuleEventType";
import { TaskType_Task_Enum, Task_Task_S2C, SecondAchievementTask_Task_S2C, GetTaskInfo_Task_C2S, GetTaskInfoR_Task_S2C, GetTaskReward_Task_C2S, GetTaskRewardR_Task_S2C, TaskP_Task_S2C, GetTaskDone_Task_C2S, GetTaskDoneR_Task_S2C, DoneTaskP_Task_S2C, GetTaskAllReward_Task_C2S, GetTaskAllRewardR_Task_S2C, GetSecondAchievementTask_Task_C2S, GetSecondAchievementTaskR_Task_S2C, GetSecondAchievementLevelReward_Task_C2S, GetSecondAchievementLevelRewardR_Task_S2C, STargetTask_Task_S2C, GetTargetTaskInfo_Task_C2S, GetTargetTaskInfoR_Task_S2C, GetTargetTaskChapterReward_Task_C2S, GetTargetTaskChapterRewardR_Task_S2C, DailyTask_Task_S2C, GetDailyTask_Task_C2S, GetDailyTaskR_Task_S2C, ReceieveDailyTaskBoxReward_Task_C2S, ReceieveDailyTaskBoxRewardR_Task_S2C, DailyTaskP_Task_S2C, WeekTask_Task_S2C, GetWeekTask_Task_C2S, GetWeekTaskR_Task_S2C, ReceieveWeekTaskBoxReward_Task_C2S, ReceieveWeekTaskBoxRewardR_Task_S2C, WeekTaskP_Task_S2C, SecondAchievementTaskP_Task_S2C, GetTaskModuleInfoR_Task_S2C, GetTaskModuleInfo_Task_C2S, ReplaceFishTask_Task_C2S, ReplaceFishTaskR_Task_S2C } from "../proto/TaskProto";
import { TaskDefine } from "../define/TaskDefine";
import { PopMgr } from "../../core/popMessage/PopMgr";


export class TaskProxy {
	private static m_Ins:TaskProxy;
	public static get Ins():TaskProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new TaskProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 23;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "TaskProxy");
		this._s.register(this._m, 1, "Task", Task_Task_S2C, TaskDefine.Task_Task_S2C_Def);
		this._s.register(this._m, 2, "SecondAchievementTask", SecondAchievementTask_Task_S2C, TaskDefine.SecondAchievementTask_Task_S2C_Def);
		this._s.register(this._m, 3, "GetTaskInfo", GetTaskInfo_Task_C2S, TaskDefine.GetTaskInfo_Task_C2S_Def);
		this._s.register(this._m, 4, "GetTaskInfoR", GetTaskInfoR_Task_S2C, TaskDefine.GetTaskInfoR_Task_S2C_Def, this.GetTaskInfoRResponse.bind(this));
		this._s.register(this._m, 5, "GetTaskReward", GetTaskReward_Task_C2S, TaskDefine.GetTaskReward_Task_C2S_Def);
		this._s.register(this._m, 6, "GetTaskRewardR", GetTaskRewardR_Task_S2C, TaskDefine.GetTaskRewardR_Task_S2C_Def, this.GetTaskRewardRResponse.bind(this));
		this._s.register(this._m, 7, "TaskP", TaskP_Task_S2C, TaskDefine.TaskP_Task_S2C_Def, this.TaskPPush.bind(this));
		this._s.register(this._m, 8, "GetTaskDone", GetTaskDone_Task_C2S, TaskDefine.GetTaskDone_Task_C2S_Def);
		this._s.register(this._m, 9, "GetTaskDoneR", GetTaskDoneR_Task_S2C, TaskDefine.GetTaskDoneR_Task_S2C_Def, this.GetTaskDoneRResponse.bind(this));
		this._s.register(this._m, 10, "DoneTaskP", DoneTaskP_Task_S2C, TaskDefine.DoneTaskP_Task_S2C_Def, this.DoneTaskPPush.bind(this));
		this._s.register(this._m, 11, "GetTaskAllReward", GetTaskAllReward_Task_C2S, TaskDefine.GetTaskAllReward_Task_C2S_Def);
		this._s.register(this._m, 12, "GetTaskAllRewardR", GetTaskAllRewardR_Task_S2C, TaskDefine.GetTaskAllRewardR_Task_S2C_Def, this.GetTaskAllRewardRResponse.bind(this));
		this._s.register(this._m, 13, "GetSecondAchievementTask", GetSecondAchievementTask_Task_C2S, null);
		this._s.register(this._m, 14, "GetSecondAchievementTaskR", GetSecondAchievementTaskR_Task_S2C, TaskDefine.GetSecondAchievementTaskR_Task_S2C_Def, this.GetSecondAchievementTaskRResponse.bind(this));
		this._s.register(this._m, 15, "GetSecondAchievementLevelReward", GetSecondAchievementLevelReward_Task_C2S, TaskDefine.GetSecondAchievementLevelReward_Task_C2S_Def);
		this._s.register(this._m, 16, "GetSecondAchievementLevelRewardR", GetSecondAchievementLevelRewardR_Task_S2C, TaskDefine.GetSecondAchievementLevelRewardR_Task_S2C_Def, this.GetSecondAchievementLevelRewardRResponse.bind(this));
		this._s.register(this._m, 17, "STargetTask", STargetTask_Task_S2C, TaskDefine.STargetTask_Task_S2C_Def);
		this._s.register(this._m, 18, "GetTargetTaskInfo", GetTargetTaskInfo_Task_C2S, TaskDefine.GetTargetTaskInfo_Task_C2S_Def);
		this._s.register(this._m, 19, "GetTargetTaskInfoR", GetTargetTaskInfoR_Task_S2C, TaskDefine.GetTargetTaskInfoR_Task_S2C_Def, this.GetTargetTaskInfoRResponse.bind(this));
		this._s.register(this._m, 20, "GetTargetTaskChapterReward", GetTargetTaskChapterReward_Task_C2S, TaskDefine.GetTargetTaskChapterReward_Task_C2S_Def);
		this._s.register(this._m, 21, "GetTargetTaskChapterRewardR", GetTargetTaskChapterRewardR_Task_S2C, TaskDefine.GetTargetTaskChapterRewardR_Task_S2C_Def, this.GetTargetTaskChapterRewardRResponse.bind(this));
		this._s.register(this._m, 22, "DailyTask", DailyTask_Task_S2C, TaskDefine.DailyTask_Task_S2C_Def);
		this._s.register(this._m, 23, "GetDailyTask", GetDailyTask_Task_C2S, TaskDefine.GetDailyTask_Task_C2S_Def);
		this._s.register(this._m, 24, "GetDailyTaskR", GetDailyTaskR_Task_S2C, TaskDefine.GetDailyTaskR_Task_S2C_Def, this.GetDailyTaskRResponse.bind(this));
		this._s.register(this._m, 25, "ReceieveDailyTaskBoxReward", ReceieveDailyTaskBoxReward_Task_C2S, TaskDefine.ReceieveDailyTaskBoxReward_Task_C2S_Def);
		this._s.register(this._m, 26, "ReceieveDailyTaskBoxRewardR", ReceieveDailyTaskBoxRewardR_Task_S2C, TaskDefine.ReceieveDailyTaskBoxRewardR_Task_S2C_Def, this.ReceieveDailyTaskBoxRewardRResponse.bind(this));
		this._s.register(this._m, 27, "DailyTaskP", DailyTaskP_Task_S2C, TaskDefine.DailyTaskP_Task_S2C_Def, this.DailyTaskPPush.bind(this));
		this._s.register(this._m, 28, "WeekTask", WeekTask_Task_S2C, TaskDefine.WeekTask_Task_S2C_Def);
		this._s.register(this._m, 29, "GetWeekTask", GetWeekTask_Task_C2S, TaskDefine.GetWeekTask_Task_C2S_Def);
		this._s.register(this._m, 30, "GetWeekTaskR", GetWeekTaskR_Task_S2C, TaskDefine.GetWeekTaskR_Task_S2C_Def, this.GetWeekTaskRResponse.bind(this));
		this._s.register(this._m, 31, "ReceieveWeekTaskBoxReward", ReceieveWeekTaskBoxReward_Task_C2S, TaskDefine.ReceieveWeekTaskBoxReward_Task_C2S_Def);
		this._s.register(this._m, 32, "ReceieveWeekTaskBoxRewardR", ReceieveWeekTaskBoxRewardR_Task_S2C, TaskDefine.ReceieveWeekTaskBoxRewardR_Task_S2C_Def, this.ReceieveWeekTaskBoxRewardRResponse.bind(this));
		this._s.register(this._m, 33, "WeekTaskP", WeekTaskP_Task_S2C, TaskDefine.WeekTaskP_Task_S2C_Def, this.WeekTaskPPush.bind(this));
		this._s.register(this._m, 34, "SecondAchievementTaskP", SecondAchievementTaskP_Task_S2C, TaskDefine.SecondAchievementTaskP_Task_S2C_Def, this.SecondAchievementTaskPPush.bind(this));
		this._s.register(this._m, 35, "GetTaskModuleInfo", GetTaskModuleInfo_Task_C2S, null);
		this._s.register(this._m, 36, "GetTaskModuleInfoR", GetTaskModuleInfoR_Task_S2C, TaskDefine.GetTaskModuleInfoR_Task_S2C_Def, this.GetTaskModuleInfoRResponse.bind(this));
		this._s.register(this._m, 37, "ReplaceFishTask", ReplaceFishTask_Task_C2S, TaskDefine.ReplaceFishTask_Task_C2S_Def);
		this._s.register(this._m, 38, "ReplaceFishTaskR", ReplaceFishTaskR_Task_S2C, TaskDefine.ReplaceFishTaskR_Task_S2C_Def, this.ReplaceFishTaskRResponse.bind(this));
	}
	//获取任务状态信息		
	public GetTaskInfoRequest(c2s:GetTaskInfo_Task_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	//领取任务奖励		
	public GetTaskRewardRequest(c2s:GetTaskReward_Task_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	//获取已完成任务状态信息, 只有主线任务		
	public GetTaskDoneRequest(c2s:GetTaskDone_Task_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	// 一键领取任务奖励		
	public GetTaskAllRewardRequest(c2s:GetTaskAllReward_Task_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 获取第二种成就系统玩法信息		
	public GetSecondAchievementTaskRequest(args?:any[]) {
		this._s.send(this._m, 13, null, args);
	}

	// 领取第二种成就系统等级奖励		
	public GetSecondAchievementLevelRewardRequest(c2s:GetSecondAchievementLevelReward_Task_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 获取目标任务信息		
	public GetTargetTaskInfoRequest(c2s:GetTargetTaskInfo_Task_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	// 获取目标任务章节奖励		
	public GetTargetTaskChapterRewardRequest(c2s:GetTargetTaskChapterReward_Task_C2S, args?:any[]) {
		this._s.send(this._m, 20, c2s, args);
	}

	// 获取日常任务		
	public GetDailyTaskRequest(c2s:GetDailyTask_Task_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	// 领取日常任务宝箱		
	public ReceieveDailyTaskBoxRewardRequest(c2s:ReceieveDailyTaskBoxReward_Task_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	// 获取周常任务		
	public GetWeekTaskRequest(c2s:GetWeekTask_Task_C2S, args?:any[]) {
		this._s.send(this._m, 29, c2s, args);
	}

	// 领取周常任务宝箱		
	public ReceieveWeekTaskBoxRewardRequest(c2s:ReceieveWeekTaskBoxReward_Task_C2S, args?:any[]) {
		this._s.send(this._m, 31, c2s, args);
	}

	//获取所有类型任务状态信息		
	public GetTaskModuleInfoRequest(args?:any[]) {
		this._s.send(this._m, 35, null, args);
	}

	// 更换钓鱼任务		
	public ReplaceFishTaskRequest(c2s:ReplaceFishTask_Task_C2S, args?:any[]) {
		this._s.send(this._m, 37, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTaskInfoRResponse(s2c:GetTaskInfoR_Task_S2C, args:any[], cmd:number = 4) {


		if (!s2c.tasks || !s2c.tasks.length) {
			console.log("【GetTaskInfoRResponse】没有数据", args[0]);
			return;
		}

		let callBack: (s2c: GetTaskInfoR_Task_S2C, params: GetTaskInfo_Task_C2S) => void = args[1];
		callBack && callBack(s2c, args[0]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTaskRewardRResponse(s2c:GetTaskRewardR_Task_S2C, args:any[], cmd:number = 6) {


		let taskModule = TaskModule.Ins;
		let getTaskRewardParams: GetTaskReward_Task_C2S = args[0];
		let type: TaskType_Task_Enum = getTaskRewardParams.type;
		let code: number = getTaskRewardParams.code;
		let isShowRewardView = args[1] ?? true;

		// 弹出奖励
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, isShowRewardView);

		if (TaskType_Task_Enum.SecondAchievement === type) {
			let taskVoTmp = taskModule.taskAllInfo.getValue(type).getValue(code);
			taskVoTmp.update(s2c.tasks.get(0), type);

			taskModule.taskAllInfo.getValue(type).remove(code);
			taskModule.taskAllInfo.getValue(type).add(taskVoTmp.code, taskVoTmp);
		}

		taskModule.update(s2c.tasks, type);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//任务状态更新
	private TaskPPush(s2c:TaskP_Task_S2C, args:any[]) {
		let taskModule = TaskModule.Ins;
		taskModule.update(s2c.tasks, null, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTaskDoneRResponse(s2c:GetTaskDoneR_Task_S2C, args:any[], cmd:number = 9) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推主线已完成任务
	private DoneTaskPPush(s2c:DoneTaskP_Task_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTaskAllRewardRResponse(s2c:GetTaskAllRewardR_Task_S2C, args:any[], cmd:number = 12) {

		// 处理奖励，各个业务按需各自处理
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost);

		let getTaskAllRewardParams: GetTaskAllReward_Task_C2S = args[0];
		// let extParams = args[1];
		TaskModule.Ins.update(s2c.tasks, getTaskAllRewardParams.type);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSecondAchievementTaskRResponse(s2c:GetSecondAchievementTaskR_Task_S2C, args:any[], cmd:number = 14) {

		let taskModule = TaskModule.Ins;
		taskModule.secAchInfo.update(s2c.secondAchievementTask);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSecondAchievementLevelRewardRResponse(s2c:GetSecondAchievementLevelRewardR_Task_S2C, args:any[], cmd:number = 16) {

		let taskModule = TaskModule.Ins;
		taskModule.secAchInfo.update(s2c.secondAchievementTask);

		// 避免同时来一批奖励并且同时去打开 commonRewardView，在下一帧再去处理奖励
		let clientReward = s2c.clientReward;
		setTimeout(() => {
			// 处理奖励，各个业务按需各自处理
			// if (UIMgr.Ins.isOpen(TaskView)) {
				taskModule.dispatchEvent(TaskModuleEventType.GetSecondAchievementLevelRewardRResponse, clientReward);
			// } else {
			// 	EntityDataParser.Ins.handleClientRewardAndCost(clientReward);
			// }
		}, 0);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTargetTaskInfoRResponse(s2c:GetTargetTaskInfoR_Task_S2C, args:any[], cmd:number = 19) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTargetTaskChapterRewardRResponse(s2c:GetTargetTaskChapterRewardR_Task_S2C, args:any[], cmd:number = 21) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetDailyTaskRResponse(s2c:GetDailyTaskR_Task_S2C, args:any[], cmd:number = 24) {

		let taskModule = TaskModule.Ins;
		taskModule.dailyTaskInfo = s2c.dailyTask;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceieveDailyTaskBoxRewardRResponse(s2c:ReceieveDailyTaskBoxRewardR_Task_S2C, args:any[], cmd:number = 26) {

		let taskModule = TaskModule.Ins;
		taskModule.dailyTaskInfo = s2c.dailyTask;

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 日常任务下推
	private DailyTaskPPush(s2c:DailyTaskP_Task_S2C, args:any[]) {
		let taskModule = TaskModule.Ins;
		taskModule.dailyTaskInfo = s2c.dailyTask;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetWeekTaskRResponse(s2c:GetWeekTaskR_Task_S2C, args:any[], cmd:number = 30) {

		let taskModule = TaskModule.Ins;
		taskModule.weekTask = s2c.weekTask;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceieveWeekTaskBoxRewardRResponse(s2c:ReceieveWeekTaskBoxRewardR_Task_S2C, args:any[], cmd:number = 32) {

		let taskModule = TaskModule.Ins;
		taskModule.weekTask = s2c.weekTask;
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 日常任务下推
	private WeekTaskPPush(s2c:WeekTaskP_Task_S2C, args:any[]) {
		let taskModule = TaskModule.Ins;
		taskModule.weekTask = s2c.weekTask;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 成就任务下推
	private SecondAchievementTaskPPush(s2c:SecondAchievementTaskP_Task_S2C, args:any[]) {
		let taskModule = TaskModule.Ins;
		taskModule.secAchInfo.update(s2c.secondAchievementTask);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTaskModuleInfoRResponse(s2c:GetTaskModuleInfoR_Task_S2C, args:any[], cmd:number = 36) {

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReplaceFishTaskRResponse(s2c:ReplaceFishTaskR_Task_S2C, args:any[], cmd:number = 38) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		TaskModule.Ins.update(s2c.tasks, null);
		PopMgr.Ins.addMidMsg('刷新订单成功');
	}
}