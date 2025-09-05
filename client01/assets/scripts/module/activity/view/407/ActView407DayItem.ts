/*
 * @Author: yg
 * @Date: 2023/08/10
 * @Description: 七日狂欢活动天数item
 */

import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSprite } from "../../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IActView407DayItemData {
    index: number;
    bgSource: string;
    dayTxt: string;
    showRed: boolean;
    onClick: (index: number) => any;
}

@ccclass
export class ActView407DayItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(cc.Label)
    public dayTxt: cc.Label = undefined;
    @property(GameSprite)
    public redImg: GameSprite = undefined;


    public index: number;
    private _data: IActView407DayItemData;

    public get data(): IActView407DayItemData {
        return this._data;
    }

    public set data(data: IActView407DayItemData) {
        this.setData(data);
    }

    public setData(data: IActView407DayItemData): void {
        if (!data) return;
        this._data = data;
        this.itemBg.source = data.bgSource;
        this.dayTxt.string = data.dayTxt;
        this.redImg.node.active = data.showRed;
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let data = this.data;
        data.onClick(data.index);
    }
}