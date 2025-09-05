// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { HeroSkill_GameDef_S2C, BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, BattleRecord_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";


export class AbattoirHero_Abattoir_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	// t_abattoir_hero.code
	code?:number;

	//optional string attr = 3;
	attr?:string;

	//optional uint32 pos = 4;
	pos?:number;

	//repeated gameDef.HeroSkill skillList = 5;
	skillList:List<HeroSkill_GameDef_S2C>;

	//optional uint64 fightCap = 6;
	fightCap?:number;
}

export class PlayerEntytyInfo_Abattoir_S2C implements IS2C {
	//repeated AbattoirHero heroList = 1;
	heroList:List<AbattoirHero_Abattoir_S2C>;

	//optional gameDef.BaseInfo baseInfo = 2;
	baseInfo?:BaseInfo_GameDef_S2C;

	// 天命技能槽位
	destinySlot:Dictionary<number,number>;
}

export class ChoseHeroList_Abattoir_S2C implements IS2C {
	//repeated uint32 heroCodes = 1;
	heroCodes:List<number>;

	// 可选择数量
	num?:number;

	// 可刷新次数
	refreshCount?:number;
}

export class ChallengeInfo_Abattoir_S2C implements IS2C {
	// 获胜次数
	winCount?:number;

	// 失败次数
	loseCount?:number;

	// 连胜次数
	cWinCount?:number;

	// 待选择英雄列表
	choseHeroList?:ChoseHeroList_Abattoir_S2C;

	// 匹配到对手的时间
	matchDt?:number;
}

export class CountInfo_Abattoir_S2C implements IS2C {
	// 剩余开启次数
	count?:number;

	// 已购买次数
	buyCount?:number;

	// 最高连胜次数
	hCWinCount?:number;

	// 积分
	score?:number;
}

export class AbattoirInfo_Abattoir_S2C implements IS2C {
	//optional CountInfo countInfo = 1;
	countInfo?:CountInfo_Abattoir_S2C;

	//optional ChallengeInfo challengeInfo = 2;
	challengeInfo?:ChallengeInfo_Abattoir_S2C;

	// 自身信息
	selfInfo?:PlayerEntytyInfo_Abattoir_S2C;

	// 挑战目标
	targetInfo?:PlayerEntytyInfo_Abattoir_S2C;
}

export class GetAbattoirInfo_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class GetAbattoirInfoR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional AbattoirInfo abattoirInfo = 2;
	abattoirInfo?:AbattoirInfo_Abattoir_S2C;
}

export class StartAbattoir_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class StartAbattoirR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional AbattoirInfo abattoirInfo = 2;
	abattoirInfo?:AbattoirInfo_Abattoir_S2C;
}

export class ChoseHero_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;

	// 选择的下标
	indexes:List<number>;
}

export class ChoseHeroR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated AbattoirHero heroList = 2;
	heroList:List<AbattoirHero_Abattoir_S2C>;

	// 待选择英雄列表
	choseHeroList?:ChoseHeroList_Abattoir_S2C;
}

export class SHero_Abattoir_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	//optional uint32 pos = 2;
	pos?:number;
}

export class ChangeHeroList_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;

	//repeated SHero heros = 2;
	heros:List<SHero_Abattoir_S2C>;
}

export class ChangeHeroListR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 增量的
	heroList:List<AbattoirHero_Abattoir_S2C>;
}

export class MatchPlayer_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class MatchPlayerR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 挑战目标
	targetInfo?:PlayerEntytyInfo_Abattoir_S2C;

	//optional ChallengeInfo challengeInfo = 3;
	challengeInfo?:ChallengeInfo_Abattoir_S2C;
}

export class Challenge_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class ChallengeR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class ChallengeEndP_Abattoir_S2C implements IS2C {
	// 活动code
	code?:number;

	//optional CountInfo countInfo = 2;
	countInfo?:CountInfo_Abattoir_S2C;

	//optional ChallengeInfo challengeInfo = 3;
	challengeInfo?:ChallengeInfo_Abattoir_S2C;

	// 挑战目标
	targetInfo?:PlayerEntytyInfo_Abattoir_S2C;
}

export class AccountAbattoir_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class AccountAbattoirR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional AbattoirInfo abattoirInfo = 2;
	abattoirInfo?:AbattoirInfo_Abattoir_S2C;

	// 自身信息
	selfInfo?:PlayerEntytyInfo_Abattoir_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class RefreshChoseHeroList_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class RefreshChoseHeroListR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 待选择英雄列表
	choseHeroList?:ChoseHeroList_Abattoir_S2C;
}

export class BuyChallengeCount_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;

	//optional uint32 count = 2;
	count?:number;
}

export class BuyChallengeCountR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional CountInfo countInfo = 2;
	countInfo?:CountInfo_Abattoir_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GetBattleRecord_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class GetBattleRecordR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.BattleRecord records = 2;
	records:List<BattleRecord_GameDef_S2C>;
}

export class GetHeroDetail_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;

	//optional uint32 heroCode = 2;
	heroCode?:number;
}

export class GetHeroDetailR_Abattoir_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional AbattoirHero hero = 2;
	hero?:AbattoirHero_Abattoir_S2C;
}

export class ChangeDestinyList_Abattoir_C2S implements IC2S {
	// 活动code
	code?:number;

	// 天命技能槽位
	list:Dictionary<number,number>;
}

export class ChangeDestinyListR_Abattoir_S2C implements IS2C {
	//    optional uint32 err = 1;
	err?:number;

	// 天命技能槽位
	destinySlot:Dictionary<number,number>;
}