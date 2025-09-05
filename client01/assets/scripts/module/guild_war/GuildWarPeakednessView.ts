import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { CommonRankItem_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GetCommonRankR_Ranking_S2C, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBasePanel } from "../guild/GuildBasePanel";
import { IRnakSubViewItemData, RnakSubViewItem } from "../rank/items/RnakSubViewItem";
import { RankModule } from "../rank/RankModule";
import { RankItemShowType } from "../rank/types/RankEnumType";
import { GuildWarRouteInfoViewVo } from "./vos/GuildWarRouteInfoViewVo";

@RefClass
export class GuildWarPeakednessView extends GuildBasePanel {
	private top_1_gp: RnakSubViewItem;
	private top_2_gp: RnakSubViewItem;
	private top_3_gp: RnakSubViewItem;
	private rank_list: ScrollerListComponent<IRnakSubViewItemData>;
	private back_btn: CommonButtonComponent;

	private _params: GuildWarRouteInfoViewVo = undefined;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_peakedness_view";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.top_1_gp = this.ResBase.getComponent("top_1_gp", RnakSubViewItem);
		this.top_2_gp = this.ResBase.getComponent("top_2_gp", RnakSubViewItem);
		this.top_3_gp = this.ResBase.getComponent("top_3_gp", RnakSubViewItem);
		this.rank_list = this.ResBase.getComponent("rank_list", ScrollerListComponent);
		this.rank_list.setItemComponent(RnakSubViewItem);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
	}

	public initRunData(args: GuildWarRouteInfoViewVo) {
		super.initRunData();
		this._params = args;

		let widget = this.root.getComponent(cc.Widget);
		widget.verticalCenter = DeviceUtils.Ins.statusBarHeight / 2;
		widget.updateAlignment();

		let self = this;
		RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeGuildWarScorePeak, RankingSubType_Ranking_Enum.Zero, 10, (info: GetCommonRankR_Ranking_S2C) => {
			if (!info || !self.isFocus || !self.root || !info.ranks) {
				return;
			}

			let listData: IRnakSubViewItemData[] = [];
			info.ranks.forEach((rankInfo: CommonRankItem_GameDef_S2C, index: number) => {
				if (index < 3) {
					let item: RnakSubViewItem = self[`top_${index + 1}_gp`];
					let itemData: IRnakSubViewItemData = {
						rankData: rankInfo,
						keyString: i18n("战力"),
						showServerNum: false,
						decorateRichTextFunc: (data: CommonRankItem_GameDef_S2C) => {
							let str = i18n`<color=#F5E8C0><outline color=#40382F width=2>战力：${NumberFormatUtils.formatNumStyle1(data.guildBaseInfo?.fightCap) || 0}</outline></color>`;
							return str;
						},
						decorateValueFunc: (key: number, showTyep: RankItemShowType) => {
							return i18n`积分：${key}`;
						},
						decorateItemBgFunc: (data: CommonRankItem_GameDef_S2C) => {
							let res = "";
							switch (data.rank) {
								case 1: {
									res = "guild_war/ui/ui_atlas/dfsq_img_dymk";
									break;
								}
								case 2: {
									res = "guild_war/ui/ui_atlas/dfsq_img_dermk";
									break;
								}
								case 3: {
									res = "guild_war/ui/ui_atlas/dfsq_img_dsmk";
									break;
								}
							}
							return res;
						},
					};
					item.data = itemData;
				} else {
					listData.push({
						rankData: rankInfo,
						keyString: i18n("积分"),
						showServerNum: true,
						decorateRichTextFunc: (data: CommonRankItem_GameDef_S2C) => {
							let str = i18n`<color=#F5E8C0><outline color=#40382F width=2>战力：${NumberFormatUtils.formatNumStyle1(data.guildBaseInfo?.fightCap) || 0}</outline></color>`;
							return str;
						},
					});
				}
			});

			self.rank_list.dataProvider = listData;
		});
	}

	protected addEvents() {
		super.addEvents();
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
	}

	private _onBackBtnTouchEndHandler() {
		this.close();
	}
}
