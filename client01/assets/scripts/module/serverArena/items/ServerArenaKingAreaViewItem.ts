/*
 * @Author: yg
 * @Date: 2022/10/27
 * @Description: 跨服竞技场王者赛区界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

export interface IServerArenaKingAreaViewItemData {
    rankData: CommonRankItem_GameDef_S2C;
}

@ccclass
export class ServerArenaKingAreaViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public playerHeadNode: cc.Node = undefined;
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    @property(cc.Label)
    public playerFight: cc.Label = undefined;
    @property(cc.Label)
    public playerScore: cc.Label = undefined;
    @property(cc.Label)
    public playerRank: cc.Label = undefined;


    public index: number;
    private _data: IServerArenaKingAreaViewItemData;

    private _playerHeadComp: PlayerHeadDataComponent;

    public get data(): IServerArenaKingAreaViewItemData {
        return this._data;
    }

    public set data(data: IServerArenaKingAreaViewItemData) {
        this.setData(data);
    }

    public setData(data: IServerArenaKingAreaViewItemData): void {
        if (!data) return;
        this._data = data;

        let baseInfo = data.rankData.playerBaseInfo;
        let playerHeadInfo: PlayerHeadInfo = {
            baseInfo: baseInfo,
        };
        if (!this._playerHeadComp) {
            this._playerHeadComp = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
        }
        this._playerHeadComp.data = playerHeadInfo;
        this.playerName.string = baseInfo.name;
        this.playerFight.string = NumberFormatUtils.formatNumStyle1(baseInfo.fightCap);
        this.playerScore.string = `${data.rankData.key}`;
        this.playerRank.string = data.rankData.rank.toString();
    }
}