// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class TouchGoldHandInfo_TouchGoldHand_S2C implements IS2C {
	// 当天剩余免费次数
	freeTimes?:number;

	// 当天累计购买次数
	hBuyTimes?:number;
}

export class GetTouchGoldHandInfo_TouchGoldHand_C2S implements IC2S {
}

export class GetTouchGoldHandInfoR_TouchGoldHand_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional TouchGoldHandInfo info = 2;
	info?:TouchGoldHandInfo_TouchGoldHand_S2C;
}

export class TouchGold_TouchGoldHand_C2S implements IC2S {
	//    optional uint32 times = 1 ;
	times?:number;
}

export class TouchGoldR_TouchGoldHand_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional string showList = 4;
	showList?:string;

	//    optional TouchGoldHandInfo info = 5;
	info?:TouchGoldHandInfo_TouchGoldHand_S2C;
}

export class TouchGoldP_TouchGoldHand_S2C implements IS2C {
	//    optional TouchGoldHandInfo info = 1;
	info?:TouchGoldHandInfo_TouchGoldHand_S2C;
}