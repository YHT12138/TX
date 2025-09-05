// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Halo_GameDef_S2C, SClientCost_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class GetHaloInfo_Halo_C2S implements IC2S {
}

export class GetHaloInfoR_Halo_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Halo haloList = 2;
	haloList:List<Halo_GameDef_S2C>;
}

export class PutOnHalo_Halo_C2S implements IC2S {
	//    optional string haloUuid = 1;
	haloUuid?:string;

	//    optional string heroUuid = 2;
	heroUuid?:string;
}

export class PutOnHaloR_Halo_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Halo halo = 2;
	halo?:Halo_GameDef_S2C;
}

export class PutDownHalo_Halo_C2S implements IC2S {
	//    optional string haloUuid = 1;
	haloUuid?:string;

	//    optional string heroUuid = 2;
	heroUuid?:string;
}

export class PutDownHaloR_Halo_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Halo halo = 2;
	halo?:Halo_GameDef_S2C;
}

export class UpGradeHalo_Halo_C2S implements IC2S {
	//    optional string haloUuid = 1;
	haloUuid?:string;

	//提升的等级
	targetLv?:number;
}

export class UpGradeHaloR_Halo_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Halo halo = 2;
	halo?:Halo_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class UpStarHalo_Halo_C2S implements IC2S {
	//    optional string haloUuid = 1;
	haloUuid?:string;

	//    repeated gameDef.UuidCostInfo uuidInfo = 2;
	uuidInfo:List<UuidCostInfo_GameDef_S2C>;
}

export class UpStarHaloR_Halo_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Halo haloList = 2;
	haloList:List<Halo_GameDef_S2C>;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class ExchangeAttrSkill_Halo_C2S implements IC2S {
	//    optional string haloUuidA = 1;
	haloUuidA?:string;

	//    optional string haloUuidB = 2;
	haloUuidB?:string;
}

export class ExchangeAttrSkillR_Halo_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Halo haloList = 2;
	haloList:List<Halo_GameDef_S2C>;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class UpGradeBless_Halo_C2S implements IC2S {
	//    optional string haloUuid = 1;
	haloUuid?:string;

	//消耗的材料光环
	uuidList:List<string>;
}

export class UpGradeBlessR_Halo_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Halo haloList = 2;
	haloList:List<Halo_GameDef_S2C>;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class ExtendHalo_Halo_C2S implements IC2S {
	//    optional string haloUuidA = 1;
	haloUuidA?:string;

	//    optional string haloUuidB = 2;
	haloUuidB?:string;

	//1代表传承等级和护佑培养度  2代表传承属性技能
	extendType?:number;
}

export class ExtendHaloR_Halo_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Halo haloList = 2;
	haloList:List<Halo_GameDef_S2C>;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class PushHaloListP_Halo_S2C implements IS2C {
	//    repeated gameDef.Halo haloList = 1;
	haloList:List<Halo_GameDef_S2C>;
}