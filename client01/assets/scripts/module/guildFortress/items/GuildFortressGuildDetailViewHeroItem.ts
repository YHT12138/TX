/*
 * @Author: yg
 * @Date: 2023/05/29
 * @Description: 堡垒战公会详情界面英雄item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { OtherPlayerInfoPanel } from "../../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../../player/PlayerInfoPanel";
import { PlayerModule } from "../../player/PlayerModule";
import { GuildFortressPlayerInfoView, IGuildFortressPlayerInfoViewData } from "../views/GuildFortressPlayerInfoView";
import { GuildFortressPlayerItem } from "./GuildFortressPlayerItem";

const { ccclass, property } = cc._decorator;

export interface IGuildFortressGuildDetailViewHeroItemData {
    index: number;
    playerId: number;
    name: string;
    fight: number;
    showOtherPlayPanel: boolean;
}

@ccclass
export class GuildFortressGuildDetailViewHeroItem extends BaseComponent implements IListItem {
    @property(cc.Node)
	player_head_node: cc.Node = undefined;
	@property(cc.Label)
	name_lb: cc.Label = undefined;
	@property(cc.Label)
	order_lb: cc.Label = undefined;
	@property(cc.Label)
	fightcap_lb: cc.Label = undefined;

    private playerHead: GuildFortressPlayerItem;

    public index: number;
    private _data: IGuildFortressGuildDetailViewHeroItemData;

    public get data(): IGuildFortressGuildDetailViewHeroItemData {
        return this._data;
    }

    public set data(data: IGuildFortressGuildDetailViewHeroItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressGuildDetailViewHeroItemData): void {
        if (!data) return;
        this._data = data;

        if (!this.playerHead) {
            this.playerHead = this.player_head_node.getComponent(GuildFortressPlayerItem);
        }

        this.playerHead.data = { playerId: data.playerId, customClick: this._onHeadClick.bind(this) };
        this.name_lb.string = data.name;
        this.order_lb.string = this._data.index + "";
        this.fightcap_lb.string = i18n`战力 ${NumberFormatUtils.formatNumStyle1(data.fight)}`;
    }

    private _onHeadClick(playerId: number): void {
        if (this.data.showOtherPlayPanel) {
            if (playerId != PlayerModule.Ins.playerInfo.playerId) {
                JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: playerId });
            } else {
                JumpMgr.Ins.jumpTo(PlayerInfoPanel);
            }
        } else {
            let param: IGuildFortressPlayerInfoViewData = {
                playerId: playerId
            };
            UIMgr.Ins.open(GuildFortressPlayerInfoView, UILayerType.View, param);
        }
    }
}