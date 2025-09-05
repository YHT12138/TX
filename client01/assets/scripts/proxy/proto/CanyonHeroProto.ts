// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Hero_GameDef_S2C, Equip_GameDef_S2C, Rune_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, Fish_GameDef_S2C, VehicleInfo_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export class CanyonHeroInfo_CanyonHero_S2C implements IS2C {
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

	// 宠物
	vehicleInfo?:VehicleInfo_GameDef_S2C;
}

export class GetCanyonHeroInfo_CanyonHero_C2S implements IC2S {
}

export class GetCanyonHeroInfoR_CanyonHero_S2C implements IS2C {
	//    optional uint32 err              = 1;
	err?:number;

	//    repeated CanyonHeroInfo heroList = 2;
	heroList:List<CanyonHeroInfo_CanyonHero_S2C>;
}

export class CanyonHeroListP_CanyonHero_S2C implements IS2C {
	//    repeated CanyonHeroInfo heroList = 1;
	heroList:List<CanyonHeroInfo_CanyonHero_S2C>;
}

export class ClearHeroListP_CanyonHero_S2C implements IS2C {
}

export class ChangeFormation_CanyonHero_C2S implements IC2S {
	//    map<uint32, string> formation = 1;
	formation:Dictionary<number,string>;
}

export class ChangeFormationR_CanyonHero_S2C implements IS2C {
	//    optional uint32 err              = 1;
	err?:number;

	//    repeated CanyonHeroInfo heroList = 2;
	heroList:List<CanyonHeroInfo_CanyonHero_S2C>;
}

export class PutHeroOn_CanyonHero_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class PutHeroOnR_CanyonHero_S2C implements IS2C {
	//    optional uint32 err              = 1;
	err?:number;

	//    repeated CanyonHeroInfo heroList = 2;
	heroList:List<CanyonHeroInfo_CanyonHero_S2C>;
}

export class PutHeroDown_CanyonHero_C2S implements IC2S {
	// 当无损换将时，新uuid为数组第二元素
	uuids:List<string>;

	//    optional uint32 type  = 2;
	type?:number;
}

export class PutHeroDownR_CanyonHero_S2C implements IS2C {
	//    optional uint32 err              = 1;
	err?:number;

	//    repeated CanyonHeroInfo heroList = 2;
	heroList:List<CanyonHeroInfo_CanyonHero_S2C>;
}