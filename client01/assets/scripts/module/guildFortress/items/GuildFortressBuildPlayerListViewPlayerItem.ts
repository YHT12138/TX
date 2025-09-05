/*
 * @Author: yg
 * @Date: 2023/05/27
 * @Description: 堡垒战建筑队列信息界面玩家item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattleOperateType, GuildFortressBattlePlayerState } from "../battle/types/GuildFortressBattleEnum";
import { GuildFortressBattleEvent } from "../battle/types/GuildFortressBattleEvent";
import { GuildFortressCountDownComp } from "../components/GuildFortressCountDownComp";
import { GuildFortressBuildPlayerListView } from "../views/GuildFortressBuildPlayerListView";
import { GuildFortressPlayerItem } from "./GuildFortressPlayerItem";

const { ccclass, property } = cc._decorator;

export enum GuildFortressBuildPlayerListViewPlayerItemType {
    /**我方 */
    Teammate,
    /**敌方 */
    Enemy,
}

export interface IGuildFortressBuildPlayerListViewPlayerItemData {
    type: GuildFortressBuildPlayerListViewPlayerItemType;
    playerId: number;
}

@ccclass
export class GuildFortressBuildPlayerListViewPlayerItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    @property(cc.Label)
    public guildName: cc.Label = undefined;
    @property(cc.Label)
    public fight: cc.Label = undefined;
    @property(cc.Label)
    public power: cc.Label = undefined;
    @property(cc.Label)
    public state: cc.Label = undefined;
    @property(GuildFortressCountDownComp)
    public time: GuildFortressCountDownComp = undefined;
    @property(CommonButtonComponent)
    public operateBtn: CommonButtonComponent = undefined;
    @property(cc.Node)
    public playerItem: cc.Node = undefined;

    private _playerItem: GuildFortressPlayerItem;

    public index: number;
    private _data: IGuildFortressBuildPlayerListViewPlayerItemData;

    public get data(): IGuildFortressBuildPlayerListViewPlayerItemData {
        return this._data;
    }

    public set data(data: IGuildFortressBuildPlayerListViewPlayerItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressBuildPlayerListViewPlayerItemData): void {
        if (!data) return;
        this._data = data;

        let playerId = data.playerId;
        if (!this._playerItem) {
            this._playerItem = this.playerItem.getComponent(GuildFortressPlayerItem);
        }
        this._playerItem.data = { playerId: playerId };

        let playerInfo = GuildFortressBattleMgr.Ins.getPlayerInfo(playerId);
        if (playerInfo) {
            this.playerName.string = playerInfo.playerName;
            this.fight.string = `战力：${NumberFormatUtils.formatNumStyle1(playerInfo.fightCap)}`;
            this.power.string = `精力：${playerInfo.curPower}`;
            let guildInfo = GuildFortressBattleMgr.Ins.getGuildInfo(playerInfo.guildId);
            if (guildInfo) {
                this.guildName.string = `【${guildInfo.serverId}服】${guildInfo.name}`;
            }

            this.time.node.active = false;
            if (playerInfo.curState == GuildFortressBattlePlayerState.Move) {
                this.time.node.active = true;
                this.state.string = '行军中...';
                this.state.node.color = new cc.Color().fromHEX('#7AEBFB');
                let leftTime = GuildFortressBattleMgr.Ins.getSurplusMoveTime(playerId);
                this.time.startCountDown(leftTime);
            } else if (playerInfo.curState == GuildFortressBattlePlayerState.StandBy) {
                this.state.string = '驻守中...';
                this.state.node.color = new cc.Color().fromHEX('#70E89A');
            }

            if (data.type == GuildFortressBuildPlayerListViewPlayerItemType.Teammate) {
                this.operateBtn.node.active = false;
            } else {
                this.operateBtn.node.active = true;
                this.operateBtn.string = '攻打';
                if (playerInfo.curState == GuildFortressBattlePlayerState.StandBy) {
                    this.operateBtn.color = BTN_COLOR.YELLOW;
                } else {
                    this.operateBtn.color = BTN_COLOR.GRAY;
                }
            }
        }
    }

    public onEnable(): void {
        this.operateBtn.addListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    public onDisable(): void {
        this.operateBtn.removeListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    private _onClick(): void {
        if (!this.data) return;

        let player = GuildFortressBattleMgr.Ins.getPlayerInfo(this.data.playerId);
        if (player) {
            if (this.data.type == GuildFortressBuildPlayerListViewPlayerItemType.Teammate) {
                GuildFortressBattleMgr.Ins.dispatchEvent(GuildFortressBattleEvent.LocationTile, player.gridId);
                UIMgr.Ins.close(GuildFortressBuildPlayerListView);
            } else {
                GuildFortressBattleMgr.Ins.doOperate(GuildFortressBattleOperateType.AttackPlayer, player.playerId);
                UIMgr.Ins.close(GuildFortressBuildPlayerListView);
            }
        }
    }
}