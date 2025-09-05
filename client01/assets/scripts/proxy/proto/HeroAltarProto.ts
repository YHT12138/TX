// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { SClientCost_GameDef_S2C, Hero_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class HeroAltarInfo_HeroAltar_S2C implements IS2C {
	// 祭坛共鸣的英雄等级
	level?:number;

	// 祭坛共鸣槽的容量
	resonanceListMax?:number;

	//祭坛共鸣的装备等级
	equipLevel?:number;

	//祭坛等级最高的英雄的list【uuid】
	resonanceHeroList?:string;

	//祭坛共鸣槽【uuid】
	resonanceList?:string;

	//祭坛提升的最大等级上限
	levelMax?:number;
}

export class getHeroAltarInfo_HeroAltar_C2S implements IC2S {
}

export class getHeroAltarInfoR_HeroAltar_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional HeroAltarInfo info = 2;
	info?:HeroAltarInfo_HeroAltar_S2C;
}

export class extendResonanceList_HeroAltar_C2S implements IC2S {
}

export class extendResonanceListR_HeroAltar_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 祭坛共鸣槽的最大容量
	resonanceListMax?:number;

	//    optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class inToResonanceList_HeroAltar_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;

	//上阵的位置
	index?:number;
}

export class inToResonanceListR_HeroAltar_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//祭坛共鸣槽【uuid】
	resonanceList?:string;

	//optional gameDef.Hero heroInfo = 3;
	heroInfo?:Hero_GameDef_S2C;
}

export class fromOutResonanceList_HeroAltar_C2S implements IC2S {
	//    optional string uuid = 1;
	uuid?:string;
}

export class fromOutResonanceListR_HeroAltar_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//祭坛共鸣槽【uuid】
	resonanceList?:string;
}

export class HeroAltarInfoP_HeroAltar_S2C implements IS2C {
	//optional HeroAltarInfo info = 1;
	info?:HeroAltarInfo_HeroAltar_S2C;
}