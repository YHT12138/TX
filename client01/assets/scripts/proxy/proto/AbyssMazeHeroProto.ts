// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Hero_GameDef_S2C, Equip_GameDef_S2C, Rune_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, Fish_GameDef_S2C, VehicleInfo_GameDef_S2C, SClientCost_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export class AbyssMazeHeroInfo_AbyssMazeHero_S2C implements IS2C {
	// 英雄
	hero?:Hero_GameDef_S2C;

	// 装备
	equipList:List<Equip_GameDef_S2C>;

	// 护身符
	runeList:List<Rune_GameDef_S2C>;

	// 风物志
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	// 是否存活
	isAlive?:boolean;

	// 武器
	magicalList:List<Magical_GameDef_S2C>;

	// 鱼
	fishList:List<Fish_GameDef_S2C>;

	// 血量
	bloodvolume?:number;

	// 已复活次数
	resurrectionnum?:number;

	// 宠物
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class GetAbyssMazeHeroInfo_AbyssMazeHero_C2S implements IC2S {
}

export class GetAbyssMazeHeroInfoR_AbyssMazeHero_S2C implements IS2C {
	//    optional uint32 err              = 1;
	err?:number;

	//    repeated AbyssMazeHeroInfo heroList = 2;
	heroList:List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>;
}

export class PutHeroOn_AbyssMazeHero_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class PutHeroOnR_AbyssMazeHero_S2C implements IS2C {
	//    optional uint32 err              = 1;
	err?:number;

	//    repeated AbyssMazeHeroInfo heroList = 2;
	heroList:List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>;
}

export class PutHeroDown_AbyssMazeHero_C2S implements IC2S {
	//    repeated string uuids = 1;  
	uuids:List<string>;

	//    optional uint32 type  = 2;
	type?:number;
}

export class PutHeroDownR_AbyssMazeHero_S2C implements IS2C {
	//    optional uint32 err              = 1;
	err?:number;

	//    repeated AbyssMazeHeroInfo heroList = 2;
	heroList:List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>;
}

export class ChangeFormation_AbyssMazeHero_C2S implements IC2S {
	//    map<uint32, string> formation = 1;
	formation:Dictionary<number,string>;
}

export class ChangeFormationR_AbyssMazeHero_S2C implements IS2C {
	//    optional uint32 err              = 1;
	err?:number;

	//    repeated AbyssMazeHeroInfo heroList = 2;
	heroList:List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>;
}

export class Resurrection_AbyssMazeHero_C2S implements IC2S {
	//    repeated string uuid = 1;
	uuid:List<string>;
}

export class ResurrectionR_AbyssMazeHero_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    repeated AbyssMazeHeroInfo heroList = 2;
	heroList:List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>;

	//    optional gameDef.SClientCost clientCost = 3; 
	clientCost?:SClientCost_GameDef_S2C;
}

export class ClearHeroList_AbyssMazeHero_C2S implements IC2S {
}

export class ClearHeroListR_AbyssMazeHero_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 全量
	heroList:List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>;
}

export class AbyssMazeHeroListP_AbyssMazeHero_S2C implements IS2C {
	//    repeated AbyssMazeHeroInfo heroList = 1;
	heroList:List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>;
}