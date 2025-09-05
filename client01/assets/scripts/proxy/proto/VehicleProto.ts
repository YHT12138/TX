// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { VehicleInfo_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, Summoner_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class getVehicleInfo_Vehicle_C2S implements IC2S {
}

export class getVehicleInfoR_Vehicle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.VehicleInfo vehicleInfo = 2;
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class vehicleUpGrade_Vehicle_C2S implements IC2S {
	//提升的等级
	lv?:number;
}

export class vehicleUpGradeR_Vehicle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.VehicleInfo vehicleInfo = 3;
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class vehicleUpStarLv_Vehicle_C2S implements IC2S {
	//    optional uint32 code = 1;
	code?:number;
}

export class vehicleUpStarLvR_Vehicle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.VehicleInfo vehicleInfo = 3;
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class vehiclePutOn_Vehicle_C2S implements IC2S {
	//宠物的uuid    不传为脱下
	code?:number;

	//英雄的uuid
	heroUuid?:string;
}

export class vehiclePutOnR_Vehicle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.VehicleInfo vehicleInfo = 2;
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class vehicleRollBack_Vehicle_C2S implements IC2S {
	//宠物的uuid
	code?:number;
}

export class vehicleRollBackR_Vehicle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.VehicleInfo vehicleInfo = 4;
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class vehiclePutOnSummoner_Vehicle_C2S implements IC2S {
	//宠物的uuid
	code?:number;
}

export class vehiclePutOnSummonerR_Vehicle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Summoner summonerInfo = 2;
	summonerInfo?:Summoner_GameDef_S2C;
}

export class vehicleListP_Vehicle_S2C implements IS2C {
	//    optional gameDef.VehicleInfo vehicleInfo = 1;
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class vehicleRefine_Vehicle_C2S implements IC2S {
	//提升的精炼等级
	lv?:number;
}

export class vehicleRefineR_Vehicle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.VehicleInfo vehicleInfo = 2;
	vehicleInfo?:VehicleInfo_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}