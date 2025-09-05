// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { HeroSkill_GameDef_S2C, CommonRankItem_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SWchessBattleTeam_BattleDef_S2C, SEntityResult_BattleDef_S2C, SBattleInfo_BattleDef_S2C } from "./BattleDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SWchessHero_Wchess_S2C implements IS2C {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional int32 code = 2;
	code?:number;

	// 属性 （可考虑不给）
	attr?:string;

	// 位置 1 ~ 6 在阵上
	pos?:number;

	//    optional uint32 starLevel = 5;
	starLevel?:number;

	//    repeated gameDef.HeroSkill skillList = 6;
	skillList:List<HeroSkill_GameDef_S2C>;

	//    optional uint64 fightCap = 7;
	fightCap?:number;
}

export class SWchessPlayer_Wchess_S2C implements IS2C {
	// 名字
	name?:string;

	// 等级
	level?:number;

	// 头像
	avatar?:string;

	// 剩余血量
	life?:number;

	// 经验
	exp?:number;

	// 金币
	gold?:number;

	// 玩家id
	uuid?:string;

	// 玩家死亡时间戳
	dt?:number;

	// 是否自动刷新手牌
	isAutoRefresh?:boolean;

	// 连胜(BattleResultWin*10000 + n)/连败(BattleResultLose*10000 + n)/0
	winLoseStreak?:number;

	// 战斗uuid
	battleRecordList:List<BattleRecordInfo_Wchess_S2C>;

	// 玩家是否离开游戏
	isExited?:boolean;

	// 玩家上阵信息【【pos:code】,【pos:code】】json压缩
	stationList?:string;

	// 胜利场数
	winNum?:number;

	// 失败场数
	loseNum?:number;

	// 击杀英雄数
	killNum?:number;

	// 积分
	grade?:number;

	// 历史最高积分
	hGrade?:number;

	// 段位奖励
	starLevelTargeted:List<number>;

	// 排名（房间内）
	rank?:number;

	// 赛季历史最高排名（房间外）
	maxRank?:number;

	//对手uuid
	oppUuid?:string;

	//头像框
	frame?:string;
}

export class SWchessRoom_Wchess_S2C implements IS2C {
	// 房间id
	id?:number;

	// 房间玩家
	players:List<SWchessPlayer_Wchess_S2C>;

	// 房间状态, enum.EWchessRoomStatus
	status?:number;

	// 状态变化时间
	dt?:number;

	//    optional string leader = 5; 
	leader?:string;

	// 玩家自己的uuid
	uuid?:string;

	// 服务器时间
	sysDt?:number;

	// 对手列表
	opponentList:List<SOpponentInfo_Wchess_S2C>;

	// 赛季结算时间
	endDt?:number;
}

export class SWchessCard_Wchess_S2C implements IS2C {
	//    optional uint32 pos = 1;
	pos?:number;

	//    optional uint32 code = 2;
	code?:number;
}

export class GetWchessRoomInfo_Wchess_C2S implements IC2S {
}

export class GetWchessRoomInfoR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SWchessRoom info = 2;
	info?:SWchessRoom_Wchess_S2C;
}

export class CreateRoom_Wchess_C2S implements IC2S {
}

export class CreateRoomR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SWchessRoom info = 2;
	info?:SWchessRoom_Wchess_S2C;
}

export class JoinRoom_Wchess_C2S implements IC2S {
	// 房间id
	id?:number;
}

export class JoinRoomR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SWchessRoom info = 2;
	info?:SWchessRoom_Wchess_S2C;
}

export class StartMatch_Wchess_C2S implements IC2S {
}

export class StartMatchR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SWchessRoom info = 2;
	info?:SWchessRoom_Wchess_S2C;
}

export class EndMatch_Wchess_C2S implements IC2S {
}

export class EndMatchR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SWchessRoom info = 2;
	info?:SWchessRoom_Wchess_S2C;
}

export class LeaveRoom_Wchess_C2S implements IC2S {
}

export class LeaveRoomR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SWchessRoom info = 2;
	info?:SWchessRoom_Wchess_S2C;
}

export class GetHeroList_Wchess_C2S implements IC2S {
}

export class GetHeroListR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated SWchessHero heroList = 2;
	heroList:List<SWchessHero_Wchess_S2C>;

	// 手牌
	cards:List<SWchessCard_Wchess_S2C>;
}

export class ChangeCard_Wchess_C2S implements IC2S {
}

export class ChangeCardR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 更新玩家信息
	player?:SWchessPlayer_Wchess_S2C;

	// 手牌
	cards:List<SWchessCard_Wchess_S2C>;
}

export class BuyCard_Wchess_C2S implements IC2S {
	//    optional uint32 pos = 1;
	pos?:number;
}

export class BuyCardR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 更新玩家信息
	player?:SWchessPlayer_Wchess_S2C;

	//    repeated SWchessHero heroList = 3;
	heroList:List<SWchessHero_Wchess_S2C>;

	// 手牌
	cards:List<SWchessCard_Wchess_S2C>;
}

export class PutOnHero_Wchess_C2S implements IC2S {
	// 原始位置
	oPos?:number;

	// 目标位置
	tPos?:number;
}

export class PutOnHeroR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 返回所有的英雄
	heroList:List<SWchessHero_Wchess_S2C>;
}

export class ChangeFormation_Wchess_C2S implements IC2S {
	// 原始位置
	oPos?:number;

	// 目标位置
	tPos?:number;
}

export class ChangeFormationR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 只返回位置变化的英雄
	heroList:List<SWchessHero_Wchess_S2C>;
}

export class WchessRoomInfoP_Wchess_S2C implements IS2C {
	//    optional SWchessRoom info = 1;
	info?:SWchessRoom_Wchess_S2C;
}

export class BattleResultP_Wchess_S2C implements IS2C {
	//enum.EBattleResult
	result?:number;

	// 初始阵营信息
	teams:List<SWchessBattleTeam_BattleDef_S2C>;

	// 战斗数据汇总
	entityResults:List<SEntityResult_BattleDef_S2C>;

	//    optional battleDef.SBattleInfo battleInfo = 4;
	battleInfo?:SBattleInfo_BattleDef_S2C;

	//    optional bool isSelf = 5;
	isSelf?:boolean;
}

export class HeroListP_Wchess_S2C implements IS2C {
	//    repeated SWchessHero heroList = 1;
	heroList:List<SWchessHero_Wchess_S2C>;
}

export class SellCard_Wchess_C2S implements IC2S {
	//    optional uint32 pos = 1;
	pos?:number;

	// 服务端使用pos找寻位置，但是需要用uuid做校验
	uuid?:string;
}

export class SellCardR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 更新玩家信息
	player?:SWchessPlayer_Wchess_S2C;

	//    repeated SWchessHero heroList = 3; 
	heroList:List<SWchessHero_Wchess_S2C>;
}

export class GetCardList_Wchess_C2S implements IC2S {
}

export class GetCardListR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 手牌
	cards:List<SWchessCard_Wchess_S2C>;
}

export class LockAutoRefreshCards_Wchess_C2S implements IC2S {
}

export class LockAutoRefreshCardsR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SWchessPlayer player = 2;
	player?:SWchessPlayer_Wchess_S2C;
}

export class BarrageInfo_Wchess_S2C implements IS2C {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional uint32 code = 2;
	code?:number;

	// 弹幕产生时间戳
	dt?:number;
}

export class BarrageListP_Wchess_S2C implements IS2C {
	//    repeated BarrageInfo barrageList = 1;
	barrageList:List<BarrageInfo_Wchess_S2C>;
}

export class BuyExp_Wchess_C2S implements IC2S {
	//    optional uint32 id = 1;
	id?:number;
}

export class BuyExpR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SWchessPlayer player = 2;
	player?:SWchessPlayer_Wchess_S2C;
}

export class BattleRecordInfo_Wchess_S2C implements IS2C {
	//    optional string uuid = 1;
	uuid?:string;

	//    optional uint64 dt = 2;
	dt?:number;

	//    optional string attackUuid = 3;
	attackUuid?:string;

	//    optional string defenceUuid = 4;
	defenceUuid?:string;

	//    optional uint32 win = 5;
	win?:number;
}

export class BattlePlayerBack_Wchess_C2S implements IC2S {
	// 战斗uuids
	uuid?:string;
}

export class BattlePlayerBackR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;
}

export class ExitChess_Wchess_C2S implements IC2S {
}

export class ExitChessR_Wchess_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;
}

export class BattleDetailInfo_Wchess_S2C implements IS2C {
	//    optional string attackUuid = 1;
	attackUuid?:string;

	//    optional string defenceUuid = 2;
	defenceUuid?:string;

	// enum.EBattleResult
	win?:number;

	// 回合数
	round?:number;

	// 攻方剩余数
	attackNum?:number;

	// 防守方剩余数
	defenceNum?:number;
}

export class BattleDetailListP_Wchess_S2C implements IS2C {
	//    repeated BattleDetailInfo detailList = 1;
	detailList:List<BattleDetailInfo_Wchess_S2C>;
}

export class GetRank_Wchess_C2S implements IC2S {
}

export class GetRankR_Wchess_S2C implements IS2C {
	//错误码
	err?:number;

	// 玩家所属队伍的排名信息
	selfRank?:CommonRankItem_GameDef_S2C;

	// 排行榜
	ranks:List<CommonRankItem_GameDef_S2C>;
}

export class GetStarLevelReward_Wchess_C2S implements IC2S {
	//    optional uint32 starLevel = 1;
	starLevel?:number;
}

export class GetStarLevelRewardR_Wchess_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional SWchessRoom info = 2;
	info?:SWchessRoom_Wchess_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class BattleInfoP_Wchess_S2C implements IS2C {
	// 战报, 只有每回合的数据
	battleInfo?:SBattleInfo_BattleDef_S2C;

	// 回放时为true
	isSelf?:boolean;
}

export class SOpponentInfo_Wchess_S2C implements IS2C {
	//    optional string attackUuid = 1;
	attackUuid?:string;

	//    optional string defenceUuid = 2;
	defenceUuid?:string;
}

export class SWchessResultLog_Wchess_S2C implements IS2C {
	// 战绩uuid   
	resultUuid?:string;

	// 结束时间
	dt?:number;

	// 房间玩家信息
	players:List<SWchessPlayer_Wchess_S2C>;
}

export class GetWchessResultLog_Wchess_C2S implements IC2S {
	//    optional string resultUuid = 1;
	resultUuid?:string;
}

export class GetWchessResultLogR_Wchess_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional SWchessResultLog info = 2;
	info?:SWchessResultLog_Wchess_S2C;
}

export class SPlayerCount_Wchess_S2C implements IS2C {
	//    optional uint64 grade = 1;
	grade?:number;

	//    optional uint64 hGrade = 2;
	hGrade?:number;

	// 每个名次对应的次数
	rankTimes?:string;

	// 近30场战绩历史记录
	records?:string;
}

export class GetWchessPlayerCount_Wchess_C2S implements IC2S {
}

export class GetWchessPlayerCountR_Wchess_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional SPlayerCount info = 2;
	info?:SPlayerCount_Wchess_S2C;
}

export class SHeroCount_Wchess_S2C implements IS2C {
	// t_chess_hero.subType
	subType?:number;

	// 出现次数
	appearTimes?:number;

	// 每个名次对应的次数
	rankTimes?:string;

	// 胜利次数
	successTimes?:number;
}

export class GetWchessHeroCount_Wchess_C2S implements IC2S {
}

export class GetWchessHeroCountR_Wchess_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated SHeroCount info = 2;
	info:List<SHeroCount_Wchess_S2C>;

	// 自走棋总场数
	times?:number;
}

export class GetReservedPlayerCount_Wchess_C2S implements IC2S {
}

export class GetReservedPlayerCountR_Wchess_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional SPlayerCount info = 2;
	info?:SPlayerCount_Wchess_S2C;
}

export class ReceivedAchieveLevel_Wchess_S2C implements IS2C {
	//已领取的等级奖励
	level?:number;

	//领取等级奖励的时间戳
	dt?:number;
}

export class GetAchieveLevel_Wchess_C2S implements IC2S {
}

export class GetAchieveLevelR_Wchess_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional int32 level = 2;
	level?:number;

	//    optional int32 exp = 3;
	exp?:number;

	//    repeated ReceivedAchieveLevel received = 4;
	received:List<ReceivedAchieveLevel_Wchess_S2C>;

	//    optional int32 completeNum = 5;
	completeNum?:number;

	//    optional int32 taskCode = 6;
	taskCode?:number;
}

export class WchessAchieveTask_Wchess_S2C implements IS2C {
	//    optional int32 code = 1;
	code?:number;

	//进度
	key?:number;

	//是否完成任务
	isTarget?:boolean;

	//完成任务的时间
	isTargetDt?:number;
}

export class GetAchieveTaskProgress_Wchess_C2S implements IC2S {
}

export class GetAchieveTaskProgressR_Wchess_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    repeated WchessAchieveTask task = 2;
	task:List<WchessAchieveTask_Wchess_S2C>;
}

export class GetAchieveRewards_Wchess_C2S implements IC2S {
	//C领取成就等级升级奖励		
	//    optional int32 level = 1;
	level?:number;
}

export class GetAchieveRewardsR_Wchess_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class AllCompleteTask_Wchess_S2C implements IS2C {
	//    optional int32 code = 1;
	code?:number;

	//任务完成进度
	key?:number;

	//是否完成任务（如果是累计任务，可能只是进度加一，没有完成整个进度，为false,完成总进度为true，常规任务直接完成后是true）
	isTarget?:boolean;
}

export class WchessTaskP_Wchess_S2C implements IS2C {
	//完成成就任务主动下推给客户端		
	//    repeated AllCompleteTask allTask = 1;
	allTask:List<AllCompleteTask_Wchess_S2C>;
}

export class AchieveLevelP_Wchess_S2C implements IS2C {
	//成就升级主动下推给客户端		
	//    optional int32 level = 1;
	level?:number;
}