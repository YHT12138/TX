// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SummonerTitle_GameDef_S2C, Summoner_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class TitleHistoryInfo_SummonerTitle_S2C implements IS2C {
	//optional uint64 code = 1;
	code?:number;

	// 此num只表示有，不表示目前有的数目
	num?:number;

	// 第一次获取该皮肤的时间戳
	dt?:number;
}

export class GetSummonerTitleInfo_SummonerTitle_C2S implements IC2S {
}

export class GetSummonerTitleInfoR_SummonerTitle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.SummonerTitle titleList = 2;
	titleList:List<SummonerTitle_GameDef_S2C>;

	//    repeated TitleHistoryInfo historyList = 3;
	historyList:List<TitleHistoryInfo_SummonerTitle_S2C>;
}

export class PutOnSummonerTitle_SummonerTitle_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class PutOnSummonerTitleR_SummonerTitle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Summoner summonerInfo = 2;
	summonerInfo?:Summoner_GameDef_S2C;

	//    repeated gameDef.SummonerTitle titleList = 3;
	titleList:List<SummonerTitle_GameDef_S2C>;
}

export class ActivateSummonerTitle_SummonerTitle_C2S implements IC2S {
	//    optional uint64 id = 1;
	id?:number;
}

export class ActivateSummonerTitleR_SummonerTitle_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class SummonerTitleHistoryListP_SummonerTitle_S2C implements IS2C {
	//repeated TitleHistoryInfo historyList = 1;
	historyList:List<TitleHistoryInfo_SummonerTitle_S2C>;
}

export class PushSummonerTitleInfoP_SummonerTitle_S2C implements IS2C {
	//    repeated gameDef.SummonerTitle titleList = 1;
	titleList:List<SummonerTitle_GameDef_S2C>;

	//    repeated TitleHistoryInfo historyList = 2;
	historyList:List<TitleHistoryInfo_SummonerTitle_S2C>;

	//    optional gameDef.Summoner summonerInfo = 3;
	summonerInfo?:Summoner_GameDef_S2C;
}