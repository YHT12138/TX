// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class Buff_BattleDef_S2C implements IS2C {
	//buff类型
	type?:number;

	//单实体唯一buff下标
	xId?:number;

	//buff值
	value?:number;
}

export class AccountBuff_BattleDef_S2C implements IS2C {
	//buff类型
	type?:number;

	//buff值
	value?:number;
}

export class SBattleEntity_BattleDef_S2C implements IS2C {
	// id
	entityId?:number;

	// hero code
	code?:number;

	// 英雄 or 小怪 or boss or 宠物
	type?:number;

	// 初始血量
	life?:number;

	// 生命上限
	lifeMax?:number;

	// 初始怒气
	anger?:number;

	// 怒气上限
	angerMax?:number;

	// 等级
	level?:number;

	// 皮肤code
	dermaCode?:number;

	// 转生等级
	sectionLevel?:number;

	// 初始属性
	attr?:string;

	// 额外参数
	ext?:string;

	// 技能列表
	skillIds:List<number>;
}

export class SEquipEntity_BattleDef_S2C implements IS2C {
	// id
	entityId?:number;

	//optional int64 code = 2;
	code?:number;

	// 等级
	level?:number;

	// 当前怒气
	anger?:number;

	// 怒气上限
	angerMax?:number;
}

export class SBattleTeam_BattleDef_S2C implements IS2C {
	// 玩家id pvp 有用
	playerId?:number;

	// 阵营 EBattleSide
	camp?:number;

	// 上阵英雄
	entities:List<SBattleEntity_BattleDef_S2C>;

	// 站位
	positionType?:number;

	// 神兵
	equip:List<SEquipEntity_BattleDef_S2C>;

	// 宠物
	horses:List<SBattleHorse_BattleDef_S2C>;

	// 天命
	destiny?:SBattleEntity_BattleDef_S2C;

	// 玩家基本信息
	baseInfo?:BaseInfo_GameDef_S2C;

	// 队伍成员基本信息
	members:List<MemberInfo_BattleDef_S2C>;
}

export class SBattleRes_BattleDef_S2C implements IS2C {
	// 目标id
	entityId?:number;

	//effect状态，暴击，闪避
	status?:number;

	// 来源id
	sourceId?:number;

	//技能伤害
	value?:number;

	//buff结算
	buffAccount:List<AccountBuff_BattleDef_S2C>;

	//新增buff
	buffAdd:List<Buff_BattleDef_S2C>;

	//去除buff [xId,xId]
	buffRemove:List<number>;

	//作用后血量
	life?:number;

	//作用后怒气
	anger?:number;

	// 技能来源
	skillId?:number;

	// 作用后的护盾值
	shield?:number;

	//optional uint32 effectId = 12;
	effectId?:number;
}

export class SBattleRound_BattleDef_S2C implements IS2C {
	//回合数
	roundNum?:number;

	// 序列
	index?:number;

	// 一回合res总数
	resNum?:number;

	// 目标作用效果
	roundRes:List<SBattleRes_BattleDef_S2C>;

	// 回合清算作用目标效果
	afterBattleRes:List<SBattleRes_BattleDef_S2C>;

	// 回合开始前目标作用效果
	beforeBattleRes:List<SBattleRes_BattleDef_S2C>;
}

export class SBattleInfo_BattleDef_S2C implements IS2C {
	// 战斗标识, 战报可能分割，分割后的战报只有rounds 不同
	uuid?:string;

	//战斗回合
	rounds:List<SBattleRound_BattleDef_S2C>;

	// 战斗时间
	battleDt?:number;

	// 总回合数
	totalRound?:number;

	// 15回合内是否平局(武神大会用)
	resultDraw?:boolean;
}

export class SEntityResult_BattleDef_S2C implements IS2C {
	// id
	entityId?:number;

	// 累计总输出
	totalHurt?:number;

	// 累计总治疗量
	totalCure?:number;

	// 剩余血量
	life?:number;

	// 累计承受伤害
	totalInjury?:number;
}

export class SWchessBattleTeam_BattleDef_S2C implements IS2C {
	//optional string uuid = 1;
	uuid?:string;

	// 阵营 EBattleSide
	camp?:number;

	// 上阵英雄
	entities:List<SBattleEntity_BattleDef_S2C>;

	// 站位
	positionType?:number;

	// 强行构造base结构体, avatar, level, name
	baseInfo?:BaseInfo_GameDef_S2C;
}

export class MemberInfo_BattleDef_S2C implements IS2C {
	// id
	entityId?:number;

	// 玩家基本信息
	baseInfo?:BaseInfo_GameDef_S2C;
}

export class SBattleHorse_BattleDef_S2C implements IS2C {
	// 坐骑code
	code?:number;

	// 技能id
	skillList:List<number>;

	// "[[stage,id]]"  ("[[1,1],[2,1]]")
	transformList?:string;

	//optional uint32 pos = 4;
	pos?:number;
}