export enum GuildModuleEventType {
	GetGuildSkillInfoRResponse, //  获取当前技能信息
	GetPlayerGuildRResponse, //  获取蝶屋信息
	GetGuildListRResponse, //  获取蝶屋列表列表
	GetApplyGuildRResponse, //  获取申请的蝶屋列表
	CreateGuildRResponse, //  创建工会
	SearchGuildRResponse, //  搜搜工会
	LearnGuildSkillRResponse, //  升级蝶屋技能
	ResetGuildSkillRResponse, // 重置技能
	GetMemberListRResponse, //  获取蝶屋成员
	GetApplyListRResponse, //  获取申请的玩家列表
	SetNoticeRResponse, //  设置公告
	ChangeNameRResponse, //  改名
	ModifyRequireRResponse, //  更改加入要求
	ChangeAvatarRResponse, //  更改头像
	GetDailyActNumRewardRResponse, //  领取活跃奖励
	GuildOperationRelieveVice, //  蝶屋操作 - 解除副会长 = 2
	GuildOperationTickOut, //  蝶屋操作 - 踢人 = 3
	GuildOperationTransfer, //  蝶屋操作 - 转让蝶屋 = 4
	GuildOperationQuit, //  蝶屋操作 - 退出蝶屋 = 5
	GuildOperationJoin, //  蝶屋操作 - 申请加入蝶屋 = 6
	GuildOperationCancelJoin, //  蝶屋操作 - 取消申请 = 7
	GuildOperationAgreeJoin, //  蝶屋操作 - 同意申请 = 8
	GuildOperationAgreeAll, //  蝶屋操作 - 全部同意 = 9
	GuildOperationRejectJoin, //  蝶屋操作 - 拒绝申请 = 10
	GuildOperationRejectAll, //  蝶屋操作 - 全部拒绝 = 11

	GuildDevoteRResponse, // 签到
	GuildLogUpdate, // 蝶屋日志数据更新
	MemberUpdate, // 成员更新
	GuildDetailUpdate, // 蝶屋详细信息更新
	GuildPlayerGuildUpdate, //

	GuildTickOut, // 被踢出公会

	SelectSkillItemForXLZX, // 选中训练中心的技能item
	SelectGuildInfoItem, // 选中工会申请界面的item
	SelectGuildMemberOperateBtn, // 点击蝶屋成员操作按钮

	// 蝶屋副本
	GuildTranscriptInfoUpdate, // 蝶屋基本数据更新
	GuildTranscriptBossInfoUpdate, // 蝶屋详细数据更新
	ChallengeGuildTranscriptRResponse, // 挑战boss成功

	// 获取公会成员数据
	GetGuildMemberListRResponse,

	//获取公会详细数据
	GetGuildBaseAndMembersRResponse, 

	// 选中旗帜背景
	SelectGuildAvatarBg,
	// 选中旗帜图标
	SelectGuildAvatar,
}
