export enum PlayerModuleEventType {
	ExpUpdate,
	// 此时等级信息才更新了
	LevelUp,
	VipExpUpdate,
	VipLevelUpdate,
	onPublicPlayerInfoR,
	onMutilPublicPlayerInfoR,
	onGetPublicPlayerDetailInfoR,
	onGetPublicPlayerMasterInfoR,
	onGetPublicPlayerMastersRResponse,
	PlayerInfoUpdate,
	OnNewDayPush,
	/**玩家战力改变 */
	PlayerFightUpdate,
	/**等级奖励下推。获取升级经验。此时经验还未入库，等级数据还未更新。 */
	LevelUpRewardPush,
	// 获取其他玩家信息
	GetBasePlayerInfoRResponse,


	//绑定手机
	BindPhoneStatusUpdate,
	BindPhoneQualificationUpdate,
	GetBindPhoneCheckInfoRResponse,

	//头像框
	frameAct,
	frameChange,
	framePass


}
