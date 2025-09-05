export enum GuildWarEventType {
	GetGuildWarInfoRResponse, // 拉取数据成功
	SelfGuildInfoUpdate, // 自己盟的信息更新
	OpponentInfoUpdate, // 对手信息更新
	ZoneInfoUpdate, // 赛区信息更新
	SelectChangeRouteOperateBtn, // 点击路线上的切换线路
	ZmInfoUpdate, // 照明火箭数据更新
	LookMvpBtn, // 点击查看mvp
	MvpInfoUpdate, // MVP数据更新
	GuildWarStatusUpdate, // 跨阶段
	GuildWarOver, // 战斗结束
}
