/*
 * @Author: yg
 * @Date: 2022/10/31
 * @Description: 超值团购进度条折扣item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";

const { ccclass, property } = cc._decorator;

export interface IActView342PlayerPbDiscountComponenttData {
    discountString: string;
    discountColor: cc.Color;
}

@ccclass
export class ActView342PlayerPbDiscountComponent extends BaseComponent implements IListItem {
    @property(cc.Label)
    public discountNum: cc.Label = undefined;


    public index: number;
    private _data: IActView342PlayerPbDiscountComponenttData;

    public get data(): IActView342PlayerPbDiscountComponenttData {
        return this._data;
    }

    public set data(data: IActView342PlayerPbDiscountComponenttData) {
        this.setData(data);
    }

    public setData(data: IActView342PlayerPbDiscountComponenttData): void {
        if (!data) return;
        this._data = data;

        this.discountNum.string = data.discountString;
        this.discountNum.node.color = data.discountColor;
    }
}