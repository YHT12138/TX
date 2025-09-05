// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SummonerDerma_GameDef_S2C, Summoner_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class DermaHistoryInfo_SummonerDerma_S2C implements IS2C {
	//optional uint64 code = 1;
	code?:number;

	// 此num只表示有，不表示目前有的数目
	num?:number;

	// 第一次获取该皮肤的时间戳
	dt?:number;
}

export class GetSummonerDermaInfo_SummonerDerma_C2S implements IC2S {
}

export class GetSummonerDermaInfoR_SummonerDerma_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated gameDef.SummonerDerma dermaList = 2;
	dermaList:List<SummonerDerma_GameDef_S2C>;

	//    repeated DermaHistoryInfo historyList = 3;
	historyList:List<DermaHistoryInfo_SummonerDerma_S2C>;

	// 图鉴激活列表
	handbookList:List<number>;
}

export class PutOnSummonerDerma_SummonerDerma_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class PutOnSummonerDermaR_SummonerDerma_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.Summoner summonerInfo = 2;
	summonerInfo?:Summoner_GameDef_S2C;

	//    repeated gameDef.SummonerDerma dermaList = 3;
	dermaList:List<SummonerDerma_GameDef_S2C>;
}

export class ActivateSummonerDerma_SummonerDerma_C2S implements IC2S {
	//    optional uint64 id = 1;
	id?:number;
}

export class ActivateSummonerDermaR_SummonerDerma_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class ActivateSummonerDermaHandbook_SummonerDerma_C2S implements IC2S {
	//    optional uint64 id = 1;
	id?:number;
}

export class ActivateSummonerDermaHandbookR_SummonerDerma_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//    repeated uint64 handbookList = 3;
	handbookList:List<number>;
}

export class SummonerDermaHistoryListP_SummonerDerma_S2C implements IS2C {
	//repeated DermaHistoryInfo historyList = 1;
	historyList:List<DermaHistoryInfo_SummonerDerma_S2C>;
}