// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SReward_GameDef_S2C, SClientReward_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class SPosition_EightDiagram_S2C implements IS2C {
	// 横轴坐标
	x?:number;

	// 纵轴坐标
	y?:number;
}

export class SGrid_EightDiagram_S2C implements IS2C {
	// 位置
	pos?:SPosition_EightDiagram_S2C;

	// 事件类型
	type?:number;

	// 事件code
	eventCode?:number;

	// 附带信息
	additionInfo?:string;

	// 状态信息
	status?:number;

	// 身上的buff信息
	buffs:List<SBuff_EightDiagram_S2C>;

	// 活动类型
	activityType?:number;
}

export class SBuff_EightDiagram_S2C implements IS2C {
	// buff 类型
	type?:number;

	// 剩余回合数
	times?:number;

	// 效果值
	effect?:number;

	// 来源特技code
	code?:number;
}

export class SBattleRes_EightDiagram_S2C implements IS2C {
	// 伤害或者回血信息(伤害是负数，回血是正数)
	damage?:number;

	// 伤害来源, 实体坐标, 空表示玩家自己
	source?:SPosition_EightDiagram_S2C;

	// 伤害目标, 实体坐标, 空表示玩家自己
	target?:SPosition_EightDiagram_S2C;

	// buff类型
	buffType?:number;

	//  是否闪避
	isMiss?:boolean;
}

export class SItem_EightDiagram_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;

	// uuid
	uuid?:string;

	// 获取时间
	dt?:number;
}

export class SChapterInfo_EightDiagram_S2C implements IS2C {
	// 关卡code
	code?:number;

	// 已翻转的格子信息
	flipeds:List<SGrid_EightDiagram_S2C>;

	// 道具背包
	items:List<SItem_EightDiagram_S2C>;

	// 攻击
	atk?:number;

	// 血量
	life?:number;

	// buff列表
	buffs:List<SBuff_EightDiagram_S2C>;

	// 当前关卡是否完美通关
	isClear?:boolean;

	// 章节code
	chapterCode?:number;

	// 被标记的格子
	markeds:List<SGrid_EightDiagram_S2C>;
}

export class SEightDiagramInfo_EightDiagram_S2C implements IS2C {
	// 章节信息
	chapterInfo?:SChapterInfo_EightDiagram_S2C;

	// 剩余次数
	count?:number;

	// 上次领取时间
	lGetDt?:number;

	// 累积奖励
	rewards:List<SReward_GameDef_S2C>;
}

export class GetEightDiagramInfo_EightDiagram_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class GetEightDiagramInfoR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;
}

export class Flip_EightDiagram_C2S implements IC2S {
	// 位置
	pos?:SPosition_EightDiagram_S2C;

	// 活动code
	code?:number;
}

export class FlipR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;

	// 伤害结果序列
	seqRes:List<SBattleRes_EightDiagram_S2C>;

	// 获得的道具列表
	items:List<SItem_EightDiagram_S2C>;
}

export class Restart_EightDiagram_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class RestartR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;
}

export class Enter_EightDiagram_C2S implements IC2S {
}

export class EnterR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;
}

export class UseProp_EightDiagram_C2S implements IC2S {
	// 道具uuid
	uuid?:string;

	// 使用目标
	target?:SPosition_EightDiagram_S2C;

	// 活动code
	code?:number;
}

export class UsePropR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;

	// 伤害结果序列
	seqRes:List<SBattleRes_EightDiagram_S2C>;

	// 获得的道具列表
	items:List<SItem_EightDiagram_S2C>;
}

export class Interact_EightDiagram_C2S implements IC2S {
	// 位置
	pos?:SPosition_EightDiagram_S2C;

	// 活动code
	code?:number;

	// 额外参数
	ext?:string;
}

export class InteractR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;

	// 伤害结果序列
	seqRes:List<SBattleRes_EightDiagram_S2C>;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;

	// 获得的道具列表
	items:List<SItem_EightDiagram_S2C>;
}

export class InteractAllBox_EightDiagram_C2S implements IC2S {
}

export class InteractAllBoxR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;

	// 伤害结果序列
	seqRes:List<SBattleRes_EightDiagram_S2C>;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;

	// 获得的道具列表
	items:List<SItem_EightDiagram_S2C>;
}

export class GetHangUpRewards_EightDiagram_C2S implements IC2S {
}

export class GetHangUpRewardsR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class HangUpRewardsP_EightDiagram_S2C implements IS2C {
	// 上次领取时间
	lGetDt?:number;

	// 累积奖励
	rewards:List<SReward_GameDef_S2C>;
}

export class GiveUp_EightDiagram_C2S implements IC2S {
	// 活动code
	code?:number;
}

export class GiveUpR_EightDiagram_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional SEightDiagramInfo info = 2;
	info?:SEightDiagramInfo_EightDiagram_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}