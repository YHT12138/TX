// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class ReplaceHeroInfo_Replacement_S2C implements IS2C {
	// 当前置换的英雄uuid
	uuid?:string;

	// 置换后的英雄code
	code?:number;
}

export class GetReplaceInfo_Replacement_C2S implements IC2S {
}

export class GetReplaceInfoR_Replacement_S2C implements IS2C {
	//optional int64 err            = 1;
	err?:number;

	//optional ReplaceHeroInfo info = 2;
	info?:ReplaceHeroInfo_Replacement_S2C;
}

export class ReplaceHero_Replacement_C2S implements IC2S {
	// 英雄uuid
	uuid?:string;
}

export class ReplaceHeroR_Replacement_S2C implements IS2C {
	//optional int64 err                      = 1;
	err?:number;

	//optional ReplaceHeroInfo info           = 2;
	info?:ReplaceHeroInfo_Replacement_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class AffirmReplaceHero_Replacement_C2S implements IC2S {
	// 准备置换的英雄uuid
	uuid?:string;

	// 是否置换
	isReplace?:boolean;
}

export class AffirmReplaceHeroR_Replacement_S2C implements IS2C {
	//optional int64 err                          = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost     = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional ReplaceHeroInfo info               = 4;
	info?:ReplaceHeroInfo_Replacement_S2C;
}

export class HeroRecycle_Replacement_C2S implements IC2S {
	// 准备置换的英雄code
	code?:number;

	// 置换的数量
	num?:number;
}

export class HeroRecycleR_Replacement_S2C implements IS2C {
	//optional int64 err                          = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost     = 3;
	clientCost?:SClientCost_GameDef_S2C;
}