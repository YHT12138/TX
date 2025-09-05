// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { TeamInfo_GameDef_S2C, Hero_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";


export class HeroesPool_VoidDungeon_S2C implements IS2C {
	//    repeated string heroUuids = 1;
	heroUuids:List<string>;

	// 关卡id
	dungeonId?:number;
}

export class VoidDungeonInfo_VoidDungeon_S2C implements IS2C {
	// <副本类型 t_void_dungeon.type, 队伍>
	teamInfoes:Dictionary<number,TeamInfo_GameDef_S2C>;

	// <副本id, 获得奖励的时间> 有时间就意味着打过了领过奖
	dungeonRewardDt:Dictionary<number,number>;

	// <副本类型， 可选的英雄 通关后重新随机> 
	heroesPool:Dictionary<number,HeroesPool_VoidDungeon_S2C>;
}

export class GetVoidDugeonInfo_VoidDungeon_C2S implements IC2S {
}

export class GetVoidDugeonInfoR_VoidDungeon_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional VoidDungeonInfo info = 2;
	info?:VoidDungeonInfo_VoidDungeon_S2C;

	// 根据配置拼接的可选英雄信息
	heroes:List<Hero_GameDef_S2C>;
}

export class PutOnHero_VoidDungeon_C2S implements IC2S {
	//    optional uint32 type = 1;
	type?:number;

	//    map<uint32, string> putOnHeroes = 2;
	putOnHeroes:Dictionary<number,string>;
}

export class PutOnHeroR_VoidDungeon_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional gameDef.TeamInfo teamInfo = 2;
	teamInfo?:TeamInfo_GameDef_S2C;
}

export class ChallengeDungeon_VoidDungeon_C2S implements IC2S {
	//    optional uint32 id = 1;
	id?:number;
}

export class ChallengeDungeonR_VoidDungeon_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	//    optional bool isWin = 2;
	isWin?:boolean;

	//    optional string battleUuid = 3;
	battleUuid?:string;

	//    optional gameDef.SClientReward reward = 4;
	reward?:SClientReward_GameDef_S2C;

	// 可选的英雄 通关后重新随机
	heroesPool?:HeroesPool_VoidDungeon_S2C;

	// <副本id, 获得奖励的时间> 增量下发
	dungeonRewardDt:Dictionary<number,number>;
}