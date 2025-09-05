export enum CanyonEventType {
	// 玩法数据更新
	StageInfoUpdate,
	// 英雄数据更新
	HeroListUpdate,
	// 锁定英雄后的下推
	CanyonHeroListPPush,
	// 发起挑战回调
	ChallengeRResponse,
	// 选择buff回调
	ChooseBuffRResponse,
	// 英雄下阵
	PutHeroDownRResponse,
	// 继续播战斗
	BattleStart,
	// 停止播战斗
	BattleEnd,
	// 领取奖励成功
	ReceiveRewardsRResponse,
	// 进入游戏成功
	EnterIntoRResponse,
	// 扫荡成功
	SweepRResponse,
	//战斗胜利
	BattleResultWin,
	// 自动选择buff
	AutoSelectBuff,

	// 挑战接口返回错误
	ChallengeRErr,
	// 挑战下一关卡接口返回错误
	DealBattleResultRErr,
}
