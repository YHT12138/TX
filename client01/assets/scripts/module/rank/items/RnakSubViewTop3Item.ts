/*
 * @Author: yg
 * @Date: 2022/05/30
 * @Description: 排行榜子界面前3item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { OtherPlayerInfoPanel } from "../../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../../player/PlayerInfoPanel";
import { PlayerModule } from "../../player/PlayerModule";
import { RankItemShowType } from "../types/RankEnumType";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";

const { ccclass, property } = cc._decorator;

export interface IRnakSubViewTop3ItemData {
    rankData?: CommonRankItem_GameDef_S2C;
    valuePrefix?: string;
    valueSuffix?: string;
    decorateValueFunc?: (key: number, showTyep: RankItemShowType) => string;
}

@ccclass
export class RnakSubViewTop3Item extends BaseComponent implements IListItem {
    @property(GameSpine)
    public playerModel: GameSpine = undefined;
    @property(cc.Label)
    public nameTxt: cc.Label = undefined;
    @property(cc.Label)
    public valueTxt: cc.Label = undefined;
    @property(GameSprite)
    public noRankImg: GameSprite = undefined;
    @property(cc.Node)
    public touchNode: cc.Node = undefined;

    public index: number;
    private _data: IRnakSubViewTop3ItemData;

    public get data(): IRnakSubViewTop3ItemData {
        return this._data;
    }

    public set data(data: IRnakSubViewTop3ItemData) {
        this.setData(data);
    }

    public setData(data: IRnakSubViewTop3ItemData): void {
        if (!data) return;
        this._data = data;

        let rankData = data.rankData;
        if (rankData) {
            this.playerModel.node.active = true;
            this.nameTxt.node.active = true;
            this.noRankImg.node.active = false;
            let model = 'ZS_01';
            this.playerModel.qualityLevel = MODEL_QUALITY.HIGH;
            this.playerModel.source = `model/${model}/${model}`;
            this.playerModel.play(ROLE_ACTION.DJ, true);
            this.nameTxt.string = rankData.playerBaseInfo.name;
            let value = data.decorateValueFunc ? data.decorateValueFunc(rankData.key, RankItemShowType.Top3) : rankData.key;
            this.valueTxt.string = (data.valuePrefix ?? '') + value + (data.valueSuffix ?? '');
        } else {
            this.playerModel.node.active = false;
            this.nameTxt.node.active = false;
            this.noRankImg.node.active = true;
            this.valueTxt.string = i18n('虚位以待');
        }
    }

    public onEnable(): void {
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let id = this.data?.rankData?.playerBaseInfo?.playerId ?? 0;
        if (id) {
            if (id != PlayerModule.Ins.playerInfo.playerId) {
                JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: id });
            } else {
                JumpMgr.Ins.jumpTo(PlayerInfoPanel);
            }
        }
    }
}