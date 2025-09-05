// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Hero_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class Hero_ModuleTeam_S2C implements IS2C {
	//optional uint32 pos = 1;
	pos?:number;

	//optional string uuid = 2;
	uuid?:string;
}

export class ModuleTeam_ModuleTeam_S2C implements IS2C {
	// enum.MODULE
	moduleId?:number;

	// 上阵英雄 
	heroList:List<Hero_ModuleTeam_S2C>;

	//optional string petUuid = 3;
	petUuid?:string;

	//optional string equipUuid = 4;
	equipUuid?:string;

	// 总战力
	fightCap?:number;

	//optional bool isLocked = 6;
	isLocked?:boolean;
}

export class GetModuleTeamInfo_ModuleTeam_C2S implements IC2S {
	// 0:全部
	moduleId?:number;
}

export class GetModuleTeamInfoR_ModuleTeam_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated ModuleTeam moduleTeams = 3;
	moduleTeams:List<ModuleTeam_ModuleTeam_S2C>;
}

export class ChangeModuleHeroList_ModuleTeam_C2S implements IC2S {
	//optional uint32 moduleId = 1;
	moduleId?:number;

	//repeated Hero heroList = 2;
	heroList:List<Hero_ModuleTeam_S2C>;
}

export class ChangeModuleHeroListR_ModuleTeam_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional ModuleTeam moduleTeam = 2;
	moduleTeam?:ModuleTeam_ModuleTeam_S2C;
}

export class ChangeModuleTeamPet_ModuleTeam_C2S implements IC2S {
	//optional uint32 moduleId = 1;
	moduleId?:number;

	//optional string petUuid = 2;
	petUuid?:string;
}

export class ChangeModuleTeamPetR_ModuleTeam_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional ModuleTeam moduleTeam = 2;
	moduleTeam?:ModuleTeam_ModuleTeam_S2C;
}

export class ChangeModuleTeamEquip_ModuleTeam_C2S implements IC2S {
	//optional uint32 moduleId = 1;
	moduleId?:number;

	//optional string equipUuid = 2;
	equipUuid?:string;
}

export class ChangeModuleTeamEquipR_ModuleTeam_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional ModuleTeam moduleTeam = 2;
	moduleTeam?:ModuleTeam_ModuleTeam_S2C;
}

export class ModuleHeroListP_ModuleTeam_S2C implements IS2C {
	//repeated ModuleTeam moduleTeams = 1;
	moduleTeams:List<ModuleTeam_ModuleTeam_S2C>;
}

export class HeroPutDown_ModuleTeam_C2S implements IC2S {
	//optional uint32 moduleId = 1;
	moduleId?:number;

	// 下阵英雄位置
	pos?:number;

	// enum.HeroPutDownType.Change 时必填
	newUuid?:string;

	// enum.HeroPutDownType
	type?:number;
}

export class HeroPutDownR_ModuleTeam_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.Hero heroList = 2;
	heroList:List<Hero_GameDef_S2C>;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//optional ModuleTeam moduleTeam = 4;
	moduleTeam?:ModuleTeam_ModuleTeam_S2C;
}