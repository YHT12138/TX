// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SHeroPosition_HeroChallenge_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 battlePos = 2;
	battlePos?:number;
}

export class SHeroChallengeInfo_HeroChallenge_S2C implements IS2C {
	// 关卡code
	code?:number;

	// 已选择英雄
	heros:List<SHeroPosition_HeroChallenge_S2C>;

	// 怪物信息
	creeps:List<number>;

	// 历史最高通关关卡
	hCode?:number;

	// 是否通关
	clear?:boolean;

	// 等待选择的buff列表
	waitSelect:List<number>;

	// buff 属性汇总
	buffs?:string;

	// 等待选择buff的关卡code
	waitCode?:number;
}

export class GetHeroChallengeInfo_HeroChallenge_C2S implements IC2S {
}

export class GetHeroChallengeInfoR_HeroChallenge_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional SHeroChallengeInfo info = 2;
	info?:SHeroChallengeInfo_HeroChallenge_S2C;
}

export class HeroChangeFormation_HeroChallenge_C2S implements IC2S {
	//repeated SHeroPosition heros = 1;
	heros:List<SHeroPosition_HeroChallenge_S2C>;
}

export class HeroChangeFormationR_HeroChallenge_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class Challenge_HeroChallenge_C2S implements IC2S {
	// 已选择英雄
	heros:List<SHeroPosition_HeroChallenge_S2C>;
}

export class ChallengeR_HeroChallenge_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional SHeroChallengeInfo info = 2;
	info?:SHeroChallengeInfo_HeroChallenge_S2C;
}

export class HeroChallengeInfoP_HeroChallenge_S2C implements IS2C {
	//optional SHeroChallengeInfo info = 1;
	info?:SHeroChallengeInfo_HeroChallenge_S2C;
}

export class Sweep_HeroChallenge_C2S implements IC2S {
}

export class SweepR_HeroChallenge_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional SHeroChallengeInfo info = 2;
	info?:SHeroChallengeInfo_HeroChallenge_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class SelectBuff_HeroChallenge_C2S implements IC2S {
	// 第几个buff
	index?:number;
}

export class SelectBuffR_HeroChallenge_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional SHeroChallengeInfo info = 2;
	info?:SHeroChallengeInfo_HeroChallenge_S2C;
}