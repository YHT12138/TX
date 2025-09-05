/*
 * @Author: yg
 * @Date: 2022/05/10
 * @Description: 爬塔背景item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";

const { ccclass, property } = cc._decorator;

export interface IChampionBgItemCompData {
    index: number;
}

@ccclass
export class ChampionBgItemComp extends BaseComponent implements IListItem {
    @property(cc.Node)
    public bottom: cc.Node = undefined;
    @property(cc.Node)
    public top: cc.Node = undefined;


    public index: number;
    private _data: IChampionBgItemCompData;

    public get data(): IChampionBgItemCompData {
        return this._data;
    }

    public set data(data: IChampionBgItemCompData) {
        this.setData(data);
    }

    public setData(data: IChampionBgItemCompData): void {
        if (!data) return;
        this._data = data;

        let isBottom = data.index == 0;
        this.bottom.active = isBottom;
        this.top.active = !isBottom;
    }
}