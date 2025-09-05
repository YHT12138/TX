// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Equip_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, SClientRewardPreview_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class GetEquipInfo_Equip_C2S implements IC2S {
}

export class GetEquipInfoR_Equip_S2C implements IS2C {
	//optional int64 err                   = 1;
	err?:number;

	//repeated gameDef.Equip equipList = 2;
	equipList:List<Equip_GameDef_S2C>;

}

export class EquipUpGrade_Equip_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	// 升级次数
	num?:number;
}

export class EquipUpGradeR_Equip_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.Equip equip = 2;
	equip?:Equip_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class EquipUpSection_Equip_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class EquipUpSectionR_Equip_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.Equip equip = 2;
	equip?:Equip_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class EquipInfoP_Equip_S2C implements IS2C {
	//repeated gameDef.Equip equipList = 1;
	equipList:List<Equip_GameDef_S2C>;
}

export class RollBackEquip_Equip_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class RollBackEquipR_Equip_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.Equip equip = 4;
	equip?:Equip_GameDef_S2C;
}

export class RollBackEquipPreview_Equip_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class RollBackEquipPreviewR_Equip_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientRewardPreview rewards = 2;
	rewards?:SClientRewardPreview_GameDef_S2C;
}

export class EquipOneKeyUpGrade_Equip_C2S implements IC2S {
	//optional string heroUuid = 1;
	heroUuid?:string;
}

export class EquipOneKeyUpGradeR_Equip_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated gameDef.Equip equipList = 2;
	equipList:List<Equip_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class OneKeyRollBackEquipPreview_Equip_C2S implements IC2S {
	//    optional string heroUuid = 1;
	heroUuid?:string;
}

export class OneKeyRollBackEquipPreviewR_Equip_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientRewardPreview rewards = 2;
	rewards?:SClientRewardPreview_GameDef_S2C;
}

export class OneKeyRollBackEquip_Equip_C2S implements IC2S {
	//    optional string heroUuid = 1;
	heroUuid?:string;
}

export class OneKeyRollBackEquipR_Equip_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//    repeated gameDef.Equip equipList = 4;
	equipList:List<Equip_GameDef_S2C>;
}