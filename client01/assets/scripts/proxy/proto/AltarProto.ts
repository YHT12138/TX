// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { UuidCostInfo_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class AltarEntityInfo_Altar_S2C implements IS2C {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional uint32 pos = 2;
	pos?:number;

	// 最近一次离开的时间戳
	dt?:number;
}

export class AltarBuildInfo_Altar_S2C implements IS2C {
	//    optional string uuid = 1;
	uuid?:string;

	//    repeated gameDef.UuidCostInfo costList = 2;
	costList:List<UuidCostInfo_GameDef_S2C>;
}

export class AltarInfo_Altar_S2C implements IS2C {
	//    optional uint32 typ = 1;
	typ?:number;

	// 已解锁槽数
	slotNum?:number;

	//    repeated AltarEntityInfo entityList = 3;
	entityList:List<AltarEntityInfo_Altar_S2C>;

	// repeated string uuids		 英雄[level, starLevel]		 装备[level, attachLevel, quenchceLevel]		 圣物[level, sectionLevel(星级), 洗练进度]		
	//    repeated uint32 minValues = 4;
	minValues:List<number>;

	// repeated string uuids		 英雄[level, starLevel]		 装备[level, attachLevel, quenchceLevel]		 圣物[level, sectionLevel(星级), 洗练进度]		
	// 品质(装备生成等等)
	color?:number;
}

export class GetAltarInfo_Altar_C2S implements IC2S {
	// enum.MODULE
	typ?:number;
}

export class GetAltarInfoR_Altar_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AltarInfo info = 2;
	info?:AltarInfo_Altar_S2C;
}

export class EnterIntoAltar_Altar_C2S implements IC2S {
	// enum.MODULE
	typ?:number;

	//    optional AltarBuildInfo buildInfo = 2;
	buildInfo?:AltarBuildInfo_Altar_S2C;

	//    optional uint32 pos = 3;
	pos?:number;
}

export class EnterIntoAltarR_Altar_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AltarInfo info = 2;
	info?:AltarInfo_Altar_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class LeaveAltar_Altar_C2S implements IC2S {
	//    optional uint32 typ = 1;
	typ?:number;

	//    optional string uuid = 2;
	uuid?:string;

	//    optional uint32 pos = 3;
	pos?:number;
}

export class LeaveAltarR_Altar_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AltarInfo info = 2;
	info?:AltarInfo_Altar_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

export class AltarInfoP_Altar_S2C implements IS2C {
	//    optional AltarInfo info = 1;
	info?:AltarInfo_Altar_S2C;
}

export class UnlockAltar_Altar_C2S implements IC2S {
	//    optional uint32 typ = 1;
	typ?:number;

	//    optional uint32 pos = 2;
	pos?:number;
}

export class UnlockAltarR_Altar_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AltarInfo info = 2;
	info?:AltarInfo_Altar_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class ResetAltar_Altar_C2S implements IC2S {
	//    optional uint32 typ = 1;
	typ?:number;

	//    optional uint32 pos = 2;
	pos?:number;
}

export class ResetAltarR_Altar_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AltarInfo info = 2;
	info?:AltarInfo_Altar_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class AltarModifyInfoP_Altar_S2C implements IS2C {
	//    optional AltarInfo info = 1;
	info?:AltarInfo_Altar_S2C;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class ModifyColor_Altar_C2S implements IC2S {
	//    optional uint32 typ = 1;
	typ?:number;

	//    optional uint32 color = 2;
	color?:number;
}

export class ModifyColorR_Altar_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AltarInfo info = 2;
	info?:AltarInfo_Altar_S2C;
}