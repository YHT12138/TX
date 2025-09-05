// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { TransformHero_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export class TransformInfo_TransformHero_S2C implements IS2C {
	// 改造，当前进度
	transformProGress?:number;

	// 改造总进度
	transformTotalProGress?:number;

	// 改造任务 json
	transformTaskKey?:string;

	// 正在改造的英雄uuid
	transFormingUuid?:string;

	// 最近改造时间戳
	transformUpdateDt?:number;

	// 观看广告减少英雄改造时间次数
	adReduceProgressTimes?:number;

	// 观看广告减少英雄改造进度时间
	adReduceProgressDt?:number;
}

export class GetTransformHeroInfo_TransformHero_C2S implements IC2S {
}

export class GetTransformHeroInfoR_TransformHero_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.TransformHero heroList = 2;
	heroList:List<TransformHero_GameDef_S2C>;

	//optional TransformInfo transformInfo = 3;
	transformInfo?:TransformInfo_TransformHero_S2C;
}

export class TransformHero_TransformHero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class TransformHeroR_TransformHero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 增量
	heroList:List<TransformHero_GameDef_S2C>;

	//optional TransformInfo transformInfo = 4;
	transformInfo?:TransformInfo_TransformHero_S2C;
}

export class ChooseTransformBuff_TransformHero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	// <阶段, skillId> skillId
	choice:Dictionary<number,number>;
}

export class ChooseTransformBuffR_TransformHero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.TransformHero hero = 2;
	hero?:TransformHero_GameDef_S2C;
}

export class FinishTransformHero_TransformHero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class FinishTransformHeroR_TransformHero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.TransformHero hero = 3;
	hero?:TransformHero_GameDef_S2C;

	//optional TransformInfo transformInfo = 4;
	transformInfo?:TransformInfo_TransformHero_S2C;
}

export class ResetTransformHeroBuff_TransformHero_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class ResetTransformHeroBuffR_TransformHero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.TransformHero hero = 3;
	hero?:TransformHero_GameDef_S2C;
}

export class TransformHeroP_TransformHero_S2C implements IS2C {
	// repeated gameDef.TransformHero heroList		
	//optional TransformInfo transformInfo = 2;
	transformInfo?:TransformInfo_TransformHero_S2C;
}

export class TransformHeroSecondP_TransformHero_S2C implements IS2C {
	// 增量
	heroList:List<TransformHero_GameDef_S2C>;

	//optional TransformInfo transformInfo = 2;
	transformInfo?:TransformInfo_TransformHero_S2C;
}

export class GetTransformingHeroInfo_TransformHero_C2S implements IC2S {
}

export class GetTransformingHeroInfoR_TransformHero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// repeated gameDef.TransformHero heroList		
	//optional TransformInfo transformInfo = 3;
	transformInfo?:TransformInfo_TransformHero_S2C;
}

export class ReduceTransformingTimeByAD_TransformHero_C2S implements IC2S {
}

export class ReduceTransformingTimeByADR_TransformHero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TransformInfo transformInfo = 3;
	transformInfo?:TransformInfo_TransformHero_S2C;
}

export class ReduceTransformingTimeByItem_TransformHero_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class ReduceTransformingTimeByItemR_TransformHero_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TransformInfo transformInfo = 2;
	transformInfo?:TransformInfo_TransformHero_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}