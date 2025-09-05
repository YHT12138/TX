/*
 * @Author: yg
 * @Date: 2023/07/10
 * @Description: 职业塔双楼item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IProfTowerFloorItemCompData, ProfTowerFloorItemComp } from "./ProfTowerFloorItemComp";

const { ccclass, property } = cc._decorator;

export interface IProfTowerDoubleFloorItemCompData {
    xOffset: number;
    onleFloor2: boolean;
    floorData: IProfTowerFloorItemCompData;
    alterOptiId: number;
}

@ccclass
export class ProfTowerDoubleFloorItemComp extends BaseComponent implements IListItem {
    @property(ProfTowerFloorItemComp)
    public floor1: ProfTowerFloorItemComp = undefined;
    @property(ProfTowerFloorItemComp)
    public floor2: ProfTowerFloorItemComp = undefined;


    public index: number;
    private _data: IProfTowerDoubleFloorItemCompData;

    public get data(): IProfTowerDoubleFloorItemCompData {
        return this._data;
    }

    public set data(data: IProfTowerDoubleFloorItemCompData) {
        this.setData(data);
    }

    public setData(data: IProfTowerDoubleFloorItemCompData): void {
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