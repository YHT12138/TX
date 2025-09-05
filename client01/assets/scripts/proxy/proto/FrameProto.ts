// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class FrameInfo_Frame_S2C implements IS2C {
	//    optional uint64 frameId = 1;        
	frameId?:number;

	//过期时间
	expiredDt?:number;
}

export class GetFrameInfo_Frame_C2S implements IC2S {
}

export class GetFrameInfoR_Frame_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated FrameInfo frameList = 2;
	frameList:List<FrameInfo_Frame_S2C>;
}

export class ActivateFrame_Frame_C2S implements IC2S {
	//    optional uint64 frameId = 1;
	frameId?:number;
}

export class ActivateFrameR_Frame_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class PushFrameInfoP_Frame_S2C implements IS2C {
	//    repeated FrameInfo frameList = 1;
	frameList:List<FrameInfo_Frame_S2C>;

	//当前穿戴的头像框
	frame?:string;
}