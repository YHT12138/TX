/*
 * @Author: yg
 * @Date: 2022/12/06
 * @Description: 排位赛排行榜界面，有特殊显示，这里不用通用排行榜了
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetCommonRankR_Ranking_S2C, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { PlayerModule } from "../../player/PlayerModule";
import { RankModule } from "../../rank/RankModule";
import { IQaulifyingRankViewItemData, QaulifyingRankViewItem } from "../items/QaulifyingRankViewItem";

export interface IQaulifyingRankViewData {

}

@RefClass
export class QaulifyingRankView extends BaseView {
    private _title_img: GameSprite;
    private _titleLb: GameLabel;
    private _rankList: ScrollerListComponent<IQaulifyingRankViewItemData>;
    private _selfRank: QaulifyingRankViewItem;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qaulifyingRankView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._title_img = this.ResBase.getComponent("title_img", GameSprite);
        this._titleLb = this.ResBase.getComponent("titleLb", GameLabel);
        this._rankList = this.ResBase.getComponent("rankList", ScrollerListComponent);
        this._rankList.setItemComponent(QaulifyingRankViewItem);
        this._selfRank = this.ResBase.getComponent("selfRank", QaulifyingRankViewItem);

        this._title_img.source = "rank/ui/rank/phb_img_paihang";
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IQaulifyingRankViewData): void {
        super.updateView(arg);
        this._rankList.hasPlayAnimation = false;
        this._updateRankList();
        this._updateSelfRank();
        RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeServerQualifying, RankingSubType_Ranking_Enum.Zero, 0, this._onCommonRankDataGet.bind(this));
    }

    private _updateRankList(info?: GetCommonRankR_Ranking_S2C): void {
        let listData: IQaulifyingRankViewItemData[] = [];
        info?.ranks?.forEach((rank) => {
            listData.push({ rankData: rank });
        })
        this._rankList.dataProvider = listData;
    }

    private _updateSelfRank(selfInfo?: CommonRankItem_GameDef_S2C): void {
        this._selfRank.data = { rankData: selfInfo };
    }

    private _onCommonRankDataGet(info: GetCommonRankR_Ranking_S2C): void {
        if (!info) {
            info = {
                ranks: new List(),
            };
        }

        if (!info.selfRank) {
            info.selfRank = {
                rank: 0,
                key: 0,
                playerBaseInfo: PlayerModule.Ins.playerInfo,
                additionInfo: "",
            };
        }

        this._updateSelfRank(info.selfRank);
        this._updateRankList(info);
    }
}