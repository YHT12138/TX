import { List } from "../../../extension/basecore/List";
import { SReward_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityData } from "../../common/entites/base/IEntityData";

export interface CurStageRewardType {
	// 关卡code
	stageId: number;
	// 普通奖励
	rewards?: List<SReward_GameDef_S2C>;
	// 特殊奖励（例如武器）
	specialRewards?: List<SReward_GameDef_S2C>;
}

/**
 * 怪物飘奖励
 * pos: 位置
 * typs: 奖励type
 * code: 奖励code
 * num: 数量
 */
export type PlayRewardEntitysType = {
	[pos: number]: IEntityData;
};

export type CanyonBattleResultCacahe = {
	stageId: number;
	reward: List<IEntityData>;
};
