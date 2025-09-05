// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SCrystalTower_CrystalTower_S2C implements IS2C {
	// 已领取的宝箱奖励
	targeted:List<number>;
}

export class GetCrystalTowerInfo_CrystalTower_C2S implements IC2S {
}

export class GetCrystalTowerInfoR_CrystalTower_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional SCrystalTower info = 2;
	info?:SCrystalTower_CrystalTower_S2C;
}

export class ReceiveTargetReward_CrystalTower_C2S implements IC2S {
	//    optional int32 code = 1;
	code?:number;
}

export class ReceiveTargetRewardR_CrystalTower_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional SCrystalTower info = 2;
	info?:SCrystalTower_CrystalTower_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}