// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SStage_AbyssLair_S2C implements IS2C {
	//关卡code
	code?:number;

	//星级
	star?:number;
}

export class SChapter_AbyssLair_S2C implements IS2C {
	//章节id
	chapter?:number;

	//章节已有星级
	stars?:number;

	//repeated SStage stages = 3;
	stages:List<SStage_AbyssLair_S2C>;

	//已领取的宝箱
	fetched:List<number>;

	//是否开启
	isOpen?:boolean;
}

export class GetAbyssLairInfo_AbyssLair_C2S implements IC2S {
}

export class GetAbyssLairInfoR_AbyssLair_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//剩余挑战次数
	chalCount?:number;

	//已购买次数
	buyCount?:number;

	//章节信息
	chapterInfos:List<SChapter_AbyssLair_S2C>;
}

export class Challenge_AbyssLair_C2S implements IC2S {
	//关卡code
	code?:number;
}

export class ChallengeR_AbyssLair_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//剩余挑战次数
	chalCount?:number;

	//章节信息
	chapterInfos:List<SChapter_AbyssLair_S2C>;
}

export class BuyAbyssLairChal_AbyssLair_C2S implements IC2S {
	//次数
	num?:number;
}

export class BuyAbyssLairChalR_AbyssLair_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional uint32 chalCount = 3;
	chalCount?:number;

	//已购买次数
	buyCount?:number;
}

export class GetBoxReward_AbyssLair_C2S implements IC2S {
	//optional uint32 boxCode = 1;
	boxCode?:number;
}

export class GetBoxRewardR_AbyssLair_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//章节信息
	chapterInfos:List<SChapter_AbyssLair_S2C>;
}