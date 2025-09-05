// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SReward_GameDef_S2C, BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export enum HangUpSystemTurretType_HangUpSystem_Enum 
{
	Zero = 0,		//填充
	Soldiers = 1,		//小兵
	Ballista = 2,		//弩车
	Camion = 3,		//炮车
}



export enum HangUpSystemSectionType_HangUpSystem_Enum 
{
	Normal = 0,		//普通关卡
	New = 1,		//新手关
}



export class HangUpInfo_HangUpSystem_S2C implements IS2C {
	// 已累计奖励
	hangUpRewards:List<SReward_GameDef_S2C>;

	// 最近一次领取挂机收益时间
	hangUpLGDt?:number;

	// 挂机上限时间，秒数
	hangUpLimit?:number;

	// 邀请列表，玩家baseinfo
	hangUpInviteList:List<BaseInfo_GameDef_S2C>;

	// 上次看广告获取挂机奖励时间
	hangUpADDt?:number;

	// 已看广告次数
	hangUpADTimes?:number;

	// 炮台广告信息
	adTurretInfo?:AdTurretInfo_HangUpSystem_S2C;
}

export class ChallengeInfo_HangUpSystem_S2C implements IS2C {
	// 关卡id
	sectionId?:number;

	// 成就奖励，当前最大已领
	targeted:List<number>;

	// 炮台信息
	turretList?:TurretInfo_HangUpSystem_S2C;

	// 当前波次
	round?:number;

	// 已通过的关卡
	record?:number;
}

export class GetHangUpSystemInfo_HangUpSystem_C2S implements IC2S {
}

export class GetHangUpSystemInfoR_HangUpSystem_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 关卡信息
	challengeInfo?:ChallengeInfo_HangUpSystem_S2C;

	// 挂机信息
	hangUpInfo?:HangUpInfo_HangUpSystem_S2C;
}

export class GetHangUpInfo_HangUpSystem_C2S implements IC2S {
}

export class GetHangUpInfoR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 挂机信息
	hangUpInfo?:HangUpInfo_HangUpSystem_S2C;
}

export class GetHangUpRewards_HangUpSystem_C2S implements IC2S {
}

export class GetHangUpRewardsR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	// 挂机信息
	hangUpInfo?:HangUpInfo_HangUpSystem_S2C;
}

export class DealBattleResult_HangUpSystem_C2S implements IC2S {
	// 上一局战斗结果 enum.EBattleResult
	result?:number;

	// 血量继承 <battleId, life>
	livesList:Dictionary<number,number>;

	// 上一局客户端点击次数
	clickNum?:number;

	// 上一局战报uuid
	battleUuid?:string;
}

export class DealBattleResultR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 挑战信息
	challengeInfo?:ChallengeInfo_HangUpSystem_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class HangUpRewardP_HangUpSystem_S2C implements IS2C {
	// 已累计奖励
	hangUpRewards:List<SReward_GameDef_S2C>;
}

export class Challenge_HangUpSystem_C2S implements IC2S {
}

export class ChallengeR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 战斗信息
	challengeInfo?:ChallengeInfo_HangUpSystem_S2C;
}

export class TurretInfo_HangUpSystem_S2C implements IS2C {
	// 炮台code
	code?:number;

	// 开始时间
	startDt?:number;

	// 结束时间
	endDt?:number;
}

export class UseTurret_HangUpSystem_C2S implements IC2S {
	// 炮台code
	code?:number;

	// 使用数量，预留
	num?:number;
}

export class UseTurretR_HangUpSystem_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 炮台信息
	turret?:TurretInfo_HangUpSystem_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetAchievementRewards_HangUpSystem_C2S implements IC2S {
	//optional uint32 id = 1;
	id?:number;
}

export class GetAchievementRewardsR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 战斗信息
	challengeInfo?:ChallengeInfo_HangUpSystem_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class DealOfflineHangUp_HangUpSystem_C2S implements IC2S {
}

export class DealOfflineHangUpR_HangUpSystem_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional uint64 interval = 2;
	interval?:number;

	//optional gameDef.SClientReward clientReward = 3; 
	clientReward?:SClientReward_GameDef_S2C;

	//optional uint32 sectionId = 4;
	sectionId?:number;
}

export class PushHangUpInfoP_HangUpSystem_S2C implements IS2C {
	//optional HangUpInfo info = 1;
	info?:HangUpInfo_HangUpSystem_S2C;
}

export class ClickWeChatHangUpLink_HangUpSystem_C2S implements IC2S {
	// 邀请人id
	playerId?:number;
}

export class ClickWeChatHangUpLinkR_HangUpSystem_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class GetADHangUpRewards_HangUpSystem_C2S implements IC2S {
}

export class GetADHangUpRewardsR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	// 挂机信息
	hangUpInfo?:HangUpInfo_HangUpSystem_S2C;
}

export class RequestStartTurret_HangUpSystem_C2S implements IC2S {
}

export class RequestStartTurretR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 炮台code
	code?:number;

	// 开始时间
	startDt?:number;

	// 结束时间
	endDt?:number;
}

export class RequestStopTurret_HangUpSystem_C2S implements IC2S {
}

export class RequestStopTurretR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 炮台code
	code?:number;

	// 剩余时间
	duration?:number;
}

export class AdTurretInfo_HangUpSystem_S2C implements IS2C {
	// 上次看广告时间
	lAdTurretDt?:number;

	// 已看广告次数
	adTurretTimes?:number;
}

export class GetAdTurretReward_HangUpSystem_C2S implements IC2S {
}

export class GetAdTurretRewardR_HangUpSystem_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional AdTurretInfo adTurretInfo = 2;
	adTurretInfo?:AdTurretInfo_HangUpSystem_S2C;

	// 炮台信息
	turret?:TurretInfo_HangUpSystem_S2C;
}