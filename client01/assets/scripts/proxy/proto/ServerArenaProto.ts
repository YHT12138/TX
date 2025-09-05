// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, BattleRecord_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SChalInfo_ServerArena_S2C implements IS2C {
	//optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	// 排名
	rank?:number;

	// 积分
	grade?:number;
}

export class SServerArenaInfo_ServerArena_S2C implements IS2C {
	// 积分
	grade?:number;

	// 排名
	rank?:number;

	// 今日挑战次数
	dailyCount?:number;

	// 已购买挑战次数
	buyChalCount?:number;
}

export class GetServerArenaInfo_ServerArena_C2S implements IC2S {
}

export class GetServerArenaInfoR_ServerArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 基本信息
	info?:SServerArenaInfo_ServerArena_S2C;

	// 是否参赛
	inWar?:boolean;

	// 赛区类型 enum.ServerArenaType
	warType?:number;
}

export class Challenge_ServerArena_C2S implements IC2S {
	// 目标playerId
	targetId?:number;
}

export class ChallengeR_ServerArena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 基本信息
	info?:SServerArenaInfo_ServerArena_S2C;

	// 挑战列表
	chalList:List<SChalInfo_ServerArena_S2C>;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 5;
	clientCost?:SClientCost_GameDef_S2C;

	// 配合表现需要的key
	key?:string;
}

export class Refresh_ServerArena_C2S implements IC2S {
}

export class RefreshR_ServerArena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 挑战列表
	chalList:List<SChalInfo_ServerArena_S2C>;
}

export class BuyChallengeCount_ServerArena_C2S implements IC2S {
	// 次数
	num?:number;
}

export class BuyChallengeCountR_ServerArena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 基本信息
	info?:SServerArenaInfo_ServerArena_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class GetBattleRecord_ServerArena_C2S implements IC2S {
}

export class GetBattleRecordR_ServerArena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.BattleRecord records = 2;
	records:List<BattleRecord_GameDef_S2C>;
}

export class UseCountItem_ServerArena_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class UseCountItemR_ServerArena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 基本信息
	info?:SServerArenaInfo_ServerArena_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}