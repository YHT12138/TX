/*
 * @Author: yg
 * @Date: 2022/10/27
 * @Description: 跨服竞技场王者赛区界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetCommonRankR_Ranking_S2C, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { RankModule } from "../../rank/RankModule";
import { ServerArenaKingAreaTop3Item } from "../items/ServerArenaKingAreaTop3Item";
import { IServerArenaKingAreaViewItemData, ServerArenaKingAreaViewItem } from "../items/ServerArenaKingAreaViewItem";

export interface IServerArenaKingAreaViewData {

}

@RefClass
export class ServerArenaKingAreaView extends BaseView {
    private _player1: ServerArenaKingAreaTop3Item;
    private _player2: ServerArenaKingAreaTop3Item;
    private _player3: ServerArenaKingAreaTop3Item;
    private _rankList: ScrollerListComponent<IServerArenaKingAreaViewItemData>;
    private _closeBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = "serverArena/prefabs/serverArenaKingAreaView";
        this.isOpaque = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._player1 = this.ResBase.getComponent("player1", ServerArenaKingAreaTop3Item);
        this._player2 = this.ResBase.getComponent("player2", ServerArenaKingAreaTop3Item);
        this._player3 = this.ResBase.getComponent("player3", ServerArenaKingAreaTop3Item);
        this._rankList = this.ResBase.getComponent("rankList", ScrollerListComponent);
        this._rankList.setItemComponent(ServerArenaKingAreaViewItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();

        this._closeBtn.addListener(BtnEventType.OnTouchEnd, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();

        this._closeBtn.removeListener(BtnEventType.OnTouchEnd, this.close, this);
    }

    public updateView(arg?: IServerArenaKingAreaViewData): void {
        super.updateView(arg);

        this._updateTop3([]);
        this._updateRankList([]);
        RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeServerArenaPeak, RankingSubType_Ranking_Enum.Zero, 0, this._onCommonRankDataGet.bind(this));
    }

    private _updateTop3(top3Players: CommonRankItem_GameDef_S2C[]): void {
        for (let i = 1; i <= 3; ++i) {
            let rankData = top3Players[i - 1];
            (this[`_player${i}`] as ServerArenaKingAreaTop3Item).setData({ rankData: rankData });
        }
    }

    private _updateRankList(listData: IServerArenaKingAreaViewItemData[]): void {
        this._rankList.dataProvider = listData;
    }

    private _onCommonRankDataGet(info?: GetCommonRankR_Ranking_S2C): void {
        if (!info) {
            info = {
                ranks: new List(),
            };
        }

        if (info && !info.selfRank) {
            info.selfRank = {
                rank: 0,
                key: 0,
                playerBaseInfo: PlayerModule.Ins.playerInfo,
                additionInfo: "",
            }
        }

        let listData: IServerArenaKingAreaViewItemData[] = [];
        let top3Data: CommonRankItem_GameDef_S2C[] = [];
        info.ranks?.forEach((rankData) => {
            if (rankData.rank > 0 && rankData.rank < 4) {
                top3Data[rankData.rank - 1] = rankData;
            } else {
                listData.push({ rankData: rankData });
            }
        });

        this._updateTop3(top3Data);
        this._updateRankList(listData);
    }
}