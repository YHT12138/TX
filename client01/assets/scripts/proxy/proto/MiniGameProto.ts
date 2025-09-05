// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class MiniGameLevelInfo_MiniGame_S2C implements IS2C {
	//    optional uint32 passLevel = 1;
	passLevel?:number;

	//    optional uint32 useTime = 2;
	useTime?:number;

	//    optional uint32 type = 3;
	type?:number;
}

export class MiniGameRecord_MiniGame_S2C implements IS2C {
	// enum.EMiniGameType
	type?:number;

	//    repeated MiniGameLevelInfo passLevelList = 2;
	passLevelList:List<MiniGameLevelInfo_MiniGame_S2C>;
}

export class GetMiniGameRecord_MiniGame_C2S implements IC2S {
	// 0全部
	type?:number;
}

export class GetMiniGameRecordR_MiniGame_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated MiniGameRecord records = 2;
	records:List<MiniGameRecord_MiniGame_S2C>;
}

export class PassMiniGame_MiniGame_C2S implements IC2S {
	//    optional uint32 type = 1;
	type?:number;

	//    optional uint32 passLevel = 2;
	passLevel?:number;

	//    optional uint32 useTime = 3;
	useTime?:number;
}

export class PassMiniGameR_MiniGame_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class BaseInfo_MiniGame_S2C implements IS2C {
	//    optional uint32 playerId = 1;
	playerId?:number;

	//    optional string playerName = 2;
	playerName?:string;

	//    optional string avatar = 3;
	avatar?:string;

	//    optional string frame = 4;
	frame?:string;
}

export class RankInfo_MiniGame_S2C implements IS2C {
	//    optional uint32 rank = 1;
	rank?:number;

	//    optional BaseInfo info = 2;
	info?:BaseInfo_MiniGame_S2C;

	//    optional uint32 useTime = 3;
	useTime?:number;
}

export class GetRankList_MiniGame_C2S implements IC2S {
	//    optional uint32 type = 1;
	type?:number;

	//    optional uint32 level = 2;
	level?:number;
}

export class GetRankListR_MiniGame_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated RankInfo rankList = 2;
	rankList:List<RankInfo_MiniGame_S2C>;
}