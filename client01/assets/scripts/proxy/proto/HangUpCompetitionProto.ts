// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";


export enum HangUpCompetitionStatus_HangUpCompetition_Enum 
{
	None = 0,		//报名前有段时间不知道什么阶段
	Enrol = 1,		//报名阶段
	Prepare = 2,		//报名结束准备阶段
	Competition = 3,		//竞赛阶段
	Account = 4,		//结算阶段
}



export enum HangUpCompetitionBuff_HangUpCompetition_Enum 
{
	Attr = 1,		//属性提升 [[attrType,value]]
	Profit = 2,		//关卡奖励提升 [千分比]
}



export enum HangUpCompetitionAdRewardType_HangUpCompetition_Enum 
{
	Attr = 1,		//属性提升
	Reward = 2,		//获取当前关卡通关奖励n倍的荧光棒收益
	Profit = 3,		//关卡奖励提升
}



export class CompetitionInfo_HangUpCompetition_S2C implements IS2C {
	// 是否已报名
	hadEnrolled?:boolean;
}

export class ChallengeInfo_HangUpCompetition_S2C implements IS2C {
	// 关卡id
	sectionId?:number;

	// 成就奖励，当前最大已领
	targeted:List<number>;

	// 炮台信息
	turretList?:TurretInfo_HangUpCompetition_S2C;

	// 当前波次
	round?:number;

	// 已通过的关卡
	record?:number;
}

export class GetHangUpCompetitionInfo_HangUpCompetition_C2S implements IC2S {
}

export class GetHangUpCompetitionInfoR_HangUpCompetition_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 关卡信息
	challengeInfo?:ChallengeInfo_HangUpCompetition_S2C;

	// 竞赛信息
	competitionInfo?:CompetitionInfo_HangUpCompetition_S2C;

	// 鼓舞信息
	inspireInfo?:InspireInfo_HangUpCompetition_S2C;

	// 河蟹buff列表
	buffInfos:List<EncounterBuff_HangUpCompetition_S2C>;

	// 看广告信息
	adInfo?:HangUpCompetitionAdInfo_HangUpCompetition_S2C;
}

export class Enrol_HangUpCompetition_C2S implements IC2S {
}

export class EnrolR_HangUpCompetition_S2C implements IS2C {
	//@receiveErr = True

	//optional int32 err = 1;
	err?:number;

	// 竞赛信息
	competitionInfo?:CompetitionInfo_HangUpCompetition_S2C;
}

export class DealBattleResult_HangUpCompetition_C2S implements IC2S {
	// 上一局战斗结果 enum.EBattleResult
	result?:number;

	// 血量继承 <battleId, life>
	livesList:Dictionary<number,number>;

	// 上一局客户端点击次数
	clickNum?:number;

	// 上一局战报uuid
	battleUuid?:string;
}

export class DealBattleResultR_HangUpCompetition_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 挑战信息
	challengeInfo?:ChallengeInfo_HangUpCompetition_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	// 河道蟹预告
	prediction?:EncounterPrediction_HangUpCompetition_S2C;

	// 河蟹buff列表
	buffInfos:List<EncounterBuff_HangUpCompetition_S2C>;
}

export class Challenge_HangUpCompetition_C2S implements IC2S {
}

export class ChallengeR_HangUpCompetition_S2C implements IS2C {
	//@receiveErr = True

	//optional int32 err = 1;
	err?:number;

	// 战斗信息
	challengeInfo?:ChallengeInfo_HangUpCompetition_S2C;

	// 河道蟹预告
	prediction?:EncounterPrediction_HangUpCompetition_S2C;
}

export class TurretInfo_HangUpCompetition_S2C implements IS2C {
	// 炮台code
	code?:number;

	// 开始时间
	startDt?:number;

	// 结束时间
	endDt?:number;
}

export class UseTurret_HangUpCompetition_C2S implements IC2S {
	// 炮台code
	code?:number;

	// 使用数量，预留
	num?:number;
}

export class UseTurretR_HangUpCompetition_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 炮台信息
	turret?:TurretInfo_HangUpCompetition_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetAchievementRewards_HangUpCompetition_C2S implements IC2S {
	//optional uint32 id = 1;
	id?:number;
}

export class GetAchievementRewardsR_HangUpCompetition_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 战斗信息
	challengeInfo?:ChallengeInfo_HangUpCompetition_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class DealOfflineHangUp_HangUpCompetition_C2S implements IC2S {
}

export class DealOfflineHangUpR_HangUpCompetition_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional uint64 interval = 2;
	interval?:number;

	//optional gameDef.SClientReward clientReward = 3; 
	clientReward?:SClientReward_GameDef_S2C;

	//optional uint32 sectionId = 4;
	sectionId?:number;
}

export class RequestStartTurret_HangUpCompetition_C2S implements IC2S {
}

export class RequestStartTurretR_HangUpCompetition_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 炮台code
	code?:number;

	// 开始时间
	startDt?:number;

	// 结束时间
	endDt?:number;
}

export class RequestStopTurret_HangUpCompetition_C2S implements IC2S {
}

export class RequestStopTurretR_HangUpCompetition_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 炮台code
	code?:number;

	// 剩余时间
	duration?:number;
}

export class InspireInfo_HangUpCompetition_S2C implements IS2C {
	// 鼓舞等级
	level?:number;
}

export class Inspire_HangUpCompetition_C2S implements IC2S {
	// 升级次数
	count?:number;
}

export class InspireR_HangUpCompetition_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 鼓舞信息
	inspireInfo?:InspireInfo_HangUpCompetition_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class EncounterPrediction_HangUpCompetition_S2C implements IS2C {
	// 当前波河道蟹id 0为无  t_hangUpCompetition_encounter.id
	curId?:number;

	// 下一波河道蟹id 0为无  t_hangUpCompetition_encounter.id
	nextId?:number;
}

export class EncounterBuff_HangUpCompetition_S2C implements IS2C {
	// t_hangUpCompetition_encounter.id
	id?:number;

	// 结束时间
	endDt?:number;
}

export class OfflineHangUpCompetitionP_HangUpCompetition_S2C implements IS2C {
	//optional uint64 interval = 1;
	interval?:number;

	//optional gameDef.SClientReward clientReward = 2; 
	clientReward?:SClientReward_GameDef_S2C;

	//optional uint32 sectionId = 3;
	sectionId?:number;
}

export class HangUpCompetitionAdInfo_HangUpCompetition_S2C implements IS2C {
	// 上次看广告时间
	watchAdDt?:number;

	// 已看广告次数
	watchAdTimes?:number;

	// 每种奖励类型已领取次数 <enum.HangUpCompetitionAdRewardType, int>
	typeTimes:Dictionary<number,number>;
}

export class WatchAd_HangUpCompetition_C2S implements IC2S {
	// enum.HangUpCompetitionAdRewardType
	rewardType?:number;
}

export class WatchAdR_HangUpCompetition_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 看广告信息
	adInfo?:HangUpCompetitionAdInfo_HangUpCompetition_S2C;

	//optional gameDef.SClientReward clientReward = 3; 
	clientReward?:SClientReward_GameDef_S2C;

	// 河蟹buff列表
	buffInfos:List<EncounterBuff_HangUpCompetition_S2C>;
}