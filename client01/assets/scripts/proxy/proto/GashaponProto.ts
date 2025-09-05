// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, SReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class GashaponInfo_Gashapon_S2C implements IS2C {
	//招募类型 enum.GashaponType
	type?:number;

	//当前免费次数
	freeTimes?:number;

	//距离下次免费的时间戳
	nextFreeDt?:number;

	//生涯招募次数
	hTimes?:number;

	//当前抽取进度 （用于进度抽取)
	progress?:number;

	//当天累计招募次数
	dailyHTimes?:number;

	//已领取的次数奖励
	timesTargeted:List<number>;
}

export class GetUserGashaponInfo_Gashapon_C2S implements IC2S {
	// enum.GashaponType
	type?:number;
}

export class GetUserGashaponInfoR_Gashapon_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional GashaponInfo info = 2;
	info?:GashaponInfo_Gashapon_S2C;
}

export class MakeGashapon_Gashapon_C2S implements IC2S {
	//the code of t_gashapon_entry
	entryCode?:number;

	isCostItem?: boolean;
}

export class MakeGashaponR_Gashapon_S2C implements IS2C {
	//@receiveErr = True

	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional GashaponInfo info = 3;
	info?:GashaponInfo_Gashapon_S2C;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;

	// 显示用
	rewardShow:List<SReward_GameDef_S2C>;
}

export class GashaponRecord_Gashapon_S2C implements IS2C {
	//    optional string name = 1;
	name?:string;

	//    optional gameDef.SReward reward = 2;
	reward?:SReward_GameDef_S2C;
}

export class GetGashaponRecord_Gashapon_C2S implements IC2S {
	// enum.GashaponType
	type?:number;
}

export class GetGashaponRecordR_Gashapon_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated GashaponRecord infos = 2;
	infos:List<GashaponRecord_Gashapon_S2C>;
}

export class ReFreeTimesP_Gashapon_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional GashaponInfo info = 2;
	info?:GashaponInfo_Gashapon_S2C;
}

export class GetUserGashaponInfos_Gashapon_C2S implements IC2S {
}

export class GetUserGashaponInfosR_Gashapon_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated GashaponInfo infos = 2;
	infos:List<GashaponInfo_Gashapon_S2C>;
}

export class MakeProgressGashapon_Gashapon_C2S implements IC2S {
	//the code of t_gashapon_entry
	entryCode?:number;
}

export class MakeProgressGashaponR_Gashapon_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional GashaponInfo info = 2;
	info?:GashaponInfo_Gashapon_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class GetTimesRewards_Gashapon_C2S implements IC2S {
	// t_gashapon_times.code
	code?:number;

	// enum.GashaponType
	type?:number;
}

export class GetTimesRewardsR_Gashapon_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional GashaponInfo info = 3;
	info?:GashaponInfo_Gashapon_S2C;
}