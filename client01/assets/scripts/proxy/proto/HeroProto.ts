// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Hero_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, SClientRewardPreview_GameDef_S2C, TransformHero_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export enum HeroSpecialCostType_Hero_Enum 
{
	Zero = 0,		//填充0
	Appoint = 1,		//指定英雄消耗 [1,[code,num]]
	Condition = 2,		//条件消耗 [2,[职业,星级,数量]]
}



export enum HeroRaceType_Hero_Enum 
{
	Common = 0,
	Fire = 1,		//火
	Water = 2,		//水
	Soil = 3,		//土
	Wind = 4,		//风
	None = 5,		//无卡流
	Pet = 6,		//宠物
}



export enum HeroProfessionType_Hero_Enum 
{
	Common = 0,
	Warrior = 1,		//战士
	Enchanter = 2,		//坦克
	Assassinator = 3,		//刺客
	Pastor = 4,		//法师
	Assistor = 5,		//辅助
	Shooter = 6,		//射手
}



export enum HeroProfessionSubType_Hero_Enum 
{
	Common = 0,		//全体职业
	DefenseWarrior = 101,		//龙
	MadWarrior = 102,		//蛮荒
	ElementEnchanter = 201,		//狂野
	RiotEnchanter = 202,		//精灵
	WizardEnchanter = 203,		//剧毒
	FetePastor = 301,		//迅捷
	Warlock = 302,		//隐刺
	RiotHunter = 501,		//生肖
	NightHunter = 502,		//嗜血
	Forest = 601,		//森林
}



export enum HeroUpStarCostType_Hero_Enum 
{
	Zero = 0,
	Appoint = 1,		//指定消耗 [1, [[type, code, num]]]
	Condition = 2,		//条件消耗 [2, [种族,星级,职业,数量]] 种族、星级、职业为0时表示该选项都可以
	Color = 3,		//品质消耗[3, [品质,星级,数量]]
}



export enum HeroHaloType_Hero_Enum 
{
	Zero = 0,		//填充0
	Race = 1,		//种族
	Profession = 2,		//职业
	Department = 3,		//系别光环(x系别m个/x系别m个且y系别n个，光暗可视为任意系别)
	SpecialRace = 4,		//特殊种族，相对于类型1多了个无卡流可视为任意种族
}



export enum HaloType_Hero_Enum 
{
	Normal = 1,		//正常游戏中的光环
	Chess = 2,		//自走棋中的光环
}



export enum HeroGemType_Hero_Enum 
{
	Zero = 0,		//填充0
	Storm = 1,		//强攻
	Guard = 2,		//守护
	AirFlow = 3,		//气流
	Energy = 4,		//能量
}



export enum ESexType_Hero_Enum 
{
	ESexTypeNone = 0,		//无
	ESexTypeMale = 1,		//男性
	ESexTypeFemale = 2,		//女性
	ESexTypeDif = 3,		//异性, EConditionType用
}



export enum HeroPutDownType_Hero_Enum 
{
	Normal = 0,		//普通下阵
	Rollback = 1,		//重生下阵
	Change = 2,		//无损换阵
}



export enum HeroTransformType_Hero_Enum 
{
	Little = 0,		//小阶段
	Large = 1,		//大阶段
}



export enum HeroRollbackType_Hero_Enum 
{
	Level = 0,		//等级回退
	Star = 1,		//星级回退
}



export class HeroHistoryInfo_Hero_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	// 此num只表示有，不代表目前有的数目
	num?:number;

	// 第一次获取该头像的时间戳
	dt?:number;
}

export class HeroTransformHistoryInfo_Hero_S2C implements IS2C {
	//optional uint32 subType = 1;
	subType?:number;

	// 历史最高改造等级
	transformLevel?:number;

	// 历史最高改造等级的时间戳
	dt?:number;
}

export class GetHeroInfo_Hero_C2S implements IC2S {
}

export class GetHeroInfoR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.Hero heroList = 2;
	heroList:List<Hero_GameDef_S2C>;

	// 版本信息，用于更新背包英雄
	version?:number;
}

export class GetHeroPutOnInfo_Hero_C2S implements IC2S {
}

export class GetHeroPutOnInfoR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.Hero heroList = 2;
	heroList:List<Hero_GameDef_S2C>;
}

export class HeroUpGrade_Hero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 num = 2;
	num?:number;
}

export class HeroUpGradeR_Hero_S2C implements IS2C {
	//@receiveErr = True

	//optional int32 err = 1;
	err?:number;

	//optional gameDef.Hero hero = 2;
	hero?:Hero_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class HeroPutOn_Hero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

}

export class HeroPutOnR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.Hero heroList = 2;
	heroList:List<Hero_GameDef_S2C>;
}

export class HeroPutDown_Hero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	// 下阵类型enum.HeroPutDownType
	type?:number;

	// enum.HeroPutDownType.Change 时必填
	newUuid?:string;
}

export class HeroPutDownR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.Hero heroList = 2;
	heroList:List<Hero_GameDef_S2C>;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class HeroChangeFormation_Hero_C2S implements IC2S {
	//map<uint32, string> formation = 1;
	formation:Dictionary<number,string>;
}

export class HeroChangeFormationR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.Hero heroList = 2;
	heroList:List<Hero_GameDef_S2C>;
}

export class SlotUuidInfo_Hero_S2C implements IS2C {
	// 槽编号
	slotNum?:number;

	// 该槽选定英雄的uuid
	uuid?:string;
}

export class HeroUpStar_Hero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//repeated SlotUuidInfo uuidInfos = 2;
	uuidInfos:List<SlotUuidInfo_Hero_S2C>;
}

export class HeroUpStarR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.Hero hero = 2;
	hero?:Hero_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;

}

export class HeroInfoP_Hero_S2C implements IS2C {
	//repeated gameDef.Hero heroList = 1;
	heroList:List<Hero_GameDef_S2C>;

	//optional uint32 version = 2;
	version?:number;
}

export class HeroPutOnInfoP_Hero_S2C implements IS2C {
	//repeated gameDef.Hero heroList = 1;
	heroList:List<Hero_GameDef_S2C>;
}

export class HeroUpSection_Hero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class HeroUpSectionR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.Hero hero = 3;
	hero?:Hero_GameDef_S2C;
}

export class HeroHistoryListP_Hero_S2C implements IS2C {
	//repeated HeroHistoryInfo historyList = 1;
	historyList:List<HeroHistoryInfo_Hero_S2C>;

	//repeated HeroTransformHistoryInfo historyTransformList = 2;
	historyTransformList:List<HeroTransformHistoryInfo_Hero_S2C>;
}

export class HeroRollback_Hero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//HeroRollbackType枚举
	type?:number;

	//宠物重置活动相关code
	code?:number;
}

export class HeroRollbackR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.Hero hero = 4;
	hero?:Hero_GameDef_S2C;
}

export class HeroRollbackPreview_Hero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//HeroRollbackType枚举
	type?:number;

	//宠物重置活动相关code
	code?:number;
}

export class HeroRollbackPreviewR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 暂时不使用
	costPreview?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientRewardPreview rewardPreview = 3;
	rewardPreview?:SClientRewardPreview_GameDef_S2C;
}

export class SingleHeroInfoP_Hero_S2C implements IS2C {
	//optional gameDef.Hero hero = 1;
	hero?:Hero_GameDef_S2C;
}

export class GetHeroCommonInfo_Hero_C2S implements IC2S {
}

export class GetHeroCommonInfoR_Hero_S2C implements IS2C {
	//optional uint32 err                           = 1;
	err?:number;

	//repeated HeroHistoryInfo historyList          = 2;
	historyList:List<HeroHistoryInfo_Hero_S2C>;

	//repeated HeroTransformHistoryInfo historyTransformList = 3;
	historyTransformList:List<HeroTransformHistoryInfo_Hero_S2C>;

	//optional HeroCommonInfo commonInfo            = 4;
	commonInfo?:HeroCommonInfo_Hero_S2C;
}

export class GetHeroLastestInfo_Hero_C2S implements IC2S {
	//repeated string uuids = 1;
	uuids:List<string>;
}

export class GetHeroLastestInfoR_Hero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.Hero heroList = 2;
	heroList:List<Hero_GameDef_S2C>;
}

export class TransformList_Hero_S2C implements IS2C {
	// 领取的等级列表
	transformList:List<number>;
}

export class HeroCommonInfo_Hero_S2C implements IS2C {
	// 星级图鉴积分领取列表
	starReceivedList:List<number>;

	// 成就奖励领取情况
	starTargeted:List<number>;

	// 积分
	starExp?:number;

	//星级图鉴改造部分积分领取列表
	transformReceivedMap:Dictionary<number,TransformList_Hero_S2C>;
}

export class GetHeroStarHandBookPoint_Hero_C2S implements IC2S {
	// 英雄code
	code?:number;

	// 英雄改造等级level
	transformLevel?:number;
}

export class GetHeroStarHandBookPointR_Hero_S2C implements IS2C {
	//optional uint32 err                         = 1;
	err?:number;

	//optional HeroCommonInfo commonInfo          = 2;
	commonInfo?:HeroCommonInfo_Hero_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class GetHeroStarHandBookReward_Hero_C2S implements IC2S {
	// 成就奖励
	id?:number;
}

export class GetHeroStarHandBookRewardR_Hero_S2C implements IS2C {
	//optional uint32 err                         = 1;
	err?:number;

	//optional HeroCommonInfo commonInfo          = 2;
	commonInfo?:HeroCommonInfo_Hero_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class AwakeHero_Hero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class AwakeHeroR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.Hero hero = 3;
	hero?:Hero_GameDef_S2C;
}

export class BindVoidHero_Hero_C2S implements IC2S {
	//optional string voidHeroUuid = 1;
	voidHeroUuid?:string;

	//optional string boundHeroUuid = 2;
	boundHeroUuid?:string;
}

export class BindVoidHeroR_Hero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.Hero heros = 2;
	heros:List<Hero_GameDef_S2C>;

	// 索引和heroes一样
	transformHeroes:List<TransformHero_GameDef_S2C>;
}

export class BindVoidHeroPreview_Hero_C2S implements IC2S {
	//optional string voidHeroUuid = 1;
	voidHeroUuid?:string;

	//optional string boundHeroUuid = 2;
	boundHeroUuid?:string;
}

export class BindVoidHeroPreviewR_Hero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.Hero previewHeroes = 2; 
	previewHeroes:List<Hero_GameDef_S2C>;
}

export class UnbindVoidHero_Hero_C2S implements IC2S {
	//optional string voidHeroUuid = 1;
	voidHeroUuid?:string;
}

export class UnbindVoidHeroR_Hero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.Hero heroes = 2;
	heroes:List<Hero_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	// 索引和heroes一样
	transformHeroes:List<TransformHero_GameDef_S2C>;
}

export class ConvertHeroPreviewP_Hero_S2C implements IS2C {
	//repeated gameDef.Hero previewHeroes = 1; 
	previewHeroes:List<Hero_GameDef_S2C>;
}

export class HeroCommonInfoP_Hero_S2C implements IS2C {
	//optional HeroCommonInfo commonInfo            = 1;
	commonInfo?:HeroCommonInfo_Hero_S2C;
}

export class HeroFoster_Hero_C2S implements IC2S {
	// 培养英雄UUID
	uuid?:string;

	// 培养的次数
	count?:number;
}

export class HeroFosterR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.Hero hero = 2;
	hero?:Hero_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class HeroFosterUpGrade_Hero_C2S implements IC2S {
	// 培养升级英雄UUID
	uuid?:string;
}

export class HeroFosterUpGradeR_Hero_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.Hero hero = 2;
	hero?:Hero_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}