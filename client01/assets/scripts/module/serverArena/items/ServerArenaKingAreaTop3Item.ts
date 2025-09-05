/*
 * @Author: yg
 * @Date: 2022/10/28
 * @Description: 跨服竞技场王者之巅前三玩家item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

export interface IServerArenaKingAreaTop3ItemData {
    rankData?: CommonRankItem_GameDef_S2C;
}

@ccclass
export class ServerArenaKingAreaTop3Item extends BaseComponent implements IListItem {
    @property(cc.Node)
    public playerHeadNode: cc.Node = undefined;
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    @property(cc.Label)
    public playerFight: cc.Label = undefined;
    @property(cc.Label)
    public playerScore: cc.Label = undefined;


    public index: number;
    private _data: IServerArenaKingAreaTop3ItemData;

    private _playerHeadComp: PlayerHeadDataComponent;

    public get data(): IServerArenaKingAreaTop3ItemData {
        return this._data;
    }

    public set data(data: IServerArenaKingAreaTop3ItemData) {
        this.setData(data);
    }

    public setData(data: IServerArenaKingAreaTop3ItemData): void {
        if (!data) return;
        this._data = data;

        if (data.rankData) {
            this.playerHeadNode.active = true;
            this.playerFight.node.active = true;
            this.playerScore.node.active = true;

            let baseInfo = data.rankData.playerBaseInfo;
            let playerHeadInfo: PlayerHeadInfo = {
                baseInfo: baseInfo,
            };
            if (!this._playerHeadComp) {
                this._playerHeadComp = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
            }
            this._playerHeadComp.data = playerHeadInfo;
            this.playerName.string = baseInfo.name;
            this.playerFight.string = i18n`${NumberFormatUtils.formatNumStyle1(baseInfo.fightCap)}`;
            this.playerScore.string = i18n`${data.rankData.key}`;
        } else {
            this.playerHeadNode.active = false;
            this.playerFight.node.active = false;
            this.playerScore.node.active = false;

            this.playerName.string = i18n('虚位以待');
        }
    }
}