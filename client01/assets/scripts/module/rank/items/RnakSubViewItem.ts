/*
 * @Author: yg
 * @Date: 2022/05/30
 * @Description: 排行榜子界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GuildLevelUpgradeLO } from "../../../config/GuildLevelUpgradeLO";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";
import { RankItemShowType } from "../types/RankEnumType";
import { AgentMgr } from "../../../core/agent/AgentMgr";

const { ccclass, property } = cc._decorator;

const rankMap2Img = {
	1: "phb_img_diyiming",
	2: "phb_img_dierming",
	3: "phb_img_disanming",
};

export interface IRnakSubViewItemData {
	rankData: CommonRankItem_GameDef_S2C;
	keyString: string;
	valueSuffix?: string;
	decorateValueFunc?: (key: number, showTyep: RankItemShowType) => string;
	isSelf?: boolean;
	showServerNum?: boolean;
	decorateRichTextFunc?: (rankData: CommonRankItem_GameDef_S2C) => string;
	decorateItemBgFunc?: (rankData: CommonRankItem_GameDef_S2C) => string;
	decorateRiseFunc?: (rankData: CommonRankItem_GameDef_S2C) => string;
	showCheckFunc?: () => void;
	/**头像点击自定义函数 */
	useHeadCB?: (data: PlayerHeadInfo) => void;
}

@ccclass
export class RnakSubViewItem extends BaseComponent implements IListItem {
	@property(GameSprite)
	public itemBg: GameSprite = undefined;

	@property(cc.Label)
	public rankTxt: cc.Label = undefined;

	@property(cc.Label)
	public noRankTxt?: cc.Label = undefined;

	@property(cc.Node)
	public playerHead: cc.Node = undefined;

	@property(cc.Node)
	public guildHead: cc.Node = undefined;

	@property(GameSprite)
	public guild_bg: GameSprite = undefined;

	@property(GameSprite)
	public guild_avatar: GameSprite = undefined;

	@property(cc.Label)
	public playerName: cc.Label = undefined;

	@property(cc.Label)
	public keyTxt: cc.Label = undefined;

	@property(cc.Label)
	public valueTxt: cc.Label = undefined;

	@property(cc.Label)
	public keyTxt01: cc.Label = undefined;

	@property(cc.Label)
	public valueTxt01: cc.Label = undefined;

	@property(GameSprite)
	public player_frame_plus: GameSprite = undefined;

	@property(GameSprite)
	public rank_img: GameSprite = undefined;

	@property(cc.Node)
	public guild_member_gp: cc.Node = undefined;

	@property(cc.Label)
	public guild_num: cc.Label = undefined;

	@property(cc.Label)
	public server_num: cc.Label = undefined;

	@property(GameSprite)
	public nameBg: GameSprite = undefined;

	@property(GameButton)
	public checkBtn: GameButton = undefined;

	@property(GameRichText)
	public richText: GameRichText = undefined;

	@property(GameSprite)
	public rise_img: GameSprite = undefined;

	private _playerHeadItem: PlayerHeadDataComponent;

	public index: number;
	private _data: IRnakSubViewItemData;

	public get data(): IRnakSubViewItemData {
		return this._data;
	}

	onLoad() {
		this._playerHeadItem = this.playerHead?.getComponent(PlayerHeadDataComponent);
	}

	public set data(data: IRnakSubViewItemData) {
		this.setData(data);
		if (this.player_frame_plus) this.player_frame_plus.node.active = false;

	}

	public setData(data: IRnakSubViewItemData): void {
		if (!data) return;
		this._data = data;

		let rankData = data.rankData;

		if (this.server_num) {
			this.server_num.node.active = data.showServerNum;
		}
		if (this.checkBtn) {
			this._data.showCheckFunc = data.showCheckFunc;
			this.checkBtn.node.active = data.showCheckFunc ? true : false;
		}

		this._playerHeadItem && (this._playerHeadItem.node.active = false);
		this.guildHead && (this.guildHead.active = false);
		this.guild_member_gp && (this.guild_member_gp.active = false);

		if (rankData.playerBaseInfo && !rankData.guildBaseInfo) {
			if (this._playerHeadItem) {
				this._playerHeadItem.node.active = true;
				this._playerHeadItem.data = { baseInfo: rankData.playerBaseInfo, useAutoCB: this._data?.useHeadCB };
			}

			this.playerName.string = rankData.playerBaseInfo.name;
			if (this.server_num) {
				this.server_num.node.active = true;
				if (rankData.playerBaseInfo.originalServerId && AgentMgr.Ins.isMerged) {
					this.server_num.string = i18n`[${rankData.playerBaseInfo.originalServerId}服]`;
				} else {
					this.server_num.string = "";
					this.server_num.node.active = false;
				}
			}
		} else {
			this.guildHead && (this.guildHead.active = true);
			this.guild_member_gp && (this.guild_member_gp.active = true);

			let guildBaseInfo = rankData.guildBaseInfo;
			if (guildBaseInfo) {
				let guildCfg: GuildLevelUpgradeLO = GuildLevelUpgradeLO.get(guildBaseInfo.level);

				this.guild_bg && (this.guild_bg.source = `guild/ui/guild/${guildBaseInfo.icon}`);
				this.guild_avatar && (this.guild_avatar.source = `guild/ui/guild/${guildBaseInfo.avatar}`);
				this.playerName.string = guildBaseInfo.name;
				this.guild_num && (this.guild_num.string = `${guildBaseInfo.num}/${guildCfg.mLimit}`);
				if (this.server_num) {
					if (guildBaseInfo.originalServerId) {
						this.server_num.string = i18n`[${guildBaseInfo.originalServerId}服]`;
					} else {
						this.server_num.string = "";
						// this.server_num.node.active = false;
					}
				}
			} else {
				this.server_num && (this.server_num.node.active = false);
			}
		}

		let haveRank = !!rankData.rank;
		this.rankTxt && (this.rankTxt.node.active = false);
		this.rank_img && (this.rank_img.node.active = false);
		this.player_frame_plus && (this.player_frame_plus.node.active = false);
		if (haveRank) {
			let decorateItemBgFunc = this._data.decorateItemBgFunc;
			if (rankData.rank < 4) {
				if (this.rank_img) {
					this.rank_img.node.active = true;
					this.rank_img.source = `rank/ui/rank/${rankMap2Img[rankData.rank]}`;
				}
				// if (this.player_frame_plus) {
				// 	this.player_frame_plus.node.active = true;
				// 	this.player_frame_plus.source = `rank/ui/rank/phb_img_txk${rankData.rank}`;
				// }
				this.itemBg && (this.itemBg.source = decorateItemBgFunc ? decorateItemBgFunc(rankData) : ResPathUtils.getCommonTexturePath(`common/phb_img_mcdi${rankData.rank}`));
			} else {
				if (this.rankTxt) {
					this.rankTxt.node.active = true;
					this.rankTxt.string = rankData.rank > 200 ? "200+" : rankData.rank.toString();
				}
				this.itemBg && (this.itemBg.source = decorateItemBgFunc ? decorateItemBgFunc(rankData) : ResPathUtils.getCommonTexturePath(`common/common_img_touxiangditu`));
			}
		}
		this.noRankTxt && (this.noRankTxt.node.active = !haveRank);

		//let keyBg = this.keyTxt?.node.parent.getChildByName("keyBg");

		let value = data.decorateValueFunc ? data.decorateValueFunc(rankData.key, data.isSelf ? RankItemShowType.Self : RankItemShowType.Oteher) : NumberFormatUtils.formatNumStyle1(rankData.key);
		if (data.decorateRichTextFunc) {
			//
			this.guild_member_gp && (this.guild_member_gp.active = false);
			this.keyTxt && (this.keyTxt.string = "");
			this.valueTxt && (this.valueTxt.string = "");
			this.keyTxt01 && (this.keyTxt01.string = data.keyString);
			this.valueTxt01 && (this.valueTxt01.string = value + (data.valueSuffix ?? ""));
			this.richText && (this.richText.string = data.decorateRichTextFunc(rankData));
			// keyBg && (keyBg.active = false);
		} else {
			this.keyTxt && (this.keyTxt.string = data.keyString);
			this.valueTxt && (this.valueTxt.string = value + (data.valueSuffix ?? ""));
			this.keyTxt01 && (this.keyTxt01.string = "");
			this.valueTxt01 && (this.valueTxt01.string = "");
			this.richText && (this.richText.string = "");
			// keyBg && (keyBg.active = true);
		}

		if (this.rise_img) {
			this.rise_img.source = data.decorateRiseFunc?.(rankData) ?? "";
		}

		if (this.nameBg)
			if (this.server_num.node.active == true && this.server_num.string.length > 0) {
				this.nameBg.node.width = 240
			} else {
				this.nameBg.node.width = 180
				this.server_num.node.width = 0
			}
	}

	onDisable() {
		if (this.checkBtn) {
			this.checkBtn.removeListener(BtnEventType.OnTouchTap, this.openCheckView, this);
		}
	}

	onEnable() {
		if (this.checkBtn) {
			this.checkBtn.addListener(BtnEventType.OnTouchTap, this.openCheckView, this);
		}
	}

	openCheckView() {
		if (this._data.showCheckFunc) {
			this._data.showCheckFunc();
		}
	}
}
