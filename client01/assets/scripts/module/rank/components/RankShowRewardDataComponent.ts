import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { ListView } from "../../../component/ui/list/ListView";

const { ccclass, property } = cc._decorator;

export interface RankShowRewardDataInfo {
	// 索引值
	index?: number;
	// 描述
	targetDesc: string;
	// 奖励
	rewards: Array<{ code: number; type: number; num: number }>;
	// 附加内容
	additionData?: any;
	// // 显示已领取图片
	// showReceiveImg?: boolean;
	// 是否已领取
	isReceive: boolean;
}

@ccclass
export class RankShowRewardDataComponent extends ListItemRenderComponent<RankShowRewardDataInfo> {
	@property(ListView)
	gp_rewards: ListView = undefined;

	img_bg() {
		if (this.data.index <= 3) {
			return { source: `season_arena/ui/ui/jjc_img_liebiaodi${this.data.index}.png` }
			//return { source: "" };
		} else {
			return { source: "resources/ui/common/common/common_img_touxiangditu.png" }
			//return { source: "" };
		}
	}

	lb_desc() {
		return { string: this.data.targetDesc };
	}

	rewards() {
		let rewards = this.data.rewards;

		if (rewards.length < 4) {
			this.gp_rewards.scrollView.enabled = false;
		} else {
			this.gp_rewards.scrollView.enabled = true;
		}
		//需要转换成 [{type code num}]
		return { dataProvider: rewards };
	}

	// img_receive() {
	// 	return { active: !!this.data.showReceiveImg };
	// }
}
