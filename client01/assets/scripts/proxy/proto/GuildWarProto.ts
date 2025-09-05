// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C, SimpleHero_GameDef_S2C, GuildBaseInfo_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class WarZoneInfo_GuildWar_S2C implements IS2C {
	// 第几赛区
	id?:number;

	//optional uint64 startDt = 2;
	startDt?:number;

	//optional uint64 endDt = 3;
	endDt?:number;

	// 赛区类型 enum.GuildWarType
	warType?:number;
}

export class WarEnrollInfo_GuildWar_S2C implements IS2C {
	//optional uint32 memberNum = 1;
	memberNum?:number;

	//optional uint64 fightCap = 2;
	fightCap?:number;

	//optional uint64 weekActNum = 3;
	weekActNum?:number;
}

export class WarPlayerEntity_GuildWar_S2C implements IS2C {
	// 玩家基本信息
	baseInfo?:BaseInfo_GameDef_S2C;

	// 英雄列表 只有正在打的自己的公会会有
	heroList:List<SimpleHero_GameDef_S2C>;
}

export class RouteInfo_GuildWar_S2C implements IS2C {
	// 路线id 
	index?:number;

	// 玩家列表
	entities:List<WarPlayerEntity_GuildWar_S2C>;
}

export class WarGuildEntity_GuildWar_S2C implements IS2C {
	// 公会基本信息
	guild?:GuildBaseInfo_GameDef_S2C;

	// 路线信息
	routes:List<RouteInfo_GuildWar_S2C>;

	// 积分
	score?:number;

	// 自己是否报名
	selfEnrolled?:boolean;

	// 每路剩余人数
	leftNums:List<number>;
}

export class BattleRecord_GuildWar_S2C implements IS2C {
	// 发起挑战的玩家
	challenger?:number;

	// 被挑战的玩家
	beChallenger?:number;

	//挑战时间
	battleDt?:number;

	//enum.EBattleResult
	result?:number;

	//战报uuid
	battleUuid?:string;

	//战斗结束挑战方体力值
	challengerPower?:number;

	//挑战方体力扣除值
	challengerCostPower?:number;

	//战斗被挑战方体力
	beChallengerPower?:number;

	//被挑战方体力扣除值
	beChallengerCostPower?:number;
}

export class RouteBattleRecord_GuildWar_S2C implements IS2C {
	// 线路id
	index?:number;

	// 战报
	records:List<BattleRecord_GuildWar_S2C>;

	// 路线战斗结果 enum.EBattleResult
	result?:number;
}

export class GetGuildWarInfo_GuildWar_C2S implements IC2S {
}

export class GetGuildWarInfoR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 自己公会信息, 不包含公会基本信息
	self?:WarGuildEntity_GuildWar_S2C;

	// 匹配的对手
	opponent?:WarGuildEntity_GuildWar_S2C;

	// 赛区信息
	zoneInfo?:WarZoneInfo_GuildWar_S2C;

	// 公会报名信息
	enrollInfo?:WarEnrollInfo_GuildWar_S2C;

	// 玩家最近一次报名
	lastEnroll?:PlayerEnrollInfo_GuildWar_S2C;

	//optional ZhaoMingInfo zmInfo = 7;
	zmInfo?:ZhaoMingInfo_GuildWar_S2C;
}

export class Enroll_GuildWar_C2S implements IC2S {
}

export class EnrollR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 自己公会信息
	self?:WarGuildEntity_GuildWar_S2C;

	// 玩家最近一次报名
	lastEnroll?:PlayerEnrollInfo_GuildWar_S2C;
}

export class ChangeRoute_GuildWar_C2S implements IC2S {
	// 玩家id
	playerId?:number;

	// 目标路线
	index?:number;
}

export class ChangeRouteR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 自己公会信息
	self?:WarGuildEntity_GuildWar_S2C;
}

export class ChangePosition_GuildWar_C2S implements IC2S {
	// 玩家id
	playerId?:number;

	// 交换位置
	position?:number;
}

export class ChangePositionR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 自己公会信息
	self?:WarGuildEntity_GuildWar_S2C;
}

export class GetBattleRecord_GuildWar_C2S implements IC2S {
}

export class GetBattleRecordR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 每一路的战报
	records:List<RouteBattleRecord_GuildWar_S2C>;

	// 所有参与玩家baseInfo
	baseInfos:List<BaseInfo_GameDef_S2C>;
}

export class BattleRecordP_GuildWar_S2C implements IS2C {
	// 每一路的战报
	records:List<RouteBattleRecord_GuildWar_S2C>;
}

export class GuildBattleInfo_GuildWar_S2C implements IS2C {
	//optional uint32 guildId = 1;
	guildId?:number;

	// 破塔数
	score?:number;

	// 当时排名
	rank?:number;

	// 得分
	wScore?:number;
}

export class WarBattleInfo_GuildWar_S2C implements IS2C {
	//optional GuildBattleInfo left = 1;
	left?:GuildBattleInfo_GuildWar_S2C;

	//optional GuildBattleInfo right = 2;
	right?:GuildBattleInfo_GuildWar_S2C;

	// 结果 enum.EBattleResult
	result?:number;
}

export class RoundBattleInfo_GuildWar_S2C implements IS2C {
	// 第几轮
	round?:number;

	//repeated WarBattleInfo battleInfos = 2;
	battleInfos:List<WarBattleInfo_GuildWar_S2C>;
}

export class GetBattleList_GuildWar_C2S implements IC2S {
}

export class GetBattleListR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 赛区全公会信息
	guildInfos:List<GuildBaseInfo_GameDef_S2C>;

	// 每轮对战表
	roundBattleInfos:List<RoundBattleInfo_GuildWar_S2C>;
}

export class GetBattleDetail_GuildWar_C2S implements IC2S {
	// 第几轮
	round?:number;

	// 公会id
	guildId?:number;
}

export class GetBattleDetailR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 不包含公会基本信息和每个人的heroList
	left?:WarGuildEntity_GuildWar_S2C;

	// 不包含公会基本信息和每个人的heroList
	right?:WarGuildEntity_GuildWar_S2C;

	// 每一路的战报
	records:List<RouteBattleRecord_GuildWar_S2C>;

	// 所有参与玩家baseInfo
	baseInfos:List<BaseInfo_GameDef_S2C>;
}

export class GuildWarInfoP_GuildWar_S2C implements IS2C {
	// 自己公会信息
	self?:WarGuildEntity_GuildWar_S2C;
}

export class PlayerEnrollInfo_GuildWar_S2C implements IS2C {
	//optional uint64 dt = 1;
	dt?:number;

	//optional uint64 guildId = 2;
	guildId?:number;
}

export class StatusInfo_GuildWar_S2C implements IS2C {
	//optional uint32 status = 1;
	status?:number;

	//optional uint64 startDt = 2;
	startDt?:number;

	//optional uint64 endDt = 3;
	endDt?:number;
}

export class RoundStatusInfo_GuildWar_S2C implements IS2C {
	//optional uint32 roundNum = 1;
	roundNum?:number;

	//repeated StatusInfo sInfos = 2;
	sInfos:List<StatusInfo_GuildWar_S2C>;
}

export class GetAllRoundStatusDt_GuildWar_C2S implements IC2S {
}

export class GetAllRoundStatusDtR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated RoundStatusInfo roundDts = 2;
	roundDts:List<RoundStatusInfo_GuildWar_S2C>;
}

export class GetMvpInfo_GuildWar_C2S implements IC2S {
	// 第几轮
	round?:number;

	// 公会id
	guildId?:number;
}

export class GetMvpInfoR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.BaseInfo baseInfos = 2;
	baseInfos:List<BaseInfo_GameDef_S2C>;
}

export class ZhaoMingRoute_GuildWar_S2C implements IS2C {
	// 哪一路
	index?:number;

	// 人数
	num?:number;
}

export class ZhaoMingInfo_GuildWar_S2C implements IS2C {
	// 本轮已照明次数
	zmCount?:number;

	//repeated ZhaoMingRoute routeInfo = 2;
	routeInfo:List<ZhaoMingRoute_GuildWar_S2C>;
}

export class ZhaoMing_GuildWar_C2S implements IC2S {
	// 哪一路
	index?:number;
}

export class ZhaoMingR_GuildWar_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional ZhaoMingInfo zmInfo = 2;
	zmInfo?:ZhaoMingInfo_GuildWar_S2C;
}

export class GuildZhaoMingInfoP_GuildWar_S2C implements IS2C {
	//optional ZhaoMingInfo zmInfo = 1;
	zmInfo?:ZhaoMingInfo_GuildWar_S2C;
}