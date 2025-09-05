// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { HeroDerma_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class DermaHistoryInfo_HeroDerma_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	// 此num只表示有，不表示目前有的数目
	num?:number;

	// 第一次获取该皮肤的时间戳
	dt?:number;
}

export class GetHeroDermaInfo_HeroDerma_C2S implements IC2S {
}

export class GetHeroDermaInfoR_HeroDerma_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.HeroDerma dermaList = 2;
	dermaList:List<HeroDerma_GameDef_S2C>;

	//repeated DermaHistoryInfo historyList = 3;
	historyList:List<DermaHistoryInfo_HeroDerma_S2C>;

	// 图鉴激活列表
	handbookList:List<number>;
}

export class HeroDermaActivate_HeroDerma_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;
}

export class HeroDermaActivateR_HeroDerma_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class HeroDermaPutOn_HeroDerma_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//optional string heroUuid = 2;
	heroUuid?:string;
}

export class HeroDermaPutOnR_HeroDerma_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.HeroDerma dermaList = 3;
	dermaList:List<HeroDerma_GameDef_S2C>;
}

export class HeroDermaPutDown_HeroDerma_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//optional string heroUuid = 2;
	heroUuid?:string;
}

export class HeroDermaPutDownR_HeroDerma_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.HeroDerma dermaList = 3;
	dermaList:List<HeroDerma_GameDef_S2C>;
}

export class HeroDermaListP_HeroDerma_S2C implements IS2C {
	//repeated gameDef.HeroDerma dermaList = 1;
	dermaList:List<HeroDerma_GameDef_S2C>;
}

export class HeroDermaHistoryListP_HeroDerma_S2C implements IS2C {
	//repeated DermaHistoryInfo historyList = 1;
	historyList:List<DermaHistoryInfo_HeroDerma_S2C>;
}

export class HeroDermaHandbookActivate_HeroDerma_C2S implements IC2S {
	//optional uint64 id = 1;
	id?:number;
}

export class HeroDermaHandbookActivateR_HeroDerma_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated uint64 handbookList = 2;
	handbookList:List<number>;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class HeroDermaHandbookP_HeroDerma_S2C implements IS2C {
	//repeated uint64 handbookList = 1;
	handbookList:List<number>;
}

export class HeroDermaUpLevel_HeroDerma_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//optional string heroUuid = 2;
	heroUuid?:string;
}

export class HeroDermaUpLevelR_HeroDerma_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.HeroDerma dermaList = 2;
	dermaList:List<HeroDerma_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}