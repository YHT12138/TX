export enum TaskModuleEventType {
	// 任务进度更新 -> 更新任务界面
	UpdateTaskViewByTaskRefresh,
	// 任务进度更新 -> 更新成就界面
	UpdateAchievementViewByTaskRefresh,
	// 成就任务信息更新
	UpdateAchievementInfo,
	// 日常任务数据更新
	DailyTaskInfoUpdate,
	// 任务完成展示结束时
	TaskAchievePopComplete,
	// 周常任务数据更新
	WeekTaskBaseInfoUpdate,
	// 周常任务列表数据更新
	WeekTaskListInfoUpdate,
	// 一条任务更新
	UpdateOneTaskInfo,
	// 领取成就奖励成功
	GetSecondAchievementLevelRewardRResponse,

	//钓鱼每日任务更新
	FishingDailyTaskInfoUpdate,
	//钓鱼渔具强化任务更新
	FishingEquipTaskInfoUpdate,
	//钓鱼突破任务更新
	FishingLevelTaskInfoUpdate,
}
