// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export enum AbyssMazeGridType_AbyssMaze_Enum 
{
	Zero = 0,		//无状态
	TreasureChest = 1,		//宝箱
	Mine = 2,		//地雷
	Boss = 3,		//Boss
	NextLevel = 4,		//下一关
}



export enum AbyssMazeGameStatus_AbyssMaze_Enum 
{
	Zero = 0,		//未开启
	Gaming = 1,		//开启中
	End = 2,		//已结束
}



export enum AbyssMazeRewardsType_AbyssMaze_Enum 
{
}



export enum AbyssMazeHeroPutDownType_AbyssMaze_Enum 
{
	Zeroless = 0,		//普通下阵
	Lossless = 1,		//无损换阵
}



export enum AbyssMazeOpenCondition_AbyssMaze_Enum 
{
	None = 0,		//无
	ProfessionNum = 1,		//上阵职业英雄数量
}



export class GridInfo_AbyssMaze_S2C implements IS2C {
	//    optional uint32 pos = 1;
	pos?:number;

	// enum.AbyssMazeStatusType
	eventId?:number;

	// 是否已翻开
	isTurn?:boolean;

	// 是否已完成
	isPass?:boolean;

	// 额外信息
	ext?:string;
}

export class AbyssMazeInfo_AbyssMaze_S2C implements IS2C {
	// enum.AbyssMazeGameStatus
	status?:number;

	// 本轮剩余开启次数
	count?:number;

	//    optional uint32 curLayer = 3;
	curLayer?:number;

	// 开启条件 t_abyssMaze_condition.id
	conditionId?:number;

	//    repeated GridInfo gridInfos = 5;
	gridInfos:List<GridInfo_AbyssMaze_S2C>;
}

export class GetAbyssMazeInfo_AbyssMaze_C2S implements IC2S {
}

export class GetAbyssMazeInfoR_AbyssMaze_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AbyssMazeInfo abyssMazeInfo = 2;
	abyssMazeInfo?:AbyssMazeInfo_AbyssMaze_S2C;
}

export class KnockFloor_AbyssMaze_C2S implements IC2S {
	//    optional uint32 pos = 1;
	pos?:number;
}

export class KnockFloorR_AbyssMaze_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err = 1;
	err?:number;

	//    optional AbyssMazeInfo abyssMazeInfo = 2;
	abyssMazeInfo?:AbyssMazeInfo_AbyssMaze_S2C;
}

export class TriggerEvent_AbyssMaze_C2S implements IC2S {
	//    optional uint32 pos = 1;
	pos?:number;
}

export class TriggerEventR_AbyssMaze_S2C implements IS2C {
	//@receiveErr = True

	//    optional uint32 err = 1;
	err?:number;

	//    optional AbyssMazeInfo abyssMazeInfo = 2;
	abyssMazeInfo?:AbyssMazeInfo_AbyssMaze_S2C;

	//    optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class StartGame_AbyssMaze_C2S implements IC2S {
	//    map<uint32, string> formation = 1;
	formation:Dictionary<number,string>;
}

export class StartGameR_AbyssMaze_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional AbyssMazeInfo abyssMazeInfo = 2;
	abyssMazeInfo?:AbyssMazeInfo_AbyssMaze_S2C;
}