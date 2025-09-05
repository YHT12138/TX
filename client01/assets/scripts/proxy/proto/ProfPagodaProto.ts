// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, Hero_GameDef_S2C, HeroArtifact_GameDef_S2C, Equip_GameDef_S2C, Rune_GameDef_S2C } from "./GameDefProto";
import { SEntityResult_BattleDef_S2C, SBattleTeam_BattleDef_S2C } from "./BattleDefProto";
import { List } from "../../extension/basecore/List";


export class ChallengeInfo_ProfPagoda_S2C implements IS2C {
	//剩余挑战次数
	count?:number;

	//今日已购买次数
	buyCount?:number;

	//上次恢复次数时间
	lRCD?:number;
}

export class ProfPagodaInfo_ProfPagoda_S2C implements IS2C {
	//optional int32 id = 1;
	id?:number;

	//repeated uint32 targeted = 2;
	targeted:List<number>;

	//挑战次数相关信息
	challengeInfo?:ChallengeInfo_ProfPagoda_S2C;
}

export class ProfPagoda_ProfPagoda_C2S implements IC2S {
}

export class ProfPagodaR_ProfPagoda_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//map<uint32,ProfPagodaInfo>  info = 2;
	info:Dictionary<number,ProfPagodaInfo_ProfPagoda_S2C>;
}

export class ProfPagodaAchievement_ProfPagoda_C2S implements IC2S {
	//optional uint32 id = 1;
	id?:number;

	//模块id
	moduleId?:number;
}

export class ProfPagodaAchievementR_ProfPagoda_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional ProfPagodaInfo info = 2;
	info?:ProfPagodaInfo_ProfPagoda_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//模块id
	moduleId?:number;
}

export class ProfPagodaBattle_ProfPagoda_C2S implements IC2S {
	//模块id
	moduleId?:number;
}

export class ProfPagodaBattleR_ProfPagoda_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//模块id
	moduleId?:number;
}

export class PushProfPagodaInfoP_ProfPagoda_S2C implements IS2C {
	//optional ProfPagodaInfo info = 1;
	info?:ProfPagodaInfo_ProfPagoda_S2C;

	//模块id
	moduleId?:number;
}

export class BuyChallengeCount_ProfPagoda_C2S implements IC2S {
	//购买次数
	num?:number;

	//模块id
	moduleId?:number;
}

export class BuyChallengeCountR_ProfPagoda_S2C implements IS2C {
	//错误码
	err?:number;

	//花费
	clientCost?:SClientCost_GameDef_S2C;

	//挑战次数信息
	challengeInfo?:ChallengeInfo_ProfPagoda_S2C;

	//模块id
	moduleId?:number;
}

export class ProfPagodaBattleRecord_ProfPagoda_S2C implements IS2C {
	//enum.EBattleResult
	result?:number;

	//enum.EBattleType
	battleType?:number;

	// 战斗数据汇总
	entityResults:List<SEntityResult_BattleDef_S2C>;

	// 初始阵营信息
	teams:List<SBattleTeam_BattleDef_S2C>;
}

export class PassInfo_ProfPagoda_S2C implements IS2C {
	// optional gameDef.BaseInfo baseInfo		
	// 英雄
	heroList:List<Hero_GameDef_S2C>;

	// optional gameDef.BaseInfo baseInfo		
	// 风物志
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	// optional gameDef.BaseInfo baseInfo		
	// 装备
	equipList:List<Equip_GameDef_S2C>;

	// optional gameDef.BaseInfo baseInfo		
	// 护身符
	runeList:List<Rune_GameDef_S2C>;

	// optional gameDef.BaseInfo baseInfo		
	// 战报
	battleRecord?:ProfPagodaBattleRecord_ProfPagoda_S2C;

	// optional gameDef.BaseInfo baseInfo		
	// 时间戳
	battleDt?:number;
}

export class GetPassStageInfo_ProfPagoda_C2S implements IC2S {
	// 关卡
	id?:number;

	//模块id
	moduleId?:number;
}

export class GetPassStageInfoR_ProfPagoda_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 通关记录
	passList:List<PassInfo_ProfPagoda_S2C>;

	//模块id
	moduleId?:number;
}