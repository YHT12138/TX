import { RewardList } from "../../common/entites/base/RewardList";

export type ICrystalRewardCache = { rewardList: RewardList; useCount: number; crystalCode: number };
export type ICrystalUseParams = { isUseCrystal: boolean; rewardCallback: (rewards: RewardList, useCount: number, useItemCode: number) => void; useCount: number; useItemCode: number };
