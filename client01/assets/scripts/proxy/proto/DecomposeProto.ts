// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C, UuidCostInfo_GameDef_S2C, CodeCostInfo_GameDef_S2C, SClientCost_GameDef_S2C, SClientRewardPreview_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class DecomposeCoreInfo_Decompose_S2C implements IS2C {
	// enum.EEntityType
	type?:number;

	// 已分解的数量
	num?:number;

	// 已领取奖励
	target:List<number>;
}

export class DecomposeInfo_Decompose_S2C implements IS2C {
	//    repeated DecomposeCoreInfo coreInfo = 1;
	coreInfo:List<DecomposeCoreInfo_Decompose_S2C>;
}

export class GetDecomposeInfo_Decompose_C2S implements IC2S {
}

export class GetDecomposeInfoR_Decompose_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional DecomposeInfo info = 2;
	info?:DecomposeInfo_Decompose_S2C;
}

export class GetDecomposeRewards_Decompose_C2S implements IC2S {
	// enum.EEntityType
	type?:number;
}

export class GetDecomposeRewardsR_Decompose_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional DecomposeInfo info = 3;
	info?:DecomposeInfo_Decompose_S2C;
}

export class Decompose_Decompose_C2S implements IC2S {
	// enum.EntityType
	type?:number;

	// 宠物
	petUuids:List<UuidCostInfo_GameDef_S2C>;

	// 物品
	itemList:List<CodeCostInfo_GameDef_S2C>;

	// 装备
	equipUuids:List<UuidCostInfo_GameDef_S2C>;

	// 英雄
	heroUuids:List<UuidCostInfo_GameDef_S2C>;

	// 护身符
	runeUuids:List<UuidCostInfo_GameDef_S2C>;
	// 魂玉
	soulJadeUuids:List<UuidCostInfo_GameDef_S2C>;
}

export class DecomposeR_Decompose_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//    optional DecomposeInfo info = 4;
	info?:DecomposeInfo_Decompose_S2C;
}

export class DecomposePreview_Decompose_C2S implements IC2S {
	// enum.EntityType
	type?:number;

	// 宠物
	petUuids:List<UuidCostInfo_GameDef_S2C>;

	// 物品
	itemList:List<CodeCostInfo_GameDef_S2C>;

	// 装备
	equipUuids:List<UuidCostInfo_GameDef_S2C>;

	// 英雄
	heroUuids:List<UuidCostInfo_GameDef_S2C>;

	// 护身符
	runeUuids:List<UuidCostInfo_GameDef_S2C>;

	// 魂玉
	soulJadeUuids:List<UuidCostInfo_GameDef_S2C>;
}

export class DecomposePreviewR_Decompose_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 保留字段
	costPreview?:SClientCost_GameDef_S2C;

	//    optional gameDef.SClientRewardPreview rewardPreview = 3;
	rewardPreview?:SClientRewardPreview_GameDef_S2C;
}