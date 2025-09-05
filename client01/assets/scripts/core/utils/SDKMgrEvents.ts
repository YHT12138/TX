export enum SDKMgrEvents {
	InitCB,
	LoginCB,
	LogoutCB,
	PayCB,
	// sdk登录成功
	SdkLoginSucc,
	// sdk登录失败
	SdkLoginFaild,
	//
	XYXCB, //小游戏回调
	CB_GuideComments, // 创博引导评价


	AdLoadDone, //看完广告
	AdWatchDone, //看完广告
}

export enum ChuangBoGuideCommentsType {
	PetSectionLevel = 1, // 宠物阶级
	PetStarLevelOfRedQuality // 红色宠物星级
}
