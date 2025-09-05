// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";


export class FishInfo_FishTank_S2C implements IS2C {
	//pos
	pos?:number;

	//鱼
	uuid?:string;
}

export class FishInfos_FishTank_S2C implements IS2C {
	// 单鱼数据
	fishInfo:List<FishInfo_FishTank_S2C>;
}

export class FishTankClientInfo_FishTank_S2C implements IS2C {
	// 置物坊编号
	heroUuid?:string;

	// 当前等级
	level?:number;

	//突破记录
	fishTankUpGradeRecord:List<number>;

	// 鱼【type = 【pos = uuid】】
	fishInfos:Dictionary<number,FishInfos_FishTank_S2C>;
}

export class FishTankUpGrade_FishTank_C2S implements IC2S {
	//    optional string heroUuid = 1;
	heroUuid?:string;
}

export class FishTankUpGradeR_FishTank_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//置物坊数据
	fishTankClientInfo?:FishTankClientInfo_FishTank_S2C;
}

export class PutInFishTank_FishTank_C2S implements IC2S {
	//    optional string heroUuid = 1;
	heroUuid?:string;

	//    optional string fishUuid = 2;
	fishUuid?:string;

	//    optional uint32 pos = 3;
	pos?:number;
}

export class PutInFishTankR_FishTank_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//置物坊数据
	fishTankClientInfo?:FishTankClientInfo_FishTank_S2C;
}

export class GetFishTankClientInfo_FishTank_C2S implements IC2S {
}

export class GetFishTankClientInfoR_FishTank_S2C implements IS2C {
	//    optional uint32 err = 1; 
	err?:number;

	// 置物坊数据
	fishTankClientInfo:List<FishTankClientInfo_FishTank_S2C>;
}

export class TakeOutFishTank_FishTank_C2S implements IC2S {
	//    optional string heroUuid = 1;
	heroUuid?:string;

	//    optional string fishUuid = 2;
	fishUuid?:string;
}

export class TakeOutFishTankR_FishTank_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//置物坊数据
	fishTankClientInfo?:FishTankClientInfo_FishTank_S2C;
}

export class FishTankClientInfoP_FishTank_S2C implements IS2C {
	//置物坊数据
	fishTankList:List<FishTankClientInfo_FishTank_S2C>;
}