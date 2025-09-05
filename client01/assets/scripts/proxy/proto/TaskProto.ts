// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export enum TaskType_Task_Enum 
{
	Zero = 0,
	Daily = 2,		//每日任务
	Week = 3,		//每周任务
	FishingDaily = 4,		//面具每日任务
	FisherBreakthrough = 6,		//画师突破
	FishingGearBreakthrough = 7,		//画具突破
	TransformHero = 8,		//英雄突破
	SecondAchievement = 11,		//第二种成就任务
}



export enum TaskSubType_Task_Enum 
{
	HeroUpGradeNums = 101,		//M个英雄达到N级
	HeroUpGradeTimes = 102,		//升级英雄N次
	HeroUpSectionNums = 103,		//M个英雄达到N阶
	HeroUpSectionTimes = 104,		//升阶英雄N次
	HeroUpStarTimes = 105,		//升星英雄N次
	HeroEquipStarNums = 106,		//获取N件M星装备
	HeroEquipNums = 107,		//英雄装备数
	HeroPutOnPos = 108,		//上阵第x个英雄
	HeroPutOnFront = 109,		//前排上阵指定英雄
	EquipActivate = 110,		//激活xx神兵
	DecomposeTimes = 111,		//分解英雄N次
	HeroStarNums = 112,		//拥有M个N星英雄, target[M,N]
	DecomposeHeroNums = 113,		//分解N个英雄, target[N]
	HeroEquipColorNums = 114,		//获取M件N品质装备, target[M,N]
	HeroArtifactColorNums = 115,		//获取M件N品质武器(徽章), target[M,N]
	HeroStarOne = 116,		//拥有1个N星英雄, target[1,N]
	HeroMaxUpGrade = 117,		//1个英雄达到M级, target[M]
	HeroEquipPutOnTimes = 118,		//穿戴装备M次, target[M]
	EquipActivateNum = 119,		//激活M件神兵, target[M]
	HeroEquipUpGradeTimes = 120,		//装备强化次数, target[M]
	HeroEquipEnchantTimes = 121,		//装备附魔次数, target[M]
	TreasureInlayUpGradeTimes = 122,		//宝石升级次数, target[M]
	HeroArtifactUpGradeTimes = 123,		//圣物升级次数, target[M]
	EquipUpGradeTimes = 124,		//神兵升级次数, target[M]
	HeroArtifactPutOnTimes = 125,		//穿戴圣物M次, target[M]
	FightCap = 126,		//总战力达到M, target[m]
	RoleEquipColorNums = 127,		//获取M件N品质人物装备, target[M,N]
	RoleEquipPutOnNums = 128,		//人物装备穿戴M件, target[M]
	ConstellationActivateNum = 129,		//星座守护激活数量， target[M]
	HeroPutOnNum = 130,		//英雄上阵数量， target[M]
	HorseTypeActivatedNum = 131,		//拥有不同种类的坐骑数量, target[M]  key: N
	HeroUpExclusiveLevelTimes = 132,		//宠物专属装备升级次数，target[M]
	HorseTotalLevel = 133,		//坐骑总等级
	FashionOrnamentation = 134,		//纹饰总等级
	FashionTypeActivatedNum = 135,		//拥有不同种类的时装数量, target[M]  key: N
	HorseColorNum = 136,		//拥有N种某品质的坐骑 key: color * 10000 + N
	HorseStarLevelNum = 137,		//拥有N个某星级的坐骑 key: star * 10000 + N
	HorseColorStarLevelNum = 138,		//拥有N个某品质N星坐骑 key: star * 1000000 + color * 10000 + N
	HorseLevelColorNum = 139,		//拥有N个某等级某个品质坐骑 key: level * 1000000 + color * 10000 + N
	MaxFashionOrnamentation = 140,		//变身纹饰历史总等级达到N级 key: N
	FashionColorStarLevelNum = 141,		//拥有N个某品质N星变身卡 key: star * 1000000 + color * 10000 + N
	FashionStarLevelNum = 142,		//拥有N个指定星级的变身卡 key: star * 10000 + N
	FashionColorNum = 143,		//拥有N个指定品质的变身卡 key: color * 10000 + N
	EquipTotalGrade = 144,		//神兵总等级达到M, target[M]
	HeroEquipPutOnColorNums = 145,		//穿戴M件N品质装备, target[M,N]
	SingleHeroMaxFightCap = 146,		//单个英雄的最高战力, target[M]
	PutOnHeroTotalGrade = 147,		//上阵英雄总等级, target[M]
	HeroTotalInitStar = 148,		//英雄总星级, target[M]
	HeroSubTypeNum = 149,		//拥有的英雄类型数量, target[M]
	EquipPutOnTotalGrade = 150,		//上阵英雄装备总等级, target[M]
	LowerGashaponTimes = 201,		//低级召唤N次
	HighGashaponTimes = 202,		//高级召唤N次
	ArenaChallengeTimes = 203,		//竞技场N次
	ArenaChallengeRank = 204,		//竞技场达到N名
	TeamArenaChallengeTimes = 205,		//组队竞技场N次
	TeamArenaChallengeRank = 206,		//组队竞技场N名
	ChampionLayer = 207,		//爬塔至N层
	TeamExpeditionSection = 208,		//组队副本N关
	ExpeditionSection = 209,		//英雄远征N关
	TouchGoldHand = 211,		//点金手N次
	GiveFriendPokeBall = 212,		//赠送爱心n次
	ReceiveRiksMineRewards = 213,		//冒险矿点领取n次收益
	TeamExpeditionTimes = 215,		//组队副本n次
	ChampionTimes = 216,		//爬塔n次
	ShopBuyTimes = 217,		//购买M次N商店
	ExpeditionSuccessTimes = 218,		//远征胜利n次
	FriendGashaponHeroStarTimes = 219,		//友情招募M次N星英雄, target[M,N]
	RaceGashaponTimes = 220,		//种族召唤N次, target[N]
	JoinGuild = 221,		//加入一个公会, target[1]
	CompoundHeroTimes = 222,		//合成英雄M次, target[M]
	GuildCollectFinishTimes = 224,		//公会采集M次, target[M]
	GuildTranscriptTimes = 225,		//公会副本M次, target[M]
	GuildBoss = 226,		//公会bossM次, target[M]
	AbyssLairStageNo = 229,		//深渊巢穴关卡数, target[M]
	AbyssLairAllStars = 230,		//深渊巢穴总星数, target[M]
	HangUpLayer = 232,		//挂机地图到第几层, target[M]
	HangUpChallengeTimes = 233,		//挂机地图挑战次数 target[M]
	LoginDayFromServerOpen = 234,		//距离开服第M天登陆, target[M]
	TeamExpeditionChapter = 235,		//组队副本M章, target[M]
	DoneVipTask = 236,		//完成vip任务数, target[M]
	ServerBossChallengeTimes = 237,		//世界boss挑战次数, target[M]
	StormWarJoin = 238,		//风暴战场参与次数, target[M], 参与定义:进界面就算一次
	ServerBossJoin = 239,		//世界boss参与次数, target[M]， 参与定义:进界面就算一次
	HuntGroundCatchNum = 240,		//远古猎场抓宠数, target[M]
	WildBossOwnerSuccessTimes = 242,		//抢夺到的归属权数, target[M]
	WildBossBattleTimes = 244,		//野外BOSS战斗次数，target[M]
	StormWarBattleTimes = 245,		//风暴战场战斗次数，target[M]
	FriendGashaponTimes = 246,		//友情召唤N次, target[N]
	GuildBattleSuccessTimes = 247,		//公会战胜利次数, target[M]
	GuildSkillLearnTimes = 248,		//公会科技学习次数, target[M]
	ManorBattleTimes = 249,		//矿战战斗次数, target[M]
	HuntGroundSetTrapTimes = 250,		//远古猎场放夹子数, target[M]
	ServerBossKillTimes = 251,		//世界boss击杀次数, target[M]
	ChatTimes = 252,		//聊天次数, target[M]
	GuildBattleBattleTimes = 253,		//公会战战斗次数, target[M]
	FriendNum = 254,		//拥有好友数量
	CompoundStarHeroTimes = 255,		//合成N星英雄M次, target[M,N]
	FinishBranchTask = 256,		//完成某个支线任务, target[1, 支线任务code],只用于13任务类型
	CreateAndApplyGuild = 260,		//创建或申请工会M次, target[M]
	HangUpEncounterBattleTimes = 262,		//遭遇战战斗次数, target[M]
	RechargeTimes = 263,		//充值次数, target[M]
	WchessJoinTimes = 264,		//战旗参加次数, target[M]
	PetEscortTimes = 265,		//宠物护送次数, target[M]
	PetRunestoneGEStarNum = 266,		//拥有N个N星及以上的符石, key: star * 10000 + N
	PetRunestoneStarNum = 267,		//拥有N个N星的符石, key: star * 10000 + N
	PetRunestoneTypeGEStarNum = 268,		//拥有某种类型符石N星及以上N个, key: type * 1000000 + star * 10000 + N
	PetRunestoneTypeStarNum = 269,		//拥有某种类型符石N星N个, key: type * 1000000 + star * 10000 + N
	ExclusiveDiffNum = 270,		//拥有N种宠物专属装备, key: N
	ExclusiveMaxLevel = 271,		//任意专属装备达到N级, key: N
	ExclusiveActivateNum = 273,		//激活N件专属装备, key: N
	ExclusiveLevelNum = 274,		//N件专属装备升级至M级, key: level * 10000 + N
	TouchGoldHandReceiveIncomeTimes = 275,		//点金手领取收益N次
	PetSubTypeStarLevel = 276,		//subType宠物到达n星, key: subType * 10000 + star
	HangUpOrderNum = 277,		//魔王挑战到达关卡数, key: code
	PetChallengeStageNum = 278,		//宠物挑战到达指定关卡
	PetEscortEggTimes = 279,		//护送level品质蛋n次, key: level * 10000 + n
	PetRunestoneLevelNum = 280,		//拥有n个level级的符石, key: level * 10000 + n
	PetOverStarNum = 282,		//拥有n只star星以上宠物, key: star * 10000 + n
	GuildGiveTimes = 283,		//部落援助次数
	PeakWarTimes = 284,		//荣耀争霸赛挑战次数
	GuildDefenceStage = 285,		//部落守护关卡数
	PetRunestoneLevelNums = 286,		//拥有n个level级的符石, target[n,level]
	ExclusiveLevelNums = 287,		//N件专属装备升级至M级, target[N,M]
	GuildTranscriptStage = 288,		//部落围场关卡
	PetRunestoneSuitStartNum = 289,		//拥有一套N星X符石  target[1,n,x]  key: type * 1000000 + star * 10000 + N  (type=0表示不限类别)
	HighGashaponScore = 290,		//抽卡积分
	GuildDevoteTimes = 291,		//公会捐献次数
	CrystalTowerOpenTowerBox = 293,		//魂塔宝箱开启次数 target[M]
	LoginDay = 294,		//累计登录天数M, target[M]
	HangUpSystemSection = 295,		//挂机系统通过第M关, target[M]
	RechargeMoney = 296,		//累充金额
	HangUpSystemClickTimes = 297,		//挂机系统点击（开炮）次数
	ReceiveHangUpRewardTimes = 298,		//领取挂机收益次数
	HangUpSectionRank = 299,		//挂机排行关卡排名
	CrystalTowerGrade = 300,		//魂塔积分达标
	VipLevelChange = 301,		//vip升级
	LevelUpTeam = 302,		//队伍等级升级
	GuildLevel = 303,		//部落等级
	ToyMakerEntryTimes = 304,		//N类型风物志机抽取M次, target[M, N]
	SeasonArenaExtraGrade = 305,		//竞技场积分统计，这里的积分是独立于模块的，胜利算2分，失败算1分
	TrialBossTimes = 306,		//试炼Boss挑战次数, target[次数]
	FriendInteractTimes = 307,		//仆从互动次数, target[次数]
	ConsumeDiamond = 308,		//钻石消耗,target[消耗数]
	HangUpSystemPassSection = 309,		//挂机系统通过了M关, target[M]，区别295
	ToyMakerEntryTimes2 = 310,		//风物志机抽取M次, target[M]，区别304不限制类型
	ToyMakerEntryTimes3 = 311,		//低级类型风物志机抽取M次, target[M]
	ToyMakerEntryTimes4 = 312,		//高级类型风物志机抽取M次, target[M]
	ObtainItem = 313,		//获取M个N道具, target[M, N]
	HeroArtifactStarNums = 314,		//获得M件N星级的风物志, target[M, N]
	RuneLevelNums = 315,		//拥有M个N级护身符, target[M, N]
	RiskChatNPC = 401,		//冒险npc对话
	RiskCreeep = 402,		//冒险击杀M个N怪物
	RiskCollectItem = 403,		//冒险收集M个N道具
	RiskEventFinish = 404,		//冒险完成M次N事件
	RiskLayerNewEnter = 405,		//冒险达到N层, target[N]
	RiskMultiEventFinish = 406,		//冒险达成n1,n2,n3 事件, target[进度, [[eventId, layerId],[eventId, layerId], ...] ]
	RiskLayerMaxClear = 407,		//冒险通关N层, target[N]
	RiskMapOpenTimes = 408,		//冒险藏宝图使用次数
	RiskFinishTask = 409,		//冒险完成指定任务, target[1,事件id]
	RiskReachPos = 410,		//到达指定坐标 target [1, layerId, [x, y]]
	HangUpBoss = 411,		//挂机boss进度, target[1,bossId]
	QuickBattle = 412,		//快速战斗
	QualifyingTimes = 413,		//排位赛挑战次数, target[M]
	MixTask = 501,		//组合任务
	ExtremeBattleStage = 601,		//限时挑战通关第M关, target[M]
	EliteArenaVote = 620,		//精英赛投票N次
	EliteArenaWatchMatch = 621,		//精英赛观看N次比赛
	EliteArenaSendMsg = 622,		//精英赛发送N条聊天互动信息
	EliteArenaVoteSuccess = 623,		//精英赛投票正确N次
	CommentBeLikeMax = 701,		//评论被点赞最多次数
	CommentTimes = 702,		//评论次数
	LikeTimes = 703,		//点赞次数
	SmithyTimes = 705,		//铁匠铺次数
	ActivityGashapon = 706,		//活动抽卡M次, target[M]
	ActivityGashapon1 = 707,		//活动抽卡1 M次, target[M]
	ActivityCommonStandard = 709,		//活动通用达标
	FriendShare = 801,		//好友分享
	FriendCanGet = 802,		//收物资M次, target[M]
	MysticalShopRefreshTime = 901,		//神秘商店刷新n次(只有刷新商店)
	GuildCollectTime = 902,		//公会收集m星n次(星级m*10000 + n)
	HeroArtifactUpStarNum = 903,		//升星获得n个m星圣物, (星级x10000+品质x1000+数量)
	EquipUpGrade = 904,		//武器x把升级到n级 (等级 * 10000 + 数量)
	PetUpGrade = 905,		//宠物x只升级到n级 (等级 * 10000 + 数量)
	TreasureJewelTotalLevel = 906,		//宝石总等级达到n级
	QuenchceMasterMaxLevel = 907,		//淬炼大师达到n级
	HeroArtifactTotalBaptizeNum = 908,		//圣物洗练总共属性条数
	HeroStarSubTypeNum = 909,		//指定英雄升到xx星 (subType * 10000 + 星数 * 100 + 数量)
	QuoraNum = 910,		//答题答对数量
	ShiShenTask = 912,		//食神积分
	JiuShenTask = 913,		//酒神积分
	Achievement = 914,		//成就，暂时客户端跳转用
	LevelUpRole = 1001,		//主角升级
	DrawHorseCard = 1002,		//坐骑转盘M次, target[M]
	DrawFashionCard = 1003,		//时装抽卡M次, target[M]
	RoleRiskSkillPutOnNums = 1004,		//穿戴冒险技能数, target[M]
	RoleChallengeSkillPutOnNums = 1005,		//穿戴竞技技能数, target[M]
	ActivityGameCommunityAddProcedure = 1100,		//添加到我的小程序
	ActiviytTurntableMake = 1101,		//typecode15,22的活动, target[次数, 活动code]
	ActivityMoonCakeGrade = 1102,		//typecode18的活动, target[积分, 活动code]
	ActivityCutDownTreesReap = 1103,		//typecode19的活动, target[领取次数, 活动code]
	ActivityMoonCakeTimes = 1104,		//typecode18的活动, target[吃月饼次数, 活动code]
	ActivityFairyFlyingTimes = 1105,		//typecode17的活动, target[次数, 活动code]
	ActivityGameCommunitySubscribe = 1106,		//游戏圈订阅
	ActivityGameCommunityPost = 1107,		//发帖
	ActivityGameCommunityLike = 1108,		//点赞
	ActivityGameCommunitySignIn = 1109,		//签到
	ActivityGameCommunityComment = 1110,		//评论
	LiveStateDuration = 1111,		//直播任务typecode=339
	UltimateJumpGrade = 1112,		//跳一跳小游戏，code=71, target[分数, 活动code]
	BeachDiaoBaoLevel = 1113,		//雪人牧场，code=249, target[雪人等级, 活动code]
	DailyFortressChallengeNum = 1114,		//柱的试炼次数, target[次数]
	QualifyingLevel = 1115,		//排位赛段位, target[段位]
	RechargeNum = 1116,		//累计充值, , target[金额]
	ActivityFairyFlyingGrade = 1117,		//typecode17的活动, target[分数, 活动code]
	NewMagpieWalkTimes = 1118,		//typecode348的活动, , target[行动次数, 活动code]
	MonopolyWalkTimes = 1119,		//typecode343的活动, , target[行动次数, 活动code]
	FlowersLineTimes = 1120,		//连线次数 typecode356的活动, target[行动次数, 活动code]
	DivinationScore = 1121,		//春分花牌进行翻牌积分, target[分数, 活动code]
	DivinationTimes = 1122,		//春分花牌进行翻牌次数, target[次数, 活动code]
	NanGuaDengFinishLevel = 1123,		//typecode340的活动,, target[已经完成层数, 活动code]
	TeamBossFinishSection = 1124,		//typecode370的活动,, target[通关层数, 活动code]
	SendCakeTimes = 1125,		//typecode375的活动,, target[送蛋糕道具数量, 活动code]
	GluttonousSnakeGrade = 1126,		//typecode354的活动,target[任务需要分数,活动code]
	ActivityOpenSidebar = 1127,		//客户端点开一次侧边栏
	FlowersLineRewardTimes = 1128,		//连线次数 typecode356的活动, target[连线次数, 活动code]
	CostRechargeGold = 1129,		//消耗金券任务
	MonopolyCircleTimes = 1130,		//typecode343的活动, , target[转圈次数, 活动code]
	LotteryDrawTowerSection = 1131,		//typecode384的活动, , target[通关塔数, 活动code]
	FishingTypeOrder = 2000,		//钓鱼系统，钓到X条Y类型的鱼[x,y],提交订单才算完成
	FishingCodeOrder = 2001,		//钓鱼系统，钓到X条Y鱼[x,y],提交订单才算完成
	FishingTypeRecord = 2002,		//钓鱼系统，钓到X条Y类型的鱼[x,y]，掉上来就完成
	FishingCodeRecord = 2003,		//钓鱼系统，钓到X条Y鱼[x,y]，掉上来就完成
	FishingConsumeStrength = 3009,		//钓鱼消耗N点体力
	FisherLevelUp = 3014,		//画师等级达到N级
	SellGiveFishGold = 3033,		//通过出售获得x鱼币
	ShopBuyStosh = 3034,		//商店购买x次鱼饵
	SucceedFish = 3035,		//成功钓起x次鱼
	MergeServerJarOpen = 3040,		//合服罐子任务
	GuildCultivateScore = 3041,		//蝶屋种树积分
}



export enum TaskUpdateType_Task_Enum 
{
	cover = 0,		//覆盖类型
	Add = 1,		//累加类型
}



export enum TaskResetType_Task_Enum 
{
	None = 1,		//不重置
	Daily = 2,		//按天重置
}



export enum BranchTaskUnlockType_Task_Enum 
{
	Level = 1,		//等级解锁
}



export enum BranchTaskTriggerType_Task_Enum 
{
	Empty = 0,		//不需要触发
	FinishEvent = 1,		//完成指定事件
	ReachPos = 2,		//到达指定坐标 [2, [layerId, [x, y]]]
	ManualFinishTask = 3,		//手动完成任务
	MultiTaskDone = 4,		//完成多个任务[4, [任务code, 任务code]]
}



export enum BranchTaskLinkStatus_Task_Enum 
{
	Inited = 0,		//刚初始化
	Unlocked = 1,		//已解锁
	Started = 2,		//已开始
	Done = 3,		//已完成
}



export enum WeChatTargetType_Task_Enum 
{
	Share2Friend = 3,		//邀请好友
	Regular = 0,		//被动分享
	Champion = 2,		//冠军之路过n关(binghu)
	Arena = 5,		//竞技场第一(binghu)
	ObtainFiveStarHero = 9,		//获得五星英雄(binghu)
	RiskAxe = 10,		//冒险完成指定事件(binghu)
	RiskClear = 12,		//冒险通关(binghu)
}



export class Task_Task_S2C implements IS2C {
	//任务code
	code?:number;

	//任务key
	key?:number;

	//是否已领取奖励
	isTarget?:boolean;

	// 完成任务的次数（领完奖励算一次任务的完成）
	targetTimes?:number;

	//任务index
	index?:number;
}

export class SecondAchievementTask_Task_S2C implements IS2C {
	//    optional uint32 level = 1;
	level?:number;

	//    repeated uint32 levelTargeted = 2;
	levelTargeted:List<number>;

	//    optional uint32 exp = 3;
	exp?:number;
}

export class GetTaskInfo_Task_C2S implements IC2S {
	//任务类型
	type?:number;

	// 附加条件
	condKey?:number;
}

export class GetTaskInfoR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated Task tasks = 2;
	tasks:List<Task_Task_S2C>;
}

export class GetTaskReward_Task_C2S implements IC2S {
	//任务类型
	type?:number;

	//任务id
	code?:number;
}

export class GetTaskRewardR_Task_S2C implements IS2C {
	//    optional int32 err = 1 ;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    repeated Task tasks = 3;
	tasks:List<Task_Task_S2C>;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class TaskP_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated Task tasks = 2;
	tasks:List<Task_Task_S2C>;
}

export class GetTaskDone_Task_C2S implements IC2S {
	//任务类型
	type?:number;
}

export class GetTaskDoneR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated Task tasks = 2;
	tasks:List<Task_Task_S2C>;
}

export class DoneTaskP_Task_S2C implements IS2C {
	//    repeated Task tasks = 1;
	tasks:List<Task_Task_S2C>;
}

export class GetTaskAllReward_Task_C2S implements IC2S {
	//    optional uint32 type = 1;
	type?:number;

	// 勇士令状节点id
	id?:number;
}

export class GetTaskAllRewardR_Task_S2C implements IS2C {
	//    optional int32 err = 1 ;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    repeated Task tasks = 3;
	tasks:List<Task_Task_S2C>;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetSecondAchievementTask_Task_C2S implements IC2S {
}

export class GetSecondAchievementTaskR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional SecondAchievementTask secondAchievementTask = 2;
	secondAchievementTask?:SecondAchievementTask_Task_S2C;
}

export class GetSecondAchievementLevelReward_Task_C2S implements IC2S {
	//    optional uint32 level = 1;
	level?:number;
}

export class GetSecondAchievementLevelRewardR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional SecondAchievementTask secondAchievementTask = 3;
	secondAchievementTask?:SecondAchievementTask_Task_S2C;
}

export class STargetTask_Task_S2C implements IS2C {
	//    repeated uint32 chapterTargeted = 1;
	chapterTargeted:List<number>;
}

export class GetTargetTaskInfo_Task_C2S implements IC2S {
	//    optional uint32 type = 1;
	type?:number;
}

export class GetTargetTaskInfoR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional STargetTask info = 2;
	info?:STargetTask_Task_S2C;
}

export class GetTargetTaskChapterReward_Task_C2S implements IC2S {
	//    optional uint32 type = 1;
	type?:number;

	//    optional uint32 chapterCode = 2;
	chapterCode?:number;
}

export class GetTargetTaskChapterRewardR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional STargetTask targetTask = 3;
	targetTask?:STargetTask_Task_S2C;
}

export class DailyTask_Task_S2C implements IS2C {
	//    optional uint64 exp = 1;
	exp?:number;

	//    repeated uint32 boxTargeted = 2;
	boxTargeted:List<number>;
}

export class GetDailyTask_Task_C2S implements IC2S {
	//    optional uint32 type = 1;
	type?:number;
}

export class GetDailyTaskR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional DailyTask dailyTask = 2;
	dailyTask?:DailyTask_Task_S2C;
}

export class ReceieveDailyTaskBoxReward_Task_C2S implements IC2S {
	//    repeated uint32 pros = 1;
	pros:List<number>;

	//    optional uint32 type = 2;
	type?:number;
}

export class ReceieveDailyTaskBoxRewardR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional DailyTask dailyTask = 3;
	dailyTask?:DailyTask_Task_S2C;
}

export class DailyTaskP_Task_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional DailyTask dailyTask = 2;
	dailyTask?:DailyTask_Task_S2C;

	//    optional uint32 type = 3;
	type?:number;
}

export class WeekTask_Task_S2C implements IS2C {
	//    optional uint64 exp = 1;
	exp?:number;

	//    repeated uint32 boxTargeted = 2;
	boxTargeted:List<number>;
}

export class GetWeekTask_Task_C2S implements IC2S {
	//    optional uint32 type = 1;
	type?:number;
}

export class GetWeekTaskR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional WeekTask weekTask = 2;
	weekTask?:WeekTask_Task_S2C;
}

export class ReceieveWeekTaskBoxReward_Task_C2S implements IC2S {
	//    repeated uint32 pros = 1;
	pros:List<number>;

	//    optional uint32 type = 2;
	type?:number;
}

export class ReceieveWeekTaskBoxRewardR_Task_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional WeekTask weekTask = 3;
	weekTask?:WeekTask_Task_S2C;
}

export class WeekTaskP_Task_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional WeekTask weekTask = 2;
	weekTask?:WeekTask_Task_S2C;

	//    optional uint32 type = 3;
	type?:number;
}

export class SecondAchievementTaskP_Task_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SecondAchievementTask secondAchievementTask = 2;
	secondAchievementTask?:SecondAchievementTask_Task_S2C;
}

export class GetTaskModuleInfo_Task_C2S implements IC2S {
}

export class GetTaskModuleInfoR_Task_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    map<uint32, GetTaskInfoR> tasks = 2;
	tasks:Dictionary<number,GetTaskInfoR_Task_S2C>;

	//    optional DailyTask dailyTask = 3;
	dailyTask?:DailyTask_Task_S2C;

	//    optional WeekTask weekTask = 4;
	weekTask?:WeekTask_Task_S2C;

	//    optional SecondAchievementTask secondAchievementTask = 5;
	secondAchievementTask?:SecondAchievementTask_Task_S2C;
}

export class ReplaceFishTask_Task_C2S implements IC2S {
	// 默认钓鱼
	type?:number;

	//    optional uint32 code = 2;
	code?:number;
}

export class ReplaceFishTaskR_Task_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated Task tasks = 2;
	tasks:List<Task_Task_S2C>;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}