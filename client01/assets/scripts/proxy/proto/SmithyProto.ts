// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, SClientRewardPreview_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SmithyInfo_Smithy_S2C implements IS2C {
	// 总共打铁次数
	num?:number;
}

export class GetSmithyInfo_Smithy_C2S implements IC2S {
}

export class GetSmithyInfoR_Smithy_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional SmithyInfo info = 2;
	info?:SmithyInfo_Smithy_S2C;
}

export class SmithyForgeIron_Smithy_C2S implements IC2S {
	// 打铁次数
	num?:number;
}

export class SmithyForgeIronR_Smithy_S2C implements IS2C {
	//optional int32 err                                  = 1;
	err?:number;

	//optional SmithyInfo info                            = 2;
	info?:SmithyInfo_Smithy_S2C;

	//optional gameDef.SClientCost clientCost             = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward         = 4;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientRewardPreview rewardPreview = 5;
	rewardPreview?:SClientRewardPreview_GameDef_S2C;
}