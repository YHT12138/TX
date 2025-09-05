// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum GuildTranscriptEventT_GuildTranscript_Enum 
{
	Creep = 1,		//怪物
}



export enum GuildTranscriptCreepEventT_GuildTranscript_Enum 
{
	Lower = 1,		//低级
	Middle = 2,		//中级
	High = 3,		//高级
}



export enum GuildTranscriptCreepEventDifficultyT_GuildTranscript_Enum 
{
	Lower = 1,		//低级
	Middle = 2,		//中级
	High = 3,		//高级
}



export class GuildTranscriptKillInfo_GuildTranscript_S2C implements IS2C {
	//    optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	// 击杀血量
	num?:number;
}

export class GuildTranscriptBossLifeInfo_GuildTranscript_S2C implements IS2C {
	//    optional uint32 code = 1;
	code?:number;

	//    optional uint64 maxLife = 2;
	maxLife?:number;

	//    optional uint64 curLife = 3;
	curLife?:number;

	// 站位
	pos?:number;
}

export class GuildTranscriptBossInfo_GuildTranscript_S2C implements IS2C {
	// 已排序
	killInfo:List<GuildTranscriptKillInfo_GuildTranscript_S2C>;

	// 已击杀的关卡无boss血量信息
	bossLifeInfo:List<GuildTranscriptBossLifeInfo_GuildTranscript_S2C>;

	// 关卡id
	sectionId?:number;
}

export class GuildTranscriptInfo_GuildTranscript_S2C implements IS2C {
	// 剩余可挑战次数
	num?:number;

	// 已购买次数
	purchasedNum?:number;

	// 已击杀最大关卡
	killedId?:number;
}

export class GetGuildTranscriptInfo_GuildTranscript_C2S implements IC2S {
}

export class GetGuildTranscriptInfoR_GuildTranscript_S2C implements IS2C {
	//    optional int64 err = 1;
	err?:number;

	//    optional GuildTranscriptInfo info = 2;
	info?:GuildTranscriptInfo_GuildTranscript_S2C;
}

export class GetGuildTranscriptDetailInfo_GuildTranscript_C2S implements IC2S {
	//    optional uint32 id = 1;
	id?:number;
}

export class GetGuildTranscriptDetailInfoR_GuildTranscript_S2C implements IS2C {
	//    optional int64 err = 1;
	err?:number;

	//    optional GuildTranscriptBossInfo bossInfo = 2;
	bossInfo?:GuildTranscriptBossInfo_GuildTranscript_S2C;
}

export class ChallengeGuildTranscript_GuildTranscript_C2S implements IC2S {
	//    optional uint32 id = 1;
	id?:number;

	// 次数不足时，购买的次数
	num?:number;
}

export class ChallengeGuildTranscriptR_GuildTranscript_S2C implements IS2C {
	//    optional int64 err = 1;
	err?:number;

	//    optional GuildTranscriptInfo info = 2;
	info?:GuildTranscriptInfo_GuildTranscript_S2C;

	//    optional GuildTranscriptBossInfo bossInfo = 3;
	bossInfo?:GuildTranscriptBossInfo_GuildTranscript_S2C;

	//    optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 5;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GuildTranscriptInfoP_GuildTranscript_S2C implements IS2C {
	//    optional GuildTranscriptInfo info = 1;
	info?:GuildTranscriptInfo_GuildTranscript_S2C;

	//    optional GuildTranscriptBossInfo bossInfo = 2;
	bossInfo?:GuildTranscriptBossInfo_GuildTranscript_S2C;
}