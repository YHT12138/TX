import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { ListView } from "../../../component/ui/list/ListView";
import { rankMapToImg } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";

const { ccclass, property } = cc._decorator;

export interface RankRewardDataInfo {
	rewardInfo: {
		rank: number;
		rankUpper: number;
		rankLower: number;
		rewards: { type: number; code: number; num: number }[];
		fixText?: string
	};
	index?: number;
}

@ccclass
export class RankRewardDataComponent extends ListItemRenderComponent<RankRewardDataInfo> {
	@property(ListView)
	gp_rewards: ListView = undefined;

	img_bg() {
		// if (this.data.index % 2 == 0) {
		// 	// return { source: "ui/arena/drjjc_img_liebiaohei" }
		// 	return { source: "" };
		// } else {
		// 	return { source: "" };
		// 	// return { source: "ui/arena/drjjc_img_liebiaobai" }
		// }

		if (this.data.index == 0) {
			return { source: ResPathUtils.getCommonTexturePath("common/phb_img_mcdi1") };
		} else if (this.data.index == 1) {
			return { source: ResPathUtils.getCommonTexturePath("common/phb_img_mcdi2") };
		} else if (this.data.index == 2) {
			return { source: ResPathUtils.getCommonTexturePath("common/phb_img_mcdi3") };
		} else {
			return { source: ResPathUtils.getCommonTexturePath("common/common_img_touxiangditu") };
		}
	}

	lb_rank() {
		if (this._data.rewardInfo.fixText) {
			return { string: this._data.rewardInfo.fixText };
		}

		let rankLower = this.data.rewardInfo.rankLower;
		let rankUpper = this.data.rewardInfo.rankUpper;
		if (rankLower == rankUpper && rankUpper <= 3) return { string: "" };
		let text = rankLower - rankUpper > 0 ? (rankLower >= 9999 ? rankUpper + "-" : rankUpper + "-" + rankLower) : rankUpper;
		return { string: text };
	}

	img_rank() {
		let rankLower = this.data.rewardInfo.rankLower;
		let rankUpper = this.data.rewardInfo.rankUpper;
		let rank = this.data.rewardInfo.rank;
		if (rankLower == rankUpper && rankUpper <= 3 && rank <= 3) {
			return { source: rankMapToImg[rank] };
		} else {
			return { source: "" };
		}
	}

	rewards() {
		let dataProvider = this.data.rewardInfo.rewards;
		if (this.gp_rewards.scrollView) {
			if (dataProvider.length < 4) {
				this.gp_rewards.scrollView.enabled = false;
			} else {
				this.gp_rewards.scrollView.enabled = true;
			}
		}


		//需要转换成 [{type code num}]
		return { dataProvider: dataProvider };
	}
}
