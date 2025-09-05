// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SToyMaker_ToyMaker_S2C implements IS2C {
	// t_toyMaker_entryCode.code
	code?:number;

	// 积分
	grade?:number;

	// 积分奖励记录
	gradeTargeted:List<number>;

	//.当前剩余次数
	cTimes?:number;

	// 次数恢复的开始时间
	reTimesStartDt?:number;

	// 累计抽取次数
	hTimes?:number;
}

export class GetToyMakerInfo_ToyMaker_C2S implements IC2S {
	//    optional uint32 entryCode = 1;
	entryCode?:number;
}

export class GetToyMakerInfoR_ToyMaker_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated SToyMaker toyMakerL = 2;
	toyMakerL:List<SToyMaker_ToyMaker_S2C>;
}

export class Make_ToyMaker_C2S implements IC2S {
	//    optional uint32 entryCode = 1;
	entryCode?:number;

	//    optional uint32 times = 2;
	times?:number;
}

export class MakeR_ToyMaker_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//    repeated uint32 bingo = 4;
	bingo:List<number>;

	//    optional SToyMaker toyMaker = 5;
	toyMaker?:SToyMaker_ToyMaker_S2C;
}

export class ReceiveGradeReward_ToyMaker_C2S implements IC2S {
	//    optional uint32 entryCode = 1;
	entryCode?:number;

	//    optional uint32 code = 2;
	code?:number;
}

export class ReceiveGradeRewardR_ToyMaker_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional SToyMaker toyMaker = 3;
	toyMaker?:SToyMaker_ToyMaker_S2C;
}