// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SBasePet_GameDef_S2C, BaseInfo_GameDef_S2C, CommonRankItem_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export enum EliminationArenaStage_EliminationArena_Enum 
{
	GroupStage = 1,		//小组赛阶段
	RoundOf32 = 2,		//64进32
	RoundOf16 = 3,		//32进16
	RoundOf8 = 4,		//16进8
	Quarterfinals = 5,		//8进4
	Semifinals = 6,		//半决赛
	Finals = 7,		//决赛
}



export enum EliminationArenaStatus_EliminationArena_Enum 
{
	Close = 0,		//玩家筛选阶段
	Adjust = 1,		//布阵阶段
	LockTeam = 2,		//锁阵容时间
	Battle = 3,		//战斗阶段
	Account = 4,		//结算阶段
	Relax = 5,		//休战阶段
}



export class TeamInfo_EliminationArena_S2C implements IS2C {
	//队伍信息
	attackTeam:List<SBasePet_GameDef_S2C>;
}

export class TeamBattleRecord_EliminationArena_S2C implements IS2C {
	//上阵队伍id
	teamId?:number;

	//enum.EBattleResult
	result?:number;

	//战报uuid
	battleUuid?:string;

	//挑战玩家造成的伤害
	challengerHurt?:number;

	//对手玩家造成的伤害
	beChallengerHurt?:number;
}

export class TeamHeroList_EliminationArena_S2C implements IS2C {
	//上阵队伍id
	teamId?:number;

	//挑战玩家队伍
	challengerTeam?:TeamInfo_EliminationArena_S2C;

	//对手玩家队伍
	beChallengerTeam?:TeamInfo_EliminationArena_S2C;

	//挑战队伍是否隐藏
	challengerHidden?:boolean;

	//对手队伍是否隐藏
	beChallengerHidden?:boolean;
}

export class BattleRecord_EliminationArena_S2C implements IS2C {
	//查询的玩家
	challenger?:number;

	//对手玩家
	beChallenger?:number;

	//战斗时间
	battleDt?:number;

	//上阵队伍战斗记录
	teamBattleRecords:List<TeamBattleRecord_EliminationArena_S2C>;

	//战斗轮次(只用于小组赛的轮次显示)
	round?:number;

	//战斗分组(依次有32组，16组，8组，4组，2组，2组)
	groupId?:number;

	//上阵阵容
	teamHeroList:List<TeamHeroList_EliminationArena_S2C>;
}

export class RoundBattleInfo_EliminationArena_S2C implements IS2C {
	//第几阶段
	stage?:number;

	//每轮对战表
	records:List<BattleRecord_EliminationArena_S2C>;
}

export class GetBattleList_EliminationArena_C2S implements IC2S {
	//玩家id
	playerId?:number;

	//第几阶段
	stage?:number;
}

export class GetBattleListR_EliminationArena_S2C implements IS2C {
	//optional uint32 err       = 1;
	err?:number;

	//本轮参与的玩家baseInfo
	baseInfos:List<BaseInfo_GameDef_S2C>;

	//本轮玩家以及战斗信息
	roundBattleInfos:List<RoundBattleInfo_EliminationArena_S2C>;

	//  <玩家id,排名>
	playerRankMap:Dictionary<number,number>;
}

export class RoundBattleInfo2_EliminationArena_S2C implements IS2C {
	//第几阶段
	stage?:number;

	//每轮对战表
	records:List<BattleRecord_EliminationArena_S2C>;
}

export class BattleScheduleInfo_EliminationArena_S2C implements IS2C {
	//战斗信息
	roundBattleInfos:List<RoundBattleInfo2_EliminationArena_S2C>;
}

export class GetBattleScheduleList_EliminationArena_C2S implements IC2S {
}

export class GetBattleScheduleListR_EliminationArena_S2C implements IS2C {
	//optional uint32 err        = 1;
	err?:number;

	//本轮参与的玩家baseInfo
	baseInfos:List<BaseInfo_GameDef_S2C>;

	//本轮玩家以及战斗信息
	battleScheduleInfos:List<BattleScheduleInfo_EliminationArena_S2C>;
}

export class GetRanks_EliminationArena_C2S implements IC2S {
	// 小组赛小组id
	groupId?:number;
}

export class GetRanksR_EliminationArena_S2C implements IS2C {
	//错误码
	err?:number;

	// 玩家自己的排名信息
	selfRank?:CommonRankItem_GameDef_S2C;

	//排行榜
	ranks:List<CommonRankItem_GameDef_S2C>;
}

export class ThumbsUpRecords_EliminationArena_S2C implements IS2C {
	//optional uint32 season = 1;
	season?:number;

	//点赞记录
	thumbsUpRecord:Dictionary<number,number>;
}

export class GetEliminationArenaInfo_EliminationArena_C2S implements IC2S {
}

export class GetEliminationArenaInfoR_EliminationArena_S2C implements IS2C {
	//optional uint32 err    = 1;
	err?:number;

	// 武神大会当前阶段
	stage?:number;

	// 自己所在阶段(0代表未参加，其余代表所在阶段,若小于武神大会当前阶段，则代表已被淘汰)
	selfStage?:number;

	// 武神大会小组赛所在小组id
	groupId?:number;

	// 武神大会小组赛积分
	score?:number;

	// 额外信息
	ext?:string;

	//点赞记录
	thumbsUpRecords:List<ThumbsUpRecords_EliminationArena_S2C>;

	// 赛季
	season?:number;

	// 隐藏的队伍列表
	teamIds:List<number>;
}

export class FightPlayerInfo_EliminationArena_S2C implements IS2C {
	//optional uint32 playerId = 1;
	playerId?:number;

	// 热度 下注给我的/总下注数 *1000 *随机数
	heatDegree?:number;

	// 赔率 * 100
	betRate?:number;

	// 排名
	rank?:number;
}

export class BattleRecordForBet_EliminationArena_S2C implements IS2C {
	//查询的玩家
	challenger?:BaseInfo_GameDef_S2C;

	//对手玩家
	beChallenger?:BaseInfo_GameDef_S2C;

	//战斗时间
	battleDt?:number;

	//上阵队伍战斗记录
	teamBattleRecords:List<TeamBattleRecord_EliminationArena_S2C>;

	//战斗轮次(只用于小组赛的轮次显示)
	round?:number;

	//战斗分组(依次有32组，16组，8组，4组，2组，2组)
	groupId?:number;

	//repeated TeamHeroList heroList= 7;
	heroList:List<TeamHeroList_EliminationArena_S2C>;
}

export class BattleBetInfo_EliminationArena_S2C implements IS2C {
	// 战斗id
	uuid?:string;

	// <玩家id,FightPlayerInfo>
	fightPlayers:Dictionary<number,FightPlayerInfo_EliminationArena_S2C>;

	// 有结果的时候才会下发
	battleUuids:List<string>;

	// 战斗信息
	battleInfo?:BattleRecordForBet_EliminationArena_S2C;
}

export class HistoryBetInfo_EliminationArena_S2C implements IS2C {
	// 给哪个玩家下注, 下注了多少筹码
	betPlayerId:Dictionary<number,number>;

	//optional BattleBetInfo betInfo = 2;
	betInfo?:BattleBetInfo_EliminationArena_S2C;

	//optional uint32 stage = 3;
	stage?:number;

	// 赢了多少，0值是输，undefined是没出结果
	betResult?:number;
}

export class PlayerBetInfo_EliminationArena_S2C implements IS2C {
	// 玩家的筹码数量
	betChip?:number;

	// 给哪个玩家下注, 下注了多少筹码
	betPlayerId:Dictionary<number,number>;

	// 历史下注
	historyInfos:List<HistoryBetInfo_EliminationArena_S2C>;
}

export class GetBetInfo_EliminationArena_C2S implements IC2S {
}

export class GetBetInfoR_EliminationArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 玩家自己的信息
	playerInfo?:PlayerBetInfo_EliminationArena_S2C;

	// 可下注的战斗 信息
	betInfos:List<BattleBetInfo_EliminationArena_S2C>;

	//optional uint32 stage = 4;
	stage?:number;
}

export class RewardBetChipP_EliminationArena_S2C implements IS2C {
	// 在线或者玩家
	clientRewards?:SClientReward_GameDef_S2C;
}

export class EliminationArenaBet_EliminationArena_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	// 下注
	betPlayerId?:number;

	// 下注筹码数量
	chip?:number;
}

export class EliminationArenaBetR_EliminationArena_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 玩家的筹码数量
	betChip?:number;
}

export class TopDataInfo_EliminationArena_S2C implements IS2C {
	// 名次
	rank?:number;

	// playerId
	playerId?:number;

	// 被点赞数
	thumbsUpTimes?:number;
}

export class HistoryTopData_EliminationArena_S2C implements IS2C {
	// 赛季数
	season?:number;

	//历史数据<season, TopData>
	topDataInfo:List<TopDataInfo_EliminationArena_S2C>;
}

export class GetHistoryTopData_EliminationArena_C2S implements IC2S {
}

export class GetHistoryTopDataR_EliminationArena_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//历史数据<season, TopData>
	historyTopData:List<HistoryTopData_EliminationArena_S2C>;

	// 基础信息
	baseInfos:List<BaseInfo_GameDef_S2C>;
}

export class EliminationArenaThumbsUp_EliminationArena_C2S implements IC2S {
	//被点赞玩家
	playerId?:number;

	//点赞次数
	times?:number;

	//赛季数
	season?:number;
}

export class EliminationArenaThumbsUpR_EliminationArena_S2C implements IS2C {
	//错误码
	err?:number;

	//被点赞的玩家单个人数据
	rankThumbsUpRecordMap:Dictionary<number,number>;

	//点赞记录
	thumbsUpRecords:List<ThumbsUpRecords_EliminationArena_S2C>;

	//奖励
	clientReward?:SClientReward_GameDef_S2C;
}

export class GetServerArenaHistoryRanks_EliminationArena_C2S implements IC2S {
}

export class GetServerArenaHistoryRanksR_EliminationArena_S2C implements IS2C {
	//错误码
	err?:number;

	// 玩家自己的排名信息
	selfRank?:CommonRankItem_GameDef_S2C;

	//排行榜
	ranks:List<CommonRankItem_GameDef_S2C>;
}

export class GetRedPacketData_EliminationArena_C2S implements IC2S {
}

export class GetRedPacketDataR_EliminationArena_S2C implements IS2C {
	//错误码
	err?:number;

	//当前阶段
	curStage?:number;

	//可领取玩家id
	playerIds:List<number>;

	// 基础信息
	baseInfos:List<BaseInfo_GameDef_S2C>;
}

export class ReceiveRedPacket_EliminationArena_C2S implements IC2S {
	//要领取何人的红包
	playerId?:number;
}

export class ReceiveRedPacketR_EliminationArena_S2C implements IS2C {
	//错误码
	err?:number;

	//奖励
	clientReward?:SClientReward_GameDef_S2C;

	//剩余可领取玩家id
	playerIds:List<number>;

	// 基础信息
	baseInfos:List<BaseInfo_GameDef_S2C>;
}

export class HiddenTeam_EliminationArena_C2S implements IC2S {
	//需要隐藏的队伍列表
	teamIds:List<number>;
}

export class HiddenTeamR_EliminationArena_S2C implements IS2C {
	//错误码
	err?:number;

	//被隐藏的队伍列表
	teamIds:List<number>;
}