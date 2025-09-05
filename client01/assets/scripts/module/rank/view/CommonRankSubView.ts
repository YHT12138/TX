/*
 * @Author: your name
 * @Date: 2021-08-02 15:57:46
 * @LastEditTime: 2021-12-09 11:07:18
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/rank/view/CommonRankSubView.ts
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetCommonRankR_Ranking_S2C, RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { GuildModule } from "../../guild/GuildModule";
import { PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { IRnakSubViewItemData, RnakSubViewItem } from "../items/RnakSubViewItem";
import { IRnakSubViewTop3ItemData, RnakSubViewTop3Item } from "../items/RnakSubViewTop3Item";
import { RankModule } from "../RankModule";
import { RankAndRewardConfig, RankItemShowType } from "../types/RankEnumType";

@RefClass
export class CommonRankSubView extends BaseView {
	// private _rankTop3: RnakSubViewTop3Item[];
	private _content: ScrollerListComponent<IRnakSubViewItemData>;
	private _selfRank: RnakSubViewItem;
	private titleLb: cc.Label;
	private title_img: GameSprite;

	private _isGettingData = false;
	private _param: RankAndRewardConfig;
	private _originScrH: number = 0;
	/**是否显示所在服 */
	private _showServerNum: boolean = false;

	private _headClickCB: (data: PlayerHeadInfo) => void = undefined;

	private _showCheckFunc = undefined;

	public constructor() {
		super();
		this.skinName = `rank/prefabs/view/commonRankSubView`;
	}

	public init(root: cc.Node) {
		super.init(root, false);
		// this._rankTop3 = [];
		// for (let i = 1; i <= 3; ++i) {
		// 	this._rankTop3.push(this.ResBase.getComponent("rank" + i, RnakSubViewTop3Item));
		// }
		this._content = this.ResBase.getComponent("content", ScrollerListComponent);
		this._content.setItemComponent(RnakSubViewItem);
		this._selfRank = this.ResBase.getComponent("selfRank", RnakSubViewItem);
		this.titleLb = this.ResBase.getComponent("titleLb", cc.Label);
		this.title_img = this.ResBase.getComponent("title_img", GameSprite);

		this._originScrH = this._content.scrollerView.node.height;
	}

	initRunData() {
		this._isGettingData = false;
	}

	public updateView(params: RankAndRewardConfig) {
		if (this._param && params.rankType && this._param.rankType != params.rankType) {
			this._content.hasPlayAnimation = false;
		}
		this._param = params;
		if (this._isGettingData) return;

		this._isGettingData = true;
		this._showServerNum = false;
		if (params?.useHeadCB) {
			this._headClickCB = params.useHeadCB;
		}
		else {
			this._headClickCB = undefined;
		}

		this._showCheckFunc = undefined;
		if (params.getCustomInfo) {
			params.getCustomInfo(this.onCommonRankDataGet.bind(this));
		} else {
			this._showServerNum = params.showServerNum;

			this._showCheckFunc = params.showCheckFunc;
			let cacheTime = params.getDynamicCacheTime ? params.getDynamicCacheTime() : params.cacheTime;
			RankModule.Ins.getRankList(params.rankType, params.rankSubType, cacheTime, this.onCommonRankDataGet.bind(this));
		}
	}

	private onCommonRankDataGet(info: GetCommonRankR_Ranking_S2C) {
		if (!this._isGettingData) return;
		this._isGettingData = false;
		if (!info) {
			info = {
				selfRank: {
					rank: 0,
					key: 0,
					playerBaseInfo: PlayerModule.Ins.playerInfo,
					additionInfo: "",
				},
				ranks: new List(),
			};
		}

		if (info && !info.selfRank) {
			info.selfRank = {
				rank: 0,
				key: 0,
				playerBaseInfo: PlayerModule.Ins.playerInfo,
				additionInfo: "",
			};
		}

		let config = this._param;
		let keyString = i18n(config.rankTypeTxt) ?? "";

		if (((this._param.rankType == RankingType_Ranking_Enum.RankingTypeGuild || this._param.rankType == RankingType_Ranking_Enum.RankingTypeNewZoneBeachRank)
			&& (!info.selfRank.guildBaseInfo || !GuildModule.Ins.isJoinGuild()))
			|| (this._param.rankType == RankingType_Ranking_Enum.RankingTypeActivity23Guild && !info.selfRank.guildBaseInfo)
			|| this._param.noShowSelfFunc?.(info)) {
			// 未加入蝶屋

			this._selfRank.node.active = false;

			this._content.scrollerView.node.height = this._originScrH ;//+ this._selfRank.node.height;
		} else {
			this._selfRank.node.active = true;
			this._selfRank.data = {
				rankData: info.selfRank,
				keyString: keyString,
				decorateValueFunc: config.decorateValueFunc,
				decorateRichTextFunc: config.decorateRichTextFunc,
				decorateRiseFunc: config.decorateRiseFunc,
				showServerNum: this._showServerNum,
				showCheckFunc: this._showCheckFunc,
			};

			this._content.scrollerView.node.height = this._originScrH;
		}

		TimeMgr.Ins.callFew(() => {
			this._updateList(info, keyString, config.decorateValueFunc, config.decorateRichTextFunc, config.decorateRiseFunc);
		});

		// this.titleLb.string = this._param?.decorateRankTitleStr?.() ?? i18n("排行榜");
		this.title_img.source = this._param?.decorateRankTitleImg?.() ?? "rank/ui/rank/phb_img_paihang";
	}

	private _updateList(info: GetCommonRankR_Ranking_S2C, keyString: string, decorateValueFunc: (key: number, showTyep: RankItemShowType) => string, decorateRichTextFunc?: (rankData: CommonRankItem_GameDef_S2C) => string, decorateRiseFunc?: (rankData: CommonRankItem_GameDef_S2C) => string) {
		let listData: IRnakSubViewItemData[] = [];
		// let top3Data: IRnakSubViewTop3ItemData[] = [];
		info.ranks?.forEach((rank) => {
			// if (rank.rank > 0 && rank.rank < 4) {
			// 	top3Data[rank.rank - 1] = { rankData: rank, decorateValueFunc: config.decorateValueFunc };
			// } else {
			listData.push({
				rankData: rank,
				keyString: keyString,
				decorateValueFunc: decorateValueFunc,
				showServerNum: this._showServerNum,
				decorateRichTextFunc: decorateRichTextFunc,
				decorateRiseFunc: decorateRiseFunc,
				useHeadCB: this._headClickCB
			});
			// }
		});
		this._content.dataProvider = listData;
		// for (let i = 0; i < this._rankTop3.length; ++i) {
		// 	this._rankTop3[i].data = top3Data[i] ?? {};
		// }
	}
}
