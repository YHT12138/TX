// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export class SReward_GameDef_S2C implements IS2C {
	//optional int64 type = 1;
	type?:number;

	//optional int64 code = 2;
	code?:number;

	//optional int64 num = 3;
	num?:number;

	// 过期时间
	expiredDt?:number;

	// 获取该道具时玩家等级
	playerLevel?:number;
}

export class SCost_GameDef_S2C implements IS2C {
	//optional int64 type = 1;
	type?:number;

	//optional int64 code = 2;
	code?:number;

	//optional int64 num = 3;
	num?:number;

	// 过期时间
	expiredDt?:number;

	//optional int64 playerLevel = 5;
	playerLevel?:number;
}

export class SClientReward_GameDef_S2C implements IS2C {
	//repeated SReward money              = 1;
	money:List<SReward_GameDef_S2C>;

	//repeated SReward exp                = 2;
	exp:List<SReward_GameDef_S2C>;

	//repeated SReward items              = 3;
	items:List<SReward_GameDef_S2C>;

	// 英雄
	heros:List<Hero_GameDef_S2C>;

	// 护身符
	runes:List<Rune_GameDef_S2C>;

	// 装备
	equips:List<Equip_GameDef_S2C>;

	// 风物志
	heroArtifacts:List<HeroArtifact_GameDef_S2C>;

	// 武器
	magicals:List<Magical_GameDef_S2C>;

	// 主角皮肤
	summonerDermas:List<SummonerDerma_GameDef_S2C>;

	// 英雄皮肤
	heroDermas:List<HeroDerma_GameDef_S2C>;

	// 鱼
	fishes:List<Fish_GameDef_S2C>;

	// 主角称号
	summonerTitles:List<SummonerTitle_GameDef_S2C>;

	// 主角头像框
	frames:List<Frame_GameDef_S2C>;

	// 宠物
	vehicles:List<Vehicle_GameDef_S2C>;

	// 魂玉
	soulJade:List<SoulJade_GameDef_S2C>;

	// // 光环
	// halos:List<Halo_GameDef_S2C>;
}

export class SClientRewardPreview_GameDef_S2C implements IS2C {
	//repeated SReward rewards = 1;
	rewards:List<SReward_GameDef_S2C>;
}

export class HeroCostInfo_GameDef_S2C implements IS2C {
	//optional string heroUuid = 1;
	heroUuid?:string;

	//optional uint32 num = 2;
	num?:number;
}

export class HeroEquipCostInfo_GameDef_S2C implements IS2C {
	//optional string equipUuid = 1;
	equipUuid?:string;

	//optional uint32 num = 2;
	num?:number;
}

export class TreasureCostInfo_GameDef_S2C implements IS2C {
	//optional string treasureUuid = 1;
	treasureUuid?:string;

	//optional uint32 num = 2;
	num?:number;
}

export class UuidCostInfo_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 num = 2;
	num?:number;
}

export class SClientCost_GameDef_S2C implements IS2C {
	//repeated SCost money                = 1;
	money:List<SCost_GameDef_S2C>;

	//repeated SCost exp                  = 2;
	exp:List<SCost_GameDef_S2C>;

	//repeated SCost items                = 3;
	items:List<SCost_GameDef_S2C>;

	// 英雄
	heroUuids:List<string>;

	// 护身符
	runes:List<UuidCostInfo_GameDef_S2C>;

	// 神兵
	equips:List<string>;

	// 圣物
	heroArtifacts:List<UuidCostInfo_GameDef_S2C>;

	// 武器
	magicals:List<Magical_GameDef_S2C>;

	// 主角皮肤
	summonerDermas:List<SummonerDerma_GameDef_S2C>;

	// 英雄皮肤
	heroDermas:List<HeroDerma_GameDef_S2C>;

	// 鱼
	fisheUuids:List<string>;

	// 魂玉
	soulJade:List<UuidCostInfo_GameDef_S2C>;
	// // 光环
	// halos:List<Halo_GameDef_S2C>;
}

export class PlayerMoney_GameDef_S2C implements IS2C {
	//repeated int64 money = 1;
	money:List<number>;

}

export class exploredInfo_GameDef_S2C implements IS2C {
	//据点id
	id?:number;

	//奖励产出起始时间
	beginRewardTime?:number;

	//战胜时间
	winTime?:number;

	//当前据点等级
	level?:number;

	//据点收益等级
	rLevel?:number;
}

export class BattleRecord_GameDef_S2C implements IS2C {
	//发起挑战玩家id
	challengerId?:number;

	//玩家id
	playerId?:number;

	//挑战时间
	battleDt?:number;

	//enum.EBattleResult
	result?:number;

	// optional uint32 pKey		 optional uint32 rKey		
	//战报uuid
	battleUuid?:string;

	attackBaseInfo?:BaseInfo_GameDef_S2C;

	// optional uint32 pKey		 optional uint32 rKey		 optional uint32 tPKey		 optional uint32 tRKey		 optional string keyStr		 optional string tKeyStr		
	// 攻方挑战前后关键信息
	attackKeyStr?:string;

	// optional uint32 pKey		 optional uint32 rKey		 optional uint32 tPKey		 optional uint32 tRKey		 optional string keyStr		 optional string tKeyStr		
	// 守方挑战前后关键信息
	defenceKeyStr?:string;

	// optional uint32 pKey		 optional uint32 rKey		 optional uint32 tPKey		 optional uint32 tRKey		 optional string keyStr		 optional string tKeyStr		
	//repeated SBasePet attackTeam = 9;
	attackTeam:List<SBasePet_GameDef_S2C>;

	// optional uint32 pKey		 optional uint32 rKey		 optional uint32 tPKey		 optional uint32 tRKey		 optional string keyStr		 optional string tKeyStr		
	//repeated SBasePet defenceTeam = 10;
	defenceTeam:List<SBasePet_GameDef_S2C>;

	defenceBaseInfo?:BaseInfo_GameDef_S2C;

	// optional uint32 pKey		 optional uint32 rKey		 optional uint32 tPKey		 optional uint32 tRKey		 optional string keyStr		 optional string tKeyStr		
	// 奖励
	rewards?:string;
}

export class SimpleHero_GameDef_S2C implements IS2C {
	// optional string uuid		
	//optional int32 code = 2;
	code?:number;

	// optional string uuid		
	//optional int32 level = 3;
	level?:number;

	// optional string uuid		
	//optional uint32 pos = 4;
	pos?:number;

	// optional string uuid		
	//optional uint32 starLevel = 5;
	starLevel?:number;

	// optional string uuid		 optional uint32 sectionLevel		
	//optional uint32 battlePos = 7;
	battlePos?:number;

	// optional string uuid		 optional uint32 sectionLevel		
	// 实体类型
	entityType?:number;

	// optional string uuid		 optional uint32 sectionLevel		
	//optional uint32 dermaCode = 9;
	dermaCode?:number;

	// optional string uuid		 optional uint32 sectionLevel		
	// 改造等级
	transformLevel?:number;
}

export class SimplePet_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional int32 code = 2;
	code?:number;

	//optional int32 level = 3;
	level?:number;

	//optional uint32 starLevel = 4;
	starLevel?:number;

	//optional uint64 fightCap = 5;
	fightCap?:number;

	//optional uint32 dermaCode = 6;
	dermaCode?:number;

	//optional uint32 pos = 7;
	pos?:number;

	//optional int32 exclusiveLevel = 8;
	exclusiveLevel?:number;
}

export class BattleMemberRecord_GameDef_S2C implements IS2C {
	//发起挑战玩家id
	challengerId?:number;

	//玩家id
	beChallengerId?:number;

	//挑战时间
	battleDt?:number;

	//enum.EBattleResult
	result?:number;

	//战报uuid
	battleUuid?:string;

	// 挑战玩家列表
	cHeroList:List<SimpleHero_GameDef_S2C>;

	// 被挑战玩家列表
	bHeroList:List<SimpleHero_GameDef_S2C>;
}

export class TeamBattleRecord_GameDef_S2C implements IS2C {
	// 发起挑战队伍id
	challengerTeamId?:number;

	// 队伍id
	teamId?:number;

	// 挑战时间
	battleDt?:number;

	// enum.EBattleResult
	result?:number;

	// optional uint32 pKey		 optional uint32 rKey		
	//战报uuid
	battleUuid?:string;

	// optional uint32 pKey		 optional uint32 rKey		
	// 队伍信息
	team?:Team_GameDef_S2C;

	// optional uint32 pKey		 optional uint32 rKey		
	//对手挑战前key
	tPKey?:number;

	// optional uint32 pKey		 optional uint32 rKey		
	//对手挑战后key
	tRKey?:number;

	// optional uint32 pKey		 optional uint32 rKey		
	//optional Team challengerTeam = 12;
	challengerTeam?:Team_GameDef_S2C;
}

export class HeroSkill_GameDef_S2C implements IS2C {
	// 技能code
	code?:number;
}

export class Hero_GameDef_S2C implements IS2C {
	//optional string uuid               = 1;
	uuid?:string;

	//optional int32 code                = 2;
	code?:number;

	//optional int32 level               = 3;
	level?:number;

	//optional uint64 exp                = 4;
	exp?:number;

	//map<uint32, uint64> attr           = 5;
	attr:Dictionary<number,number>;

	//optional uint32 pos                = 6;
	pos?:number;

	//optional uint32 starLevel          = 7;
	starLevel?:number;

	//repeated HeroSkill skillList       = 8;
	skillList:List<HeroSkill_GameDef_S2C>;

	// 段等级
	sectionLevel?:number;

	//optional uint64 fightCap           = 10;
	fightCap?:number;

	// 觉醒等级
	awakeLevel?:number;

	// 源uuid，用于多队伍
	originalUuid?:string;

	// 光环属性
	haloAttr:Dictionary<number,number>;

	// 皮肤code
	dermaCode?:number;

	// 是否锁住
	isLocked?:boolean;

	// 当前版本号(用于客户端判断是否需要拉取最新信息)
	version?:number;

	// 是否死亡(峡谷守护使用)
	isDead?:boolean;

	// 改造等级
	transformLevel?:number;

	// 改造buff
	transformBuffList:List<number>;

	// 置物坊等级
	fishTankLevel?:number;

	// 虚空英雄绑定的英雄
	boundHeroUuid?:string;

	//潜能培养等级
	fosterLevel?:number;

	//潜能培养属性
	fosterAttr:Dictionary<number,number>;

	//职业类型(虚空绑定会改变职业)
	profession?:number;
}

export class HeroArtifactBaptizeAttr_GameDef_S2C implements IS2C {
	//是否锁定孔位
	isLock?:boolean;

	// 属性Id
	attrCode?:number;

	// 属性数值
	attrValue?:number;
}

export class HeroArtifact_GameDef_S2C implements IS2C {
	//optional string uuid               = 1;
	uuid?:string;

	//optional uint32 code               = 2;
	code?:number;

	//optional uint32 level              = 3;
	level?:number;

	//optional uint64 exp                = 4;
	exp?:number;

	//optional uint32 sectionLevel       = 5;
	sectionLevel?:number;

	// 属性
	attr:Dictionary<number,number>;

	//optional string heroUuid           = 8;
	heroUuid?:string;

	//optional uint32 num                = 9;
	num?:number;

	// 战斗力
	fightCap?:number;

	// 源uuid，用于多队伍
	originalUuid?:string;

	// HeroSkill有必要时再修改名字
	skillList:List<HeroSkill_GameDef_S2C>;

	// 初始圣物
	isInit?:boolean;

	// 是否锁住
	isLocked?:boolean;

	// 风物志洗练次数
	totalBaptizeCount?:number;

	// 洗练属性 【孔位id：孔位属性】
	baptizeAttr:Dictionary<number,HeroArtifactBaptizeAttr_GameDef_S2C>;

	//是否需要洗练弹窗
	baptizePopup?:boolean;
}

export class SkillInfo_GameDef_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 pos = 2;
	pos?:number;
}

export class Pet_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional int32 code = 2;
	code?:number;

	//optional int32 level = 3;
	level?:number;

	//optional uint64 exp = 4;
	exp?:number;

	//optional string attr = 5;
	attr?:string;

	//optional uint32 pos = 6;
	pos?:number;

	//optional uint32 starLevel = 7;
	starLevel?:number;

	//repeated SkillInfo skillList = 8;
	skillList:List<SkillInfo_GameDef_S2C>;

	// 段等级
	sectionLevel?:number;

	//optional uint64 fightCap = 10;
	fightCap?:number;

	//战斗pos、换阵用此pos
	battlePos?:number;

	// 原始属性(只包含特殊的耐力、腕力、体力等)
	originalAttr?:string;

	//是否上锁
	isLock?:boolean;

	//觉醒等级
	defendLevel?:number;

	// 是否跟随状态
	isFollowed?:boolean;

	// 专属装备等级，未激活是为-1
	exclusiveLevel?:number;

	// 是否神坛集结出来的宠物
	isAltar?:boolean;

	// 判断是否能放入集结神坛(目前客户端用)
	isAltarInit?:boolean;

	// 皮肤code
	dermaCode?:number;

	// 上一个已经激活的天赋id
	talentId?:number;

	// 当前天赋已经激活的天赋点列表
	siteList:List<number>;

	// 是否是雇佣的宠物
	isHire?:boolean;

	// 精炼等级
	refineLevel?:number;

	// 是否天赋是羁绊出来的
	isTalentAltar?:boolean;
}

export class PetResonance_GameDef_S2C implements IS2C {
	//optional uint32 subType = 1;
	subType?:number;

	//optional uint32 order = 2;
	order?:number;
}

export class TreasureJewelAttrInfo_GameDef_S2C implements IS2C {
	//map<uint32, uint64> attr = 1;
	attr:Dictionary<number,number>;
}

export class Treasure_GameDef_S2C implements IS2C {
	//optional string uuid           = 1;
	uuid?:string;

	//optional uint32 code           = 2;
	code?:number;

	//optional int32 level           = 3;
	level?:number;

	//map<uint32, uint64> attr       = 4;
	attr:Dictionary<number,number>;

	//optional string heroUuid       = 5;
	heroUuid?:string;

	//optional uint32 num            = 6;
	num?:number;

	//optional uint64 fightCap       = 7;
	fightCap?:number;

	//map<uint32, TreasureJewelAttrInfo> jewelAttr = 8;
	jewelAttr:Dictionary<number,TreasureJewelAttrInfo_GameDef_S2C>;

	// 【type: level】
	jewelLevel:Dictionary<number,number>;
}

export class GuildBaseInfo_GameDef_S2C implements IS2C {
	// 公会id
	id?:number;

	// 公会名字
	name?:string;

	// 公会头像
	avatar?:string;

	// 公会战力
	fightCap?:number;

	// 公会等级
	level?:number;

	// 服务器id
	serverId?:number;

	// 服务器名称
	serverName?:string;

	// 成员数
	num?:number;

	// 公告
	notice?:string;

	// 会长id
	presidentId?:number;

	// 会长名字
	presidentName?:string;

	// 公会标志
	icon?:string;

	// 要求信息
	requireInfo?:GuildRequireInfo_GameDef_S2C;

	// 招募内容
	inviteContent?:string;

	// 原服务器id
	originalServerId?:number;
}

export class ModuleBaseInfo_GameDef_S2C implements IS2C {
	//optional uint32 moduleId = 1;
	moduleId?:number;

	//optional uint32 code = 2;
	code?:number;

	// 扩展数据
	extra?:string;
}

export class BaseInfo_GameDef_S2C implements IS2C {
	//optional int64 playerId = 1;
	playerId?:number;

	//optional string name = 2;
	name?:string;

	// 上次离线时间
	offlineTime?:number;

	//optional uint64 fightCap = 4;
	fightCap?:number;

	//optional string avatar = 5;
	avatar?:string;

	//optional string guild		
	//optional int64 level = 7;
	level?:number;

	//optional string guild		
	//optional int64 vipLevel = 8;
	vipLevel?:number;

	//optional string guild		
	// 服务器id
	serverId?:number;

	//optional string guild		
	// 服务器名称
	serverName?:string;

	//optional string guild		
	// 玩家所属公会相关信息
	guild?:GuildBaseInfo_GameDef_S2C;

	//optional string guild		
	// 头像框
	frame?:string;

	//optional string guild		
	// 玩家uuid 目前用于自走棋
	uuid?:string;

	//optional string guild		
	// 客户端透传过来的玩家信息
	ext?:string;

	//optional string guild		
	// 用户账号
	username?:string;

	//optional string guild		
	// 子渠道
	platform?:string;

	//optional string guild		
	// 原服务器id
	originalServerId?:number;

	//optional string guild		
	// 模块基础信息列表
	moduleBaseList:List<ModuleBaseInfo_GameDef_S2C>;

	//optional string guild		
	// 推图推到多少关
	riskLayer?:number;

	//optional string guild		
	//聊天框,防止协议报错
	chattingCode?:number;

	//optional string guild		
	//时装信息
	dermaCode?:number;

	//optional string guild		
	//称号信息
	titleCode?:number;
}

export class TeamMember_GameDef_S2C implements IS2C {
	//optional BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	// 组队副本目前当sectionId使用,组队积分当做个人积分使用
	key?:number;

	// 常驻组队副本需要看到队伍情况
	team:List<SBasePet_GameDef_S2C>;
}

export class Team_GameDef_S2C implements IS2C {
	// 队伍id
	id?:number;

	// 队伍名称
	name?:string;

	// 队长id
	leader?:number;

	// 成员数组
	members:List<TeamMember_GameDef_S2C>;

	// 队伍所在服务器id
	serverId?:number;

	// 队伍所在服务器名字
	serverName?:string;

	// 需求战斗力
	fightCap?:number;

	// 非空字符串表示有密码(非真实密码)
	password?:string;

	// 自动同意
	isAutoAgree?:boolean;

	// 申请成为队长的列表
	applyLeaders:List<number>;

	// 需求挂机关卡数
	hangUpSectionId?:number;
}

export class ChallengeInfo_GameDef_S2C implements IS2C {
	//剩余挑战次数
	count?:number;

	//今日已购买次数
	buyCount?:number;
}

export class CommonRankItem_GameDef_S2C implements IS2C {
	// 0 表示未在排行榜，一般是自己的数据
	rank?:number;

	// 排行key
	key?:number;

	// 玩家基本信息
	playerBaseInfo?:BaseInfo_GameDef_S2C;

	// 公会基本信息, 如果是公会排行类型，playerBaseInfo 为会长信息
	guildBaseInfo?:GuildBaseInfo_GameDef_S2C;

	// 额外信息
	additionInfo?:string;
}

export class TeamCommonRankItem_GameDef_S2C implements IS2C {
	// 0 表示未在排行榜，一般是自己的数据
	rank?:number;

	// 排行key
	key?:number;

	// 队伍基本信息
	team?:Team_GameDef_S2C;
}

export class GuildSkillCoreInfo_GameDef_S2C implements IS2C {
	// 职业类型 enum.HeroProfessionType
	professionType?:number;

	// 【"type":level】
	skill?:string;
}

export class GuildSkill_GameDef_S2C implements IS2C {
	//repeated GuildSkillCoreInfo skillList = 1;
	skillList:List<GuildSkillCoreInfo_GameDef_S2C>;

	//optional uint32 resetNum = 2;
	resetNum?:number;
}

export class HeroResonate_GameDef_S2C implements IS2C {
	//optional uint32 subType = 1;
	subType?:number;

	//optional uint32 order = 2;
	order?:number;
}

export class Equip_GameDef_S2C implements IS2C {
	//optional string uuid         = 1;
	uuid?:string;

	//optional uint32 code         = 2;
	code?:number;

	//optional uint32 level        = 3;
	level?:number;

	//optional uint32 sectionLevel = 4;
	sectionLevel?:number;

	//map<uint32, uint64> attr     = 5;
	attr:Dictionary<number,number>;

	//optional uint64 fightCap     = 7;
	fightCap?:number;

	//optional uint32 pos          = 8;
	pos?:number;

	//optional string heroUuid     = 10;
	heroUuid?:string;

	// 源uuid，用于多队伍
	originalUuid?:string;

	// 是否是共鸣装备
	isAltar?:boolean;
}

export class SPos_GameDef_S2C implements IS2C {
	// 横轴坐标
	x?:number;

	// 纵轴坐标
	y?:number;
}

export class SPosition_GameDef_S2C implements IS2C {
	// 横轴坐标
	x?:number;

	// 纵轴坐标
	y?:number;

	// 嵌套位置(所在位置是迷宫或者副本)
	position?:SPosition_GameDef_S2C;

	// RiskNodeType
	type?:number;

	// 层数
	num?:number;
}

export class RiskMap_GameDef_S2C implements IS2C {
	// 唯一的标识
	uuid?:string;

	// t_risk_map.code
	code?:number;

	// 坐标
	position?:SPosition_GameDef_S2C;
}

export class MopUpRecord_GameDef_S2C implements IS2C {
	//enum.EBattleResult
	result?:number;

	//repeated SReward rewardShow = 2;
	rewardShow:List<SReward_GameDef_S2C>;

	// 对手信息
	baseInfo?:BaseInfo_GameDef_S2C;
}

export class VestageHero_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional int32 code = 2;
	code?:number;

	//optional int32 level = 3;
	level?:number;

	//map<uint32,uint64> attr = 4;
	attr:Dictionary<number,number>;

	//optional uint32 pos = 5;
	pos?:number;

	//optional uint32 starLevel = 6;
	starLevel?:number;

	//repeated HeroSkill skillList = 7;
	skillList:List<HeroSkill_GameDef_S2C>;

	//optional uint64 fightCap = 8;
	fightCap?:number;

	// 光环属性
	haloAttr?:string;

	// 皮肤code
	dermaCode?:number;

	// 怒气(目前就守护者遗迹中使用)
	anger?:number;

	// 最大怒气值
	maxAnger?:number;

	// 当前生命值
	life?:number;

	// 最大生命值
	maxLife?:number;
}

export class Fashion_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 code = 2;
	code?:number;

	//optional uint32 level = 3;
	level?:number;

	//map<uint32, uint64> attr = 4;
	attr:Dictionary<number,number>;

	//repeated SkillInfo skillList = 5;
	skillList:List<SkillInfo_GameDef_S2C>;

	//optional uint64 fightCap = 6;
	fightCap?:number;

	//optional uint32 pos = 7;
	pos?:number;

	//optional uint32 starLevel = 8;
	starLevel?:number;

	// 镶嵌信息
	typeList:List<TypeInfo_GameDef_S2C>;
}

export class Horse_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 code = 2;
	code?:number;

	//optional uint32 level = 3;
	level?:number;

	//optional uint32 starLevel = 4;
	starLevel?:number;

	//map<uint32, uint64> attr = 5;
	attr:Dictionary<number,number>;

	//repeated HeroSkill skillList = 6;
	skillList:List<HeroSkill_GameDef_S2C>;

	//optional uint64 fightCap = 7;
	fightCap?:number;

	//optional uint32 pos = 8;
	pos?:number;

	//optional uint64 exp = 9;
	exp?:number;

	//optional string transformList = 10;
	transformList?:string;
}

export class RoleTaskInfo_GameDef_S2C implements IS2C {
	// enum.RoleTaskType
	code?:number;

	// 进度数
	num?:number;

	// enum.RoleTaskStatusType
	typ?:number;
}

export class Role_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 code = 2;
	code?:number;

	//optional uint32 level = 3;
	level?:number;

	//optional string attr = 4;
	attr?:string;

	//repeated SkillInfo totalSkillList = 5;
	totalSkillList:List<SkillInfo_GameDef_S2C>;

	//repeated SkillInfo riskSkillList = 6;
	riskSkillList:List<SkillInfo_GameDef_S2C>;

	//repeated SkillInfo challengeSkillList = 7;
	challengeSkillList:List<SkillInfo_GameDef_S2C>;

	//optional uint64 fightCap = 8;
	fightCap?:number;

	//optional uint32 pos = 9;
	pos?:number;

	//optional uint64 exp = 10;
	exp?:number;

	//optional uint32 sectionLevel = 11;
	sectionLevel?:number;

	//repeated RoleTaskInfo roleTaskList = 12;
	roleTaskList:List<RoleTaskInfo_GameDef_S2C>;
}

export class HorseEquip_GameDef_S2C implements IS2C {
	//装备uuid
	uuid?:string;

	//装备id
	code?:number;

	//装备数量
	num?:number;

	//坐骑uuid
	horseUuid?:string;

	//战力
	fightCap?:number;

	//属性
	attr?:string;

	//optional bool isInit = 7;
	isInit?:boolean;
}

export class RewardTargeted_GameDef_S2C implements IS2C {
	//奖励id
	rewardId?:number;

	//optional uint64 dt = 2;
	dt?:number;
}

export class SBasePet_GameDef_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 pos = 2;
	pos?:number;

	//optional uint32 level = 3;
	level?:number;

	//optional uint32 dermaCode = 4;
	dermaCode?:number;

	//optional uint32 transformLevel = 5;
	transformLevel?:number;

	//optional uint64 fightCap = 6;
	fightCap?:number;
}

export class CodeCostInfo_GameDef_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class TypeInfo_GameDef_S2C implements IS2C {
	//optional uint32 type = 1;
	type?:number;

	//optional uint32 code = 2;
	code?:number;

	//optional uint32 site = 3;
	site?:number;
}

export class VestageRole_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional int32 code = 2;
	code?:number;

	//optional int32 level = 3;
	level?:number;

	//optional string attr = 4;
	attr?:string;

	//repeated SkillInfo totalSkillList = 5;
	totalSkillList:List<SkillInfo_GameDef_S2C>;

	//repeated SkillInfo riskSkillList = 6;
	riskSkillList:List<SkillInfo_GameDef_S2C>;

	//repeated SkillInfo challengeSkillList = 7;
	challengeSkillList:List<SkillInfo_GameDef_S2C>;

	//optional uint64 fightCap = 8;
	fightCap?:number;

	//optional uint32 pos = 9;
	pos?:number;

	//optional uint32 anger = 10;
	anger?:number;

	//optional uint32 maxAnger = 11;
	maxAnger?:number;

	//optional uint64 life = 12;
	life?:number;

	//optional uint64 maxLife = 13;
	maxLife?:number;

	//optional uint32 sectionLevel = 14;
	sectionLevel?:number;
}

export class SlotUuidInfo_GameDef_S2C implements IS2C {
	// 消耗uuid
	uuid?:string;

	// 槽编号
	slotNum?:number;
}

export class TimeItem_GameDef_S2C implements IS2C {
	//    optional uint64 code = 1;
	code?:number;

	//    optional uint64 num = 2;
	num?:number;

	// 获取道具时间戳
	dt?:number;
}

export class Immortal_GameDef_S2C implements IS2C {
	//optional string uuid           = 1;
	uuid?:string;

	//optional uint32 subType        = 2;
	subType?:number;

	//optional uint32 sectionLevel   = 3;
	sectionLevel?:number;

	//optional string attr           = 4;
	attr?:string;

	//optional string heroUuid       = 5;
	heroUuid?:string;

	//optional uint32 num            = 6;
	num?:number;

	//optional uint64 fightCap       = 7;
	fightCap?:number;

	// 洗练属性
	baptizeAttr?:string;

	//洗练新属性
	newBaptizeAttr?:string;

	// 洗练id顺序
	orderList:List<number>;

	// 洗练新id顺序
	newOrderList:List<number>;

	// 当前槽数
	slotNum?:number;

	// 是否锁住
	isLocked?:boolean;

	// 战斗阵容映射原uuid
	originalUuid?:string;

	// 当前
	exp?:number;

	// 洗练锁定列表
	lockList:List<number>;

	// 评分
	score?:number;
}

export class HeroDerma_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 code = 2;
	code?:number;

	//optional uint32 level = 3;
	level?:number;

	// optional uint64 exp		 map<uint32, uint64> attr		
	//optional string heroUuid = 8;
	heroUuid?:string;

	// optional uint64 exp		 map<uint32, uint64> attr		 optional uint32 num		
	// 战斗力
	fightCap?:number;
}

export class GuildRequireInfo_GameDef_S2C implements IS2C {
	// 需求战力
	requireFightCap?:number;

	// 任何人可加入
	agreeAll?:boolean;

	// 需求等级
	requireLevel?:number;
}

export class VestageEquip_GameDef_S2C implements IS2C {
	//optional string uuid     = 1;
	uuid?:string;

	//optional uint32 code     = 2;
	code?:number;

	//optional uint32 level    = 3;
	level?:number;

	//map<uint32,uint64> attr  = 4;
	attr:Dictionary<number,number>;

	// 英雄uuid
	heroUuid?:string;

	// 堆叠
	num?:number;

	// 战斗力
	fightCap?:number;
}

export class RoleSkillTreeInfo_GameDef_S2C implements IS2C {
	//    optional uint32 treeId = 1;
	treeId?:number;

	//技能点数
	num?:number;
}

export class RoleSkill_GameDef_S2C implements IS2C {
	//map<uint64, uint64> skillInfo = 1;
	skillInfo:Dictionary<number,number>;

	//repeated RoleSkillTreeInfo skillTreeList = 2;
	skillTreeList:List<RoleSkillTreeInfo_GameDef_S2C>;
}

export class Summoner_GameDef_S2C implements IS2C {
	// optional string uuid		
	//optional uint32 level = 2;
	level?:number;

	// optional string uuid		 optional uint64 exp		
	// 阶数
	sectionLevel?:number;

	// optional string uuid		 optional uint64 exp		 map<uint32, uint64> attr		 optional uint64 fightCap		
	// 点杀伤害
	clickAttack?:number;

	// optional string uuid		 optional uint64 exp		 map<uint32, uint64> attr		 optional uint64 fightCap		
	// 天命等级
	destinyLevel?:number;

	// optional string uuid		 optional uint64 exp		 map<uint32, uint64> attr		 optional uint64 fightCap		
	// 天命技能槽位
	destinySlot:Dictionary<number,number>;

	// optional string uuid		 optional uint64 exp		 map<uint32, uint64> attr		 optional uint64 fightCap		
	// 皮肤
	dermaCode?:number;

	// optional string uuid		 optional uint64 exp		 map<uint32, uint64> attr		 optional uint64 fightCap		
	// 称号
	titleCode?:number;

	// optional string uuid		 optional uint64 exp		 map<uint32, uint64> attr		 optional uint64 fightCap		
	// 宠物
	vehicleCode?:number;
}

export class Rune_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint64 code = 2;
	code?:number;

	//optional uint32 level = 3;
	level?:number;

	//optional string heroUuid = 4;
	heroUuid?:string;

	//map<uint32, uint64> attr = 5;
	attr:Dictionary<number,number>;

	//optional uint32 pos = 6;
	pos?:number;

	//optional uint64 num = 7;
	num?:number;

	// 源uuid，用于多队伍
	originalUuid?:string;

	// 6级护身符自选属性
	choseAttr:Dictionary<number,number>;
}

export class SimpleTeamInfo_GameDef_S2C implements IS2C {
	//optional uint64 fightCap = 1;
	fightCap?:number;

	//repeated SimpleHero team = 2;
	team:List<SimpleHero_GameDef_S2C>;
}

export class entryInfo_GameDef_S2C implements IS2C {
	//optional uint64 id = 1;
	id?:number;

	//optional uint32 level = 2;
	level?:number;

	// 是否展示，true展示
	isShow?:boolean;
}

export class Magical_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint64 code = 2;
	code?:number;

	//optional uint32 level = 3;
	level?:number;

	//optional string heroUuid = 4;
	heroUuid?:string;

	// <pos, entryInfo>
	entry:Dictionary<number,entryInfo_GameDef_S2C>;

	//optional uint32 starLevel = 6;
	starLevel?:number;

	//optional bool isInit = 7;
	isInit?:boolean;

	//optional uint64 exp = 8;
	exp?:number;

	//optional uint32 num = 9;
	num?:number;

	// 源uuid，用于多队伍
	originalUuid?:string;

	// 改造等级
	reformLevel?:number;

	// 改造进阶
	reformSection?:number;

	// 改造星级
	reformStar?:number;

	// 至臻等级
	extremeLevel?:number;

	// 至臻等级
	extremeSkill?:number;
}

export class SoulJade_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint64 code = 2;
	code?:number;

	//optional uint32 pos = 3;
	pos?:number;

	//optional uint32 level = 3;
	level?:number;

	//optional string heroUuid = 4;
	heroUuid?:string;

	//optional uint32 num = 9;
	num?:number;

	// 源uuid，用于多队伍
	originalUuid?:string;
}

export class Halo_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint64 code = 2;
	code?:number;

	//optional uint32 level = 3;
	level?:number;

	//optional uint32 starLevel = 4;
	starLevel?:number;

	//optional string heroUuid = 5;
	heroUuid?:string;

	//optional uint64 blessPoint = 6;
	blessPoint?:number;

	//optional uint32 num = 7;
	num?:number;

	// 源uuid，用于多队伍
	originalUuid?:string;
}

export class SummonerDerma_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint64 code = 2;
	code?:number;

	//optional uint32 pos = 3;
	pos?:number;
}

export class SummonerTitle_GameDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint64 code = 2;
	code?:number;

	//optional uint32 pos = 3;
	pos?:number;

	//optional uint64 expiredDt = 4;
	expiredDt?:number;
}

export class Fish_GameDef_S2C implements IS2C {
	//optional string uuid         = 1; 
	uuid?:string;

	//    optional uint64 code = 2;
	code?:number;

	//加成属性
	attr:Dictionary<number,number>;

	//长度
	size?:number;

	// 是否新的记录
	isNewSize?:boolean;

	// 是否新的图鉴
	isNewHandBook?:boolean;

	// 获取日期
	dt?:number;

	// 数量（costReward用）
	num?:number;

	// pos(置物坊内相应type的pos)
	pos?:number;

	// 源uuid，用于多队伍
	originalUuid?:string;

	// 所属英雄
	heroUuid?:string;
}

export class TransformHero_GameDef_S2C implements IS2C {
	//optional string uuid         = 1;
	uuid?:string;

	// 改造等级
	transformLevel?:number;

	// 改造已选择buff skillId
	transformBuffList:List<number>;

	// 改造，未选择buff [10]
	transformPoolList:List<number>;

}

export class Title_GameDef_S2C implements IS2C {
	//    optional int32 id = 1;
	id?:number;

	// 小于0即不计时
	time?:number;
}

export class PetMailBaseInfo_GameDef_S2C implements IS2C {
	// 等级
	playerId?:number;

	// 名字
	name?:string;

	//optional uint64 fightCap = 3; 
	fightCap?:number;

	//optional string avatar = 4;
	avatar?:string;

	//optional int64 level = 5;
	level?:number;

	// 头像框
	frame?:string;
}

export class PetMailHeroInfo_GameDef_S2C implements IS2C {
	//optional int32 code                = 1;
	code?:number;

	//optional int32 level               = 2;
	level?:number;

	//optional uint32 pos                = 3;
	pos?:number;

	//optional uint32 starLevel          = 4;
	starLevel?:number;

	// 段等级
	sectionLevel?:number;

	// 皮肤code
	dermaCode?:number;

	// 改造等级
	transformLevel?:number;
}

export class PetMailPlayerInfo_GameDef_S2C implements IS2C {
	// 基础信息
	baseInfo?:PetMailBaseInfo_GameDef_S2C;

	// 宠物列表
	heroList:List<PetMailHeroInfo_GameDef_S2C>;
}

export class TeamInfo_GameDef_S2C implements IS2C {
	// <位置，英雄uuid>
	heros:Dictionary<number,string>;

	//optional uint64 fightCap = 2;
	fightCap?:number;
}

export class Frame_GameDef_S2C implements IS2C {
	//optional uint64 frameId = 1;
	frameId?:number;

	//    optional uint64 expiredDt = 2;    
	expiredDt?:number;
}

export class VehicleInfo_GameDef_S2C implements IS2C {
	// 等级
	level?:number;

	// 宠物精炼等级
	refineLv?:number;

	//repeated Vehicle vehicleList = 3;
	vehicleList:List<Vehicle_GameDef_S2C>;
}

export class Vehicle_GameDef_S2C implements IS2C {
	// 
	code?:number;

	heroUuid?:string;

	// 星级
	starLv?:number;
}