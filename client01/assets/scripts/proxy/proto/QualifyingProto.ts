// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BattleRecord_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, BaseInfo_GameDef_S2C, Hero_GameDef_S2C, CommonRankItem_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export class SPlayer_Qualifying_S2C implements IS2C {
	//    optional uint32 level = 1;
	level?:number;

	//    optional uint32 grade = 2;
	grade?:number;

	// 每日挑战次数
	hDailyBattleTimes?:number;

	// 挑战次数
	hBattleTimes?:number;

	// 胜利次数
	hSuccessTimes?:number;

	// 历史最高段位
	hLevel?:number;

	// 最大连胜次数
	hContinueSuccessTimes?:number;

	// 当前挑战次数
	cBattleTimes?:number;

	// 次数购买记录
	hBuyBattleTimes?:number;

	// 每天挑战次数奖励领取记录
	dailyBattleTimesTargeted:List<number>;

	// 段位成就奖励
	hLevelTargeted:List<number>;

	// 战斗记录
	battleRecordL:List<BattleRecord_GameDef_S2C>;

	// 上一次领取挂机奖励时间
	lHangUpTargetedDt?:number;

	// 晋级赛数据
	promotio:List<number>;

	// 当前排名
	cRank?:number;
}

export class GetClientInfo_Qualifying_C2S implements IC2S {
}

export class GetClientInfoR_Qualifying_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional uint32 areaId = 2;
	areaId?:number;

	//    optional SPlayer player = 3;
	player?:SPlayer_Qualifying_S2C;

	//    optional uint32 areas = 4;
	areas?:number;

	//点赞记录
	thumbsUpRecord:Dictionary<number,number>;
}

export class ReceiveBattleTimesReward_Qualifying_C2S implements IC2S {
	//    optional uint32 code = 1;
	code?:number;
}

export class ReceiveBattleTimesRewardR_Qualifying_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SPlayer player = 2;
	player?:SPlayer_Qualifying_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class ReceiveHLevelReward_Qualifying_C2S implements IC2S {
	//    optional uint32 code = 1;
	code?:number;
}

export class ReceiveHLevelRewardR_Qualifying_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SPlayer player = 2;
	player?:SPlayer_Qualifying_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class BuyBattleTimes_Qualifying_C2S implements IC2S {
	//    optional uint32 times = 1;
	times?:number;
}

export class BuyBattleTimesR_Qualifying_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SPlayer player = 2;
	player?:SPlayer_Qualifying_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class StartMatch_Qualifying_C2S implements IC2S {
}

export class StartMatchR_Qualifying_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.BattleRecord battleRecord = 2;
	battleRecord?:BattleRecord_GameDef_S2C;
}

export class ReceiveHangUpRewards_Qualifying_C2S implements IC2S {
}

export class ReceiveHangUpRewardsR_Qualifying_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional SPlayer player = 2;
	player?:SPlayer_Qualifying_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class PublicPlayerInfo_Qualifying_S2C implements IS2C {
	// 基础信息
	baseInfo?:BaseInfo_GameDef_S2C;

	// 宠物列表
	heroList:List<Hero_GameDef_S2C>;
}

export class GetPublicRobot_Qualifying_C2S implements IC2S {
	//    optional uint32 robotId = 1;
	robotId?:number;
}

export class GetPublicRobotR_Qualifying_S2C implements IS2C {
	//    optional int64 err = 1;
	err?:number;

	//    optional PublicPlayerInfo publicPlayer = 2;
	publicPlayer?:PublicPlayerInfo_Qualifying_S2C;
}

export class GetRankByAreaId_Qualifying_C2S implements IC2S {
	//    optional uint32 areaId = 1;
	areaId?:number;
}

export class GetRankByAreaIdR_Qualifying_S2C implements IS2C {
	//错误码
	err?:number;

	// 玩家自己的排名信息
	selfRank?:CommonRankItem_GameDef_S2C;

	//排行榜
	ranks:List<CommonRankItem_GameDef_S2C>;

	//被点赞记录
	rankThumbsUpRecordMap:Dictionary<number,number>;
}

export class ThumbsUpPlayer_Qualifying_C2S implements IC2S {
	//被点赞玩家
	playerId?:number;

	//点赞次数
	times?:number;
}

export class ThumbsUpPlayerR_Qualifying_S2C implements IS2C {
	//错误码
	err?:number;

	//被点赞的玩家单个人数据
	rankThumbsUpRecordMap:Dictionary<number,number>;

	//点赞记录
	thumbsUpRecord:Dictionary<number,number>;

	//奖励
	clientReward?:SClientReward_GameDef_S2C;
}