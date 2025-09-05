// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SoulJade_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class GetSoulJadeInfo_SoulJade_C2S implements IC2S {
}

export class GetSoulJadeInfoR_SoulJade_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.SoulJade soulJadeList = 2;
	soulJadeList:List<SoulJade_GameDef_S2C>;
}

export class PutOnSoulJade_SoulJade_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional string heroUuid = 2;
	heroUuid?:string;

	//    optional uint32 pos = 3;
	pos?:number;
}

export class PutOnSoulJadeR_SoulJade_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 增量
	soulJadeList:List<SoulJade_GameDef_S2C>;
}

export class PutDownSoulJade_SoulJade_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional string heroUuid = 2;
	heroUuid?:string;

	//    optional uint32 pos = 3;
	pos?:number;
}

export class PutDownSoulJadeR_SoulJade_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 增量
	soulJadeList:List<SoulJade_GameDef_S2C>;
}

export class PushSoulJadeListP_SoulJade_S2C implements IS2C {
	//    repeated gameDef.SoulJade soulJadeList = 1;
	soulJadeList:List<SoulJade_GameDef_S2C>;
}

export class UpGradeSoulJade_SoulJade_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class UpGradeSoulJadeR_SoulJade_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.SoulJade soulJadeList = 2;
	soulJadeList:List<SoulJade_GameDef_S2C>;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}

