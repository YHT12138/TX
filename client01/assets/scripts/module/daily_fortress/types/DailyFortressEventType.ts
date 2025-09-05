export enum DailyFortressEventType {
	// 已兑换次数更新
	HBuyTimesUpdate,
	// 当前次数更新
	CTimesUpdate,
	// 通关记录更新
	StageLUpdate,
	// 发起挑战后回调
	ChallengeRResponse,
	// 扫荡后回调
	SweepRResponse,
	// 跨天更新数据
	NewDayInfoUpdate,
}
