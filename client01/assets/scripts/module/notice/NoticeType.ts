/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-10-26 11:54:26
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2024-03-14 15:37:17
 */

import { ACTIVITY_ENTRANCE } from "../../core/constant/ClientEnum";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";

@RefClass
export class NoticeType {
	private static __id__ = 0;
	private static _store: Dictionary<number, string> = new Dictionary<number, string>();
	public static getId(name: string) {
		let id = ++NoticeType.__id__;
		this._store.add(id, name);
		return id;
	}
	public static getName(id: number): string {
		return this._store[id];
	}

	// 英雄相关
	public static Hero_Upgrade_And_Upsection_Formation = NoticeType.getId("Hero_Upgrade_And_Upsection_Formation"); // 上阵英雄升级和进阶
	public static Hero_Formation_Right_Top = NoticeType.getId("Hero_Upstar_Formation"); // 上阵英雄右上角红点
	public static Hero_Upstar = NoticeType.getId("Hero_Upstar"); // 英雄升星
	public static Hero_Put_On = NoticeType.getId("Hero_Put_On"); // 英雄上阵
	public static Hero_Bag_Entrance = NoticeType.getId("Hero_Bag_Entrance"); // 英雄背包入口
	public static Hero_Chip_Compound = NoticeType.getId("Hero_Chip_Compound"); // 英雄碎片合成



	// 主公相关
	public static Summoner_Upgrade_And_Upsection = NoticeType.getId("Summoner_Upgrade_And_Upsection"); // 主公升级和进阶
	public static Summoner_Right_Top = NoticeType.getId("Hero_Upstar_Formation"); // 主公右上角红点
	public static Summoner_Destiny_Active = NoticeType.getId("Hero_Upstar_Formation"); // 主公天命激活
	public static Summoner_Skin = NoticeType.getId("Summoner_Skin"); // 皮肤可激活
	public static Summoner_Tittle = NoticeType.getId("Summoner_Tittle"); // 称号可激活


	//图鉴
	public static Handbook_Hero_Reward = NoticeType.getId("Handbook_Hero_Reward");

	// 任务相关
	public static Task_Main = NoticeType.getId("Task_Main"); // 任务
	public static Task_Daily = NoticeType.getId("Task_Daily"); // 日常任务
	public static Task_SecondAchievemen = NoticeType.getId("Task_SecondAchievemen"); // 成就任务
	public static Task_Weekly = NoticeType.getId("Task_Weekly"); // 周常任务

	// 装备相关
	public static Equip_Main = NoticeType.getId("Equip_Main"); // 装备升级和进阶、是否有可以穿戴风物志


	public static Limit_Activities = NoticeType.getId("Limit_Activities"); // 限时活动入口红点
	public static Entrance_Arrow = NoticeType.getId("Entrance_Arrow"); // 挂机界面那个箭头的红点
	public static Entrance_Arrow_Left = NoticeType.getId("Entrance_Arrow_Left"); // 挂机界面那个箭头的红点
	public static Act5_Entrance = NoticeType.getId("Act5_Entrance"); // 挂机界面入口的红点

	//商店
	public static SHOP_ShopTypeRefresh = NoticeType.getId("SHOP_ShopTypeRefresh"); //商店


	//荣耀令入口
	public static Act_Honor_Entrance = NoticeType.getId("Act_Honor_Entrance");

	// 冒险相关
	public static Adventure_Chapter_Pass_Reward = NoticeType.getId("Adventure_Chapter_Pass_Reward"); // 是否有章节通关奖励

	// 排位赛相关
	public static World_King = NoticeType.getId("World_King");
	public static World_King_Level_Reward = NoticeType.getId("World_King_Level_Reward");
	public static World_King_Level_Reward_Tab = NoticeType.getId("World_King_Level_Reward_Tab");

	// 竞技场
	public static PVP_Play = NoticeType.getId("PVP_Play");

	// pve玩法 副本玩法
	public static PVE_Play = NoticeType.getId("PVE_Play");

	//好友
	public static Friend = NoticeType.getId("Friend");
	public static Friend_Request = NoticeType.getId("Friend_Request");
	public static Friend_Gift = NoticeType.getId("Friend_Gift");
	public static Friend_Can = NoticeType.getId("Friend_Can");
	public static Friend_Record = NoticeType.getId("Friend_Record");

	public static Fashion = NoticeType.getId("Fashion");
	public static Fashion_Role = NoticeType.getId("Fashion_Role");
	public static Fashion_Hero = NoticeType.getId("Fashion_Hero");
	public static Fashion_Activate = NoticeType.getId("Fashion_Activate");
	public static Fashion_Upgrade = NoticeType.getId("Fashion_Upgrade");
	public static Fashion_Upstar = NoticeType.getId("Fashion_Upstar");
	public static Fashion_HandBook = NoticeType.getId("Fashion_HandBook");
	public static Fashion_Gift = NoticeType.getId("Fashion_Gift");

	public static RoleSkill = NoticeType.getId("RoleSkill");
	public static RoleSkill_Upgrade = NoticeType.getId("RoleSkill_Upgrade");



	// 试炼之地
	public static RaceTower = NoticeType.getId("RaceTower");

	// 下城挑战相关
	public static Downtown = NoticeType.getId("Downtown"); // 下城挑战

	// 魂塔相关
	public static CrystalTower = NoticeType.getId("CrystalTower"); // 魂塔

	// 底部按钮栏
	public static AdvtureMenu = NoticeType.getId("AdvtureMenu"); // 底部按钮-战斗
	public static CampaignMenu = NoticeType.getId("CampaignMenu"); // 底部按钮-征战
	public static CrystalMenu = NoticeType.getId("CrystalMenu"); // 底部按钮-魂火
	public static EquipmentMenu = NoticeType.getId("EquipmentMenu"); // 底部按钮-装备
	public static GuildMenu = NoticeType.getId("GuildMenu"); // 底部按钮-蝶屋
	public static HeroMenu = NoticeType.getId("HeroMenu"); // 底部按钮-英雄
	public static LivingRoomMenu = NoticeType.getId("LivingRoomMenu"); // 底部按钮-客厅

	// 狗头竞技场相关
	public static seasonArena = NoticeType.getId("seasonArena"); // 狗头竞技场

	//招募红点
	public static GashaponAndTormaker = NoticeType.getId("gashaponAndTormaker"); // 招募风物志新入口
	public static gashapon = NoticeType.getId("gashapon"); // 招募入口
	public static gashapon1 = NoticeType.getId("gashapon1"); // 招募一次
	public static gashapon10 = NoticeType.getId("gashapon10"); // 招募10次

	//背包红点
	public static bagEntryRedpoint = NoticeType.getId("bagEntryRedpoint"); // 背包入口
	public static bagItemRedpoint = NoticeType.getId("bagItemRedpoint"); // 背包道具
	public static bagToyRedpoint = NoticeType.getId("bagItemRedpoint"); // 背包风物志


	//图鉴红点
	public static handBookEntryRedpoint = NoticeType.getId("handBookEntryRedpoint"); // 图鉴入口
	public static handBookRewardRedpoint = NoticeType.getId("handBookSkin"); // 图鉴积分奖励
	public static handBookHero = NoticeType.getId("handBookHero"); // 图鉴英雄
	public static handBookArtifact = NoticeType.getId("handBookArtifact"); // 图鉴风物志入口
	public static handBookSkin = NoticeType.getId("handBookSkin"); // 图鉴皮肤入口
	public static handBookSkin_Summoner = NoticeType.getId("handBookSkin_Summoner"); // 图鉴皮肤主角入口
	public static handBookSkin_Hero = NoticeType.getId("handBookSkin_Hero"); // 图鉴皮肤英雄入口

	public static handBookMagic = NoticeType.getId("handBookMagic"); // 图鉴武器入口



	// 世界boss相关
	public static trailBoss = NoticeType.getId("trailBoss"); // 世界boss

	// 跨服世界boss
	public static ServerBoss = NoticeType.getId("ServerBoss"); // 跨服世界boss

	//风物志机红点
	public static toyMakerCommonRedpoint = NoticeType.getId("toyMakerCommonRedpoint"); // 普通抓取
	public static toyMakerSeniorRedpoint = NoticeType.getId("toyMakerSeniorRedpoint"); // 高级抓取
	public static toyMakerGradeRewardRedpoint = NoticeType.getId("toyMakerGradeRewardRedpoint"); // 积分奖励
	public static toyMakerGradeRewardRedpoint_new = NoticeType.getId("toyMakerGradeRewardRedpoint_new"); // 高级积分奖励


	//主线红点
	public static Hangup = NoticeType.getId("Hangup"); // 挂机
	public static HangupAchievementRewards = NoticeType.getId("HangupAchievementRewards"); // 成就奖励
	public static HangupLeftBottomBtn = NoticeType.getId("HangupLeftBottomBtn"); // 左下角按钮

	// 邮件相关
	public static MailMain = NoticeType.getId("MailMain"); // 邮件

	// 蝶屋
	public static GuildMain = NoticeType.getId("GuildMain"); // 蝶屋
	public static GuildManager = NoticeType.getId("GuildManager"); // 蝶屋管理
	public static GuildSignIn = NoticeType.getId("GuildSignIn"); // 蝶屋签到
	public static GuildApply = NoticeType.getId("GuildApply"); // 蝶屋申请
	public static GuildBoss = NoticeType.getId("GuildBoss"); // 蝶屋BOSS
	public static GuildSkill = NoticeType.getId("GuildSkill"); // 蝶屋技能
	public static GuildWarriorSkill = NoticeType.getId("GuildWarriorSkill"); // 蝶屋战士技能
	public static GuildEnchanterSkill = NoticeType.getId("GuildEnchanterSkill"); // 蝶屋坦克技能
	public static GuildAssassinatorSkill = NoticeType.getId("GuildAssassinatorSkill"); // 蝶屋刺客技能
	public static GuildPastorSkill = NoticeType.getId("GuildPastorSkill"); // 蝶屋法师技能
	public static GuildAssistorSkill = NoticeType.getId("GuildAssistorSkill"); // 蝶屋辅助技能
	public static GuildShooterSkill = NoticeType.getId("GuildShooterSkill"); // 蝶屋射手技能
	public static GuildWar = NoticeType.getId("GuildWar"); // 蝶屋战争
	public static GuildWarEntrance = NoticeType.getId("GuildWar"); // 蝶屋战争入口
	public static GuildWarApply = NoticeType.getId("GuildWarApply"); // 蝶屋战争报名
	public static GuildJuniorTab = NoticeType.getId("GuildJuniorTab"); // 初级公会技能tab
	public static GuildSuperiorTab = NoticeType.getId("GuildSuperiorTab"); // 高级公会技能tab
	public static GuildIconCreationTab = NoticeType.getId("GuildIconCreationTab"); // 创建公会界面旗帜背景tab
	public static GuildAvatarCreationTab = NoticeType.getId("GuildAvatarCreationTab"); // 创建公会界面旗帜图标tab
	public static GuildRedEnvelope = NoticeType.getId("GuildRedEnvelope"); // 蝶屋红包

	public static GuildTransformEntrance = NoticeType.getId("GuildTransform"); // 蝶屋基因改造入口
	public static EnergyTransform = NoticeType.getId("EnergyTransform"); // 聚能改造
	public static MagicalTransform = NoticeType.getId("MagicalTransform"); // 武器改造
	public static IsOneMagicalCanTransform = NoticeType.getId("IsOneMagicalCanTransform"); // 是否有武器可以改造
	public static MagicalTransformMainViewArrow = NoticeType.getId("MagicalTransformMainViewArrow"); // 武器改造主界面箭头
	public static MagicalTransformSelectViewTab = NoticeType.getId("MagicalTransformSelectViewTab"); // 武器改造选择界面页签
	public static ToyTransform = NoticeType.getId("ToyTransform"); // 风物志改造
	public static HeroTransform = NoticeType.getId("HeroTransform"); // 队员特训
	public static HeroTransformTalent = NoticeType.getId("HeroTransformTalent"); // 英雄改造天赋红点

	// 爬塔相关
	public static Champion = NoticeType.getId("Champion"); // 爬塔
	public static ChampionChallengeTimes = NoticeType.getId("ChampionChallengeTimes"); // 爬塔次数

	// 日常副本
	public static DailyFortress = NoticeType.getId("DailyFortress");

	// 仆从相关
	public static FriendPet = NoticeType.getId("FriendPet"); // 仆从模块
	public static FriendPetArrest = NoticeType.getId("FriendPetArrest"); // 仆从可逮捕
	public static FriendPetGrab = NoticeType.getId("FriendPetGrab"); // 仆从被强夺
	public static FriendPetWorkReward = NoticeType.getId("FriendPetWorkReward"); // 仆从可领取奖励
	public static FriendPetBroadcastReward = NoticeType.getId("FriendPetBroadcastReward"); // 仆从广播记录点赞
	public static FriendPetNewMail = NoticeType.getId("FriendPetNewMail"); // 仆从新邮件

	// 无限列车相关
	public static Canyon = NoticeType.getId("Canyon"); // 无限列车入口

	//入口红点这个得写死 不然mainui初始化还没走到makeCommonActivityType（不要直接用这个拿）
	private static ACTIVITY_ERANCE = [NoticeType.getId("ACTIVITY_ERANCE"),];
	//创建并且获取入口红点，
	public static makeActivityEntranceType(code: number) {
		if (!NoticeType.ACTIVITY_ERANCE[code]) {
			NoticeType.ACTIVITY_ERANCE[code] = NoticeType.getId("ACTIVITY_ERANCE_" + code);
		}
		return NoticeType.ACTIVITY_ERANCE[code];
	}


	public static ALL_ACTIVITY = [NoticeType.getId("ALL_ACTIVITY")];
	public static makeActivityType(code: number) {
		if (!NoticeType.ALL_ACTIVITY[code]) {
			NoticeType.ALL_ACTIVITY[code] = NoticeType.getId("ALL_ACTIVITY_" + code);
		}
		return NoticeType.ALL_ACTIVITY[code];
	}
	public static ACT_MIDAUTUMN_ENTRANCE = NoticeType.getId("ACT_MIDAUTUMN_ENTRANCE"); // 中秋入口
	public static ACT_LANTERN_ENTRANCE = NoticeType.getId("ACT_LANTERN_ENTRANCE"); // 中秋入口
	public static DRAGONFESTIVAL = NoticeType.getId("DRAGONFESTIVAL"); // 端午节入口
	public static RESETENTRANCE = NoticeType.getId("RESETENTRANCE"); // 端午节重置入口


	public static ACT_340 = NoticeType.getId("ACT_340"); // 340本身红点 入口那融合了多个活动。。。
	public static ACT_362 = NoticeType.getId("ACT_362"); // 362本身红点 入口那融合了多个活动


	// public static MIDAUTUMN_STORE = NoticeType.getId('MIDAUTUMN_STORE') //中秋商店


	public static ACT_122_REDPOINT = NoticeType.getId('MIDAUTUMN_STORE') //122红点
	public static ACT_1122_REDPOINT = NoticeType.getId('ACT_1122_REDPOINT') //1122红点
	public static ACT_344_REDPOINT = NoticeType.getId('ACT_344_REDPOINT') // 344红点
	public static ACT_249_REDPOINT = NoticeType.getId('ACT_249_REDPOINT') // 249红点
	public static ACT_TEAMHANGUP = NoticeType.getId('ACT_TEAMHANGUP') // 组队挂机活动红点


	public static COMMUNITY_WELFARE_ENTRANCE = NoticeType.getId("COMMUNITY_WELFARE_ENTRANCE"); // 福利入口
	public static COMMUNITY_WELFARE_SIGN = NoticeType.getId("COMMUNITY_WELFARE_SIGN"); // 福利签到
	public static COMMUNITY_WELFARE_TASK = NoticeType.getId("COMMUNITY_WELFARE_TASK"); // 福利任务
	public static COMMUNITY_GameClub4399 = NoticeType.getId("COMMUNITY_GameClub4399"); // 4399专属

	public static COMMUNITY_KeFu = NoticeType.getId("COMMUNITY_KeFu"); // 草花客服红点
	public static COMMUNITY_CaoHuaEntrance = NoticeType.getId("COMMUNITY_CaoHuaEntrance"); // 草花独立游戏圈入口



	public static LIVE_STEAM_ENTRANCE = NoticeType.getId("LIVE_STEAM_ENTRANCE"); // 直播入口
	public static LIVE_STEAM_ONCE = NoticeType.getId("LIVE_STEAM_TODAY"); // 直播有的话来一次

	// 跨服竞技场相关
	public static ArenaMain = NoticeType.getId("ArenaMain"); // 竞技场主入口
	public static ServerArena = NoticeType.getId("ServerArena"); // 跨服竞技场


	public static HANGUP_PLAYER = NoticeType.getId("HANGUP_PLAYER"); // 挂机玩家信息入口
	public static PLAYER_AVATAR = NoticeType.getId("PLAYER_AVATAR"); // 有可用新头像
	public static PLAYER_AVATAR_HERO = NoticeType.getId("PLAYER_AVATAR_HERO"); // 有可用新头像
	public static PLAYER_AVATAR_HEROSKIN = NoticeType.getId("PLAYER_AVATAR_HEROSKIN"); // 有可用新头像
	public static PLAYER_AVATAR_SUMMONERSKIN = NoticeType.getId("PLAYER_AVATAR_SUMMONERSKIN"); // 有可用新头像

	// 排位赛
	public static Qualifying = NoticeType.getId("ArenaMain"); // 排位赛模块
	public static QualifyingRewardEntrance = NoticeType.getId("QualifyingRewardEntrance"); // 排位赛主界面奖励入口
	public static QualifyingDailyChallengeReward = NoticeType.getId("QualifyingDailyChallengeReward"); // 排位赛每日挑战奖励
	public static QualifyingHLevelReward = NoticeType.getId("QualifyingHLevelReward"); // 排位赛段位奖励
	public static QualifyingChallengeTimes = NoticeType.getId("QualifyingChallengeTimes"); // 排位赛挑战次数
	public static QualifyingHangUpRewardReward = NoticeType.getId("QualifyingHangUpRewardReward"); // 排位赛挂机奖励
	public static QualifyingAddRed = NoticeType.getId("QualifyingAddRed"); // 排位赛点赞



	//扫雷
	public static AbyssMaze = NoticeType.getId("AbyssMaze"); // 扫雷模块

	//钓鱼
	public static Fishing_Entrance = NoticeType.getId("Fishing_Entrance");
	public static FishingRodTask = NoticeType.getId("FishingRodTask");
	public static FishingHookTask = NoticeType.getId("FishingHookTask");
	public static FishingLineTask = NoticeType.getId("FishingLineTask");
	public static FishingFloatTask = NoticeType.getId("FishingFloatTask");
	public static FishingDailyTask = NoticeType.getId("FishingDailyTask");
	public static FishingBoxProgressUpgrade1 = NoticeType.getId("FishingBoxProgressUpgrade1");
	public static FishingBoxProgressUpgrade2 = NoticeType.getId("FishingBoxProgressUpgrade2");
	public static FishingNewGround = NoticeType.getId("FishingNewGround");
	public static FishingLevelUpgrade = NoticeType.getId("FishingLevelUpgrade");
	public static FishingHandBookEntrance = NoticeType.getId("FishingHandBookEntrance");
	public static FishingHandBookEntranceNew = NoticeType.getId("FishingHandBookEntranceNew");
	public static FishingNewBait = NoticeType.getId("FishingNewBait");
	public static FishingPowerFull = NoticeType.getId("FishingPowerFull");
	public static FishingHasFish = NoticeType.getId("FishingHasFish");
	public static FishingNewBoxFish = NoticeType.getId("FishingNewBoxFish");

	// 置物坊
	public static FishTankEntrance = NoticeType.getId("FishTankEntrance");
	public static FishTankType1 = NoticeType.getId("FishTankType1");
	public static FishTankType2 = NoticeType.getId("FishTankType2");
	public static FishTankType3 = NoticeType.getId("FishTankType3");
	public static FishTankType4 = NoticeType.getId("FishTankType4");


	//渠道杂七杂八的红点
	public static TouTiaoCollect = NoticeType.getId("TouTiaoCollect"); //头条关注
	public static BindPhone1 = NoticeType.getId("BindPhone1"); //手机绑定（玩家信息界面


	public static GameHallEntrance = NoticeType.getId("GameHallEntrance");//游戏厅入口红点

	/**小游戏红点 */
	public static MINIGAME = [NoticeType.getId("MINIGAME")];
	public static makeMiniGameType(code: number) {
		if (!NoticeType.MINIGAME[code]) {
			NoticeType.MINIGAME[code] = NoticeType.getId("MINIGAME" + code);
		}
		return NoticeType.MINIGAME[code];
	}

	public static KefuInHangup = NoticeType.getId("KefuInHangup"); // 挂机的客服按钮


	public static TeamBoss = NoticeType.getId("TeamBoss");//组队boss
	public static TeamBossReward = NoticeType.getId("TeamReachStandard");//组队BOSS奖励
	public static TeamHangUp = NoticeType.getId("TeamHangUp");//组队挂机
	public static TeamReachStandard = NoticeType.getId("TeamReachStandard");//组队达标

	// 蝶屋堡垒战红点
	public static GuildFortress = NoticeType.getId("GuildFortress"); // 蝶屋堡垒战模块
	public static GuildFortressRegister = NoticeType.getId("GuildFortressRegister"); // 蝶屋堡垒战报名
	public static GuildFortressFormation = NoticeType.getId("GuildFortressFormation"); // 蝶屋堡垒战布阵


	public static ACT_407_ENTRANCE = NoticeType.getId('ACT_407_ENTRANCE') // 407入口红点
	public static ACT_1407_ENTRANCE = NoticeType.getId('ACT_1407_ENTRANCE') // 1407入口红点


	// 护身符合成
	public static RuneCombine = NoticeType.getId("RuneCombine"); // 护身符合成模块

	// 试炼boss
	public static ProfBoss = NoticeType.getId("ProfBoss"); // 试炼boss

	// 职业塔相关
	public static TowerEntrance = NoticeType.getId("TowerEntrance"); // 所有塔入口
	public static ProfTower1 = NoticeType.getId("ProfTower1"); // 职业塔1
	public static ProfTower1ChallengeTimes = NoticeType.getId("ProfTower1ChallengeTimes"); // 职业塔1挑战次数
	public static ProfTower1ReceiveReward = NoticeType.getId("ProfTower1ReceiveReward"); // 职业塔1领取奖励
	public static ProfTower2 = NoticeType.getId("ProfTower2"); // 职业塔2
	public static ProfTower2ChallengeTimes = NoticeType.getId("ProfTower2ChallengeTimes"); // 职业塔2挑战次数
	public static ProfTower2ReceiveReward = NoticeType.getId("ProfTower2ReceiveReward"); // 职业塔1领取奖励
	public static ProfTower3 = NoticeType.getId("ProfTower3"); // 职业塔3
	public static ProfTower3ChallengeTimes = NoticeType.getId("ProfTower3ChallengeTimes"); // 职业塔3挑战次数
	public static ProfTower3ReceiveReward = NoticeType.getId("ProfTower3ReceiveReward"); // 职业塔1领取奖励


	public static PVPHisAddRed = NoticeType.getId("PVPHisAddRed"); // 武神点赞红点
	public static PVPGuessRed = NoticeType.getId("PVPGuessRed"); // 武神竞猜红点
	public static PVPEntranceRed = NoticeType.getId("PVPGuessRed"); // 武神入口红点

	// 角斗场
	public static Abattoir = NoticeType.getId("Abattoir"); // 角斗场模块

	public static PlayerFrame = NoticeType.getId("PlayerFrame"); // 玩家头像框



	public static Tournament = NoticeType.getId("Tournament"); // 锦标赛入口
	public static TournamentEntrance = NoticeType.getId("TournamentEntrance"); // 锦标赛报名
	public static TournamentInsprie = NoticeType.getId("TournamentInsprie"); // 鼓舞
	public static TournamentReward = NoticeType.getId("TournamentReward"); // 奖励


	//宠物
	// public static HorseEntrance = NoticeType.getId("HorseEntrance"); // 宠物入口
	// public static HorseUpLevelRed = NoticeType.getId("HorseUpLevelRed"); // 宠物升级
	// public static HorseUpStartRed = NoticeType.getId("HorseUpStartRed"); // 宠物升星
	public static HorseActRed = NoticeType.getId("HorseActRed"); // 宠物激活


	//新爬塔
	public static EndlessTowerAchievement = NoticeType.getId("EndlessTowerAchievement"); // 新爬塔成就
	public static EndlessTowerEntrance = NoticeType.getId("EndlessTowerEntrance"); // 新爬塔入口
	public static EndlessTowerDayRew = NoticeType.getId("EndlessTowerDayRew"); // 新爬塔每日奖励


	// 聊天
	public static ChatHangupView = NoticeType.getId("ChatHangupView"); // 挂机主界面聊天小窗口
	public static ChatSamserverChannel = NoticeType.getId("ChatSamserverChannel"); // 同服聊天
	public static ChatGuildChannel = NoticeType.getId("ChatGuildChannel"); // 公会聊天
	public static ChatZoneChannel = NoticeType.getId("ChatZoneChannel"); // 跨服


	public static EightDEntrance = NoticeType.getId("EightDEntrance"); // 地心历险入口红点

	//招财猫红点
	public static ActViewZCM = NoticeType.getId("LuckyCat");

}

