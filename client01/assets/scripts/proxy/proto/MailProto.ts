// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum EMailStatus_Mail_Enum 
{
	EMailStatusUnread = 0,		//未读
	EMailStatusRead = 1,		//已读
}



export enum EMailValueType_Mail_Enum 
{
	Zero = 0,
	EMailValueTypeText = 1,		//文本形式
	EMailValueTypeCode = 2,		//附件形式
	EMailValueTypeCommon = 3,		//通用描述类型 【name,code,entityType】
}



export enum EMailType_Mail_Enum 
{
	EMailTypeSystem = 1,		//系统邮件
	EMailTypeReward = 2,		//系统奖励邮件
	EMailTypeArena = 3,		//竞技场结算邮件
	EMailTypeGuildDevote = 4,		//公会捐献进度邮件
	EMailTypeGuildKillReward = 5,		//公会boss击杀奖励
	EMailTypeGuildBossHurt = 6,		//公会boss伤害排行榜奖励
	EMailTypeRecharge = 7,		//充值邮件
	EMailTypeCreateRole = 8,		//创号福利邮件
	EMailTypeServerBossPlayerHurt = 9,		//跨服BOSS个人伤害排行榜奖励
	EMailTypeServerBossGuildHurt = 10,		//跨服BOSS公会伤害排行榜奖励
	EMailTypeTeamArena = 13,		//组队竞技场结算
	EMailTypeTeamExpedition = 14,		//组队远征协助邮件
	EMailTypeNoBagCapacity = 15,		//背包容量满转邮件发送
	EMailTypeTeamExpeditionFirstPass = 16,		//组队远征首通邮件
	EMailTypeGuildCollectTaskFinish = 17,		//自动刷新时已完成任务奖励邮件
	EMailTypeChallengeBossKill = 18,		//英雄挑战boss击杀奖励邮件
	EMailTypeFightCapActivity = 19,		//战力排行榜活动结算邮件
	EMailTypeGuildTranscript = 20,		//公会副本击杀排行奖励
	EMailTypeGuildWarWin = 21,		//公会战每日胜利邮件
	EMailTypeGuildWarLose = 22,		//公会战每日失败邮件
	EMailTypeGuildWarRank = 23,		//公会战排名邮件
	EMailTypeWholeLifeCardReward = 24,		//终身卡邮件奖励
	EMailTypeMonthCardReward = 28,		//月卡邮件奖励
	EMailTypeTeamArenaTransfer = 29,		//组队竞技场队长转移
	EMailTypeTeamExpeditionServerFirstPass = 30,		//组队副本全服首通邮件
	EMailTypeRechargeDuplicate = 31,		//重复充值邮件
	EMailTypeNewYearWeekCard = 32,		//新春周卡
	EMailTypeActivityZoneConsumeRank = 33,		//跨服消费排行榜结算邮件
	EMailTypeVipLevel = 35,		//vip等级邮件
	EMailTypeZoneAuction = 36,		//战区拍卖分红邮件
	EMailTypeZoneAuctionItem = 37,		//战区拍卖邮件
	EMailTypeChampionClear = 38,		//爬塔通关奖励
	EMailTypeDemonFoundReward = 39,		//魔神发现奖励
	EMailTypeChessGradeRanking = 40,		//自走棋排行榜结算
	EMailTypeDemonKillReward = 41,		//魔神击杀奖励
	EMailTypeDemonFoundReward2 = 42,		//魔神发现奖励2(非自己击杀)
	EMailTypeZoneBossTaskTarget = 43,		//战区boss任务达成奖励
	EMailTypeZoneBossTaskFirstRank = 44,		//战区boss任务最高贡献奖
	EMailTypeTeamArenaVoteWinReward = 45,		//组队竞技场押注奖励
	EMailTypeTeamArenaVoteLoseReward = 46,		//组队竞技场押注奖励
	EMailTypeZoneBossKillReward = 47,		//战区BOSS队友击杀奖励
	EMailTypeZoneBossPassedReward = 48,		//战区BOSS全服首通奖励
	EMailTypeZoneActivityDevoteGoodsRank = 49,		//战区物资捐赠排行奖励
	EMailTypeItemExpiredNotice = 50,		//道具过期提醒
	EMailTypeNewZoneActivityConsumeRank = 51,		//新战区钻石消耗排行榜
	EMailTypeResetHeroArtifactBaptize = 52,		//圣物洗练属性重置邮件
	EMailTypeManorBeKilledAccount = 53,		//矿战被击杀结算奖励邮件
	EMailTypeManorLeaveAccount = 54,		//矿战离开矿结算奖励邮件
	EMailTypeZoneBossEquipRewards = 55,		//战区BOSS神兵奖励
	EMailTypeOpenServerPetRewards = 56,		//开服28天宠物奖励
	EMailTypeV4PetReissueRewards = 57,		//v4宠物补发奖励
	EMailType110LevelPetReissueRewards = 58,		//110级宠物补发奖励
	EMailTypeRollback = 59,		//回档补偿奖励
	EMailTypeActivityNewZoneZongZiGradeRank = 60,		//粽子战区排行结算
	EMailTypeActivityNewZoneDragonBoatGradeRank = 61,		//龙舟战区排行结算
	EMailTypeManorCloseAccount = 63,		//矿战结束结算奖励
	EMailTypeDiamondRebate = 64,		//钻石返利
	EMailTypeNewZoneGroupPurchaseAccount = 65,		//战区团购结算
	EMailTypeInvitationCode = 66,		//邀请码被使用奖励邮件
	EMailTypeNewZoneActivityConsumeRank1 = 67,		//新战区钻石消耗排行榜1（对应活动1129）
	EMailTypeActivityZoneFishing = 68,		//战区钓鱼排行榜结算
	EMailTypeActivityZoneFishingEnd = 69,		//战区钓鱼结束补发鱼篓剩下的鱼
	EMailTypePlatformGift = 70,		//渠道礼包（4399)
	EMailTypeActivityStormWarPlayer = 71,		//暴风战场玩家排行结算
	EMailTypeActivityStormWarGuild = 72,		//暴风战场公会排行结算
	EMailTypePetResetReturnRewards = 73,		//宠物重置返还
	EMailTypeEquipResetReturnRewards = 74,		//武器重置返还
	EMailTypeStormWarChampionRewards = 75,		//风暴战场冠军奖励
	EMailTypeStormWarPlayerScoreRewards = 76,		//风暴战场未领取的积分奖励
	EMailTypeStormWarPlayerIncomeRewards = 77,		//风暴战场未领取的挂机收益
	EMailTypeMagpieActivityRewards = 78,		//七夕活动每日登陆奖励
	EMailTypeTribeBattlePlayerRewards = 79,		//部落争霸玩家排行奖励
	EMailTypeTribeBattleGuildRewards = 80,		//部落争霸公会排行奖励
	EMailTypeManorPlayerRankRewards = 81,		//矿战玩家排行奖励
	EMailTypeManorGuildRankRewards = 82,		//矿战公会排行奖励
	EMailTypeTribeBattlePlayerAchievement = 83,		//部落争霸个人成就
	EMailTypeTribeBattleGuildAchievement = 84,		//部落争霸公会成就
	EMailTypePeakWarFreedomRankRewards = 85,		//巅峰战场自由赛排名奖励
	EMailTypePeakWarHighLadderRankRewards = 86,		//巅峰战场天梯赛排名奖励
	EMailTypeQuoraFinishRewards = 87,		//个人答题奖励补发
	EMailTypeZoneQuoraFinishRewards = 88,		//战区答题奖励补发
	EMailTypeZoneQuoraRank = 89,		//战区答题排行榜
	EMailTypeNewZoneNationalDayHG = 90,		//国庆活动火锅排行榜
	EMailTypeNewZoneNationalDayJiu = 91,		//国庆活动酒排行榜
	EMailTypePeakWarFreedomDailyRewards = 92,		//巅峰战场自由赛日常奖励补发
	EMailTypeBeastZoneRankingRewardPlayer = 93,		//猛兽地带玩家排行奖励邮件
	EMailTypeBeastZoneAchievementReward = 94,		//猛兽地带成就奖励邮件补发
	EMailTypeBeastZoneRankingRewardGuild = 95,		//猛兽地带公会排行奖励邮件
	EMailTypeHorseRacingFirst = 96,		//赛马排行奖励邮件
	EMailTypeHorseRacingBetFirst = 97,		//赛马竞猜奖励邮件
	EMailTypeHorseRacingSecond = 98,		//赛马决赛排行榜奖励邮件
	EMailTypeHorseRacingBetSecond = 99,		//赛马决赛竞猜邮件奖励
	EMailTypeGuildBattleTermGuildScoreRank = 100,		//部落战赛季积分排行邮件
	EMailTypeGuildBattleGuildSuccess = 101,		//部落战胜利邮件
	EMailTypeGuildBattleBossRanking = 102,		//部落战boss排名邮件
	EMailTypeGuildBattleBossAchievement = 103,		//部落战boss成就奖励补发
	EMailTypeGuildBattleGuildFail = 104,		//部落战失败邮件
	EMailTypeRechargeMonthCard = 105,		//累充月卡每日奖励
	EMailTypeRechargeMonthCard1 = 106,		//累充月卡每日奖励
	EMailTypeActivityStormWarPlayer1 = 109,		//暴风战场兽王组玩家排行结算
	EMailTypeActivityStormWarGuild1 = 110,		//暴风战场公会排行结算
	EMailTypeActivityStormWarPlayer2 = 111,		//暴风战场蛮神组玩家排行结算
	EMailTypeActivityStormWarGuild2 = 112,		//暴风战场公会排行结算
	EMailTypeManorPlayerSecTwoRankRewards = 113,		//矿战玩家排行奖励
	EMailTypeManorPlayerSecThreeRankRewards = 114,		//矿战玩家排行奖励
	EMailTypeManorGuildSecTwoRankRewards = 115,		//矿战公会排行奖励
	EMailTypeManorGuildSecThreeRankRewards = 116,		//矿战公会排行奖励
	EMailTypeTeamArenaQuit = 117,		//组队竞技场退队通知邮件
	EMailTypeHuntGroundTrapRewards = 120,		//远古猎场陷阱产出
	EMailTypeManorGuildSeasonAccount = 121,		//矿战公会赛季结算邮件
	EMailTypeTeamArenaVoteWinReward1 = 122,		//组队竞技场押注奖励兽王组
	EMailTypeTeamArenaVoteLoseReward1 = 123,		//组队竞技场押注奖励蛮神组
	EMailTypeTeamArenaVoteWinReward2 = 124,		//组队竞技场押注奖励兽王组
	EMailTypeTeamArenaVoteLoseReward2 = 125,		//组队竞技场押注奖励蛮神组
	EMailTypeWildBossOwner = 126,		//野外boss归属奖励
	EMailTypeDailyRecharge = 127,		//每日累充活动未领奖励补发
	EMailTypeDemonStandard = 128,		//魔王达标活动奖励
	EMailTypeGuildDefenceAchievements = 130,		//部落守护成就邮件
	EMailTypeWildBossRankReward = 131,		//野外BOSS排行奖励
	EMailTypeGuildBattleDailyGuildScoreRank = 132,		//部落战每日积分排行邮件
	EMailTypeActivityStormWarPlayerWeek = 133,		//暴风战场玩家周排行结算邮件
	EMailTypeActivityStormWarGuildWeek = 135,		//暴风战场公会周排行结算邮件
	EMailTypePetRunestoneReset = 136,		//宠物符石重置邮件
	EMailTypeHonorOrderRewards = 137,		//荣耀令补发未领取奖励
	EMailTypePetChallengeRank = 138,		//宠物挑战排行结算
	EMailTypePetEscortRobMail = 139,		//宠物护送被抢夺邮件
	EMailTypeFairArenaRankRewards = 140,		//公平竞技3v3排行奖励
	EMailTypeNewZoneBeachRebate = 141,		//十一许愿树返利
	EMailTypeNewZoneBeachRank = 142,		//十一牧场排行邮件
	EMailTypeFairArenaSectionRewards = 143,		//公平竞技3v3段位奖励
	EMailTypeRoleEquipBaptizeReturn = 144,		//主角装备洗练返还
	EMailTypeDivideDiamond = 145,		//瓜分钻石活动奖励
	EMailTypeTeamArenaChampionNotice = 146,		//组队竞技场勇士组冠军通告邮件
	EMailTypeTeamArenaChampionNotice1 = 147,		//组队竞技场兽王组冠军通告邮件
	EMailTypeTeamArenaChampionNotice2 = 148,		//组队竞技场蛮神组冠军通告邮件
	EMailTypeActivityItemExpiredReturn = 149,		//兑换活用道具过期转换石币邮件
	EMailTypeActivityItemExpiredDeal = 150,		//兑换活动过期道具处理邮件
	EMailTypeActivityPetChallengeRank = 152,		//宠物挑战活动排行奖励
	EMailTypeActivityNewZoneLuckDraw = 153,		//双十一抽卡邮件
	EMailTypeZoneAuctionLucky = 154,		//战区竞拍幸运奖励
	EMailTypeHangUpExtraSpecialRewards = 155,		//挂机新增关卡补发奖励邮件
	EMailTypeChampionRankRewards = 156,		//万兽塔排行奖励邮件
	EMailTypeDailyTaskExpReward = 157,		//日常任务等级活动奖励补发邮件
	EMailTypeExpeditionWholeCardMail = 158,		//宠物远征活补发购买终身卡额外奖励
	EMailTypeNewZoneRealSF2020Rank = 159,		//真·春节活动活跃排行奖励
	EMailTypeNewZoneRealSF2020NianShouRank = 160,		//真·春节活动年兽排行奖励
	EMailTypeNewZoneRealSF2020NianShouKillReward = 161,		//真·春节活动年兽击杀奖励
	EMailTypeGuildFightCapRankPresident = 162,		//部落战力排行榜活动酋长奖励
	EMailTypeGuildFightCapRankMember = 163,		//部落战力排行榜活动成员奖励
	EMailTypeNewZoneRealSF2020SaiMaRewards = 164,		//真·春节活动赛马获胜奖励
	EMailTypeNewZoneRealSF2020SaiMaFail = 165,		//真·春节活动赛马失败通知
	EMailTypeNewZoneRealSF2020FangDengRewards = 166,		//真·春节活动放灯奖励
	EMailTypeQqzoneGiftMail = 167,		//qq空间礼包邮件
	EMailTypeMazeExploreExpired = 168,		//迷宫探索过期道具删除
	EMailTypeAncientRuinProcessRewards = 169,		//荒古遗迹探索度未领取奖励
	EMailTypeImmortalMarketSelled = 170,		//至宝市场出售邮件
	EMailTypeEliteArenaRank = 171,		//精英赛排行奖励
	EMailTypeEliteArenaCoin = 172,		//精英赛投注币结算
	EMailTypeSeasonArenaDailyRank = 173,		//赛季竞技场每日排行邮件
	EMailTypeSeasonArenaSeasonRank = 174,		//赛季竞技场排行邮件
	EMailTypePetHangUpReward = 175,		//仆从挂机收益
	EMailTypePersonalMessage = 176,		//玩家私聊
	EMailTypeCanBeRobed = 177,		//物资被抢邮件
	EMailTypeChallengePet1 = 178,		//征服仆从 被征服者收到的邮件提示
	EMailTypeChallengePet2 = 179,		//征服仆从 被征服者原本的主人收到的邮件提示
	EMailTypeReleasePet = 180,		//放生仆从 被放生者收到的邮件提示
	EMailTypeChalMaster = 181,		//反叛主人 主人收到的信息
	EMailTypeHangUpDropMail = 182,		//挂机掉落活动邮件
	EMailTypeActivityExpiredItemReturn = 183,		//活动过期道具返还
	EMailTypeGuildWarPlayer = 184,		//公会战个人击杀排行奖励
	EMailTypeRankingTypeActivity23Guild = 185,		//23活动公会排行榜活动
	EMailTypeRankingTypeActivity23Player = 186,		//23活动个人排行榜活动
	EMailTypeGuildWarDraw = 187,		//公会战每日平局邮件
	EMailTypeActivityOfferTask = 188,		//活动过期奖励补发
	EMailTypeGuildWarOffSeasonRewards = 189,		//公会战蝶屋不足休赛通知和补偿
	EMailTypeEnjoyCardExpired = 190,		//typecode=87活动过期奖励补发邮件
	EMailTypeRechargeItem = 191,		//充值代金券邮件提示接口
	EMailTypeGroupBuying = 192,		//typecode=342活动过期奖励补发邮件
	EMailTypeSignInMail = 193,		//签到礼包邮件
	EMailTypeServerArenaOffSeasonRewards = 194,		//跨服竞技场人数不足休赛通知和补偿
	EMailTypeServerArenaRankRewards = 195,		//跨服竞技场排行邮件
	EMailTypeServerArenaDemotion = 196,		//跨服竞技场降级邮件
	EMailTypeServerArenaRise = 197,		//跨服竞技场晋级邮件
	EMailTypeServerArenaJoin = 198,		//跨服竞技场参与邮件
	EMailTypeServerArenaNotJoin = 199,		//跨服竞技场未参与邮件
	EMailTypeServerQualifying = 200,		//跨服排位赛
	EMailTypeQqXyxRedPacket = 201,		//qq小游戏新年红包邮件
	EMailTypeRechargeGift = 202,		//外部购买礼包邮件
	EMailTypePersonalMessageRecord = 203,		//记录玩家私聊，发送人邮件流水
	EMailTypeValentineSendFlowers = 204,		//送花排行榜，所有参与送花玩家奖励邮件
	EMailTypeBindPhone = 205,		//绑定手机通知邮件
	EMailTypeQuestionnaire = 206,		//问卷调查奖励邮件
	EMailTypeAutoMergeAttachs = 207,		//自动合并超过数量上限的邮件附件，重新生成一个新的邮件发送给玩家
	EMailTypeFriendPet = 208,		//好友仆从
	EMailTypeFriendPetCompensate = 209,		//好友仆从补偿邮件
	EMailTypeFriendPetAutoMerge = 210,		//由超过上限后的"好友仆从"邮件合并成的新邮件
	EMailTypeGuildCultivateRank = 211,		//劳动节蝶屋种树邮件
	EMailTypeSendCake = 212,		//全服蛋糕活动邮件
	EMailTypeMergeServerJarPlayer = 213,		//合服活动玩家排名邮件
	EMailTypeMergeServerJarGuild = 214,		//合服活动蝶屋排名邮件
	EMailTypeGuildFortressEliminate = 215,		//蝶屋堡垒战未入围邮件
	EMailTypeGuildFortressRankReward = 216,		//蝶屋堡垒战排名邮件
	EMailTypeGuildFortressMatched = 217,		//蝶屋堡垒战入围邮件
	EMailTypeGuildFortressRankRewardPersonal = 218,		//蝶屋堡垒战个人排名邮件
	EMailTypeSweetAndSaltyReward = 219,		//甜咸大战结束参与过玩家奖励
	EMailTypeProfBossDayRank = 220,		//职业boss日排行
	EMailTypeProfBossWeekRank = 221,		//职业boss周排行
	EMailTypeActivityDaySpecial = 222,		//活动每日特惠充值奖励未领取补发
	EMailTypeEliminationBetWin = 223,		//巅峰赛竞猜胜利
	EMailTypeEliminationBetLose = 224,		//巅峰赛竞猜失败
	EMailTypeEliminationBetSettlement = 225,		//巅峰赛竞猜结算
	EMailTypeAbattoirRank = 226,		//角斗场排行奖励
	EMailTypeEliminationRank = 227,		//巅峰赛最终排名奖励
	EMailTypeTitleExpiredNotice = 228,		//称号过期提示
	EMailTypeTitleExpiredFrame = 229,		//称号过期提示
	EMailTypeGuildFortressMonthEliminate = 230,		//蝶屋堡垒战月赛未入围邮件
	EMailTypeGuildFortressMonthMatched = 231,		//蝶屋堡垒战月赛入围邮件
	EMailTypeGuildFortressMonthRankReward = 232,		//蝶屋堡垒战月赛排名邮件
	EMailTypeGuildFortressMonthRankRewardPersonal = 233,		//蝶屋堡垒战月赛个人排名邮件
	EMailTypeFirstRechargeFrame = 234,		//首次充值头像框
	EMailTypeVIPTitle = 235,		//vip称号重新发放
	EMailTypeRecruit7DayTitle = 236,		//限时招募排行称号重新发放
	EMailTypeColour7DayTitle = 237,		//限时宝箱排行称号重新发放
	EMailTypeRechargeTitleAndFrame = 238,		//充值到一定程度发放头像框和称号
	EMailTypeSevenDaySupplement = 239,		//7天活动补发头像框称号
	EMailTypeFourteenDaySupplement = 240,		//14天活动补发头像框称号
	EMailTypeGuildFortressWarZoneUnopened = 241,		//蝶屋堡垒战周赛战区人数不足无法开启邮件
	EMailTypeRecruit7Day = 500,		//限时招募排行奖励邮件
	EMailTypeColour7Day = 501,		//限时宝箱排行奖励邮件
	EMailTypeHangUpComeptition = 515,		//挂机竞速排行奖励
	EMailTypeHangUpComeptitionAchievement = 516,		//挂机竞速成就奖励补发
}



export class MailInfo_Mail_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 key = 2;
	key?:number;

	//optional string content = 3;
	content?:string;

	//optional int64 sendTime = 4;
	sendTime?:number;

	//optional int64 expireTime = 5;
	expireTime?:number;

	//optional int64 status = 6;
	status?:number;

	//optional string attachs = 7;
	attachs?:string;

	//optional string propertys = 8;
	propertys?:string;

	//optional string theme = 9;
	theme?:string;

	// 邮件额外信息
	ext?:string;
}

export class GetMailList_Mail_C2S implements IC2S {
	//optional int32 index = 1;
	index?:number;

	//optional int32 count = 2;
	count?:number;
}

export class GetMailListR_Mail_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated MailInfo mailList = 2;
	mailList:List<MailInfo_Mail_S2C>;

	//optional int32 remain = 3;
	remain?:number;
}

export class ReadMail_Mail_C2S implements IC2S {
	//uuid为空表示对普通邮件一键领取, FriendPet表示对好友仆从邮件一键领取
	uuid?:string;
}

export class ReadMailR_Mail_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated MailInfo mailList = 2;
	mailList:List<MailInfo_Mail_S2C>;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class DelMail_Mail_C2S implements IC2S {
	//uuid为空表示对普通邮件一键删除, FriendPet表示对好友仆从邮件一键删除
	uuid?:string;
}

export class DelMailR_Mail_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated string delList = 2;
	delList:List<string>;
}

export class NewMailP_Mail_S2C implements IS2C {
	//optional MailInfo newMail = 1;
	newMail?:MailInfo_Mail_S2C;
}

export class AutoDelMailP_Mail_S2C implements IS2C {
	//repeated string delList = 1;
	delList:List<string>;
}

export class AddPersonalMail_Mail_C2S implements IC2S {
	// 发往
	playerId?:number;

	//optional string content = 2;
	content?:string;
}

export class AddPersonalMailR_Mail_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class AutoModMailP_Mail_S2C implements IS2C {
	//repeated MailInfo modList = 1;
	modList:List<MailInfo_Mail_S2C>;
}

export class GetMailBlackList_Mail_C2S implements IC2S {
}

export class GetMailBlackListR_Mail_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated uint64 blackList = 2;
	blackList:List<number>;
}

export class JoinMailBlackList_Mail_C2S implements IC2S {
	//optional uint64 blackId = 1;
	blackId?:number;
}

export class JoinMailBlackListR_Mail_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated uint64 blackList = 2;
	blackList:List<number>;
}

export class TickOutMailBlackList_Mail_C2S implements IC2S {
	//optional uint64 blackId = 1;
	blackId?:number;
}

export class TickOutMailBlackListR_Mail_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated uint64 blackList = 2;
	blackList:List<number>;
}