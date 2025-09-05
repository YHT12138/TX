/*
 * @Author: yg
 * @Date: 2023/05/27
 * @Description: 堡垒战敌军进攻item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattlePlayerState } from "../battle/types/GuildFortressBattleEnum";
import { GuildFortressBattleEvent } from "../battle/types/GuildFortressBattleEvent";
import { GuildFortressCountDownComp } from "../components/GuildFortressCountDownComp";
import { guildFortressEnemyAttackListView } from "../views/guildFortressEnemyAttackListView";
import { GuildFortressPlayerItem } from "./GuildFortressPlayerItem";

const { ccclass, property } = cc._decorator;

export interface IguildFortressEnemyAttackListViewEnemyItemData {
    playerId: number;
}

@ccclass
export class guildFortressEnemyAttackListViewEnemyItem extends BaseComponent implements IListItem {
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
    public locationBtn: CommonButtonComponent = undefined;
    @property(cc.Node)
    public playerItem: cc.Node = undefined;
    @property(cc.Label)
    public targetBuildName: cc.Label = undefined;

    private _playerItem: GuildFortressPlayerItem;

    public index: number;
    private _data: IguildFortressEnemyAttackListViewEnemyItemData;

    public get data(): IguildFortressEnemyAttackListViewEnemyItemData {
        return this._data;
    }

    public set data(data: IguildFortressEnemyAttackListViewEnemyItemData) {
        this.setData(data);
    }

    public setData(data: IguildFortressEnemyAttackListViewEnemyItemData): void {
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
                this.guildName.string = `【${guildInfo.serverId}${guildInfo.name}`;
            }

            this.time.node.active = false;
            if (playerInfo.curState == GuildFortressBattlePlayerState.Move) {
                this.time.node.active = true;
                this.state.string = '行军中...';
                let leftTime = GuildFortressBattleMgr.Ins.getSurplusMoveTime(playerId);
                this.time.startCountDown(leftTime);
            }
        }
    }

    public onEnable(): void {
        this.locationBtn.addListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    public onDisable(): void {
        this.locationBtn.removeListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    private _onClick(): void {
        let player = GuildFortressBattleMgr.Ins.getPlayerInfo(this.data.playerId);
        if (player) {
            GuildFortressBattleMgr.Ins.dispatchEvent(GuildFortressBattleEvent.LocationTile, player.gridId);
            UIMgr.Ins.close(guildFortressEnemyAttackListView);
        }
    }
}