// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { TeamInfo_GameDef_S2C, SClientReward_GameDef_S2C, Hero_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";


export class ModuleInformation_BattleTeam_S2C implements IS2C {
	//    optional uint32 usedTeamId = 1;
	usedTeamId?:number;

	// 123队
	teamInfos:Dictionary<number,TeamInfo_GameDef_S2C>;
}

export class GetTeamInfo_BattleTeam_C2S implements IC2S {
	//    optional uint32 moduleId = 1;
	moduleId?:number;
}

export class GetTeamInfoR_BattleTeam_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 默认0
	usedTeamId?:number;

	// 123队
	teamInfos:Dictionary<number,TeamInfo_GameDef_S2C>;
}

export class HeroPutOn_BattleTeam_C2S implements IC2S {
	//    optional uint32 moduleId = 1;
	moduleId?:number;

	//    optional uint32 teamId = 2;
	teamId?:number;

	//    optional string heroUuid = 3;
	heroUuid?:string;

	//    optional uint32 pos = 4;
	pos?:number;
}

export class HeroPutOnR_BattleTeam_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.TeamInfo info = 2;
	info?:TeamInfo_GameDef_S2C;
}

export class HeroPutDown_BattleTeam_C2S implements IC2S {
	//    optional uint32 moduleId = 1;
	moduleId?:number;

	//    optional uint32 teamId = 2;
	teamId?:number;

	// 下阵英雄位置
	pos?:number;

	// enum.HeroPutDownType.Change 时必填
	newUuid?:string;

	// enum.HeroPutDownType
	type?:number;
}

export class HeroPutDownR_BattleTeam_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.TeamInfo info = 2;
	info?:TeamInfo_GameDef_S2C;

	//    optional gameDef.SClientReward reward = 3;
	reward?:SClientReward_GameDef_S2C;

	//    repeated gameDef.Hero heroList = 4;
	heroList:List<Hero_GameDef_S2C>;
}

export class ChangePos_BattleTeam_C2S implements IC2S {
	//    optional uint32 moduleId = 1;
	moduleId?:number;

	//    optional uint32 teamId = 2;
	teamId?:number;

	//    optional uint32 fromPos = 3;
	fromPos?:number;

	//    optional uint32 toPos = 4;
	toPos?:number;

	//    optional uint32 toTeamId = 5;
	toTeamId?:number;

	// enum.HeroPutDownType
	type?:number;
}

export class ChangePosR_BattleTeam_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional ModuleInformation info = 2;
	info?:ModuleInformation_BattleTeam_S2C;

	//    repeated gameDef.Hero heroList = 3;
	heroList:List<Hero_GameDef_S2C>;
}

export class ModuleUseTeam_BattleTeam_C2S implements IC2S {
	//    optional uint32 moduleId = 1;
	moduleId?:number;

	//    optional uint32 teamId = 2;
	teamId?:number;
}

export class ModuleUseTeamR_BattleTeam_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;
}

export class GetAllTeams_BattleTeam_C2S implements IC2S {
}

export class GetAllTeamsR_BattleTeam_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// <moduleId, ModuleInformation>
	moduleInfos:Dictionary<number,ModuleInformation_BattleTeam_S2C>;
}

export class UnlockModuleP_BattleTeam_S2C implements IS2C {
	//    optional uint32 moduleId = 1;
	moduleId?:number;

	//    optional ModuleInformation info = 2;
	info?:ModuleInformation_BattleTeam_S2C;
}

export class ExchangeTeam_BattleTeam_C2S implements IC2S {
	//    optional uint32 moduleId = 1;
	moduleId?:number;

	//    optional uint32 fromTeamId = 2;
	fromTeamId?:number;

	//    optional uint32 toTeamId = 3;
	toTeamId?:number;
}

export class ExchangeTeamR_BattleTeam_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// <moduleId, ModuleInformation>
	moduleInfos:Dictionary<number,ModuleInformation_BattleTeam_S2C>;
}