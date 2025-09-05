/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-08-10 15:01:04
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-18 15:17:32
 */

import { BaseComponent } from "../../extension/components/BaseComponent"
import { BaseItem } from "../../component/ui/item/BaseItem"
import { GashaponModule } from "./GashaponModule";
import { EGashaEventType } from "./type/EGashaEventType";

const { ccclass, property } = cc._decorator

@ccclass
export class GashaponResultItemComponent extends BaseComponent {

    @property(cc.Node)
    private baseitemNode: cc.Node = undefined
    private baseitem: BaseItem = undefined;


    private _tween?: cc.Tween<cc.Node>;

    private _dirty = false
    private _data: any
    get data() { return this._data }
    set data(value) {
        this._data = value
        this._dirty = true
    }

    onLoad(){
        this.baseitem = this.baseitemNode.getComponent(BaseItem);
    }

    update() {
        if (this._dirty) {
            this._dirty = false
            this.onDataChange()
        }
    }

    private onDataChange() {
        this.baseitem.data = this.data.vo
    }

    public beforeAddToStage() {
        this.node.scaleX = 0
    }

    public playEffect() {
        if (!this._tween) {
            this._tween = cc.tween<cc.Node>(this.node);
            this._tween.to(0.2, { scaleX: 1 }).call(() => {
                GashaponModule.Ins.dispatchEvent(EGashaEventType.ONE_ITEM_SHOW_DONE)
            })
        }
        this._tween.start()
    }
}