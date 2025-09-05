// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Rune_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum RuneColor_Rune_Enum 
{
	Zero = 0,		//占位
	Red = 1,		//红色
	Green = 2,		//绿
	Blue = 3,		//蓝
}



export enum RuneCombineCostType_Rune_Enum 
{
	Code = 1,		//消耗指定code
	TypeLevel = 2,		//消耗指定类型和等级
}



export class GetRuneInfo_Rune_C2S implements IC2S {
}

export class GetRuneInfoR_Rune_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.Rune runeList = 2;
	runeList:List<Rune_GameDef_S2C>;
}

export class PutOnRune_Rune_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional string heroUuid = 2;
	heroUuid?:string;

	//    optional uint32 pos = 3;
	pos?:number;
}

export class PutOnRuneR_Rune_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 增量
	runeList:List<Rune_GameDef_S2C>;
}

export class PutDownRune_Rune_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional string heroUuid = 2;
	heroUuid?:string;

	//    optional uint32 pos = 3;
	pos?:number;
}

export class PutDownRuneR_Rune_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 增量
	runeList:List<Rune_GameDef_S2C>;
}

export class PushRuneListP_Rune_S2C implements IS2C {
	//    repeated gameDef.Rune runeList = 1;
	runeList:List<Rune_GameDef_S2C>;
}

export class CombineRune_Rune_C2S implements IC2S {
	//    optional uint32 code = 1;
	code?:number;

	//    repeated string costs = 2;
	costs:List<string>;

	//    optional uint32 chosenAttr = 3;
	chosenAttr?:number;
}

export class CombineRuneR_Rune_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}