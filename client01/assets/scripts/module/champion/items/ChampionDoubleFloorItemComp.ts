/*
 * @Author: yg
 * @Date: 2022/06/09
 * @Description: 爬塔双楼item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { ChampionFloorItemComp, ChampionFloorItemCompData } from "./ChampionFloorItemComp";

const { ccclass, property } = cc._decorator;

export interface IChampionDoubleFloorItemCompData {
    xOffset: number;
    onleFloor2: boolean;
    floorData: ChampionFloorItemCompData;
    alterOptiId: number;
}

@ccclass
export class ChampionDoubleFloorItemComp extends BaseComponent implements IListItem {
    @property(ChampionFloorItemComp)
    public floor1: ChampionFloorItemComp = undefined;
    @property(ChampionFloorItemComp)
    public floor2: ChampionFloorItemComp = undefined;

    public index: number;
    private _data: IChampionDoubleFloorItemCompData;

    public get data(): IChampionDoubleFloorItemCompData {
        return this._data;
    }

    public set data(data: IChampionDoubleFloorItemCompData) {
        this.setData(data);
    }

    public setData(data: IChampionDoubleFloorItemCompData): void {
        if (!data) return;
        this._data = data;

        this.floor2.node.x = this.floor1.node.x + data.xOffset;
        if (!data.onleFloor2) this.floor1.data = data.floorData;
        this.floor2.data = data.floorData;
    }

    public setFloor2Visible(visible: boolean): void {
        this.floor2.node.opacity = visible ? 255 : 0;
    }
}