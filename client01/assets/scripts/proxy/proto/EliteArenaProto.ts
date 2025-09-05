// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SimpleHero_GameDef_S2C, Equip_GameDef_S2C, BaseInfo_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class EliteArenaBattleTeam_EliteArena_S2C implements IS2C {
	// 英雄列表
	heroList:List<SimpleHero_GameDef_S2C>;

	// 英雄列表
	equipList:List<Equip_GameDef_S2C>;

	//optional uint64 fightCap = 3;
	fightCap?:number;
}

export class EliteArenaPlayer_EliteArena_S2C implements IS2C {
	//optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	// 几强
	rank?:number;

	// 投票
	votePlayerId?:number;

	// 投注币
	coin?:number;

	// 战斗的队伍 
	battleTeam?:EliteArenaBattleTeam_EliteArena_S2C;
}

export class SimpleBattle_EliteArena_S2C implements IS2C {
	//optional uint64 leftId = 1;
	leftId?:number;

	//optional uint64 rightId = 2;
	rightId?:number;

	// 战斗uuid
	battleUuid?:string;
}

export class EliteArenaGroup_EliteArena_S2C implements IS2C {
	// 几强小组
	rank?:number;

	//optional uint32 groupId = 2;
	groupId?:number;

	//repeated EliteArenaPlayer players = 3;
	players:List<EliteArenaPlayer_EliteArena_S2C>;

	//repeated SimpleBattle battles = 4;
	battles:List<SimpleBattle_EliteArena_S2C>;
}

export class EliteArenaBattle_EliteArena_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	// 几强
	rank?:number;

	//optional EliteArenaPlayer left = 3;
	left?:EliteArenaPlayer_EliteArena_S2C;

	//optional EliteArenaPlayer right = 4;
	right?:EliteArenaPlayer_EliteArena_S2C;

	// 投票总数
	leftVoteNum?:number;

	// 投票总数
	rightVoteNum?:number;

	// 战斗uuid
	battleUuid?:string;

	// 结果 enum.EBattleResult (等于1时为左边获胜)
	result?:number;

	// 第几轮选拔赛
	roundNum?:number;

	// 左边积分差值
	lGetScore?:number;

	// 右边积分差值
	rGetScore?:number;
}

export class StageInfo_EliteArena_S2C implements IS2C {
	// 阶段 enum.EliteArenaStatus
	status?:number;

	//optional uint64 startDt = 2;
	startDt?:number;

	//optional uint64 endDt = 3;
	endDt?:number;

	// 当前阶段(几强)
	curStage?:number;

	// 选拔赛经历了几轮
	roundNum?:number;
}

export class ZoneInfo_EliteArena_S2C implements IS2C {
	//optional uint32 minServerId = 1;
	minServerId?:number;

	//optional uint32 maxServerId = 2;
	maxServerId?:number;

	// 是否是单服的
	isSingleZone?:boolean;

	// 需求竞技场排名
	requireRank?:number;
}

export class GetEliteArenaInfo_EliteArena_C2S implements IC2S {
}

export class GetEliteArenaInfoR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional EliteArenaPlayer playerInfo = 2;
	playerInfo?:EliteArenaPlayer_EliteArena_S2C;

	// 自己比赛
	selfBattle?:EliteArenaBattle_EliteArena_S2C;

	// 竞猜比赛
	showBattle?:EliteArenaBattle_EliteArena_S2C;

	// 阶段信息
	stageInfo?:StageInfo_EliteArena_S2C;

	// 上一轮前三
	lTop3:List<EliteArenaPlayer_EliteArena_S2C>;

	// 战区参与信息
	zoneInfo?:ZoneInfo_EliteArena_S2C;
}

export class GetEliteArenaGroupInfo_EliteArena_C2S implements IC2S {
}

export class GetEliteArenaGroupInfoR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated EliteArenaGroup groups = 2;
	groups:List<EliteArenaGroup_EliteArena_S2C>;
}

export class Vote_EliteArena_C2S implements IC2S {
	//optional uint64 playerId = 1;
	playerId?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class VoteR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional EliteArenaPlayer playerInfo = 2;
	playerInfo?:EliteArenaPlayer_EliteArena_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetRankBattleRecord_EliteArena_C2S implements IC2S {
	//optional uint64 playerId = 1;
	playerId?:number;

	//optional uint32 rank = 2;
	rank?:number;
}

export class GetRankBattleRecordR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional EliteArenaBattle battle = 2;
	battle?:EliteArenaBattle_EliteArena_S2C;
}

export class GetSelfBattles_EliteArena_C2S implements IC2S {
}

export class GetSelfBattlesR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated EliteArenaBattle battles = 2;
	battles:List<EliteArenaBattle_EliteArena_S2C>;
}

export class VoteRecord_EliteArena_S2C implements IS2C {
	// 输赢 (输是负数)
	num?:number;

	//optional EliteArenaBattle battle = 2;
	battle?:EliteArenaBattle_EliteArena_S2C;
}

export class GetVoteRecords_EliteArena_C2S implements IC2S {
}

export class GetVoteRecordsR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated VoteRecord records = 2;
	records:List<VoteRecord_EliteArena_S2C>;
}

export class EliteArenaStageInfoP_EliteArena_S2C implements IS2C {
	// 阶段信息
	stageInfo?:StageInfo_EliteArena_S2C;
}

export class EliteArenaBattleP_EliteArena_S2C implements IS2C {
	// 自己比赛
	selfBattle?:EliteArenaBattle_EliteArena_S2C;

	// 竞猜比赛
	showBattle?:EliteArenaBattle_EliteArena_S2C;
}

export class EliteArenaPlayerInfoP_EliteArena_S2C implements IS2C {
	//optional EliteArenaPlayer playerInfo = 1;
	playerInfo?:EliteArenaPlayer_EliteArena_S2C;
}

export class EliteArenaVoteNumP_EliteArena_S2C implements IS2C {
	// 投票总数
	leftVoteNum?:number;

	// 投票总数
	rightVoteNum?:number;
}

export class TaskProgress_EliteArena_S2C implements IS2C {
	// enum.TaskSubType
	taskSubType?:number;

	//optional uint32 taskKey = 2;
	taskKey?:number;
}

export class TaskInfo_EliteArena_S2C implements IS2C {
	//repeated TaskProgress progress = 1;
	progress:List<TaskProgress_EliteArena_S2C>;

	// 已领取任务奖励
	targeted:List<number>;
}

export class AchieveInfo_EliteArena_S2C implements IS2C {
	// 成就经验
	exp?:number;

	// 已领取成就奖励
	targeted:List<number>;
}

export class GetTaskInfo_EliteArena_C2S implements IC2S {
}

export class GetTaskInfoR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional TaskInfo taskInfo = 2;
	taskInfo?:TaskInfo_EliteArena_S2C;

	//optional AchieveInfo achieveInfo = 3;
	achieveInfo?:AchieveInfo_EliteArena_S2C;
}

export class GetTaskReward_EliteArena_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;
}

export class GetTaskRewardR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional TaskInfo taskInfo = 3;
	taskInfo?:TaskInfo_EliteArena_S2C;
}

export class GetAchieveReward_EliteArena_C2S implements IC2S {
	//optional uint32 level = 1;
	level?:number;
}

export class GetAchieveRewardR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional AchieveInfo achieveInfo = 3;
	achieveInfo?:AchieveInfo_EliteArena_S2C;
}

export class EliteArenaTaskInfoP_EliteArena_S2C implements IS2C {
	//optional TaskInfo taskInfo = 2;
	taskInfo?:TaskInfo_EliteArena_S2C;

	//optional AchieveInfo achieveInfo = 3;
	achieveInfo?:AchieveInfo_EliteArena_S2C;
}

export class Enter_EliteArena_C2S implements IC2S {
}

export class EnterR_EliteArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class CoinRewardP_EliteArena_S2C implements IS2C {
	//optional gameDef.SClientCost clientCost = 1;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}