/*
 * @Author: yg
 * @Date: 2023/05/27
 * @Description: 堡垒战建筑队列信息界面战斗item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressCountDownComp } from "../components/GuildFortressCountDownComp";
import { GuildFortressUtil } from "../utils/GuildFortressUtil";
import { GuildFortressPlayerItem } from "./GuildFortressPlayerItem";

const { ccclass, property } = cc._decorator;

export interface IGuildFortressBuildPlayerListViewFightItemData {
    leftPlayerId: number;
    /**为0代表攻打建筑 */
    rigthPlayerId: number;
    /**守卫名字 */
    rightBuildName: string;
}

@ccclass
export class GuildFortressBuildPlayerListViewFightItem extends BaseComponent implements IListItem {
    @property(GuildFortressCountDownComp)
    public time: GuildFortressCountDownComp = undefined;
    @property(cc.Label)
    public leftPlayerName: cc.Label = undefined;
    @property(cc.Label)
    public leftGuildName: cc.Label = undefined;
    @property(cc.Label)
    public leftFight: cc.Label = undefined;
    @property(cc.Label)
    public leftPower: cc.Label = undefined;
    @property(cc.Node)
    public leftPlayerItem: cc.Node = undefined;
    @property(cc.Label)
    public rightPlayerName: cc.Label = undefined;
    @property(cc.Label)
    public rightGuildName: cc.Label = undefined;
    @property(cc.Label)
    public rightFight: cc.Label = undefined;
    @property(cc.Label)
    public rightPower: cc.Label = undefined;
    @property(cc.Node)
    public rightPlayerItem: cc.Node = undefined;
    @property(cc.Node)
    public rightPlayerGp: cc.Node = undefined;
    @property(cc.Node)
    public rightBuildGp: cc.Node = undefined;
    @property(cc.Label)
    public rightBuildName: cc.Label = undefined;

    private _leftPlayerItem: GuildFortressPlayerItem;
    private _rightPlayerItem: GuildFortressPlayerItem;

    public index: number;
    private _data: IGuildFortressBuildPlayerListViewFightItemData;

    public get data(): IGuildFortressBuildPlayerListViewFightItemData {
        return this._data;
    }

    public set data(data: IGuildFortressBuildPlayerListViewFightItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressBuildPlayerListViewFightItemData): void {
        if (!data) return;
        this._data = data;

        let leftPlayerId = data.leftPlayerId;
        if (!this._leftPlayerItem) {
            this._leftPlayerItem = this.leftPlayerItem.getComponent(GuildFortressPlayerItem);
        }
        this._leftPlayerItem.data = { playerId: leftPlayerId };

        let leftPlayerInfo = GuildFortressBattleMgr.Ins.getPlayerInfo(leftPlayerId);
        if (leftPlayerInfo) {
            this.leftPlayerName.string = leftPlayerInfo.playerName;
            this.leftFight.string = `战力：${NumberFormatUtils.formatNumStyle1(leftPlayerInfo.fightCap)}`;
            this.leftPower.string = `精力：${leftPlayerInfo.curPower}`;
            let guildInfo = GuildFortressBattleMgr.Ins.getGuildInfo(leftPlayerInfo.guildId);
            if (guildInfo) {
                this.leftGuildName.string = `【${guildInfo.serverId}${guildInfo.name}`;
            }

            let fightInfo = GuildFortressBattleMgr.Ins.getFightInfo(leftPlayerInfo.playerId);
            let leftTime = GuildFortressUtil.getSurplusTime(fightInfo.endDt);
            this.time.startCountDown(leftTime);
        }

        let rightPlayerId = data.rigthPlayerId;
        if (rightPlayerId) {
            this.rightPlayerGp.active = true;
            this.rightBuildGp.active = false;
            if (!this._rightPlayerItem) {
                this._rightPlayerItem = this.rightPlayerItem.getComponent(GuildFortressPlayerItem);
            }
            this._rightPlayerItem.data = { playerId: rightPlayerId };

            let rightPlayerInfo = GuildFortressBattleMgr.Ins.getPlayerInfo(rightPlayerId);
            if (rightPlayerInfo) {
                this.rightPlayerName.string = rightPlayerInfo.playerName;
                this.rightFight.string = `战力：${NumberFormatUtils.formatNumStyle1(rightPlayerInfo.fightCap)}`;
                this.rightPower.string = `精力：${rightPlayerInfo.curPower}`;
                let guildInfo = GuildFortressBattleMgr.Ins.getGuildInfo(rightPlayerInfo.guildId);
                if (guildInfo) {
                    this.rightGuildName.string = `【${guildInfo.serverId}${guildInfo.name}`;
                }
            }
        } else {
            // 显示建筑
            this.rightPlayerGp.active = false;
            this.rightBuildGp.active = true;
            this.rightBuildName.string = data.rightBuildName;
        }
    }
}