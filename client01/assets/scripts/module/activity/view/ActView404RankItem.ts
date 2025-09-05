/*
 * @Author: yg
 * @Date: 2023/07/28
 * @Description: 404活动排行item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { AgentMgr } from "../../../core/agent/AgentMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

const rankMap2Img = {
	1: "phb_img_diyiming",
	2: "phb_img_dierming",
	3: "phb_img_disanming",
};

export interface IActView404RankItemData {
    rankData: CommonRankItem_GameDef_S2C;
	keyString: string;

    itemBgSource: string;
    nameBgSource: string;
    keyTxtColor: cc.Color;
    valueTxtColor: cc.Color;
    rankTxtColor: cc.Color;
}

@ccclass
export class ActView404RankItem extends BaseComponent implements IListItem {
    @property(GameSprite)
	public itemBg: GameSprite = undefined;
	@property(cc.Label)
	public rankTxt: cc.Label = undefined;
	@property(cc.Label)
	public noRankTxt?: cc.Label = undefined;
	@property(cc.Node)
	public playerHead: cc.Node = undefined;
	@property(cc.Label)
	public playerName: cc.Label = undefined;
	@property(cc.Label)
	public keyTxt: cc.Label = undefined;
	@property(cc.Label)
	public valueTxt: cc.Label = undefined;
	@property(GameSprite)
	public rank_img: GameSprite = undefined;
	@property(cc.Label)
	public server_num: cc.Label = undefined;
	@property(GameSprite)
	public nameBg: GameSprite = undefined;

	private _playerHeadItem: PlayerHeadDataComponent;


    public index: number;
    private _data: IActView404RankItemData;

    public get data(): IActView404RankItemData {
        return this._data;
    }

    public set data(data: IActView404RankItemData) {
        this.setData(data);
    }

    public setData(data: IActView404RankItemData): void {
        if (!data) return;
        this._data = data;

        let rankData = data.rankData;

		if (rankData.playerBaseInfo) {
            this._playerHeadItem = this.playerHead?.getComponent(PlayerHeadDataComponent);
			if (this._playerHeadItem) {
				this._playerHeadItem.node.active = true;
				this._playerHeadItem.data = { baseInfo: rankData.playerBaseInfo };
			}

			this.playerName.string = rankData.playerBaseInfo.name;
			if (this.server_num) {
				if (rankData.playerBaseInfo.originalServerId && AgentMgr.Ins.isMerged) {
					this.server_num.string = i18n`[${rankData.playerBaseInfo.originalServerId}服]`;
				} else {
					this.server_num.string = "";
					// this.server_num.node.active = false;
				}
			}
		}

		let haveRank = !!rankData.rank;
		this.rankTxt && (this.rankTxt.node.active = false);
		this.rank_img && (this.rank_img.node.active = false);
		if (haveRank) {
			if (rankData.rank < 4) {
				if (this.rank_img) {
					this.rank_img.node.active = true;
					this.rank_img.source = `rank/ui/rank/${rankMap2Img[rankData.rank]}`;
				}
			} else {
				if (this.rankTxt) {
					this.rankTxt.node.active = true;
					this.rankTxt.string = rankData.rank > 200 ? "200+" : rankData.rank.toString();
				}
			}
		}
        this.itemBg.source = data.itemBgSource;
        this.nameBg.source = data.nameBgSource;
        this.keyTxt.node.color = data.keyTxtColor;
        this.valueTxt.node.color = data.valueTxtColor;
        this.rankTxt.node.color = data.rankTxtColor;
        this.noRankTxt && (this.noRankTxt.node.color = data.rankTxtColor);

		this.noRankTxt && (this.noRankTxt.node.active = !haveRank);
        this.keyTxt.string = data.keyString;
		let value = NumberFormatUtils.formatNumStyle1(rankData.key);
        this.valueTxt.string = value;
    }
}