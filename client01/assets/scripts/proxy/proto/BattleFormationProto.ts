// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Hero_GameDef_S2C, Equip_GameDef_S2C, HeroArtifact_GameDef_S2C, Rune_GameDef_S2C, Magical_GameDef_S2C, Fish_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class BattleFormationInfo_BattleFormation_S2C implements IS2C {
	//    repeated gameDef.Hero heroList             = 1;
	heroList:List<Hero_GameDef_S2C>;

	// 装备列表
	equipList:List<Equip_GameDef_S2C>;

	// 卡械列表
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	// 护身符列表
	runeList:List<Rune_GameDef_S2C>;

	// 武器列表
	magicalList:List<Magical_GameDef_S2C>;

	// 鱼列表
	fishList:List<Fish_GameDef_S2C>;

	//    optional uint32 teamId                     = 11;
	teamId?:number;

	//    optional uint64 fightCap                   = 12;
	fightCap?:number;

	//    optional string teamName                   = 13;
	teamName?:string;
}

export class BattleFormationHeroInfo_BattleFormation_S2C implements IS2C {
	// 传预设阵容的的英雄uuid
	heroUuid?:string;

	//    optional uint32 pos                          = 2;
	pos?:number;

	// 传映射的英雄uuid
	originalHeroUuid?:string;

	//    repeated string magicalUuids                 = 4;
	magicalUuids:List<string>;

	//    repeated string heroArtifactUuids            = 5;
	heroArtifactUuids:List<string>;

	//    repeated UuidInfos runeUuidInfos         = 6;
	runeUuidInfos:List<UuidInfos_BattleFormation_S2C>;

	// 鱼信息
	fishUuidInfos:List<UuidInfos_BattleFormation_S2C>;
}

export class BattleFormationTeamInfo_BattleFormation_S2C implements IS2C {
	//    repeated BattleFormationHeroInfo battleFormationHeroList = 1;
	battleFormationHeroList:List<BattleFormationHeroInfo_BattleFormation_S2C>;
}

export class GetBattleFormationInfo_BattleFormation_C2S implements IC2S {
}

export class GetBattleFormationInfoR_BattleFormation_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated BattleFormationInfo battleFormationList = 2;
	battleFormationList:List<BattleFormationInfo_BattleFormation_S2C>;

	//    repeated BattleFormationModuleInfo battleFormationModuleList = 3;
	battleFormationModuleList:List<BattleFormationModuleInfo_BattleFormation_S2C>;
}

export class ModifyBattleFormationName_BattleFormation_C2S implements IC2S {
	//    optional uint32 teamId = 1;
	teamId?:number;

	//    optional string teamName = 2;
	teamName?:string;
}

export class ModifyBattleFormationNameR_BattleFormation_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;
}

export class ModifyBattleFormationTeam_BattleFormation_C2S implements IC2S {
	//    optional uint32 teamId                                   = 1;
	teamId?:number;

	//    optional BattleFormationTeamInfo battleFormationTeamInfo = 2;
	battleFormationTeamInfo?:BattleFormationTeamInfo_BattleFormation_S2C;
}

export class ModifyBattleFormationTeamR_BattleFormation_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional BattleFormationInfo battleFormationInfo = 2;
	battleFormationInfo?:BattleFormationInfo_BattleFormation_S2C;
}

export class BattleFormationInfoP_BattleFormation_S2C implements IS2C {
	//    repeated BattleFormationInfo battleFormationList = 1;
	battleFormationList:List<BattleFormationInfo_BattleFormation_S2C>;
}

export class BattleFormationModuleInfo_BattleFormation_S2C implements IS2C {
	//    optional uint32 moduleId = 1;
	moduleId?:number;

	//    optional uint32 teamId   = 2;
	teamId?:number;
}

export class ChooseBattleFormationTeam_BattleFormation_C2S implements IC2S {
	//    optional uint32 moduleId = 1;
	moduleId?:number;

	// 使用默认队伍时传0
	teamId?:number;
}

export class ChooseBattleFormationTeamR_BattleFormation_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated BattleFormationModuleInfo battleFormationModuleList = 2;
	battleFormationModuleList:List<BattleFormationModuleInfo_BattleFormation_S2C>;
}

export class UuidInfos_BattleFormation_S2C implements IS2C {
	// uuid
	uuid?:string;

	// 位置
	pos?:number;
}

export class ModuleInfoP_BattleFormation_S2C implements IS2C {
	//    repeated BattleFormationModuleInfo battleFormationModuleList = 1;
	battleFormationModuleList:List<BattleFormationModuleInfo_BattleFormation_S2C>;
}