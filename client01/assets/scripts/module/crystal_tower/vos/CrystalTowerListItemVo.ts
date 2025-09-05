import { CrystalTowerLO } from "../../../config/CrystalTowerLO";
import { RewardList } from "../../common/entites/base/RewardList";

export class CrystalTowerListItemVo {
	cfg: CrystalTowerLO;
	index: number;
	rewardCallback?: (rewards: RewardList, useCount: number, useItemCode: number) => void;
}
