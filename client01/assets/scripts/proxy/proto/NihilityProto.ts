// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class GetnihilityInfo_Nihility_C2S implements IC2S {
}

export class GetnihilityInfoR_Nihility_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional int32 id  = 2;
	id?:number;
}

export class Getpassreward_Nihility_C2S implements IC2S {
	//    optional int32 id = 1;
	id?:number;
}

export class GetpassrewardR_Nihility_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional int32 id  =3;
	id?:number;
}