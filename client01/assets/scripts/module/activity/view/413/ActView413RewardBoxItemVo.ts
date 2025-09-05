import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { Act413ProRewardState, ProRewardType } from "./ActView413";

export class ActView413RewardBoxItemVo {
	// 状态 0不能领取 1可领取 2已领取
	public status: Act413ProRewardState;
	// 活动code
	public code: EActivityType_Activity_Enum = EActivityType_Activity_Enum.HeroLuckyTurntable;
	// 奖励数据
	public rewardInfo: ProRewardType = null;
}
