/*
 * @Author: lmx 
 * @Date: 2023-10-23 14:14:56 
 * @Last Modified by: lmx
 * @Last Modified time: 2023-10-25 15:58:31
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";

const { ccclass, property } = cc._decorator;


@ccclass
export class HeroUpPotentialityLvAttrItem extends BaseComponent implements IListItem {

    @property(GameLabel)
    public lab_att: GameLabel = undefined;


    public index: number;
    private _data: number[];

    public get data(): number[] {
        return this._data;
    }

    public set data(data: number[]) {
        this.setData(data);
    }

    public setData(data: number[]): void {
        if (!data) return;
        let type: number = data[0];
        this.lab_att.string = `${GeneralConfig.getAttrName(type)}+${GeneralConfig.getAttrValueStr(type, data[1])}`;
    }
}