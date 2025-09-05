// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Magical_GameDef_S2C, UuidCostInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, SClientRewardPreview_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export enum MagicalType_Magical_Enum 
{
	Exp = 0,		//经验武器
	Star = 1,		//升星武器
	Normal = 2,		//普通武器
}



export class MagicalHistoryInfo_Magical_S2C implements IS2C {
	//optional uint64 code = 1;
	code?:number;

	// 表示历史星级
	num?:number;

	// 第一次获取该皮肤的时间戳
	dt?:number;
}

export class MagicalPointList_Magical_S2C implements IS2C {
	// 图鉴激活列表
	pointList:List<number>;
}

export class GetMagicalInfo_Magical_C2S implements IC2S {
}

export class GetMagicalInfoR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Magical magicalList = 2;
	magicalList:List<Magical_GameDef_S2C>;

	// 返回历史最大星级
	historyList:List<MagicalHistoryInfo_Magical_S2C>;

	// 图鉴激活列表
	handbookList:Dictionary<number,MagicalPointList_Magical_S2C>;
}

export class PutOnMagical_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional string heroUuid = 2;
	heroUuid?:string;
}

export class PutOnMagicalR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Magical magical = 2;
	magical?:Magical_GameDef_S2C;
}

export class PutDownMagical_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional string heroUuid = 2;
	heroUuid?:string;
}

export class PutDownMagicalR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Magical magical = 2;
	magical?:Magical_GameDef_S2C;
}

export class UpGradeMagical_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//    repeated gameDef.UuidCostInfo uuidInfo = 2;
	uuidInfo:List<UuidCostInfo_GameDef_S2C>;
}

export class UpGradeMagicalR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Magical magicalList = 2;
	magicalList:List<Magical_GameDef_S2C>;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class UpStarMagical_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//    repeated gameDef.UuidCostInfo uuidInfo = 2;
	uuidInfo:List<UuidCostInfo_GameDef_S2C>;

	// 词条位置
	pos?:number;
}

export class UpStarMagicalR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Magical magicalList = 2;
	magicalList:List<Magical_GameDef_S2C>;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class EngraveMagical_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	// 技能书道具code
	itemCode?:number;

	// 词条位置
	pos?:number;
}

export class EngraveMagicalR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Magical magical = 2;
	magical?:Magical_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class RollbackMagical_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class RollbackMagicalR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Magical magical = 2;
	magical?:Magical_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class RollbackMagicalPreview_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class RollbackMagicalPreviewR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientRewardPreview clientRewardPreview = 2;
	clientRewardPreview?:SClientRewardPreview_GameDef_S2C;
}

export class PushMagicalListP_Magical_S2C implements IS2C {
	//    repeated gameDef.Magical magicalList = 1;
	magicalList:List<Magical_GameDef_S2C>;
}

export class ActivateMagicalHandbook_Magical_C2S implements IC2S {
	//optional uint64 id = 1;
	id?:number;

	//    optional uint64 starLevel = 2;
	starLevel?:number;
}

export class ActivateMagicalHandbookR_Magical_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 图鉴激活列表
	handbookList:Dictionary<number,MagicalPointList_Magical_S2C>;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class MagicalHistoryListP_Magical_S2C implements IS2C {
	//repeated MagicalHistoryInfo historyList = 1;
	historyList:List<MagicalHistoryInfo_Magical_S2C>;
}

export class UpGradeReformMagical_Magical_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class UpGradeReformMagicalR_Magical_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.Magical magicalList = 2;
	magicalList:List<Magical_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class UpSectionReformMagical_Magical_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	// 消耗
	uuidInfos:List<UuidCostInfo_GameDef_S2C>;
}

export class UpSectionReformMagicalR_Magical_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//repeated gameDef.Magical magicalList = 3;
	magicalList:List<Magical_GameDef_S2C>;

	//    optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class RollbackMagicalReform_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class RollbackMagicalReformR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Magical magical = 2;
	magical?:Magical_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class RollbackMagicalReformPreview_Magical_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class RollbackMagicalReformPreviewR_Magical_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientRewardPreview clientRewardPreview = 2;
	clientRewardPreview?:SClientRewardPreview_GameDef_S2C;
}

export class UpstarReformMagical_Magical_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class UpstarReformMagicalR_Magical_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated gameDef.Magical magicalList = 2;
	magicalList:List<Magical_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class UpExtremeMagical_Magical_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//    optional int64 skillId = 2;
	skillId?:number;

	//    repeated gameDef.UuidCostInfo uuidInfo = 3;
	uuidInfo:List<UuidCostInfo_GameDef_S2C>;
}

export class UpExtremeMagicalR_Magical_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated gameDef.Magical magicalList = 2;
	magicalList:List<Magical_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class SelectExtremeSkillMagical_Magical_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//    optional int64 skillId = 2;
	skillId?:number;
}

export class SelectExtremeSkillMagicalR_Magical_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated gameDef.Magical magicalList = 2;
	magicalList:List<Magical_GameDef_S2C>;
}