// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class ServerBossPlayer_ServerBoss_S2C implements IS2C {
	//    optional uint64 maxHurt = 1;
	maxHurt?:number;

	//    repeated uint64 targeted = 2;
	targeted:List<number>;

	// 剩余挑战次数
	times?:number;

	// 已购买挑战次数
	buyTimes?:number;
}

export class ServerBossGuild_ServerBoss_S2C implements IS2C {
	//    optional uint64 maxHurt = 1;
	maxHurt?:number;

	// 为0表示本轮未参加
	warId?:number;
}

export class ServerBossInfo_ServerBoss_S2C implements IS2C {
	// t_server_boss code
	code?:number;
}

export class GetServerBossInfo_ServerBoss_C2S implements IC2S {
}

export class GetServerBossInfoR_ServerBoss_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional ServerBossPlayer playerInfo = 2;
	playerInfo?:ServerBossPlayer_ServerBoss_S2C;

	//    optional ServerBossInfo bossInfo = 3;
	bossInfo?:ServerBossInfo_ServerBoss_S2C;

	//    optional ServerBossGuild guildInfo = 4;
	guildInfo?:ServerBossGuild_ServerBoss_S2C;
}

export class Challenge_ServerBoss_C2S implements IC2S {
}

export class ChallengeR_ServerBoss_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional ServerBossPlayer playerInfo = 2;
	playerInfo?:ServerBossPlayer_ServerBoss_S2C;

	// 客户端表现
	key?:string;

	//    optional ServerBossGuild guildInfo = 4;
	guildInfo?:ServerBossGuild_ServerBoss_S2C;

	//    optional gameDef.SClientCost clientCost = 5;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetHurtRewards_ServerBoss_C2S implements IC2S {
	//    optional uint32 code = 1;
	code?:number;
}

export class GetHurtRewardsR_ServerBoss_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional uint32 code = 2;
	code?:number;

	//    optional ServerBossPlayer playerInfo = 3;
	playerInfo?:ServerBossPlayer_ServerBoss_S2C;

	//    optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}