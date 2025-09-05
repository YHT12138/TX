// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Summoner_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export class GetSummonerInfo_Summoner_C2S implements IC2S {
}

export class GetSummonerInfoR_Summoner_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Summoner info = 2;
	info?:Summoner_GameDef_S2C;
}

export class UpGradeSummoner_Summoner_C2S implements IC2S {
	// 升级次数
	num?:number;
}

export class UpGradeSummonerR_Summoner_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Summoner info = 2;
	info?:Summoner_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class UpSectionSummoner_Summoner_C2S implements IC2S {
}

export class UpSectionSummonerR_Summoner_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Summoner info = 2;
	info?:Summoner_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class ActivateDestiny_Summoner_C2S implements IC2S {
}

export class ActivateDestinyR_Summoner_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Summoner info = 2;
	info?:Summoner_GameDef_S2C;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class ChangeDestinyFormation_Summoner_C2S implements IC2S {
	// 天命技能槽位
	formation:Dictionary<number,number>;
}

export class ChangeDestinyFormationR_Summoner_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Summoner info = 2;
	info?:Summoner_GameDef_S2C;
}