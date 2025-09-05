// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientCost_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class ProfBossInfo_ProfBoss_S2C implements IS2C {
	// 我的伤害
	damage?:number;

	// 已经挑战次数 正向增加
	times?:number;

	// 已购买挑战次数
	buyTimes?:number;

	// 选择的boss，配置数组下标，默认0
	selectedBossIdx?:number;
}

export class GetProfBossInfo_ProfBoss_C2S implements IC2S {
}

export class GetProfBossInfoR_ProfBoss_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional ProfBossInfo info = 2;
	info?:ProfBossInfo_ProfBoss_S2C;
}

export class SelectProfBoss_ProfBoss_C2S implements IC2S {
	// bossidx
	bossIdx?:number;
}

export class SelectProfBossR_ProfBoss_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;
}

export class ChallengeProfBoss_ProfBoss_C2S implements IC2S {
	//    optional bool buyTimes = 1;
	buyTimes?:boolean;
}

export class ChallengeProfBossR_ProfBoss_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional string battleUuid = 2;
	battleUuid?:string;

	//    optional ProfBossInfo info = 3;
	info?:ProfBossInfo_ProfBoss_S2C;

	//    optional gameDef.SClientCost clientCost = 4;
	clientCost?:SClientCost_GameDef_S2C;
}