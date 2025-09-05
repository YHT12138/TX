// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SDailyFortress_DailyFortress_S2C implements IS2C {
	// 已购买次数
	hBuyTimes?:number;

	// 当前次数
	cTimes?:number;

	// 通关关卡记录
	stageL:List<number>;
}

export class GetDailyFortressInfo_DailyFortress_C2S implements IC2S {
}

export class GetDailyFortressInfoR_DailyFortress_S2C implements IS2C {
	//    optional int32 err = 1 ;
	err?:number;

	//    optional SDailyFortress info = 2;
	info?:SDailyFortress_DailyFortress_S2C;
}

export class Challenge_DailyFortress_C2S implements IC2S {
	//    optional uint32 chapterCode = 1;
	chapterCode?:number;

	//    optional uint32 stageCode   = 2;
	stageCode?:number;

	// 客户端参数
	key?:string;
}

export class ChallengeR_DailyFortress_S2C implements IS2C {
	//    optional int32 err = 1 ;
	err?:number;

	//    optional SDailyFortress info = 2;
	info?:SDailyFortress_DailyFortress_S2C;
}

export class Sweep_DailyFortress_C2S implements IC2S {
	//    optional uint32 chapterCode = 1;
	chapterCode?:number;

	//    optional uint32 stageCode   = 2;
	stageCode?:number;

	//    optional uint32 times       = 3;
	times?:number;
}

export class SweepR_DailyFortress_S2C implements IS2C {
	//    optional int32 err = 1 ;
	err?:number;

	//    optional SDailyFortress info = 2;
	info?:SDailyFortress_DailyFortress_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class BuyTimes_DailyFortress_C2S implements IC2S {
	//    optional uint32 times = 1;
	times?:number;
}

export class BuyTimesR_DailyFortress_S2C implements IS2C {
	//    optional int32 err = 1 ;
	err?:number;

	//    optional SDailyFortress info = 2;
	info?:SDailyFortress_DailyFortress_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class DailyFortressInfoP_DailyFortress_S2C implements IS2C {
	//    optional int32 err = 1 ;
	err?:number;

	//    optional SDailyFortress info = 2;
	info?:SDailyFortress_DailyFortress_S2C;
}