// 此代码自动生成,不要手动修改.
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum EEntityType_Common_Enum 
{
	Zero = 0,		//填充0
	EEntityTypeMoney = 1,		//金钱
	EEntityTypeExp = 2,		//经验
	EEntityTypeItem = 3,		//物品
	EEntityTypeHero = 4,		//英雄
	EEntityTypePlayer = 5,		//玩家(用于聊天跳转)
	EEntityTypeGuild = 6,		//公会(用于聊天跳转)
	EEntityTypeCan = 7,		//物资(邮件参数用)
	EEntityTypeEquip = 8,		//装备
	EEntityTypeHeroArtifact = 9,		//圣物
	EEntityTypeRune = 10,		//护身符
	EEntityTypeMagical = 11,		//武器
	EEntityTypeSummonerDerma = 12,		//主角皮肤
	EEntityTypeDerma = 13,		//英雄皮肤
	EEntityTypeGuildIcon = 14,		//公会旗帜
	EEntityTypeGuildAvatar = 15,		//公会头像
	EEntityTypeFish = 16,		//鱼（钓鱼系统的产出）
	EEntityTypeSummonerTitle = 17,		//主角称号
	EEntityTypeFrame = 18,		//头像框
	EEntityTypeVehicle = 19,		//宠物
	// EEntityTypeHalo = 20,		//光环
	EEntityTypeSoulJade = 20,		//魂玉
	EEntityTypeCreep = 10000,		//小怪(客户端用)
}



export enum EColorType_Common_Enum 
{
	EColorTypeWhite = 1,		//白色
	EColorTypeGreen = 2,		//绿色
	EColorTypeBlue = 3,		//蓝色
	EColorTypePurple = 4,		//紫色
	EColorTypeOrange = 5,		//橙色
	EColorTypeRed = 6,		//红色
	EColorTypeLegend = 7,		//传奇
	EColorTypeDarkGold = 8,		//暗金
}



export enum MODULE_Common_Enum 
{
	Zero = 0,
	Team = 1,		//编队
	Team2 = 2,		//编队第2格
	Team3 = 3,		//编队第3格
	Team4 = 4,		//编队第4格
	Team5 = 5,		//编队第5格
	Team6 = 6,		//编队第6格  -- 前五个为英雄解锁，第六个为宠物
	Login = 10,		//登录
	Main = 20,		//主界面
	RankingGroup = 100,		//排行榜, 服务器用
	Ranking = 101,		//排行榜
	FightCapRanking = 102,		//战力排行榜
	LevelRanking = 103,		//等级排行榜
	RiskPassRanking = 104,		//冒险关卡排行榜
	CityMain = 201,		//城市主界面入口
	Task = 301,		//任务
	TaskSecAchieve = 303,		//任务成就
	OfferTask = 304,		//悬赏任务
	TargetTask = 305,		//目标任务
	LuckyCat = 388,			// 招财猫
	CollectHeroNew = 389,	// 阵容推荐活动
	Reward = 401,		//奖励 没有
	Recharge = 501,		//充值
	VIP = 601,		//vip
	Chat = 701,		//聊天（不区分频道）
	ChatWorld = 702,		//世界聊天频道 没有
	ChatPrivate = 703,		//私聊频道
	ChatRoom = 704,		//聊天室
	ChatServer = 705,		//同服聊天
	Friend = 801,		//好友
	FriendPower = 802,		//购买体力消耗
	FriendPet = 803,		//仆从
	Nihility = 346,		//虚无之塔
	AbyssMaze = 347,		//深渊迷宫
	VoidDungeon = 348,		//虚空副本 模块
	FriendOnline = 804,		//服务端用
	MiniGameMgr = 805,		//游戏厅 服务端用
	BaseInfo = 890,		//服务端用
	Fight = 900,		//战斗
	FightSkip = 901,		//跳过战斗
	FightSpeed = 902,		//战斗加速x2
	FightSpeedX3 = 904,		//战斗加速x3
	Bag = 1001,		//背包
	Decompose = 1002,		//分解
	DecomposeEquip = 1003,		//分解装备
	DecomposeHeroSpirit = 1004,		//分解英魂
	ExchangeMagical = 1005,		//武器转换
	ExchangeRune = 1006,		//护身符转换
	Stronger = 1101,		//我要变强
	Treasure = 1201,		//宝物
	Champion = 1301,		//爬塔
	ChampionHelp = 1302,		//爬塔求助
	ProfPagoda = 1303,		//职业之塔
	ProfPagodaTeam1 = 1304,		//职业之塔1队伍
	ProfPagodaTeam2 = 1305,		//职业之塔2队伍
	ProfPagodaTeam3 = 1306,		//职业之塔3队伍
	ChampionNextBattle = 1307,		//爬塔挑战下一关
	HeroArtifact = 1401,		//风物志
	HeroArtifactUpGrade = 1402,		//风物志升级
	HeroArtifactBaptize = 1404,		//风物志洗练
	HeroArtifactBaptizeExchange = 1405,		//风物志洗练交换
	HeroArtifactUpStar = 1406,		//风物志升星
	HeroArtifactUpSection = 1409,		//风物志升阶
	HeroArtifactBaptizeRefine = 1410,		//风物志洗练精炼
	HeroEquip = 1501,		//装备
	HeroEquipUpGrade = 1502,		//装备升级
	HeroEquipEnchat = 1503,		//装备附魔
	HeroEquipQuenchce = 1504,		//装备淬炼
	HeroEquipImprovement = 1505,		//装备升品(重铸)
	HeroEquipUpStar = 1506,		//装备升星
	NewEquip = 1551,		//装备
	NewEquipUpGrade = 1552,		//装备升级
	NewEquipEnchat = 1553,		//装备附魔
	NewEquipQuenchce = 1554,		//装备淬炼
	NewEquipImprovement = 1555,		//装备升品(重铸)
	NewEquipUpStar = 1556,		//装备升星
	Gashapon = 1601,		//扭蛋
	Hero = 1701,		//英雄
	HeroGaCha = 1702,		//英雄招募
	HeroUpGrade = 1703,		//英雄升级  没有
	HeroUpStar = 1704,		//英雄升星 没有
	HeroUpSection = 1705,		//英雄升段
	HeroRollback = 1706,		//英雄回退
	HeroResonate = 1707,		//英雄羁绊
	HeroAwaken = 1708,		//英雄觉醒
	HeroFoster = 1709,		//英雄培养  没有限制关卡
	HeroFosterUpGrade = 1710,		//英雄培养升级 没有限制关卡
	StarDoor = 1713,		//星空之门 (魂石召唤)
	Replacement = 1714,		//置换
	HeroUpGradeAuto = 1715,		//英雄升级  长按升级
	HeroArtifactUpQuality = 1716,		//武器升品
	HeroArtifactResoante = 1717,		//武器羁绊
	HeroPractice = 1718,		//英雄修炼
	HeroSpirit = 1719,		//英魂往事
	HeroDefend = 1720,		//英雄守护
	GemComposition = 1721,		//宝石合成
	HeroGem = 1722,		//宝石
	HeroTransform = 1723,		//英雄改造
	HeroAltar = 1724,		//英雄祭坛
	Pet = 1801,		//宠物
	PetUpGrade = 1802,		//宠物升级
	PetUpStar = 1803,		//宠物升星
	PetUpSection = 1804,		//宠物升段
	PetUpSkill = 1805,		//宠物技能升级
	PetUpDefend = 1806,		//宠物觉醒升级
	PetUpStarByOneKey = 1807,		//宠物一键升星
	PetRefine = 1808,		//宠物精炼
	PetRecommendFormation = 1809,		//宠物推荐阵容
	Arena = 1901,		//竞技场
	ArenaSaoDang = 1902,		//竞技场扫荡
	SeasonArena = 1903,		//赛季竞技场
	SeasonArenaFightSkip = 1904,		//赛季竞技场跳过战斗
	TeamArena = 2001,		//组队竞技场
	DailyFortress = 2102,		//日常副本
	Expedition = 2104,		//远征
	ExpeditionSaoDang = 2105,		//远征扫荡
	GuardianSecret = 2110,		//守护者秘境
	GuardianSecretSweep = 2111,		//守护者秘境扫荡
	AbyssLair = 2130,		//深渊巢穴
	Mail = 2201,		//邮件
	PersonalMail = 2202,		//私信
	TeamExpedition = 2301,		//组队副本
	AstralCrack = 2302,		//星界裂缝(车轮战组队副本）
	ServerBoss = 2501,		//跨服boss
	ServerBossShow = 2502,		//跨服boss显示时间
	ProfBoss = 2503,		//跨服职业boss
	ProfBossTeam1 = 2504,		//跨服职业boss队伍1
	ProfBossTeam2 = 2505,		//跨服职业boss队伍2
	ProfBossTeam3 = 2506,		//跨服职业boss队伍3
	Equip = 2601,		//神兵
	EquipUpGrade = 2602,		//神兵升级
	EquipUpSection = 2603,		//神兵升阶
	EquipSlotBase = 2610,		//插槽
	EquipSlot1 = 2611,		//插槽1
	EquipSlot2 = 2612,		//插槽2
	EquipSlot3 = 2613,		//插槽3
	EquipSlot4 = 2614,		//插槽4
	Risk = 2701,		//挂机、冒险
	RiskDifficulty = 2702,		//挂机噩梦难度
	RiskFingerToXY = 2711,		//挂机、冒险，手指指到指定位置
	RiskMeToXY = 2712,		//挂机、冒险，玩家走到指定位置
	RiskQuickBattle = 2713,		//快速战斗
	RiskFingerAppearToXY = 2714,		//挂机、冒险，指定位置出手指，固定时间消失
	Demon = 2715,		//冒险魔神入侵
	RiskMulti = 2730,		//多人挂机
	RiskHangUp = 2731,		//冒险挂机
	TouchGoldHand = 2801,		//点金手
	Smithy = 2901,		//铁匠铺
	Shop = 3000,		//商店
	ShopMystical = 3001,		//黑市商店
	ShopExpedition = 3002,		//远征商店
	ShopTeamExpedition = 3003,		//组队副本商店
	ShopDecompose = 3004,		//分解商店
	ShopRaceGashapon = 3005,		//时空商店
	ShopArean = 3006,		//竞技场商店
	ShopHeroChallenge = 3007,		//英雄挑战商店
	ShopPeakWar = 3008,		//巅峰竞技场商店
	ShopHeroSpirit = 3009,		//英魂商店
	ShopNationalDay = 3010,		//国庆商店
	ShopStormWar = 3011,		//风暴商店
	ShopHorseRacing = 3013,		//赛马商店
	ShopDecomposeEquip = 3014,		//装备分解商店
	ShopDecomposeFashion = 3015,		//时装分解商店
	ShopDecomposeHorse = 3016,		//坐骑分解商店
	ShopPet = 3017,		//宠物商店
	ShopAreanShop = 3018,		//竞技商店
	ShopFairArenaShop = 3019,		//公平竞技3v3商店
	ShopShare = 3020,		//分享商店
	ShopSkin = 3021,		//皮肤商店
	ShopAppearance = 3022,		//外观商店，替代坐骑跟时装商店
	ShopMystical2 = 3023,		//神秘商店
	ShopAutoBuy = 3024,		//自动购买
	Guild = 4001,		//公会
	GuildTranscript = 4002,		//公会副本
	GuildBoss = 4003,		//公会boss
	GuildInbreak = 4004,		//公会入侵（暂无）
	GuildTask = 4005,		//公会任务（暂无）
	GuildBounty = 4006,		//公会悬赏（暂无）
	GuildSubway = 4007,		//战斗地铁（暂无）
	GuildSkill = 4008,		//公会训练祭坛
	GuildShop = 4009,		//公会商店
	GuildHall = 4010,		//公会大厅
	GuildLuckyMoney = 4011,		//公会红包（暂无）
	GuildManor = 4012,		//公会道馆;  // （暂无）
	GuildCollect = 4013,		//公会采集
	GuildWar = 4015,		//冠军联赛(公会战)
	GuildBattleBoss = 4016,		//部落战boss
	GuildBattleBossGain = 4017,		//部落战boss鼓舞
	GuildBattleRevive = 4018,		//公会战复活
	GuildBattleBattleTimes = 4019,		//公会战挑战次数
	GuildDefence = 4020,		//部落守护
	GuildGive = 4021,		//部落援助
	GuildLaboratory = 4022,		//公会实验室
	GuildFortress = 4023,		//蝶屋堡垒战
	GuildFortressWarfield = 4024,		//蝶屋堡垒战战场说明 前端用
	GuildNotice = 4025,		//公会公告
	GuildFortressMonth = 4026,		//蝶屋堡垒战月赛 配置用
	GuildDevote = 2022,		///公会捐献
	HeroChallenge = 6001,		//真英雄挑战
	Wchess = 7001,		//自走棋
	ZoneBoss = 8001,		//战区BOSS
	Alpaca = 8051,		//养了个托 前端用
	ProtectSheep = 8052,		//保护羊头 前端用
	MiniGamePipe = 8053,		//小游戏_接水管
	MiniGameLine = 8054,		//小游戏_一笔画
	HeroDerma = 9001,		//英雄皮肤
	HeroDermaUpGrade = 9002,		//皮肤升级
	Manor = 10000,		//矿战
	StormWar = 10220,		//风暴战场
	StormWarLayer = 10221,		//风暴战场层模块 (服务端用)
	StormWarMap = 10222,		//风暴战场地图模块 (服务端用)
	MagpieActivity = 10230,		//七夕活动
	MagpieActivityCtrl = 10231,		//七夕活动遥控骰子
	TribeBattle = 10240,		//部落争霸
	TribeBattleChallenge = 10241,		//部落争霸挑战
	TribeBattleRevenge = 10242,		//部落争霸复仇
	PeakWar = 10250,		//巅峰战场
	PeakWarFreedomChallenge = 10251,		//巅峰战场自由赛挑战
	PeakWarFreedomRefresh = 10252,		//巅峰战场自由赛刷新
	PeakWarHighLadderRefresh = 10253,		//巅峰战场天梯赛刷新
	PeakWarHighLadderChallenge = 10254,		//巅峰战场天梯赛挑战
	Title = 10260,		//称号
	Fashion = 10270,		//时装
	FashionUpGrade = 10271,		//时装升级
	FashionUpStar = 10272,		//时装升星
	Ornamentation = 10273,		//纹饰
	RoleSkill = 10280,		//主角技能
	OrnamentationResonance = 10281,		//纹饰共鸣(应该在时装那)
	Horse = 10290,		//坐骑
	HorseUpGrade = 10291,		//坐骑升级
	HorseUpStar = 10292,		//坐骑升星
	HorseFormation = 10293,		//运输队
	Role = 10300,		//主角
	UpRoleSection = 10301,		//主角转生
	HorseEquip = 10310,		//坐骑装备
	Unlock = 10320,		//解锁
	ChampionChallengeActivity = 10322,		//冠军之路活动
	ActivityBraveBaoZang = 10323,		//活动，勇士令状，宝藏
	ActivityNewBraveBaoZang = 10324,		//活动，勇士令状，宝藏
	ActivityProfessionSuit = 10325,		//活动，职业套
	BeastZone = 10330,		//猛兽地带
	HorseRacing = 10340,		//赛马
	Card = 10350,		//时装坐骑抽卡(分开处理所以弃用)
	FashionCard = 10351,		//时装抽卡
	HorseCard = 10352,		//坐骑抽卡
	HuntGround = 10360,		//远古猎场
	HuntGroundMultiCatch = 10361,		//远古猎场十连
	HangUp = 10370,		//挂机爬塔
	HangUpQuickOutPut = 10371,		//挂机快速开采
	Altar = 10380,		//宠物集结
	AltarHero = 10381,		//英雄集结
	AltarHeroArtifact = 10382,		//圣物集结
	AltarHeroEquip = 10383,		//装备集结
	Formation = 10390,		//阵型
	ActivityInvitationCode = 10400,		//邀请码活动
	PushGiftBag = 10410,		//活动;  // 推送礼包
	HangUpEncounter = 10420,		//遭遇战
	HangUpEncounterRevenge = 10421,		//遭遇战复仇
	Constellation = 10430,		//星座守护
	PetRunestone = 10460,		//宠物符石
	ConstellationEquip = 10470,		//星座装备
	WildBoss = 10500,		//野外boss
	WildBossShop = 10501,		//野外boss商店
	Redeem = 10550,		//兑换码
	Chatting = 10560,		//聊天模块
	PetEscort = 10580,		//宠物护送
	PetTalent = 10590,		//宠物天赋
	PetChallenge = 10600,		//宠物挑战
	HirePet = 10610,		//雇佣宠物
	FairArena = 10620,		//公平竞技
	FairArenaAtk1 = 10621,		//公平竞技攻击阵容1
	FairArenaAtk2 = 10622,		//公平竞技攻击阵容2
	FairArenaAtk3 = 10623,		//公平竞技攻击阵容3
	FairArenaDef1 = 10624,		//公平竞技防守阵容1
	FairArenaDef2 = 10625,		//公平竞技防守阵容2
	FairArenaDef3 = 10626,		//公平竞技防守阵容3
	FairArenaRank = 10627,		//公平竞技排行榜
	Wonderland = 10630,		//时光之巅
	WonderlandHero = 10640,		//时光之巅英雄
	Relation = 10650,		//关系模块
	OfficialGuideline = 10660,		//我要变强
	RolePosSkill = 10670,		//主角被动技能
	OperationGift = 10680,		//玩家操作礼包
	AncientRuin = 10690,		//荒古遗迹
	Immortal = 10700,		//至宝
	Stock = 10710,		//股票
	ImmortalMarket = 10720,		//至宝市场
	EliteArena = 10730,		//精英赛
	EliteArenaMatch = 10731,		//精英赛选拔赛
	ModuleOpen = 10740,		//功能开启
	Train = 10750,		//训练基地
	Fairyland = 10760,		//新幻境
	PVEPlay = 10770,		//征战玩法入口
	Mimesis = 10790,		//拟态幻境
	CrystalTower = 10800,		//魂塔
	LivingRoom = 10810,		//客厅
	Campaign = 10820,		//征战
	HangUpSystem = 10830,		//挂机系统
	HangUpSystemEarn = 10831,		//挂机系统挂机收益
	HangUpSystemTurret = 10832,		//炮台
	HangUpOffline = 10833,		//离线挂机
	Summoner = 10840,		//召唤师
	SummonerUpGrade = 10841,		//召唤师升级
	SummonerUpSection = 10842,		//召唤师升阶
	SummonerDestiny = 10843,		//召唤师天命
	SummonerDerma = 10844,		//召唤师皮肤
	SummonerTitle = 10845,		//召唤师称号
	TrialBoss = 10850,		//试炼boss
	ToyMaker = 10860,		//风物志机
	CaptureCan1 = 10870,		//占领物资编队1(对应等级1物资)
	CaptureCan2 = 10871,		//占领物资编队2(对应等级2物资)
	CaptureCan3 = 10872,		//占领物资编队3(对应等级3物资)
	CaptureCan4 = 10873,		//占领物资编队4(对应等级4物资) (预留)
	CaptureCan5 = 10874,		//占领物资编队5(对应等级5物资) (预留)
	EliminationArena1 = 10875,		//武神大会编队1
	EliminationArena2 = 10876,		//武神大会编队2
	EliminationArena3 = 10877,		//武神大会编队3
	Rune = 10880,		//护身符
	RuneCombine = 10881,		//护身符合成(前端用)
	ModuleTeam = 10890,		//多队伍 (用于让客户端测试阵容战力)
	Notice = 10900,		//公告枚举（客户端用）
	Canyon = 10910,		//峡谷守卫战
	Magical = 10920,		//武器
	BattleRecord = 10930,		//战斗记录
	ModuleCheck = 10940,		//成就检查
	BattleFormation = 10950,		//多队伍noname模块id
	BattleFormation1 = 10951,		//多队伍1
	BattleFormation2 = 10952,		//多队伍2
	BattleFormation3 = 10953,		//多队伍3
	BattleFormation4 = 10954,		//多队伍4 预留
	BattleFormation5 = 10955,		//多队伍5 预留
	SoulJade = 10960,		// 魂玉
	SoulJadeDraw = 10961,		// 魂玉抽取 魂匣
	Activity = 11000,		//所有活动
	WonderfulActivity = 11001,		//精彩活动
	TimeLimitActivity = 11002,		//限时活动
	ResourceRankingActivity = 11003,		//23活动
	NormalWonderfulActivity = 11004,		//常用节日活动
	SpecWonderfulActivity = 11005,		//特殊节日活动
	LimitTimeRanking = 11006,		//限时排行榜活动
	NewLimitTimeRanking = 11021, //新冲榜
	SpecWonderfulActivity2 = 11007,		//特殊节日活动2
	SpecWonderfulActivity3 = 11008,		//特殊节日活动3
	SpecWonderfulActivity4 = 11009,		//特殊节日活动4
	SpecWonderfulActivity5 = 11010,		//特殊节日活动5
	SpecWonderfulActivity6 = 11011,		//特殊节日活动6
	SpecWonderfulActivity7 = 11012,		//特殊节日活动7
	SpecWonderfulActivity8 = 11013,		//特殊节日活动8
	SpecWonderfulActivity9 = 11014,		//特殊节日活动9
	SpecWonderfulActivity10 = 11015,		//特殊节日活动10
	SpecWonderfulActivity11 = 11016,		//特殊节日活动11
	SpecWonderfulActivity12 = 11017,		//特殊节日活动12
	SpecWonderfulActivity13 = 11018,		//特殊节日活动13
	SpecWonderfulActivity14 = 11019,		//特殊节日活动14
	SpecWonderfulActivity15 = 11020,		//特殊节日活动15
	UserMgr = 12000,		//玩家信息noanme
	ServerArena = 13000,		//跨服竞技场
	Qualifying = 14000,		//跨服排位赛
	Fishing = 15000,		//钓鱼系统
	FishTank = 15001,		//置物坊系统
	FishPower = 15002,		//钓鱼系统购买体力消耗
	MagicalReform = 15003,		//武器改造
	FishingAttr = 15004,		//钓鱼系统(属性)
	EliminationArena = 15005,		//武神大会PVP
	EliminationArenaClient = 15006,		//蝶屋堡垒战战场说明 前端用
	MagicalExtreme = 15007,		//至臻武器
	Abattoir = 15010,		//角斗场（世界争霸赛）
	HangUpCompetition = 15020,		//挂机竞速系统
	HangUpCompetitionZone = 15021,		//挂机竞速系统分组(服务端用)
	Vehicle = 16000,		//宠物
	EndlessTower = 17000,		//无尽之路 爬塔
	EightDiagram = 18000,		//石兵八阵
}



export enum RobotType_Common_Enum 
{
	None = 0,		//补位
	RobotTypeArena = 1,		//竞技场机器人
	RobotTypeExpedition = 2,		//远征机器人
	RobotTypeTeamArena = 3,		//组队竞技场机器人
	RobotTypeChat = 5,		//聊天机器人
	RobotTypeSeasonArena = 6,		//赛季竞技场机器人
	RobotTypeQualifying = 7,		//赛季排位赛机器人
}



export enum PlayerOnlineState_Common_Enum 
{
	Zero = 0,
	Online = 1,		//在线
	Offline = 2,		//离线
}



export enum RelationType_Common_Enum 
{
	Zero = 0,
	Recommend = 1,		//推荐关系
	Share = 2,		//好友分享
	Invite = 3,		//邀请
}



export enum SyncOperationType_Common_Enum 
{
	Zero = 0,
	UpRelation = 1,		//同步上游关系
	DownRelation = 2,		//同步下游关系
}



export enum RelationRewardRequireType_Common_Enum 
{
	None = 0,		//无要求
	Level = 1,		//等级要求
	Recharge = 2,		//充值要求
}



export enum RewardSendType_Common_Enum 
{
	Zero = 0,
	Email = 1,		//邮件
	Push = 2,		//下推
}



export enum RechargeType_Common_Enum 
{
	Zero = 0,
	Recharge = 1,		//充值
	MonthCard = 2,		//月卡
	PurchaseGiftBag = 3,		//充值月卡
	WeekGift = 4,		//周礼包
	MonthGift = 5,		//月礼包
	EnjoyCard = 6,		//尊享月卡
	DiscountGiftBag = 7,		//特惠礼包
	TriggerGifts = 8,		//触发礼包
	VipTask = 9,		//vip特权激活
	WholeLifeCard = 11,		//终身卡
	DailyLuxuryGifts = 12,		//每日豪礼
	OneYuanGifts = 13,		//1元礼包
	NewYearWeekCrad = 14,		//新春周卡
	ZoneBoss = 16,		//战区BOSS
	BasicHeroGifts = 17,		//英雄本体礼包
	WishGifts = 18,		//许愿礼包
	NewGrowFund = 19,		//新成长基金
	RechargeItem = 20,		//历史充值达到XXXX元新增的档位
	PushGiftBag = 21,		//推送礼包
	BlessingBox = 22,		//祝福宝盒
	SecondDailyGifts = 23,		//每日礼包
	SecondLevelReward = 24,		//第二种等级充值礼包
	HonorOrder = 25,		//荣耀令
}



export enum LuckyMoneyStatus_Common_Enum 
{
	Zero = 0,
	WaitingSend = 1,
	HaveSend = 2,
	Empty = 3,
}



export enum PushRewardSource_Common_Enum 
{
	Zero = 0,
	EggRewardActivity = 1,		//砸蛋活动挂机奖励
	HangUpDrop = 2,		//挂机掉落活动
	Redeem = 3,		//兑换码活动
	RiskEvent = 4,		//冒险事件
	ZoneAuctionCostReturn = 5,		//战区竞拍返还
	ZoneAuctionBid = 6,		//// 战区竞拍
	GmCost = 7,
	LuckDraw = 8,		//双十一抽卡券
	OneYuanRebate = 9,		//一元返利
}



export enum SystemMessageShow_Common_Enum 
{
	Zero = 0,
	Broadcast = 1,		//走马灯
	ChatChannel = 2,		//聊天框
	BroadChatChannel = 3,		//走马灯和聊天框
}



export enum SystemMessageTrigger_Common_Enum 
{
	Zero = 0,
	event = 1,		//事件触发
	time = 2,		//定时触发
}



export enum UnlockType_Common_Enum 
{
	Level = 0,		//任务等级
	VipLevel = 1,		//vip等级
	LevelOrVipLevel = 2,		//人物等级或vip等级
	LevelAndVipLevel = 3,		//人物等级和vip等级
	GuildLevel = 4,		//公会等级
	ChampionNum = 5,		//冠军之路关卡数
	Task = 6,		//解锁等级
	VipLevelTask = 7,		//vip或阶段任务
	HeroLevel = 8,		//英雄等级
	ServerOpenDay = 9,		//开服n天开启
	Enable = 999,		//粗暴关闭(只要配了这个类型就是关闭，不读第二个值)
	LevelAndServerOpenDay = 10,		//人物等级和开服天数
	LevelAndGuildLevelAndServerOpenDay = 11,		//主角等级和公会等级和开服天数
	LevelAndGuildLevel = 12,		//玩家等级和公会等级
	RoleSectionLevel = 13,		//转生等级解锁
	ServerOpenDayAndRoleSectionLevel = 14,		//开服天数和转生等级[unlockType;  // openDay;  // roleSectionLevel]
	HangUpSection = 15,		//挂机关卡数
	Activity = 16,		//活动是否开启
	HeroCountAndHangUpSection = 17,		//英雄数量 和 挂机关卡数
	ServerOpenDayAndHangUpSection = 18,		//开服天数和关卡数
}



export enum GashaponType_Common_Enum 
{
	Lower = 1,		//低级招募
	High = 2,		//高级招募
	Race = 3,		//种族招募
	Friend = 4,		//友情招募
	SoulJade = 7,	// 魂匣
}



export enum GashaponSubType_Common_Enum 
{
	Fire = 1,		//火
	Water = 2,		//水
	Soil = 3,		//土
	Wind = 4,		//风
	None = 5,		//无卡流
}



export enum TeamExpeditionType_Common_Enum 
{
	Master = 1,		//怪物据点
	Boss = 2,		//Boss据点
}



export enum ServerBossRewardType_Common_Enum 
{
	Hurt = 1,		//伤害奖励
	ChallengeTimes = 2,		//挑战次数奖励　
}



export enum TeamArenaStatus_Common_Enum 
{
	NotOpen = 0,		//未开启 等级不满足等不开
	Close = 1,		//等待开启
	Enroll = 2,		//报名阶段
	Adjust = 3,		//调整阶段;  // 线路调整
	Battle = 4,		//战斗阶段
	Wait = 5,		//报名结束后等待状态;  // 统一为不可操作时间
	UnEnroll = 6,		//未报名
	WaitBattle = 7,		//等待战斗
	BattleEnd = 8,		//战斗结束
	MatchAdjust = 9,		//匹配赛调整阶段;  // 线路调整
	MatchBattle = 10,		//匹配赛战斗阶段
	MatchWaitBattle = 12,		//匹配赛等待战斗
	Rest = 13,		//休息状态
}



export enum TeamArenaTeamStatus_Common_Enum 
{
	UnEnroll = 1,		//未报名
	Match = 2,		//匹配赛
	NoInEliminate = 3,		//未加入晋级赛
	UnEliminate = 4,		//晋级赛中
	Eliminated = 5,		//淘汰
}



export enum TriggerGiftsTriggerType_Common_Enum 
{
	HeroUpStar = 2,
	TeamLevelUp = 3,
}



export enum CommentType_Common_Enum 
{
	GiveLike = 1,		//点赞
	Comment = 2,		//评论
	CommentGiveLike = 3,		//评论点赞
}



export enum HeroChallengeModel_Common_Enum 
{
	OneVsOne = 1,		//1v1
	ThreeVsThree = 2,		//3v3
	SixVsSix = 3,		//6 v 6
}



export enum EWchessRoomStatus_Common_Enum 
{
	ToMatch = 1,		//等待匹配
	Matching = 2,		//匹配中
	Matched = 3,		//完成匹配（进入游戏
	Handle = 4,		//操作状态
	Battle = 5,		//战斗状态
	ChickenDinner = 6,		//吃鸡
}



export enum EZoneBossStatusType_Common_Enum 
{
	NotUnlock = 1,		//未解锁
	Unlock = 2,		//解锁
	Kill = 3,		//击杀
	RealKill = 4,		//彻底死亡
}



export enum EZoneBossTaskType_Common_Enum 
{
	HighGashaponTimes = 101,		//高级招募次数
	RaceGashaponTimes = 102,		//时空招募次数
	TouchGoldHandTimes = 103,		//矮人宝藏次数
	SmithyTimes = 104,		//打造次数
	GuildCollectHeroExp = 105,		//采集的英雄经验量
	GuildCollectGold = 106,		//采集的金币量
	ArenaChallengeTimes = 107,		//竞技场挑战次数
	ChallengeTimes = 108,		//遗迹探险次数
	ChallengeCycleTimes = 109,		//遗迹探险圈数
	RefreshShopRefreshTimes = 110,		//黑市商人刷新次数
	RefreshShopBuyTimes = 111,		//黑市商人购买次数
	ServerBossTimes = 112,		//跨服boss挑战次数
	TeamExpeditionTimes = 113,		//组队副本次数
	ServerBossLifeNum = 114,		//跨服boss血量
	GiveFriendPokeBall = 115,		//好友送心次数
	GuildCollectFourStar = 116,		//公会采集4星以上次数
	HeroChallengeCheckPointNum = 201,		//英雄挑战总关卡
	ChampionCheckPointNum = 301,		//爬塔关卡数
	RiskFortressNum = 302,		//冒险副本通关数   （累加型）
	GuildTranscriptCheckPointNum = 303,		//公会副本总关数
	PlayerTotalLevel = 304,		//玩家总等级
	TeamExpeditionCheckPointNum = 305,		//组队副本总关卡数
	HeroPutOnTotalLevel = 401,		//上阵英雄总等级
	GuildSkillTotalLevel = 402,		//公会科技总等级
	HeroPutOnTotalStar = 403,		//上阵英雄总星数
}



export enum EChessAchieveType_Common_Enum 
{
	NumBloodCheckenDinner = 1,		//x血吃鸡
	LessNumHaloCheckenDinner = 2,		//光环数量不多于x个吃鸡
	OuHuang = 3,		//x个x星英雄
	LessNumHeroCheckenDinner = 4,		//少于x个英雄吃鸡
	PerfectBody = 5,		//x个英雄都为x星吃鸡
	FirstWin = 6,		//首胜
	MoreNumHundredCheckenDinner = 7,		//金币数超过x吃鸡
	CostMoreNumCheckenDinner = 8,		//花费金币超过xx吃鸡
	MassExplosion = 9,		//三个或以上不同5费英雄
	WchessRank = 10,		//命运战旗排名N
	MoreNumHaloCheckenDinner = 11,		//单局超过x个光环吃鸡
	RecommendLineupCheckenDinner = 12,		//推荐阵容吃鸡
	AllRaceHerosNumStar = 13,		//上阵所有x族x星英雄
	LessNumBloodWin = 14,		//获胜时血量低于x点
	OneBloodWin = 15,		//获胜时血量为1
	RacimolareHaloCheckenDinner = 16,		//凑齐 xx个xx光环吃鸡
	TurnTheTide = 17,		//第六反胜吃鸡
	DestinyOuHuang = 18,		//上阵两个三星五费英雄
	RefreshCostLessNumCheckenDinner = 19,		//刷新花费不超过x
	MoreSixtyThousandHurt = 20,		//英雄打出60000伤害
	NoLessThreeCostCheckenDinner = 21,		//最终阵容不低于三费英雄吃鸡
	WinningStreak = 22,		//连续xx场胜利
	CumulativeCheckenDinner = 23,		//累计xx场第一
	TotalGameTimes = 24,		//总共参加X场数
	EightHeroNumTimesCheckenDinner = 25,		//最大英雄上线累计x数次吃鸡
	StabilizingTopThree = 26,		//20场排名高于三
	EnoughTroops = 27,		//兵力充足   //上阵X个X星宠物  [1,个数,星数]
	CavalierTroops = 28,		//骑士大军  //上阵X个X系宠物获得第一 [1,个数,系别,1]
}



export enum EGiftType_Common_Enum 
{
	CareerGift = 1,		//生涯礼包
	DailyGift = 2,		//日常/周循环礼包
	HolidayGift = 3,		//节日礼包
	VipGift = 4,		//vip礼包
	WeekGift = 5,		//周礼包领取一次
}



export enum ManorPlayerCoordinateChangeType_Common_Enum 
{
	Normal = 0,		//玩家正常操作
	Battle = 1,		//被打
	ManorDisapper = 2,		//矿消失
	NoHero = 3,		//无英雄
}



export enum ManorRewardShowType_Common_Enum 
{
	Normal = 0,		//显示具体数值
	Low = 1,		//显示低概率
	Middle = 2,		//显示中概率
	High = 3,		//显示高概率
}



export enum ManorSeasonAccountType_Common_Enum 
{
	Double = 0,		//双周
	Single = 1,		//单周
	EndOfMonth = 2,		//月末
	EachWeek = 3,		//每周
}



export enum ERoleKeepType_Common_Enum 
{
	Normal = 1,		//正常存档
	Rollback = 2,		//回档前存档
}



export enum FashionMasterType_Common_Enum 
{
	Level = 1,		//等级
}



export enum HorseEquipType_Common_Enum 
{
	Armet = 1,		//头盔
	Claw = 2,		//爪子
	Wing = 3,		//翅膀
	Armour = 4,		//盔甲
}



export enum HorseEquipKind_Common_Enum 
{
	Normal = 1,		//普通装备
	Suit = 2,		//套装
}



export enum EnchantStoneLevel_Common_Enum 
{
	Lower = 1,		//低阶附魔石
	Middle = 2,		//中阶附魔石
	High = 3,		//高阶附魔石
}



export enum SubTypeRoleEquipPool_Common_Enum 
{
	Activate = 1,		//角色装备附魔激活池
	Recast = 2,		//角色装备附魔重铸池
}



export enum HorseRacingPhaseType_Common_Enum 
{
	Apply = 0,		//报名阶段
	FirstReady = 1,		//第一准备阶段
	FirstRacing = 2,		//第一赛马阶段
	SecondReady = 3,		//第二准备阶段
	SecondRacing = 4,		//第二赛马阶段
}



export enum OperateHorseRacingType_Common_Enum 
{
	Reset = 1,		//重置为报名状态
	FirstReady = 2,		//第一准备阶段
	FirstBegin = 3,		//开始赛马
	SecondReady = 4,		//第二轮准备(需要第一轮比赛结束)
	SecondBegin = 5,		//开始第二回合赛马
	Finish = 6,		//结束(需要第二轮比赛结束)
	Open = 7,		//设置开启
}



export enum RefreshTimesType_Common_Enum 
{
	GainRefresh = 1,		//增益刷新
	BossRefresh = 2,		//boss刷新
	ChallengeRefresh = 3,		//挑战次数
}



export enum GetRewardType_Common_Enum 
{
	Single = 1,		//领取单个奖励
	All = 2,		//一键领取奖励
}



export enum GetRankType_Common_Enum 
{
	player = 1,		//拉取玩家排行
	guild = 2,		//拉取公会排行
}



export enum BeastZoneGainType_Common_Enum 
{
	Skill = 1,		//技能
	Attr = 2,		//属性
}



export enum HuntGroundCatchFlag_Common_Enum 
{
	success = 1,		//成功
	fail = 2,		//失败，未逃跑
	escape = 3,		//失败，逃跑
}



export enum AttrChangeToEntityType_Common_Enum 
{
	Common = 0,		//通用所有实体
	RoleToPet = 1,		//宠物
}



export enum VipPrivilege_Common_Enum 
{
	beastZoneGain = 1,		//猛兽地带增益刷新次数
	beastZoneBoss = 2,		//猛兽地带boss刷新次数
	beastZoneChallenge = 3,		//猛兽地带挑战购买次数
	hangUpMaxDt = 4,		//挂机爬塔离线最大有效收益时间
	guildTranscriptBuyTimes = 5,		//公会副本购买次数
	guildBattleBossGain = 6,		//部落战boss购买增益刷新次数
	guildBattleBoss = 7,		//部落战boss购买刷新次数
	guildBattleBossChallenge = 8,		//部落战boss购买挑战次数
	touchGoldBuyTimes = 10,		//点金手购买次数上限
	touchGoldTen = 11,		//点金手十连
	buyQuicklyTime = 12,		//购买快速开采次数
	manorPowerBuyTime = 13,		//矿战体力购买次数
	arenaBuyTime = 14,		//竞技场购买次数
	expeditionSaoDang = 15,		//远征扫荡
}



export enum ForbidType_Common_Enum 
{
	PlayerId = 1,
	Username = 2,
	Ip = 3,
	Word = 4,		//屏蔽字
	Device = 5,		//设备
	ChatUsername = 6,		//禁言
}



export enum EMulticastPushType_Common_Enum 
{
	ServerPush = 1,		//游戏服下推
	NonamePush = 2,		//通用服务下推
	WorldPush = 3,		//世界服下推
	StormWarPush = 4,		//风暴下推
	ZonePush = 5,		//战区下推
	ManorPush = 6,		//矿战下推
}



export enum RoleTaskStatusType_Common_Enum 
{
	UnAccept = 1,
	Accept = 2,
	Finish = 3,		//手动完成
}



export enum FashionOrnamentationType_Common_Enum 
{
	Machop = 1,		//腕力
	Physical = 2,		//体力
	Stamina = 3,		//耐力
	Agility = 4,		//敏捷
}



export enum EOfferTaskStatus_Common_Enum 
{
	NoPerform = 0,		//未执行
	Perform = 1,		//执行中
	Done = 2,		//已完成
	Reward = 3,		//已领取奖励
}



export enum DebugConsoleOperationType_Common_Enum 
{
	OpenDebug = 1,
	CloseDebug = 2,
}



export enum MemAndDbExpeditionType_Common_Enum 
{
	DbIsMore = 1,		//数据库数量多于内存
	DataValid = 2,		//数据库数据和内存数据不一致
	MemIsMore = 3,		//内存数据多于数据库
}



export enum SuitMatchingType_Common_Enum 
{
	OneType = 1,		//全红，全同星，六件
	TwoType = 2,		//全红，不同星，六件
	ThreeType = 3,		//普通套装情况
}



export enum RewardsLimitModuleType_Common_Enum 
{
	PushGiftBagLimit = 10000,		//活动，推送礼包奖励限制
}



export enum RewardsLimitType_Common_Enum 
{
	PlayerAndSectionLevel = 1,		//玩家等级和转生等级
	OpenServerLimit = 2,		//开服天数限制
}



export enum HangUpCostType_Common_Enum 
{
	CostTimes = 1,		//消耗次数
	CostItems = 2,		//消耗道具
}



export enum RechargeBoxExpiredType_Common_Enum 
{
	Day = 0,		//天数(当前时间点)
	Dt = 1,		//具体时间点
	Second = 2,		//秒数(当前时间点)
}



export enum ModuleDataRecordType_Common_Enum 
{
	ServerBoss = 2501,		//跨服boss
	StormWar = 10220,		//九重山
	GuildWar = 4015,		//部落战
	GuildBattleBoss = 4016,		//部落战boss
	Manor = 10000,		//矿战
	Wchess = 7001,		//自走棋
}



export enum PlaySubType_Common_Enum 
{
	GuildBattleBye = 3,		//部落战轮空
	GuildBattleNotBye = 4,		//部落对战
}



export enum PetChallengeModel_Common_Enum 
{
	RaceAndNum = 2,		//只可出站系别和数量 condition:[enum.PetRaceType, n]
	IncludeRaceAndNum = 9,		//当前出站包含X系N只 condition:[enum.PetRaceType.num, n]
}



export enum NewZoneFlashSaleGoodsType_Common_Enum 
{
	Special = 1,		//特殊折扣商品，购买金卡可买
	Common = 2,		//普通折扣商品
	BuyGoldCard = 3,		//购买金卡
}



export enum ModuleSubScribeType_Common_Enum 
{
	HangUp = 1,		//魔王挑战
	Arena = 2,		//竞技场
	ServerBoss = 3,		//跨服boss
	StormWar = 4,		//九重山
}



export enum SubscribeStatusType_Common_Enum 
{
	Developer = 1,		//开发版本
	Trial = 2,		//体验版本
	Formal = 3,		//正式版本
}



export enum OperationGiftType_Common_Enum 
{
	Subscriber = 1,		//订阅
	ColorSign = 2,		//彩签
	Collect = 3,		//收藏
	Follow = 4,		//关注
	Authentication = 5,		//实名认证
	PoliteInvitation = 6,		//邀请有礼
	MiniTerminal = 7,		//腾讯视频小游戏-下载微端
	FollowVideoPlatform = 8,		//腾讯视频小游戏-关注视频号
	JumpForwardActivity = 9,		//腾讯视频小游戏-活动跳转页
	RecentColorSign = 10,		//最近彩签
	NewFollow = 1100000,		//另一种关注礼包,gm调过来 11*100000开始
}



export enum AncientRuinEventType_Common_Enum 
{
	None = 0,		//空
	Creep = 1,		//怪物, detail: 【creepId】
	Shop = 2,		//商店, detail: 【num, 【【t_shop.id, num, weight】】】
	Box = 3,		//宝箱, config: 【costs, 【【minLevel, maxLevel, rewardPool】】】
	Quora = 4,		//答题, detail: 【questionId】
	FingerGame = 5,		//猜拳, detail: 【costs, 获胜奖励, 失败奖励(, 获胜概率)】
	GuessSize = 6,		//猜大小, detail: 【costs, 获胜奖励, 失败奖励(, 获胜概率)】
	Trigger2 = 7,		//机关2, detail: 【机关子类型, 子类型id, 【costs, costs】, 【rewards, rewards】】
	Select = 8,		//选择, detail: 【eventId, eventId】
	Buff = 9,		//buff, detail: 【【buffId, dir, 次数】】
}



export enum AncientRuinTrigger2Type_Common_Enum 
{
	FlipCard = 1,		//翻相同牌
	Unicursal = 2,		//一笔画
	Puzzle = 3,		//拼图
	Sieve = 4,		//筛盅
}



export enum AncientRuinProcessType_Common_Enum 
{
	None = 0,		//无
	Box = 1,		//奇遇
	Creep = 2,		//怪物
}



export enum AncientRuinEventStatus_Common_Enum 
{
	None = 0,		//未触发
	Triggered = 1,		//已触发
}



export enum OperationGiftRecord_Common_Enum 
{
	FollowMovieNumber = 8,		//腾讯视频关注视频号
}



export enum IntegralTransforms_Common_Enum 
{
	Race = 1,		//魂石
	Gashapon = 2,		//召唤
}



export enum StockdDataType_Common_Enum 
{
	Stock = 0,		//股票
	ImmortalMarket = 10000,		//至宝市场
}



export enum PetRunestoneMasterType_Common_Enum 
{
	UpGrade = 1,		//强化大师
	UpStar = 2,		//升星大师
	Refine = 3,		//精炼大师
}



export enum EliteArenaStatus_Common_Enum 
{
	PPrepare = 1,		//准备开始
	Prepare = 2,		//准备阶段
	Support = 3,		//支持阶段
	Battle = 4,		//战斗阶段
	End = 5,		//结束
	Account = 6,		//已结算
}



export enum ECycleType_Common_Enum 
{
	None = 0,		//不重置
	Day = 1,
	Week = 2,
	Month = 3,
}



export enum ServerArenaType_Common_Enum 
{
	Normal = 0,		//普通
	Master = 1,		//星耀
	Peak = 2,		//巅峰
}



export enum EMiniGameType_Common_Enum 
{
	Alpaca = 1,		//羊了个驼
	ProtectSheep = 2,		//保护羊头
	MiniGamePipe = 3,		//小游戏_接水管
	MineGameLine = 4,		//一笔画
}



export enum EEliminationArenaStage_Common_Enum 
{
	GroupStage = 1,		//小组赛阶段
	Elimination64 = 2,		//淘汰赛64进32阶段
	Elimination32 = 3,		//淘汰赛32进16阶段
	Elimination16 = 4,		//淘汰赛16进8阶段
	Elimination8 = 5,		//淘汰赛8进4阶段
	SemifinalStage = 6,		//淘汰赛半决赛阶段
	FinalStage = 7,		//淘汰赛决赛阶段
}



export enum EightDiagramGridStatus_Common_Enum 
{
	Normal = 0,		//普通，自己亮，周围也亮
	Dark = 1,		//未点亮(压黑; 不能操作)
	HighLight = 2,		//自己亮，周围不会跟着亮(可以操作)
}



export enum EightDiagramDirType_Common_Enum 
{
	Specify = 0,		//指定方向(手操)
	Up = 1,
	Down = 2,
	Left = 3,
	Right = 4,
	Around = 5,		//四周; 上下左右4个格子
	ABRound = 6,		//大范围的四周，8个格子
	Cross = 7,		//十字方向
}



export enum EightDiagramBuildingType_Common_Enum 
{
	Cavity = 1,		//空洞
	Normal = 2,		//弩台
	Entrance = 3,		//入口
	Mechanism = 4,		//机关室
	Beckon = 5,		//蛮王帐
	Asentry = 6,		//哨卫塔
	Hornets = 7,		//马蜂窝
	Search = 8,		//观星台
	Matchmaker = 9,		//月老; (带多个特性，能否升级看特性升级表)
	Mogambo = 10,		//红尘（道具转换建筑）
}



export enum EightDiagramEventType_Common_Enum 
{
	Empty = 0,		//空地(普通地块)
	Building = 1,		//建筑
	Creep = 2,		//小怪
	Box = 3,		//宝箱
	Item = 4,		//道具
	Role = 5,		//主角(服务器自己用)
}



export enum EightDiagramConditionType_Common_Enum 
{
	Attack = 1,		//攻击（主动使用）时 [1]
	BeAttack = 2,		//被攻击时[2]
	RoundNumEach = 3,		//每N回合触发 [3; N]
	CreepDeath = 4,		//其他怪物死亡时 [4]
	CreepDeathSelf = 5,		//怪物自身死亡时 [5]
}



export enum EightDiagramRoundCountType_Common_Enum 
{
	Get = 1,		//从获得开始(被翻牌)
	BeAttack = 2,		//被攻击开始计数
	Start = 3,		//进入当前层开始
	Death = 4,		//死亡后
}



export enum EightDiagramTargetType_Common_Enum 
{
	Chose = 0,		//手选
	Role = 1,		//玩家
	Self = 2,		//自身
	AllFilpedCreep = 3,		//所有翻开的怪（不包括自己）
	RandomFilpedCreep = 4,		//随机N个翻开的怪 [4; N]
	LifeMinCreep = 5,		//生命最低的怪 [5; N]
	RandomNFilpedCreep = 6,		//随机N个未翻开的怪 [6; N]
	Dir = 7,		//指定方向[7; dirType]
	CurAllFilpedCreep = 8,		//当前所有翻开的怪(不包括自己)
}



export enum EightDiagramFeatureType_Common_Enum 
{
	AtkHalo = 1,		//攻击光环 effect [固定值或者百分比加成]
	AtkAdd = 2,		//攻击加成 effect [固定值或者百分比加成]
	ResumeHalo = 3,		//恢复光环 effect [固定值或者百分比回复]
	DefenceHalo = 4,		//防御光环 effect [固定值或者百分比减伤]， 先不用了
	Posioned = 5,		//施加中毒buff effect [百分比或者固定值中毒伤害]
	Miss = 6,		//概率闪避攻击 [千分比]
	Fury = 7,		//狂暴 生命比例低于千分比时攻击加成 [生命千分比; 攻击固定值或百分比加成]
	Attack = 8,		//主动发起攻击 effect [固定值或者百分比攻击加成]
	AtkReduce = 9,		//攻击降低 effect [固定值或者百分比降低]
	LifeResume = 10,		//生命恢复 effect [固定值或者百分比]
	Shield = 11,		//上一个护盾 effect [护盾伤害值]
	Fire = 12,		//点燃目标 effect [伤害值]
	DamageReduce = 13,		//伤害降低 effect [固定值或者百分比降低]
	DirDamage = 14,		//指定方向造成伤害 effect [dirType; 伤害值]
	Damage = 15,		//effect [伤害值; 伤害值] 可以当做区间值使用
	Taunt = 16,		//嘲讽
	Beckon = 17,		//召唤 [code; 数量]
	Search = 18,		//探测，标记怪物位置
	Flip = 19,		//翻开格子
	ItemExChange = 20,		//道具转换 [道具code; 道具code]
	PropComb = 21,		//概率释放指定技能[概率千分比; [技能code]]
	ReduceRound = 22,		//降低自身所有特性回合数[回合数]
	AtkReduceHalo = 23,		//减攻光环
}



export enum EightDiagramBuffType_Common_Enum 
{
	AtkAdd = 1,		//攻击加成
	LifeAdd = 2,		//生命加成
	AtkReduce = 3,		//攻击降级
	LifeResume = 4,		//生命恢复
	Shield = 5,		//护盾
	Fire = 6,		//灼烧
	Posioned = 7,		//中毒
	DamageAdd = 8,		//伤害提升
	DamageReduce = 9,		//伤害降低
	Fury = 10,		//狂暴
	Taunt = 11,		//嘲讽buff
	DamageCreep = 12,		//玩家平a
}



export enum EightDiagramBoxType_Common_Enum 
{
	Select = 1,		//选择宝箱
	Random = 2,		//随机宝箱
	RandomReplace = 3,		//随机替换宝箱; 替换成道具类型
}



export enum EightDiagramItemType_Common_Enum 
{
	Key = 1,		//钥匙
	Feature = 2,		//特性道具
}



export enum EightDiagramBuffOverlayType_Common_Enum 
{
	No = 0,		//不叠加（时间长的刷新时间短的）
	Both = 1,		//独立结算
}

