// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class EndlessTower_EndlessTower_C2S implements IC2S {
}

export class EndlessTowerR_EndlessTower_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional EndlessTowerInfo info = 2;
	info?:EndlessTowerInfo_EndlessTower_S2C;
}

export class DailyReward_EndlessTower_S2C implements IS2C {
	//optional int32 level = 1;
	level?:number;

	//optional bool reward = 2;
	reward?:boolean;
}

export class EndlessTowerInfo_EndlessTower_S2C implements IS2C {
	//optional int32 level = 1;
	level?:number;

	//repeated int32 achieveReward = 2;
	achieveReward:List<number>;

	//optional DailyReward dailyReward = 3;
	dailyReward?:DailyReward_EndlessTower_S2C;
}

export class PushEndlessTowerInfoP_EndlessTower_S2C implements IS2C {
	//optional EndlessTowerInfo info = 1;
	info?:EndlessTowerInfo_EndlessTower_S2C;
}

export class EndlessTowerAchievement_EndlessTower_C2S implements IC2S {
	//optional uint32 id = 1;
	id?:number;
}

export class EndlessTowerAchievementR_EndlessTower_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional EndlessTowerInfo info = 2;
	info?:EndlessTowerInfo_EndlessTower_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class EndlessTowerDailyReward_EndlessTower_C2S implements IC2S {
}

export class EndlessTowerDailyRewardR_EndlessTower_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional EndlessTowerInfo info = 2;
	info?:EndlessTowerInfo_EndlessTower_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class EndlessTowerBattle_EndlessTower_C2S implements IC2S {
}

export class EndlessTowerBattleR_EndlessTower_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}