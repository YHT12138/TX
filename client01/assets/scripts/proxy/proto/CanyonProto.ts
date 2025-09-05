// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SClientRewardPreview_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export enum CanyonStatusType_Canyon_Enum 
{
	Zero = 0,		//未进入状态
	Ready = 1,		//准备状态(未开战, 已固定英雄布阵中)
	Challenging = 2,		//挑战中(开战)
	Failure = 3,		//失败
	Pause = 4,		//进入后，准备前，表示还未固定英雄
}



export enum CanyonHeroPutDownType_Canyon_Enum 
{
	Zero = 0,		//普通下阵
	Lossless = 1,		//无损换阵
}



export enum CanyonRewardType_Canyon_Enum 
{
	Zero = 0,		//普通奖励
	Special = 1,		//特殊奖励
	Total = 2,		//所有奖励
	Ext = 3,		//额外奖励
}



export class CanyonBuff_Canyon_S2C implements IS2C {
	// buffId
	id?:number;
}

export class BuffPool_Canyon_S2C implements IS2C {
	//    repeated CanyonBuff buffList = 1;
	buffList:List<CanyonBuff_Canyon_S2C>;

	// 池生成时间戳，倒计时自动选择
	dt?:number;
}

export class CanyonLastestRewardInfo_Canyon_S2C implements IS2C {
	//    optional gameDef.SClientRewardPreview rewards        = 1;
	rewards?:SClientRewardPreview_GameDef_S2C;

	//    optional gameDef.SClientRewardPreview specialRewards = 2;
	specialRewards?:SClientRewardPreview_GameDef_S2C;

	//    optional uint32 stageId                              = 3;
	stageId?:number;

	//    optional gameDef.SClientRewardPreview extRewards     = 4;
	extRewards?:SClientRewardPreview_GameDef_S2C;
}

export class StageInfo_Canyon_S2C implements IS2C {
	// 挑战次数
	cTimes?:number;

	// 当前关卡(超过最大关卡为已通关)
	stageId?:number;

	// 历史最高
	hStageId?:number;

	// 普通奖励
	rewards?:SClientRewardPreview_GameDef_S2C;

	// enum.CanyonStatusType
	status?:number;

	// 已扫荡(当不能扫荡时会默认已扫荡)
	hasMoppedUp?:boolean;

	//    optional gameDef.SClientRewardPreview specialRewards = 7;
	specialRewards?:SClientRewardPreview_GameDef_S2C;

	// 用于预览总共获得的奖励
	totalRewards?:SClientRewardPreview_GameDef_S2C;

	// 购买次数
	purchaseNum?:number;

	// 最近奖励信息
	lastestRewardInfo?:CanyonLastestRewardInfo_Canyon_S2C;

	//是否英雄已固定
	isHeroFixed?:boolean;

	// 当前轮最高关卡(用于排行榜)
	curHighStageId?:number;

	// 是否新一轮
	isNewRound?:boolean;

	// 是否扫荡buff已处理
	hasSweepBuffDealed?:boolean;

	// 上一轮最后到达的关卡
	lastRoundStageId?:number;

	//    optional gameDef.SClientRewardPreview extRewards = 16;
	extRewards?:SClientRewardPreview_GameDef_S2C;
}

export class ChallengeInfo_Canyon_S2C implements IS2C {
	// 可选buff卡池，可能累积多个
	poolList:List<BuffPool_Canyon_S2C>;

	// 已选buff
	buffList:List<CanyonBuff_Canyon_S2C>;
}

export class CanyonInfo_Canyon_S2C implements IS2C {
	//    optional StageInfo stageInfo         = 1;
	stageInfo?:StageInfo_Canyon_S2C;

	//    optional ChallengeInfo challengeInfo = 2;
	challengeInfo?:ChallengeInfo_Canyon_S2C;
}

export class GetCanyonInfo_Canyon_C2S implements IC2S {
}

export class GetCanyonInfoR_Canyon_S2C implements IS2C {
	//    optional uint32 err            = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}

export class Challenge_Canyon_C2S implements IC2S {
}

export class ChallengeR_Canyon_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err            = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}

export class DealBattleResult_Canyon_C2S implements IC2S {
}

export class DealBattleResultR_Canyon_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err            = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}

export class Sweep_Canyon_C2S implements IC2S {
}

export class SweepR_Canyon_S2C implements IS2C {
	//    optional uint32 err                         = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo              = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class ChooseBuff_Canyon_C2S implements IC2S {
	//    optional uint32 id = 1; 
	id?:number;
}

export class ChooseBuffR_Canyon_S2C implements IS2C {
	//    optional uint32 err            = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}

export class ReceiveRewards_Canyon_C2S implements IC2S {
	// 0普通奖励/1武器奖励/2全部领取
	rewardType?:number;
}

export class ReceiveRewardsR_Canyon_S2C implements IS2C {
	//    optional uint32 err                         = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo              = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class BuyCount_Canyon_C2S implements IC2S {
	// 次数
	num?:number;
}

export class BuyCountR_Canyon_S2C implements IS2C {
	//    optional uint32 err                     = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo          = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class PushStageInfoP_Canyon_S2C implements IS2C {
	//    optional StageInfo stageInfo = 1;
	stageInfo?:StageInfo_Canyon_S2C;
}

export class PushBuffPoolP_Canyon_S2C implements IS2C {
	// 可选buff卡池
	buffPool:List<CanyonBuff_Canyon_S2C>;
}

export class EnterInto_Canyon_C2S implements IC2S {
	//    map<uint32, string> formation = 1;
	formation:Dictionary<number,string>;
}

export class EnterIntoR_Canyon_S2C implements IS2C {
	//    optional uint32 err            = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}

export class CanyonInfoP_Canyon_S2C implements IS2C {
	//    optional CanyonInfo canyonInfo = 1;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}

export class FixHero_Canyon_C2S implements IC2S {
}

export class FixHeroR_Canyon_S2C implements IS2C {
	//    optional uint32 err            = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}

export class BuffModificationP_Canyon_S2C implements IS2C {
	// 可选buff卡池
	poolList:List<BuffPool_Canyon_S2C>;

	// 已选buff列表
	buffList:List<CanyonBuff_Canyon_S2C>;

	// 最新一次自动选择的buff
	buff?:CanyonBuff_Canyon_S2C;
}

export class DealSweepBuff_Canyon_C2S implements IC2S {
}

export class DealSweepBuffR_Canyon_S2C implements IS2C {
	//    optional uint32 err            = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}

export class ChooseBuffByOneKey_Canyon_C2S implements IC2S {
}

export class ChooseBuffByOneKeyR_Canyon_S2C implements IS2C {
	//    optional uint32 err            = 1;
	err?:number;

	//    optional CanyonInfo canyonInfo = 2;
	canyonInfo?:CanyonInfo_Canyon_S2C;
}