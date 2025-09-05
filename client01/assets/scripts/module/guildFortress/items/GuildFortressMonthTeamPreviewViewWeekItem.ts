/*
 * @Author: yg
 * @Date: 2023/08/16
 * @Description: 月赛入围界面周item
 */

import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GuildFortressMonthTeamPreviewViewGuildItem, IGuildFortressMonthTeamPreviewViewGuildItemData } from "./GuildFortressMonthTeamPreviewViewGuildItem";

const { ccclass, property } = cc._decorator;

export interface IGuildFortressMonthTeamPreviewViewWeekItemData {
    titleTxt: string;
    guildDataList: IGuildFortressMonthTeamPreviewViewGuildItemData[];
}

@ccclass
export class GuildFortressMonthTeamPreviewViewWeekItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public titleTxt: cc.Label = undefined;
    @property(ListView)
    public guildList: ListView = undefined;


    public index: number;
    private _data: IGuildFortressMonthTeamPreviewViewWeekItemData;

    public get data(): IGuildFortressMonthTeamPreviewViewWeekItemData {
        return this._data;
    }

    public set data(data: IGuildFortressMonthTeamPreviewViewWeekItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressMonthTeamPreviewViewWeekItemData): void {
        if (!data) return;
        this._data = data;

        this.titleTxt.string = data.titleTxt;
        this.guildList.setItemComponent(GuildFortressMonthTeamPreviewViewGuildItem);
        this.guildList.dataProvider = data.guildDataList;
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