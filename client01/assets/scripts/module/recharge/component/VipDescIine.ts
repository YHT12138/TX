/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-09-17 14:24:03
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-17 17:15:01
 */

import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem } from '../../../component/ui/list/ListView';
import { GameSprite } from '../../../extension/game/GameSprite';
const { ccclass, property } = cc._decorator;

export interface IVipDescIineData {
    desc: string;
    height: number;
}


@ccclass
export class VipDescIine extends BaseComponent implements IListItem {
    @property(cc.Node)
    icon: cc.Node = undefined;
    @property(cc.RichText)
    rt_desc: cc.RichText = undefined;

    index : number = 0;

    private _isStart: boolean = false;
    private _data: IVipDescIineData;

    onLoad() {
        this._isStart = false;
    }

    start() {
        // [3]
        this._isStart = true;
        this.dataChanged();
    }

    public dataChanged() {
        if (this._data && this._isStart) {
            this.rt_desc.string = this._data.desc;
            // this.node.height = this.data.height;
            this.node.height = this.rt_desc.node.height;
            this.icon.getComponent(cc.Widget).updateAlignment();
        }
    }

    public set data(data: IVipDescIineData) {
        this._data = data;
        this.dataChanged();
    }

    public get data() {
        return this._data;
    }
}