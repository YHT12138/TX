/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-23 21:02:36
 * @LastEditors: yf
 * @LastEditTime: 2023-08-09 17:04:19
 */
export enum EHeroEventType {
	/**英雄历史获得列表更新 */
	UpdateHeroHistory,
	/**英雄公用信息更新 */
	CommonInfoUpdate,
	/**英雄列表更新 */
	HeroListUpdate,
	/**在阵上的英雄信息更新，不只是上阵英雄变更 */
	OnFormationHeroInfoUpdate,
	/**英雄模块信息拉取完毕 */
	HeroModuleInfoAllGet,
	/**英雄数量变更 */
	HeroNumUpdate,


	//图鉴积分领取事件
	HeroStarHandBookPoint,

	//图鉴奖励领取事件
	HeroStarHandBookReward,
	/**播放图鉴积分获得动画，参数1为动画开始世界坐标位置，参数2为播放次数 */
	PlayHandBookRewardAnim,


	/**普通下阵，参数要下阵英雄uuid */
	NormalPutDown,
	/**重生下阵，参数要下阵英雄uuid */
	RebornPutDown,
	/**无损下阵，参数为要下阵英雄uuid、新英雄uuid */
	ChangePutDown,
	/**多队伍改映射下阵，原本a->b,改为c->b,参数为a的uuid、b的uuid、c的uuid */
	TeamMapChangePutDown,
	/**普通上阵，参数要上阵英雄uuid */
	NormalPutOn,
	/**多队伍映射上阵，参数要上阵英雄uuid、映射英雄uuid */
	TeamMapPutOn,
	/**刷新布阵界面模型 */
	RefreshFormationViewModel,

	/**觉醒成功 */
	HeroAwawkSuccess,

	/**英雄重置接口返回 */
	HeroRollbackRResponse,

	//虚空英雄相关
	BindVoidHeroRResponse,
	BindVoidHeroPreviewRResponse,
	UnbindVoidHeroRResponse,

	GetVoidDugeonInfoRResponse,
	VoidDugeonPutOnHeroRResponse,
	VoidDugeonChallengeDungeonRResponse,

	HeroPreview,

	/**英雄转换 */
	HeroTransform,

	/**英雄培养 */
	HeroPotentialityUpdate,
}
