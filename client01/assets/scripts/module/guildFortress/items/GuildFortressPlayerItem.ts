/*
 * @Author: yg
 * @Date: 2023/05/26
 * @Description: 堡垒战玩家头像item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressPlayerInfoView, IGuildFortressPlayerInfoViewData } from "../views/GuildFortressPlayerInfoView";

const { ccclass, property } = cc._decorator;

export interface IGuildFortressPlayerItemData {
    playerId: number;
    customClick?: (playerId: number) => any;
}

@ccclass
export class GuildFortressPlayerItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public headNode: cc.Node = undefined;
    @property(cc.Boolean)
    public blockTouch: boolean = false;
    @property(GameButton)
    public headBtn: GameButton = undefined;
    @property(GameSpine)
    public continueKillEffect: GameSpine = undefined;
    @property(cc.Boolean)
    public showContinueKillState: boolean = false;

    private _playerHead: PlayerHeadDataComponent;

    public index: number;
    private _data: IGuildFortressPlayerItemData;

    public get data(): IGuildFortressPlayerItemData {
        return this._data;
    }

    public set data(data: IGuildFortressPlayerItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressPlayerItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._playerHead) {
            this._playerHead = this.headNode.getComponent(PlayerHeadDataComponent);
            this._playerHead.clickHead = false;
        }

        let playerInfo = GuildFortressBattleMgr.Ins.getPlayerInfo(data.playerId);
        if (playerInfo?.playerAvatar) {
            this._playerHead.data = { baseInfo: {
                playerId: playerInfo.playerId,
                avatar: playerInfo.playerAvatar,
                moduleBaseList: undefined,
            } };
        } else {
            this._playerHead.data = { playerId: data.playerId };
        }

        if (this.showContinueKillState) {
            if (playerInfo?.continueKillCount >= GuildFortressModule.Ins.continueKillStateMinKillNum) {
                this.continueKillEffect.node.active = true;
                this.continueKillEffect.source = 'guildFortress/ui/spine/ui_baolei/ui_baolei';
                this.continueKillEffect.play('ui_txh', true, false);
            } else {
                this.continueKillEffect.node.active = false;
            }
        } else {
            this.continueKillEffect.node.active = false;
        }
    }

    public onEnable(): void {
        this.headBtn.addListener(BtnEventType.OnTouchTap, this._onHeadClick, this);
    }

    public onDisable(): void {
        this.headBtn.removeListener(BtnEventType.OnTouchTap, this._onHeadClick, this);
    }

    private _onHeadClick(): void {
        if (this.blockTouch) return;
        
        if (this.data.customClick) {
            this.data.customClick(this.data.playerId);
        } else {
            let param: IGuildFortressPlayerInfoViewData = {
                playerId: this.data.playerId
            };
            UIMgr.Ins.open(GuildFortressPlayerInfoView, UILayerType.View, param);
        }
    }
}