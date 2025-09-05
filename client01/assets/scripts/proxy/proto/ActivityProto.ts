// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum ActivityOper_Activity_Enum 
{
	Add = 1,		//后台添加活动/修改
	Remove = 2,		//后台删除活动
}



export enum ActivityStartType_Activity_Enum 
{
	General = 1,		//普通开启方式，按配置时间开启
	ServerOpen = 2,		//按开服时间开启
	CreateRole = 3,		//按创号时间开启
	GeneralCreateRole = 4,		//结合创号时间、配置时间(类似GeneralServerOpen);
	GeneralServerOpen = 5,		//结合开服时间、配置时间开启(// 仅仅为避免影响线上)
	UnloclModuleOpen = 7,		//结合玩家解锁模块开启
	MergeServer = 8,		//合服时间
	AutoCycle = 9,		//自循环活动
}



export enum EActivityType_Activity_Enum 
{
	HangUpGain = 1,		//挂机增益活动
	CareerGift = 2,		//活动期间生涯礼包
	FirstRecharge = 3,		//首充活动
	LevelReward = 4,		//等级活动
	HangUpSystemWarOrder = 5,		//主线关卡战令活动
	TimeLimitGift = 6,		//期限礼包
	RechargeTargetDay = 7,		//充值达标累计天数
	DailySignIn = 8,		//每日签到
	MonthCard = 9,		//月卡活动
	MonthCard1009 = 1009,		//月卡活动，只做客户端
	FishingCard = 1109,		//钓鱼月卡活动，复制9
	FlashCapsuleHigh = 10,		//高级招募活动
	CollectHero = 11,		//精灵英雄活动
	SevenLoginDay = 12,		//七天登陆，复制10
	MonthCommonTask = 13,		//通用任务（月重置）
	Redeem = 14,		//兑换码
	Turntable = 15,		//转盘活动
	NewRole = 16,		//创角活动，按创角时间
	NewRole1016 = 1016,		//创角活动，按活动开始时间
	LanternNewRole = 2016,		//元宵小额礼包，客户端用，复制1016
	EjectGift3016 = 3016,		//端午弹出礼包 复制16
	FairyFlying = 17,		//仙女飞天
	Elimination = 1017,		//三消  复制code=17
	HitWatermelon = 2017,		//砸西瓜  复制code=17
	FootballShot = 3017,		//终极射门  复制code=17
	Activity5017 = 5017,		//万圣节三消，客户端用  复制code=17
	Activity6017 = 6017,		//元宵蹦迪，客户端用  复制code=17
	MoonCakeEating = 18,		//月饼大食（活动版魂塔)
	TangYuanEating = 1018,		//吃汤圆，客户端用，复制18
	CutDownTrees = 19,		//砍树（挂机掉落）
	LanternPray = 1019,		//元宵祈福，客户端用，复制19
	DailyCommonTask = 20,		//通用任务（日重置）
	LanternDailyCommonTask = 1020,		//元宵每日任务，客户端用，复制20
	UserNameRecharge = 21,		//生涯累充达标（按角色来，不是按账号）
	ImmortalTreasure = 22,		//不朽宝藏(复制15)
	ResourceRanking = 23,		//特定资源的跨服公会和跨服个人排行榜(排行榜)
	ThanksgivingFeast = 1023,		//感恩盛宴，复制23
	OfferTask = 24,		//悬赏任务
	NationalExchange = 25,		//国庆兑换道具(抽奖)
	ChampionWarOrder = 26,		//爬塔战令
	ExtremeBattle = 27,		//极限挑战
	LanternExtremeBattle = 8027,		//元宵关卡挑战，客户端用，复制27
	SchoolStartExtremeBattle = 10027,		//开学活动关卡挑战，客户端用，复制27
	FestivalExchangeShop = 28,		//节日兑换商店，新typeCode，服务端复制122, ExchangeShop
	FestivalEnvoy = 29,		//节日使者活动，新typeCode，服务端复制122, ExchangeShop
	Act3028 = 3028,		//春节兑换商店，新typeCode，服务端复制122, ExchangeShop
	Vouchers = 30,		//代金券活动，客户端用
	WeekCard = 31,		//周卡，新typeCode，服务端和策划复制87
	NoRechargeGift = 32,		//零充玩家礼包
	ModuleWarOrder = 33,		//模块战令
	TrialBossOrder = 1033,		//野外boss战令，复制33
	ActivityPreview = 34,		//活动预告，客户端，弃用
	FootballQuiz = 35,		//足球竞猜
	QqXyxRedPacket = 36,		//qq小游戏春节红包
	ActivityPreview2 = 37,		//活动预告2，客户端
	DiamondGifts2 = 38,		//兑换商店2，新type服务端复制88
	ChristmasTurntable = 39,		//圣诞祝愿，新type服务端复制15
	DailyCommonTask2 = 40,		//通用任务（日重置），客户端用
	LanternTimeLimitGift = 41,		//元宵期限礼包，新typeCode，服务端复制6, TimeLimitGift
	LanternCommonTask = 42,		//元宵达标活动，新typeCode，服务端复制10, CommonTask
	LanternFestivalEnvoy = 43,		//元宵节日使者，新typeCode，服务端复制29, ExchangeShop
	CommonTaskGift = 44,		//积分达标+限时礼包
	CommonTaskGift2 = 2044,		//客户端用
	ChristmasWeekCard = 45,		// 圣诞周卡
	OpenServerRecharge = 52,		//开服累充活动
	DailyLogin = 68,		//连续登陆活动
	LanternDailyLogin = 1068,		//元宵签到，客户端用，复制68
	DiscountGiftBag = 70,		//特惠礼包
	UltimateJump = 71,		//跳一跳小游戏
	Activity1071 = 1071,		//盖楼，客户端用  复制code=71
	BirdieJump = 3071,		//小鸟跳一跳，客户端用  复制code=71
	SnowmanJump = 4571,		// 雪人跳一跳，客户端用  复制code=71
	WeekGift = 85,		//周礼包活动
	MonthGift = 86,		//月礼包活动
	EnjoyCard = 87,		//尊享卡
	DiamondGifts = 88,		//钻石兑换礼包活动
	TriggerGifts = 90,		//触发式礼包
	WholeLifeCard = 92,		//终身卡
	WholeLifeCard1092 = 1092,		//终身卡, 只做客户端
	VipPrivilege = 94,		//客户端入口用
	HangUpDrop = 108,		//主线掉落
	CommonShopSpecialItem = 111,		//普通商店特殊商品
	ExchangeShop = 122,		//兑换商店
	Act1122 = 1122,		//客户端用
	HalloweenExchangeShop = 2122,		//万圣节兑换商店复制122, ExchangeShop
	Act4122 = 4122,		//客户端用
	Act1522 = 5122,		//客户端用
	LanternExchangeShop = 8122,		//元宵道具兑换活动，客户端用，复制122
	ExperienceWarOrder = 123,		//历练战令
	ExperienceWarOrder2 = 124,		//历练战令2，逻辑和123一样，开始时间不同
	ExperienceWarOrder3 = 125,		//历练战令3，逻辑和123一样，支持配置不同战令类型
	WishGifts = 130,		//许愿礼包
	BeachDiaoBao = 249,		//牧场宠物无语+达标
	BeachDiaoBaoRank = 250,		//牧场宠物无语排行榜
	HonorOrder = 303,		//荣耀令
	HonorOrderTask = 306,		//荣耀令任务
	NewSignIn = 333,		//新签到
	PassGift = 334,		//通关礼包
	GameCommunityTask = 335,		//游戏圈活动任务
	HalloweenSignIn = 336,		//万圣节签到
	DoubleElevenSignIn = 10336,		//双十一签到，复制336
	Replacement = 338,		//置换活动
	LanternReplacement = 1338,		//元宵置换活动
	LiveTask = 339,		//游戏圈直播
	NanGuaDeng = 340,		//诡秘之地
	LanternKnockCan = 1340,		//元宵敲罐子，客户端用，复制340
	SchoolStartKnockCan = 3340,		//开学活动敲罐子，客户端用，复制340
	SmallGift = 341,		//小额礼包
	GroupBuying = 342,		//团购
	Monopoly = 343,		//大富翁
	LiveRefreshShop = 344,		//直播刷新商店活动
	Newfirstrecharge = 345,		//新首充礼包
	SdBlessing = 346,		//双旦赐福
	QualifyingActivity = 347,		//排位赛活动code，客户端用
	NewMagpie = 348,		//迷宫寻宝
	FishingActivity = 349,		//钓鱼活动
	SpringFestivalRedpacket = 350,		//春节红包
	ValentineSendFlowers = 351,		//情人节送花活动(全服活动)
	ConsumerReward = 352,		//消费悬赏活动
	FlopGame = 353,		//翻牌游戏
	GluttonousSnake = 354,		//贪吃蛇小游戏
	IWD_IntimacyGift = 355,		//亲密度赠送
	IWD_DogSendFlowers = 356,		//狗神送花
	NewMonthCommonTask = 360,		//通用任务（月重置）客户端用，复制13
	PetReset = 361,		//宠物重置
	WhacMole = 362,		//劳动节打地鼠
	GuildCultivate = 363,		//劳动节蝶屋种树
	GuildCultivate1 = 1363,		//公会沙滩捐献
	GuildCultivate2 = 2363,		//公会周年捐钱
	GuildCultivateRank = 364,		//劳动节蝶屋种树-跨服排名
	RedWrap = 365,		//蝶屋红包
	DaySpecial = 366,		//每日特别优惠
	NewNormalDraw = 367,		//普通抽奖活动(无保底和其他规则,无积分)
	NewNormalDraw2 = 368,		//普通抽奖活动(无保底和其他规则, 有积分)
	NewGiftBuy = 369,		//礼包购买(可点券和直购)
	TeamBoss = 370,		//组队boss
	TeamRecharge = 371,		//组队充值
	TeamHangUp = 372,		//组队挂机
	PersonalRecharge = 373,		//个人充值达标
	GuildRedPacket = 374,		//蝶屋红包
	SendCake = 375,		//全服蛋糕
	MergeServerJar = 376,		//个人罐子
	MergeServerJarCenter = 377,		//全服罐子
	SweetAndSalty = 378,		//甜咸粽子
	PlatformGift = 380,		//平台礼包
	EjectGift381 = 381,		//弹出礼包
	Abattoir = 382,		//角斗场
	VoidDungeon = 383,		//虚空副本
	NewNormalDraw3 = 384,		//普通抽奖活动(两池子，第二个池子有抽取次数限制)
	LotteryDrawTower = 385,		//抽奖塔活动
	TaskWarOrder = 386,		//任务战令
	ThousandDraws = 387,		// 千抽活动
	LuckyCat = 388,		// 招财猫
	CollectHeroNew = 389, // 阵容推荐活动
	SoulJadeTimeLimitGift = 390,		//魂匣期限礼包，新typeCode，服务端复制6, TimeLimitGift
	PopTimeLimitGift = 391,		//弹出限购礼包，新typeCode，服务端复制6, TimeLimitGift
	NewLimitTimeRanking = 392, // 新冲榜
	WhacMoleNew = 2362,		//打企鹅copy362
	GuildCultivateNew = 5363,		//冬日蝶屋种树copy363
	DailyFortressWarOrder = 2033,		//深渊挑战战令
	LimitTimeRanking = 404,		//限时排行榜
	ConsumerReward2 = 405,		//消费悬赏活动(继承352，规则有区别)
	GameCommunityTask2 = 406,		//游戏圈活动任务(一次性领奖纯净版)
	SevenDayCarnival = 407,		//海外七日狂欢活动
	HeroLuckyTurntable = 413,		//幸运转盘
	SevenDayCarnival2 = 1407,		//海外七日狂欢活动2(客户端用)
	ConvertHero = 419,		//英雄转换LuckyCat
	CanyonWarOrder = 426,		//无限列车战令
	TimeLimitGift7006 = 7006,		//期限礼包，复制6
	FlashCapsuleHigh7010 = 7010,		//复制10
	HalloweenBattle = 7027,		//惊魂挑战，复制27
	HalloweenWeekCard = 7087,		//惊喜周卡，复制87
	VoidHeroSell = 38006,		//卖虚空英雄的
	VoidHeroDermaSell = 44006,		//卖虚空英雄皮肤的
	HeroDermaSell = 46006,		//卖限时皮肤的(客户端用)
}



export enum ActivityPushType_Activity_Enum 
{
	ServerOpen = 1,		//开服时间修改
	Add = 2,		//增加活动
	Remove = 3,		//删除活动
	ModuleUnlock = 4,		//模块解锁
}



export enum PushGiftBagEventType_Activity_Enum 
{
	HangUpGift = 1,		//挂机通关指定关卡
	TeamExpeditionGift = 2,		//组队副本
	ArenaGift = 3,		//竞技场
	HorseGift = 4,		//坐骑
	FashionGift = 5,		//时装
	SectionGift = 6,		//转生
	VipLevelGift = 7,		//VIP
	OwnPetGift = 8,		//拥有N星级宠物
	RiskPassGift = 9,		//冒险章节通关
	FightCapGift = 10,		//战力达到即定目标
}



export enum PushGiftBagRewardType_Activity_Enum 
{
	Diamond = 1,		//钻石
	SeniorSource = 2,		//高级资源
	Lottery = 3,		//抽奖类
	BaseSource = 4,		//基础资源
}



export enum ENewMagpieEventType_Activity_Enum 
{
	Box = 1,		//宝箱
	RandEvent = 2,		//随机事件
	Shop = 3,		//商店
	BigBox = 4,		//豪华宝箱
	Chapter = 5,		//章节格子
	Chose = 6,		//选择奖励
	RandomBoxWithLimit = 7,		//带限制的随机宝箱
}



export enum ENewMagpieBuffType_Activity_Enum 
{
	DoubleReward = 1,		//普通道具概率双倍奖励
	HPRecover = 2,		//体力恢复
	ShopDiscount = 3,		//商店道具折扣
	ItemProbUp = 4,		//兑换道具出现概率提升
}



export enum EPlatformGiftConditionType_Activity_Enum 
{
	PassSection = 1,		//通关
}



export class Activity_Activity_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	//optional int64 startDt = 2;
	startDt?:number;

	//optional int64 endDt = 3;
	endDt?:number;

	//optional string content = 4;
	content?:string;

	//optional uint32 skinId = 5;
	skinId?:number;

	//optional string productName = 6;
	productName?:string;

	//optional uint32 typeCode = 7;
	typeCode?:number;

	// 2024年6月19日 新增
	
	//optional string img_icon = 8;
	img_icon?:string;

	//optional string img_title = 9;
	img_title?:string;

	//optional string img_bg = 10;
	img_bg?:string;

	//optional string img_item = 11;
	img_item?:string;

	//optional string des = 12;
	des?:string;

	//optional uint32 priority = 13;
	priority?:number;

	//optional uint32 inList = 14;
	inList?:number;

	//optional uint32 entrance = 15;
	entrance?:number;

	//optional string des_title = 16;
	des_title?:string;

}

export class ActivityBaseTargetedInfo_Activity_S2C implements IS2C {
	//optional uint32 id = 1;
	id?:number;

	// 已领取次数
	num?:number;
}

export class ActivityBaseInfo_Activity_S2C implements IS2C {
	// 当前是活动的第几天
	day?:number;

	//repeated ActivityBaseTargetedInfo targeted = 2;
	targeted:List<ActivityBaseTargetedInfo_Activity_S2C>;

	//optional uint32 key = 4;
	key?:number;

	// 当前所处周期
	curCycle?:number;

	// 当前周期所处天
	curDay?:number;

	// 活动code
	code?:number;
}

export class ActivityBaseInfoP_Activity_S2C implements IS2C {
	// 活动code
	code?:number;

	//optional ActivityBaseInfo info = 2;
	info?:ActivityBaseInfo_Activity_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class GetActivityList_Activity_C2S implements IC2S {
}

export class GetActivityListR_Activity_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated Activity activityList = 2;
	activityList:List<Activity_Activity_S2C>;
}

export class ActivityPush_Activity_S2C implements IS2C {
	//optional int32 code = 1;
	code?:number;

	//optional int32 operation = 2;
	operation?:number;
}

export class PushActivityP_Activity_S2C implements IS2C {
	//repeated ActivityPush codes = 1;
	codes:List<ActivityPush_Activity_S2C>;
}

export class GetActivityStartDt_Activity_C2S implements IC2S {
}

export class GetActivityStartDtR_Activity_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional string info = 2;
	info?:string;
}

export class GetCommonActivityInfo_Activity_C2S implements IC2S {
	// 活动下推
	code?:number;

	//场景id
	id?:number;
}

export class GetCommonActivityInfoR_Activity_S2C implements IS2C {
	//@receiveErr = True

	//optional int32 err = 1;
	err?:number;

	// 活动信息encode成字符串
	info?:string;
}

export class GetCommonReward_Activity_C2S implements IC2S {
	// 活动code
	code?:number;

	// 参数
	jsonArgs?:string;
}

export class GetCommonRewardR_Activity_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional string  info = 2;
	info?:string;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class CommonActivityInfoP_Activity_S2C implements IS2C {
	// 活动下推
	code?:number;

	// 活动信息encode成字符串
	info?:string;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class DoCommonOperation_Activity_C2S implements IC2S {
	// 活动code
	code?:number;

	// 参数
	jsonArgs?:string;
}

export class DoCommonOperationR_Activity_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional string info = 2;
	info?:string;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class ActivityListP_Activity_S2C implements IS2C {
	//repeated Activity activityList = 1;
	activityList:List<Activity_Activity_S2C>;
}

export class SActivityImg_Activity_S2C implements IS2C {
	//optional uint32 id = 1;
	id?:number;

	//optional string img_icon = 2;
	img_icon?:string;

	//optional string img_title = 3;
	img_title?:string;

	//optional string img_bg = 4;
	img_bg?:string;

	//optional string img_item = 5;
	img_item?:string;

	//optional string des = 6;
	des?:string;

	//optional uint32 priority = 7;
	priority?:number;

	//optional uint32 inList = 8;
	inList?:number;

	//optional uint32 entrance = 9;
	entrance?:number;

	//optional string des_title = 10;
	des_title?:string;

	//optional uint32 rotation = 11;
	rotation?:number;

	//optional string condition = 12;
	condition?:string;

	//optional uint32 building_id = 13;
	building_id?:number;
}

export class GetActivityImgList_Activity_C2S implements IC2S {
	// 从1开始
	index?:number;
}

export class GetActivityImgListR_Activity_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional uint32 totalSize = 2;
	totalSize?:number;

	//optional uint32 perSize = 3;
	perSize?:number;

	//repeated SActivityImg list = 4;
	list:List<SActivityImg_Activity_S2C>;
}

export class GetCommonActivityInfoList_Activity_C2S implements IC2S {
	// 活动下推
	codes:List<number>;
}

export class GetCommonActivityInfoListR_Activity_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 活动信息encode成字符串
	infoList?:string;
}

export class GetCommonDetailInfo_Activity_C2S implements IC2S {
	// 活动code
	code?:number;

	// 参数
	jsonArgs?:string;
}

export class GetCommonDetailInfoR_Activity_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional string info = 2;
	info?:string;
}