import { CrystalTowerLO } from "../../../config/CrystalTowerLO";
import { RewardList } from "../../common/entites/base/RewardList";

export class CrystalTowerBigItemVo {
	cfg: CrystalTowerLO;
	rewardCallback?: (rewards: RewardList, useCount: number, useItemCode: number) => void;
}
