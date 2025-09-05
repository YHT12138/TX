// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { ChallengeInfo_GameDef_S2C, BattleRecord_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, MopUpRecord_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class ArenaInfo_Arena_S2C implements IS2C {
	//optional uint32 rank = 1;
	rank?:number;

	//历史最高名次
	hRank?:number;

	//挑战次数相关信息
	challengeInfo?:ChallengeInfo_GameDef_S2C;

	// 历史排名奖励领取记录
	hRankTargeted:List<number>;

	// 挑战次数
	challengeTimes?:number;

	// 次数奖励领取记录
	challengeTargeted:List<number>;
}

export class ArenaPlayerInfo_Arena_S2C implements IS2C {
	//optional uint32 playerId = 1;
	playerId?:number;

	//optional string name = 2;
	name?:string;

	//optional uint32 level = 3;
	level?:number;

	//optional uint32 vLevel = 4;
	vLevel?:number;

	//optional uint32 fightCap = 5;
	fightCap?:number;

	//optional uint32 rank = 6;
	rank?:number;

	//optional string avatar = 8;
	avatar?:string;
}

export class GetArenaInfo_Arena_C2S implements IC2S {
}

export class GetArenaInfoR_Arena_S2C implements IS2C {
	//错误码
	err?:number;

	//竞技场信息  //挑战次数信息
	arenaInfo?:ArenaInfo_Arena_S2C;
}

export class ChangeOpponent_Arena_C2S implements IC2S {
}

export class ChangeOpponentR_Arena_S2C implements IS2C {
	//错误码
	err?:number;

	//竞技场信息
	opponents:List<ArenaPlayerInfo_Arena_S2C>;
}

export class Challenge_Arena_C2S implements IC2S {
	//对手排名
	rank?:number;
}

export class ChallengeR_Arena_S2C implements IS2C {
	//错误码
	err?:number;

	//对手信息
	opponentInfo?:ArenaPlayerInfo_Arena_S2C;

	// 战斗记录
	battleRecord?:BattleRecord_GameDef_S2C;
}

export class GetArenaRecord_Arena_C2S implements IC2S {
}

export class GetArenaRecordR_Arena_S2C implements IS2C {
	//错误码
	err?:number;

	//挑战记录
	arenaRecords:List<BattleRecord_GameDef_S2C>;
}

export class BuyChallengeCount_Arena_C2S implements IC2S {
	//购买次数
	num?:number;
}

export class BuyChallengeCountR_Arena_S2C implements IS2C {
	//错误码
	err?:number;

	//花费
	clientCost?:SClientCost_GameDef_S2C;

	//挑战次数信息
	challengeInfo?:ChallengeInfo_GameDef_S2C;
}

export class ArenaInfoP_Arena_S2C implements IS2C {
	//optional ArenaInfo arenaInfo = 1;
	arenaInfo?:ArenaInfo_Arena_S2C;
}

export class NewArenaRecordP_Arena_S2C implements IS2C {
	//战报
	arenaRecord?:BattleRecord_GameDef_S2C;
}

export class ReceiveHRankReward_Arena_C2S implements IC2S {
	// t_arena_hRankReward.code
	rank?:number;
}

export class ReceiveHRankRewardR_Arena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional ArenaInfo arenaInfo = 3;
	arenaInfo?:ArenaInfo_Arena_S2C;
}

export class ArenaRankRewardP_Arena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional uint32 rank = 3;
	rank?:number;

	//optional uint32 preHRank = 4;
	preHRank?:number;
}

export class MopUp_Arena_C2S implements IC2S {
	//对手排名
	rank?:number;

	// 次数
	count?:number;
}

export class MopUpR_Arena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 奖励
	clientReward?:SClientReward_GameDef_S2C;

	// 扫荡记录
	records:List<MopUpRecord_GameDef_S2C>;

	//挑战次数信息
	challengeInfo?:ChallengeInfo_GameDef_S2C;
}

export class GetChallengeReward_Arena_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;
}

export class GetChallengeRewardR_Arena_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional ArenaInfo arenaInfo = 3;
	arenaInfo?:ArenaInfo_Arena_S2C;
}