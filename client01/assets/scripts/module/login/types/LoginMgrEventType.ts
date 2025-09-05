export enum LoginMgrEventType {
	StageChanged,
	unselectedServer, // 未选服
	Maintained, // 维护中
	GetServerListSucceed, //获取服务器列表完成【流程：1】
	LoginGameServerSucceed, //登录游戏服成功【流程：2】
	GetUserInfoSucceed, //获取基础用户数据完成【流程：3】
	StartGame, //开始游戏【流程：4】
	AgreeProtocol, //同意协议
	EnterMainGame, //马甲游戏结束，进入游戏正常流程
	ClickedTheLoginView, // 点击登录界面进行登录
}
