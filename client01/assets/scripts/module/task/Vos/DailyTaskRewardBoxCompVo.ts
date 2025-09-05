import { DailyTaskBoxRewardLO } from "../../../config/DailyTaskBoxRewardLO";
import { WeekTaskBoxRewardLO } from "../../../config/WeekTaskBoxRewardLO";

export enum DailyTaskRewardBox {
	// 未达成。不可领取
	UnAchieve,
	// 已达成。但还未领取
	Achieve,
	// 已经领取了
	Geted,
}

export class DailyTaskRewardBoxCompVo {
	// 配置
	public cfg: DailyTaskBoxRewardLO | WeekTaskBoxRewardLO;
	// 状态
	public status: DailyTaskRewardBox;
}
