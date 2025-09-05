// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SHeroPosition_Team_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 battlePos = 2;
	battlePos?:number;
}

export class SHeroTeam_Team_S2C implements IS2C {
	//repeated SHeroPosition heros = 1;
	heros:List<SHeroPosition_Team_S2C>;

	//optional uint32 teamNo = 2;
	teamNo?:number;
}

export class STeam_Team_S2C implements IS2C {
	//repeated SHeroPosition heros = 1;
	heros:List<SHeroPosition_Team_S2C>;

	//optional string equipUuid = 2;
	equipUuid?:string;

	//optional string petUuid = 3;
	petUuid?:string;

	//optional uint32 teamNo = 4;
	teamNo?:number;
}

export class SModuleTeam_Team_S2C implements IS2C {
	//optional uint32 type = 1;
	type?:number;

	//repeated STeam teams = 2;
	teams:List<STeam_Team_S2C>;
}

export class GetTeamInfo_Team_C2S implements IC2S {
	// enum.MODULE
	type?:number;
}

export class GetTeamInfoR_Team_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated SModuleTeam moduleTeams = 2;
	moduleTeams:List<SModuleTeam_Team_S2C>;
}

export class ChangeFormation_Team_C2S implements IC2S {
	//optional SModuleTeam moduleTeams = 1;
	moduleTeams?:SModuleTeam_Team_S2C;
}

export class ChangeFormationR_Team_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional SModuleTeam moduleTeams = 2;
	moduleTeams?:SModuleTeam_Team_S2C;
}

export class TeamInfoP_Team_S2C implements IS2C {
	//optional SModuleTeam moduleTeam = 2;
	moduleTeam?:SModuleTeam_Team_S2C;
}