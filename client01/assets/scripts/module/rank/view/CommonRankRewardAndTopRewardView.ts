/*
 * @Author: your name
 * @Date: 2021-08-02 15:57:46
 * @LastEditTime: 2021-09-23 11:59:50
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/rank/view/CommonRankSubView.ts
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { RankingRewardLO } from "../../../config/RankingRewardLO";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { GetCommonRankR_Ranking_S2C } from "../../../proxy/proto/RankingProto";
import { RankRewardDataInfo } from "../components/RankRewardDataComponent";
import { RankModule } from "../RankModule";
import { RankRewardConfig } from "../types/RankEnumType";

@RefClass
export class CommonRankRewardAndTopRewardView extends BaseView {
	private _content: ScrollerListComponent<{}>;
	private _lb_selfRank: cc.Label;
	private _gp_selfRewards_01: ListView;
	private _gp_selfRewards_02: ListView;
	private _top_title_lb: cc.Label;
	private top_reward_tip_lb: cc.Label;
	private top_reward_list: ListView;
	private _img_bg: GameSprite;

	private isGettingData = false;
	private rankType = 0;
	private rankSubType = 0;
	public constructor() {
		super();
		this.skinName = `rank/prefabs/view/commonRankRewardAndTopRewardView`;
	}

	public init(root: cc.Node) {
		super.init(root, false);
		this._content = this.ResBase.getComponent("content", ScrollerListComponent);
		this._lb_selfRank = this.ResBase.getComponent("lb_selfRank", cc.Label);
		this._gp_selfRewards_01 = this.ResBase.getComponent("gp_selfRewards_01", ListView);
		this._gp_selfRewards_02 = this.ResBase.getComponent("gp_selfRewards_02", ListView);
		this._top_title_lb = this.ResBase.getComponent("top_title_lb", cc.Label);
		this.top_reward_tip_lb = this.ResBase.getComponent("top_reward_tip_lb", cc.Label);
		this.top_reward_list = this.ResBase.getComponent("top_reward_list", ListView);
		this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
	}

	public updateView(params: RankRewardConfig) {
		this.rankType = params.rankType;
		this.rankSubType = params.rankSubType;
		this._top_title_lb.string = i18n(params.titleStr) ?? "--";

		if (this.isGettingData) return;

		this.isGettingData = true;

		if (params.getCustomInfo) {
			this.isGettingData = false;

			let customInfo = params.getCustomInfo();
			let rewardDataInfo = customInfo.rewardData;
			this._content.dataProvider = rewardDataInfo;
			customInfo.curSelfRank = customInfo.curSelfRank || 0;
			this._lb_selfRank.string = customInfo.curSelfRank ? customInfo.curSelfRank + "" : i18n("未上榜");

			let targetRewards = [];
			for (let i = 0, len = rewardDataInfo.length; i < len; i++) {

				let infoTmp = rewardDataInfo[i];
				if (customInfo.curSelfRank >= infoTmp.rewardInfo.rankUpper && customInfo.curSelfRank <= infoTmp.rewardInfo.rankLower) {
					targetRewards = infoTmp.rewardInfo.rewards;
					break;
				}
			}
			this._gp_selfRewards_01.dataProvider = targetRewards;
		} else {
			RankModule.Ins.getRankList(this.rankType, this.rankSubType, params.cacheTime, this.onCommonRankDataGet.bind(this));
		}

		this.top_reward_tip_lb.string = params.topTipTxt ?? "---";
		this.top_reward_list.dataProvider = params?.getTopRerward() ?? [];
	}

	public onCommonRankDataGet(info: GetCommonRankR_Ranking_S2C) {
		this.isGettingData = false;

		let dataList: RankRewardDataInfo[] = [];
		let rankRewards = RankingRewardLO.store.getValues();
		let config = rankRewards.filter((e) => {
			return e.type == this.rankType;
		});

		config.forEach((item, index) => {
			let rewards = this._getShowReward(item);
			let data = {
				rank: item.rankUpper,
				rankUpper: item.rankUpper,
				rankLower: item.rankLower,
				rewards: rewards,
			};
			dataList.push({
				rewardInfo: data,
				index: index,
			});
		});

		dataList.sort((itemA, itemB) => {
			return itemA.rewardInfo.rank - itemB.rewardInfo.rank;
		});
		dataList.forEach((e, index) => {
			e.index = index;
		});
		this._content.dataProvider = dataList;

		let curRank = info.selfRank?.rank || 0;
		this._lb_selfRank.string = curRank + "";
		let rewards = [];
		config.forEach((item) => {
			if (curRank >= item.rankUpper && curRank <= item.rankLower) {
				rewards = this._getShowReward(item);
			}
		});

		if (rewards.length >= 3) {
			this._gp_selfRewards_01.dataProvider = rewards;

			this._gp_selfRewards_01.node.opacity = 255;
			this._gp_selfRewards_02.node.opacity = 0;
		} else {
			this._gp_selfRewards_02.dataProvider = rewards;

			this._gp_selfRewards_01.node.opacity = 0;
			this._gp_selfRewards_02.node.opacity = 255;
		}
	}

	private _getShowReward(rewardLo: RankingRewardLO): { type: number; code: number; num: number }[] {
		let rewards: { type: number; code: number; num: number }[] = [];
		this._getRewardByString(rewardLo.rewards, rewards);
		this._getRewardByString(rewardLo.rewardsDesc, rewards);
		if (rewardLo.extraReward) {
			let ret = {
				condition: undefined,
				id: undefined,
				allow: true,
				isCurLevelUnlock: false,
				ext: {
					tips: undefined,
					requestLevel: undefined,
					viplevel: undefined,
					openDt: undefined,
					lockType: undefined,
					needOpen: undefined,
				},
			};
			UnlockMgr.Ins.checkPassForInfo(JSON.parse(rewardLo.extraCondition), ret);
			if (ret.allow) {
				rewards = rewards.concat(rewardLo.extraReward.entites.getArray());
			}
		}
		return rewards;
	}

	private _getRewardByString(rewards: string, out: { type: number; code: number; num: number }[]): void {
		(JSON.parse(rewards) as number [][])?.forEach((e) => {
			out.push({
				type: e[0],
				code: e[1],
				num: e[2],
			});
		})
	}
}
