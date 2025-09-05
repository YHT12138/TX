// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Fish_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";


export enum EEquipAttrType_Fishing_Enum 
{
	None = 0,		//填充0
	Lucky = 1,		//幸运、大鱼概率（固定值）
	Speed = 2,		//垂钓速度（固定值）
	Focus = 3,		//专注（固定值）
	Strength = 4,		//强度（固定值）
	Master = 505,		//精通（万分比）
	Efficient = 506,		//高效（万分比）
	Fisher = 507,		//画师（万分比）
	SmallIn = 508,		//小型鱼猎手（万分比）
	SmallOut = 509,		//小型鱼克星（万分比）
	MiddleIn = 510,		//中型鱼猎手（万分比）
	MiddleOut = 511,		//中型鱼克星（万分比）
	BigIn = 512,		//大型鱼猎手（万分比）
	BigOut = 513,		//大型鱼克星（万分比）
	Biologists = 514,		//生物学家（万分比）
	BiologistsEnemy = 515,		//生物学家克星（万分比）
	Rubbish = 516,		//拾荒（万分比）
	Mind = 517,		//慧眼（万分比）
	Active = 518,		//活力（万分比）
	Sweeper = 519,		//清道夫（固定值）
	Stockman = 520,		//饲养员 （固定值）
	BigFishKing = 521,		//大鱼王（固定值）
	Collector = 522,		//收藏家（固定值）
}



export enum EFishType_Fishing_Enum 
{
	Small = 1,		//小型鱼
	Middle = 2,		//中型鱼
	Big = 3,		//大型鱼
	Biological = 4,		//水中生物
	Rubbish = 5,		//杂物
}



export enum EFishEquipType_Fishing_Enum 
{
	Rod = 1,		//鱼竿
	Hook = 2,		//鱼钩
	Line = 3,		//鱼线
	Float = 4,		//鱼漂
}



export enum EFishingResult_Fishing_Enum 
{
	Success = 0,		//上了
	Break = 1,		//断线了
	Escape = 2,		//逃跑了
}



export enum EFishingEquipRefreshUseType_Fishing_Enum 
{
	Item = 0,		//珍珠道具
	Money = 1,		//钻石
}



export class FishEquipRefreshAttrInfo_Fishing_S2C implements IS2C {
	// 洗练属性code t_fishingAttrPool
	code?:number;

	// 属性类型
	type?:number;

	// 属性数值
	value?:number;
}

export class FishEquipInfo_Fishing_S2C implements IS2C {
	// 类型
	code?:number;

	// 当前等级id
	levelId?:number;

	//当前属性
	currentAttr:List<FishEquipRefreshAttrInfo_Fishing_S2C>;

	//洗练刷新出来的属性
	refreshAttr:List<FishEquipRefreshAttrInfo_Fishing_S2C>;
}

export class FishingSystemInfo_Fishing_S2C implements IS2C {
	//所在场景id
	sceneId?:number;

	// 剩余体力
	power?:number;

	// 上次恢复时间
	recoverDt?:number;

	// 使用中的鱼饵  
	bait?:number;

	//当前还没处理的鱼
	fish?:Fish_GameDef_S2C;

	// 当前水族馆等级
	level?:number;

	//已经激活的图鉴
	handbookRecord:List<number>;

	// 画师等级
	fishingLevel?:number;

	// 画师等级经验值
	fishingExp?:number;

	// 钓鱼总次数
	fishTimes?:number;

	// 已经领取的进度奖励记录
	targetList:List<number>;

	// 画师突破记录
	fishingLevelUpRecord:List<number>;
}

export class FishHistoryInfo_Fishing_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	// 此num只表示有，不代表目前有的数目
	num?:number;

	// 当前钓到的最大长度
	maxSize?:number;

	//最大长度鱼属性
	attr:Dictionary<number,number>;
}

export class GetFishingSystemInfo_Fishing_C2S implements IC2S {
}

export class GetFishingSystemInfoR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional FishingSystemInfo fishingInfo = 2;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;

	//repeated FishEquipInfo fishEquipList = 3;
	fishEquipList:List<FishEquipInfo_Fishing_S2C>;
}

export class GetFishingHistoryInfo_Fishing_C2S implements IC2S {
}

export class GetFishingHistoryInfoR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated FishHistoryInfo historyList = 2;
	historyList:List<FishHistoryInfo_Fishing_S2C>;
}

export class UpLevel_Fishing_C2S implements IC2S {
}

export class UpLevelR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional FishingSystemInfo fishingInfo = 3;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;
}

export class UseBait_Fishing_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;
}

export class UseBaitR_Fishing_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional FishingSystemInfo fishingInfo = 2;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;
}

export class Fishing_Fishing_C2S implements IC2S {
}

export class FishingR_Fishing_S2C implements IS2C {
	//@receiveErr = True

	//optional uint32 err = 1;
	err?:number;

	fishingInfo?:FishingSystemInfo_Fishing_S2C;

	//耗时
	costTime?:number;

	//断线原因 EFishingResult
	result?:number;

	//新的鱼种提示
	newHistoryInfo?:FishHistoryInfo_Fishing_S2C;

	//鱼饵消耗
	clientCost?:SClientCost_GameDef_S2C;
}

export class SellFish_Fishing_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//传uuid,指定卖某条鱼；传具体color，绿2蓝3紫4橙5红6，color传0，卖绿蓝紫橙红
	color?:number;
}

export class SellFishR_Fishing_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional FishingSystemInfo fishingInfo = 2;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	// 水族馆移除的
	removeUuids:List<string>;
}

export class PlaceFish_Fishing_C2S implements IC2S {
}

export class PlaceFishR_Fishing_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional FishingSystemInfo fishingInfo = 2;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;

	// 增量
	fishList:List<Fish_GameDef_S2C>;
}

export class FishingEquipUpGrade_Fishing_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;
}

export class FishingEquipUpGradeR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional FishEquipInfo fishEquip = 2;
	fishEquip?:FishEquipInfo_Fishing_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class FishingEquipRefreshAttr_Fishing_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//使用什么洗练
	useType?:number;
}

export class FishingEquipRefreshAttrR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional FishEquipInfo fishEquip = 2;
	fishEquip?:FishEquipInfo_Fishing_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class FishingEquipSaveAttr_Fishing_C2S implements IC2S {
	// optional uint32 code = 1;
	code?:number;
}

export class FishingEquipSaveAttrR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional FishEquipInfo fishEquip = 2;
	fishEquip?:FishEquipInfo_Fishing_S2C;
}

export class FishingToGround_Fishing_C2S implements IC2S {
	// optional uint32 code = 1;
	code?:number;
}

export class FishingToGroundR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional FishingSystemInfo fishingInfo = 2;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;
}

export class FishingDailyTaskCommit_Fishing_C2S implements IC2S {
	// optional string uuid = 1;
	uuid?:string;
}

export class FishingDailyTaskCommitR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional FishingSystemInfo fishingInfo = 2;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;
}

export class FishingDebugInfoP_Fishing_S2C implements IS2C {
	//    optional string info = 1;
	info?:string;
}

export class ActiveHandBook_Fishing_C2S implements IC2S {
	// optional uint32 code = 1;
	code?:number;
}

export class ActiveHandBookR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional FishingSystemInfo fishingInfo = 2;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;
}

export class FishingLevelUpP_Fishing_S2C implements IS2C {
	// 画师等级
	fishingLevel?:number;

	// 画师等级经验值
	fishingExp?:number;
}

export class FishingPowerP_Fishing_S2C implements IS2C {
	// 体力
	power?:number;

	// 上次恢复时间
	recoverDt?:number;
}

export class GetFishList_Fishing_C2S implements IC2S {
}

export class GetFishListR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.Fish fishList = 2;
	fishList:List<Fish_GameDef_S2C>;
}

export class FishListP_Fishing_S2C implements IS2C {
	// 水族馆移除的
	removeUuids:List<string>;

	// 增量
	fishList:List<Fish_GameDef_S2C>;
}

export class PowerInfo_Fishing_S2C implements IS2C {
	// 剩余体力
	power?:number;

	// 上次恢复时间
	recoverDt?:number;
}

export class BuyPower_Fishing_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class BuyPowerR_Fishing_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional PowerInfo powerInfo = 2;
	powerInfo?:PowerInfo_Fishing_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetHandbookTargetReward_Fishing_C2S implements IC2S {
	//optional uint32 chapterId = 1;
	chapterId?:number;
}

export class GetHandbookTargetRewardR_Fishing_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	// 已经领取的进度奖励记录
	targetList:List<number>;
}

export class UpgradeFishingLevel_Fishing_C2S implements IC2S {
}

export class UpgradeFishingLevelR_Fishing_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional FishingSystemInfo fishingInfo = 2;
	fishingInfo?:FishingSystemInfo_Fishing_S2C;
}

export class GetPowerInfo_Fishing_C2S implements IC2S {
}

export class GetPowerInfoR_Fishing_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 剩余体力
	power?:number;

	// 上次恢复时间
	recoverDt?:number;
}