// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class TrialBossPlayer_TrialBoss_S2C implements IS2C {
	//    optional uint64 maxHurt = 1;
	maxHurt?:number;

	//    repeated uint64 targeted = 2;
	targeted:List<number>;
}

export class GetTrialBossInfo_TrialBoss_C2S implements IC2S {
}

export class GetTrialBossInfoR_TrialBoss_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional TrialBossPlayer player = 2;
	player?:TrialBossPlayer_TrialBoss_S2C;
}

export class Challenge_TrialBoss_C2S implements IC2S {
	//    optional uint32 code = 1;
	code?:number;
}

export class ChallengeR_TrialBoss_S2C implements IS2C {
	//    optional int32 err = 1;
	err?:number;

	//    optional TrialBossPlayer player = 2;
	player?:TrialBossPlayer_TrialBoss_S2C;

	// 客户端表现
	key?:string;
}

export class ReceiveMaxHurtReward_TrialBoss_C2S implements IC2S {
}

export class ReceiveMaxHurtRewardR_TrialBoss_S2C implements IS2C {
}