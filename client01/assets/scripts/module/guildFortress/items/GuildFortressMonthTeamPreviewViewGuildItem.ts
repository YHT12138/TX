/*
 * @Author: yg
 * @Date: 2023/08/16
 * @Description: 月赛入围界面公会item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;

export interface IGuildFortressMonthTeamPreviewViewGuildItemData {
    guildName: string;
}

@ccclass
export class GuildFortressMonthTeamPreviewViewGuildItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public guildName: cc.Label = undefined;


    public index: number;
    private _data: IGuildFortressMonthTeamPreviewViewGuildItemData;

    public get data(): IGuildFortressMonthTeamPreviewViewGuildItemData {
        return this._data;
    }

    public set data(data: IGuildFortressMonthTeamPreviewViewGuildItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressMonthTeamPreviewViewGuildItemData): void {
        if (!data) return;
        this._data = data;

        this.guildName.string = data.guildName;
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        
    }
}