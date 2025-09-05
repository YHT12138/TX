// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { GuildSkill_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class GetGuildSkillInfo_GuildSkill_C2S implements IC2S {
}

export class GetGuildSkillInfoR_GuildSkill_S2C implements IS2C {
	//optional int32 err               = 1;
	err?:number;

	//optional gameDef.GuildSkill info = 2;
	info?:GuildSkill_GameDef_S2C;
}

export class LearnGuildSkill_GuildSkill_C2S implements IC2S {
	//optional uint32 professionType = 1;
	professionType?:number;

	// 技能类型
	type?:number;

	// 升n级
	num?:number;
}

export class LearnGuildSkillR_GuildSkill_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.GuildSkill info        = 3;
	info?:GuildSkill_GameDef_S2C;
}

export class ResetGuildSkill_GuildSkill_C2S implements IC2S {
	//optional uint32 professionType = 1;
	professionType?:number;
}

export class ResetGuildSkillR_GuildSkill_S2C implements IS2C {
	//optional int32 err                          = 1;
	err?:number;

	//optional gameDef.GuildSkill info            = 2;
	info?:GuildSkill_GameDef_S2C;

	//optional gameDef.SClientCost clientCost     = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}