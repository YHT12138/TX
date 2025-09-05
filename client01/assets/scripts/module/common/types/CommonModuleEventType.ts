export enum CommonModuleEventType {
	CloseCommonRewardView, // 关闭通用奖励界面
	CloseLevelUpView, // 关闭升级奖励界面
	MopUpDataCome, // MopUpComponent请求的数据到了
	DelayDoWhileComponentGoNext, // DelayTimeComponentGoNext
	AchieveDataUpdate, // AchieveDataUpdate
	SwitchMainViewSubView, // 切换主界面（主城、角色、冒险、背包、蝶屋），参数：BottomMenuEnum，param
	MainViewBtnClick, // 主界面按钮点击
	BagViewSwitchTab, // 背包界面切换页签
	BlockTouchEvent, //全局屏蔽点击 记得解除
	BeforeRestart, //游戏重启前
	RefreshCommonEntranceView, //刷新副本界面
	OndCommonRewardItemAdd,
	UnlockTypeUpdate, // 模块解锁数据刷新
	ItemAccessJump, // 道具详情页面点击跳转
	OnClickBattleStatisticItem, // 点击战斗数据中某个英雄
	RefreshCommonSimpleFormationView, // 刷新通用简单布阵界面，参数为打开界面时传递的source

}
