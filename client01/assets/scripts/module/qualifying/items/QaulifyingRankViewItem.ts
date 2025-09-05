/*
 * @Author: yg
 * @Date: 2022/12/06
 * @Description: 排位赛排行榜界面item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { QualifyingUtils } from "../utils/QualifyingUtils";
import { QualifyingStageItem } from "./QualifyingStageItem";

const { ccclass, property } = cc._decorator;

const rankMap2Img: { [rank: number]: { rankImg: string, rankFrame: string } } = {
	1: {
        rankImg: "rank/ui/rank/phb_img_diyiming",
        rankFrame: 'rank/ui/rank/phb_img_txk1'
    },
    2: {
        rankImg: "rank/ui/rank/phb_img_dierming",
        rankFrame: 'rank/ui/rank/phb_img_txk2'
    },
    3: {
        rankImg: "rank/ui/rank/phb_img_disanming",
        rankFrame: 'rank/ui/rank/phb_img_txk3'
    },
};

export interface IQaulifyingRankViewItemData {
    rankData?: CommonRankItem_GameDef_S2C;
}

@ccclass
export class QaulifyingRankViewItem extends BaseComponent implements IListItem {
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
	public player_frame_plus: GameSprite = undefined;
	@property(GameSprite)
	public rank_img: GameSprite = undefined;
	@property(cc.Label)
	public server_num: cc.Label = undefined;
    @property(cc.Node)
	public stageNode: cc.Node = undefined;

	private _playerHeadItem: PlayerHeadDataComponent;
    private get playerHeadItem() {
        if (!this._playerHeadItem) {
            this._playerHeadItem = this.playerHead.getComponent(PlayerHeadDataComponent);
        }
        return this._playerHeadItem;
    }

    private _stageItem: QualifyingStageItem;
    private get stageItem() {
        if (!this._stageItem) {
            this._stageItem = this.stageNode.getComponent(QualifyingStageItem);
            this._stageItem.showStageNameBg = false;
            this._stageItem.showStageName = false;
            this._stageItem.stageNameFontSize = 50;
        }
        return this._stageItem;
    }

    public index: number;
    private _data: IQaulifyingRankViewItemData;

    public get data(): IQaulifyingRankViewItemData {
        return this._data;
    }

    public set data(data: IQaulifyingRankViewItemData) {
        this.setData(data);
    }

    public setData(data: IQaulifyingRankViewItemData): void {
        if (!data) return;
        this._data = data;

        let rankData = data.rankData;
        let rank = rankData?.rank ?? 0;
        this.rankTxt.string = rank > 200 ? '200+' : rank.toString();
        this.rankTxt.node.active = rank > 3;
        this.noRankTxt && (this.noRankTxt.node.active = rank <= 0);
        if (rankData?.playerBaseInfo) {
            this.playerHeadItem.data = { baseInfo: rankData.playerBaseInfo };
            this.playerName.string = rankData.playerBaseInfo.name;
        }
        // this.valueTxt.string = (rankData?.key ?? 0).toString();
        this.player_frame_plus.source = rankMap2Img[rank]?.rankFrame ?? '';
        this.rank_img.source = rankMap2Img[rank]?.rankImg ?? '';
        let serverId = rankData?.playerBaseInfo?.serverId ?? 0;
        this.server_num.string = serverId ? i18n`[${serverId}服]` : '';
        let qualifyingLevel = JSON.parse(rankData?.additionInfo)?.qualifyingLevel ?? 1;
        this.stageItem.level = qualifyingLevel;
        this.valueTxt.string = QualifyingUtils.getLevelName(qualifyingLevel);
    }
}