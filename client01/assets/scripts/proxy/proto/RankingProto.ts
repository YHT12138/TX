// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { CommonRankItem_GameDef_S2C, TeamCommonRankItem_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum RankingType_Ranking_Enum 
{
	Zero = 0,
	RankingTypeArena = 1,		//竞技场
	RankingTypeFightCap = 2,		//玩家战力
	RankingTypeLevel = 3,		//等级排行榜
	RankingTypeGuild = 4,		//公会总战力
	RankingTypeGuildBoss = 5,		//公会boss伤害排名
	RankingTypeGuildLevel = 6,		//公会等级排行
	RankingTypeGuildServerBossHurt = 9,		//跨服BOSS公会伤害排行
	RankingTypePlayerServerBossHurt = 10,		//跨服BOSS个人伤害排行
	RankingTypeTeamArena = 11,		//组队竞技场排行榜
	RankingTypeZoneFightCap = 12,		//战区战力排行榜
	RankingTypeZoneExpeditionRobot = 13,		//远征机器人排行榜
	RankingTypeChampion = 14,		//冠军之路排行榜
	RankingTypeTeamExpedition = 15,		//组队远征个人排行榜
	RankingTypeFightCapActivity = 16,		//战力排行榜活动
	RankingTypeGuildTranscript = 17,		//公会副本
	RankingTypeGuildWarScore = 18,		//公会战积分排行
	RankingTypeGuildWarScorePeak = 19,		//公会战巅峰赛区积分排行
	RankingTypeHeroChallenge = 20,		//英雄挑战排行榜
	RankingTypeActivityZoneConsumeRank = 21,		//跨服消费排行
	RankingTypeSingleTeamArena = 22,		//组队竞技场单服排行榜
	RankingTypeGuildWarPlayerPeak = 24,		//公会战巅峰赛区个人击破排行
	RankingTypeGuildWarPlayer = 25,		//公会战个人击破排行
	RankingTypeChessGrade = 26,		//自走棋积分排行榜
	RankingTypeTeamArenaMatch = 27,		//组队竞技场匹配赛排行榜
	RankingTypeTeamArenaEliminate = 28,		//组队竞技场晋级赛排行榜
	RankingTypeTeamArenaEliminateSingle = 29,		//组队竞技场晋级赛单服匹配排行榜
	RankingTypeActivityZoneDevoteGoodsRank = 30,		//战区捐赠物资排行
	RankingTypeActivityNewZoneConsumeRank = 31,		//跨服消费排行
	RankingTypeAbyssLair = 32,		//深渊巢穴排行榜
	RankingTypeActivityNewZoneZongZiGradeRank = 33,		//粽子积分排行
	RankingTypeActivityNewZoneDragonBoatGradeRank = 34,		//龙舟积分排行
	RankingTypeActivityNewZoneConsumeRank1 = 35,		//跨服消费排行 （对应活动1129）
	RankingTypeActivityZoneFishing = 36,		//战区钓鱼活动排行
	RankingTypeActivityStormWarPlayer = 37,		//暴风战场玩家排行
	RankingTypeActivityStormWarGuild = 38,		//暴风战场公会排行
	RankingTypeActivityStormWarTopThree = 39,		//暴风战场前三排名
	RankingTypeTribeBattlePlayer = 40,		//部落争霸玩家排行
	RankingTypeTribeBattleGuild = 41,		//部落争霸公会排行
	RankingTypeManorPlayer = 42,		//矿战玩家排行
	RankingTypeManorGuild = 43,		//矿战公会排行
	RankingTypeActivityRechargeRank = 44,		//全服充值排行榜活动
	RankingTypeHeroSpirit = 45,		//英魂传说排行榜
	RankingTypePeakWarFreedom = 46,		//巅峰战场自由赛排行榜
	RankingTypePeakWarHighLadder = 47,		//巅峰战场天梯赛排行榜
	RankingTypePeakWarLevelFightCap = 48,		//满足巅峰战场等级的战力排行榜
	RankingTypeNewZoneActivityQuora = 49,		//答题排行榜
	RankingTypeNewZoneActivityNationalDayHG = 50,		//国庆火锅排行榜
	RankingTypeNewZoneActivityNationalDayJiu = 51,		//国庆酒排行榜
	RankingTypeBeastZonePlayer = 52,		//猛兽地带玩家排行榜
	RankingTypeBeastZoneGuild = 53,		//猛兽地带公会排行榜
	RankingTypeHorseRacingFirst = 54,		//赛马首轮排行榜
	RankingTypeHorseRacingSecond = 55,		//赛马决赛排行榜
	RankingTypeHangUp = 56,		//挂机爬塔
	RankingTypeGuildBattleTermGuildScore = 57,		//部落战争赛季积分排行榜
	RankingTypeGuildBattleBoss = 58,		//部落战boss个人积分排行版
	RankingTypeTeamArenaMatch1 = 61,		//组队竞技场匹配赛排行榜2档
	RankingTypeTeamArenaMatch2 = 62,		//组队竞技场匹配赛排行榜3档
	RankingTypeTeamArenaEliminate1 = 63,		//组队竞技场晋级赛排行榜2档
	RankingTypeTeamArenaEliminate2 = 64,		//组队竞技场晋级赛排行榜3档
	RankingTypeActivityStormWarPlayer1 = 65,		//暴风战场兽王组玩家排行
	RankingTypeActivityStormWarGuild1 = 66,		//暴风战场公会排行
	RankingTypeActivityStormWarPlayer2 = 67,		//暴风战场蛮神组玩家排行
	RankingTypeActivityStormWarGuild2 = 68,		//暴风战场公会排行
	RankingTypeManorPlayerSecTwo = 69,		//矿战玩家排行2战场
	RankingTypeManorPlayerSecThree = 70,		//矿战玩家排行3战场
	RankingTypeManorGuildSecTwo = 71,		//矿战公会排行2战场
	RankingTypeManorGuildSecThree = 72,		//矿战公会排行3战场
	RankingTypeGuildBattlePlayerRank = 75,		//公会战个人积分 排行
	RankingTypeManorSeason = 76,		//矿战赛季排行榜
	RankingTypeGuildDefencePlayerStage = 83,		//部落守护关卡排行
	RankingTypeWildBoss = 84,		//野外BOSS排行榜
	RankingTypeWildBoss1 = 85,		//野外BOSS排行榜1
	RankingTypeWildBoss2 = 86,		//野外BOSS排行榜2
	RankingTypeWildBoss3 = 87,		//野外BOSS排行榜3
	RankingTypeWildBoss4 = 88,		//野外BOSS排行榜4
	RankingTypeManorSingleServerGuild = 89,		//矿战单服公会排行
	RankingTypeManorSingleServerSeason = 90,		//矿战单服赛季排行
	RankingTypeGuildBattleSingleTermGuildScore = 91,		//部落战争赛季积分排行榜(单服)
	RankingTypeGuildBattleDailyGuildScore = 92,		//部落战争每日积分排行榜
	RankingTypeGuildBattleSingleDailyGuildScore = 93,		//部落战争每日积分排行榜(单服)
	RankingTypeActivityStormWarPlayerSingle = 94,		//暴风战场单服个人排行榜
	RankingTypeActivityStormWarGuildWeekSingle = 95,		//暴风战场单服公会赛季排行榜
	RankingTypeActivityStormWarGuildWeekZone = 96,		//暴风战场战区公会赛季排行榜
	RankingTypePetChallenge = 99,		//宠物挑战
	RankingTypeFairArena = 100,		//公平竞技3v3
	RankingTypeNewZoneBeachRank = 101,		//十一牧场物语排行
	RankingTypeRaceTowerTotalLayer = 102,		//种族塔总关卡排行
	RankingTypePetChallengeSingle = 103,		//宠物挑战单服排行
	RankingTypePetFightCap = 104,		//宠物战力排行
	RankingTypeNewZoneRealSF2020Rank = 105,		//真·春节活动活跃排行
	RankingTypeNewZoneRealSF2020NianShouRank = 106,		//新春年兽贡献排行榜
	RankingTypeEliteArena = 107,		//精英赛排行
	RankingTypeSeasonArenaDaily = 109,		//赛季竞技场每日排行榜
	RankingTypeSeasonArenaWeek = 110,		//赛季竞技场周排行榜
	RankingTypeTrialBossHurt = 120,		//试炼boss伤害日排行
	RankingTypeHangUpSection = 121,		//挂机关卡排行
	RankingTypeCanyon = 122,		//英雄守护
	RankingTypeActivity23Guild = 123,		//活动公会排行
	RankingTypeActivity23Player = 124,		//活动个人排行
	RankingTypeServerArena = 125,		//跨服竞技场
	RankingTypeServerArenaPeak = 126,		//跨服竞技场巅峰赛区
	RankingTypeServerQualifying = 127,		//跨服排位赛排行榜
	RankingTypeValentineSendFlowers = 128,		//全服情人节送花排行榜
	RankingTypeMiniGameAlpaca = 129,		//游戏厅 羊了个驼
	RankingTypeMiniGameProtectSheep = 130,		//游戏厅 保护羊头
	RankingTypeGuildCultivate = 131,		//劳动节 蝶屋种树
	RankingTypeMergeServerJarPlayer = 132,		//合服-玩家积分排行榜
	RankingTypeMergeServerJarGuild = 133,		//合服-蝶屋积分排行榜
	RankingTypeGuildFortressPersonal = 134,		//蝶屋堡垒战至尊战区个人排行榜
	RankingTypeGuildFortressGuild = 135,		//蝶屋堡垒战至尊战区公会排行榜
	RankingTypeGuildFortressPersonal2 = 136,		//蝶屋堡垒战普通战区个人排行榜
	RankingTypeGuildFortressGuild2 = 137,		//蝶屋堡垒战普通战区公会排行榜
	RankingTypeProfBossDayRank = 138,		//职业boss每日排行
	RankingTypeProfBossWeekRank = 139,		//职业boss每周排行
	RankingTypeEliminationArenaGroup = 140,		//武神大会小组赛玩家排行榜
	RankingTypeEliminationArenaEliminate = 141,		//武神大会淘汰赛玩家排行榜
	RankingTypeProfPagodaTeam1 = 142,		//职业塔排行榜
	RankingTypeProfPagodaTeam2 = 143,		//职业塔排行榜
	RankingTypeProfPagodaTeam3 = 144,		//职业塔排行榜
	RankingTypeRecruit7Day = 145,		//开服七日招募排行
	RankingTypeColour7Day = 146,		//开服七日宝箱排行
	RankingTypeAbattoir = 147,		//角斗场排行版
	RankingTypePipe = 148,		//游戏厅 接水管
	RankingTypeGuildFortressMonthPersonal = 149,		//蝶屋堡垒战月赛战区个人排行榜
	RankingTypeGuildFortressMonthGuild = 150,		//蝶屋堡垒战月赛战区公会排行榜
	RankingTypeMiniGameLine = 151,		//游戏厅 一笔画
	RankingTypeSailDraw = 152,		//扬帆起航抽奖活动个人排行榜
	RankingTypeHangUpCompetition = 502,		//挂机竞速排行
	RankingTypeEndlessTower = 503,		//无尽之路爬塔排行
}



export enum RankingSubType_Ranking_Enum 
{
	Zero = 0,
	Normal = 1,		//正常拉取(可不用传)
	Total = 2,		//拉取全部
	Three = 3,		//拉取
}



export class GetCommonRank_Ranking_C2S implements IC2S {
	//排行榜类型
	rankType?:number;

	// 排行榜子类型enum.RankingSubType
	rankSubType?:number;
}

export class GetCommonRankR_Ranking_S2C implements IS2C {
	//@receiveErr = True

	//错误码
	err?:number;

	// 玩家自己的排名信息
	selfRank?:CommonRankItem_GameDef_S2C;

	//排行榜
	ranks:List<CommonRankItem_GameDef_S2C>;

	// 排行版二级key，可能为空
	subKey?:number;
}

export class GetTeamCommonRank_Ranking_C2S implements IC2S {
	//排行榜类型
	rankType?:number;

	// 页码
	pageIndex?:number;
}

export class GetTeamCommonRankR_Ranking_S2C implements IS2C {
	//错误码
	err?:number;

	// 玩家所属队伍的排名信息
	selfRank?:TeamCommonRankItem_GameDef_S2C;

	// 排行榜
	ranks:List<TeamCommonRankItem_GameDef_S2C>;

	// 每页数量
	pageSize?:number;

	// 排行榜总数量
	totalCount?:number;

	// 排行版二级key，可能为空
	subKey?:number;
}

export class CommonRankP_Ranking_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//排行榜类型
	rankType?:number;

	// 玩家自己的排名信息
	selfRank?:CommonRankItem_GameDef_S2C;

	//排行榜
	ranks:List<CommonRankItem_GameDef_S2C>;

	// 排行版二级key，可能为空
	subKey?:number;
}