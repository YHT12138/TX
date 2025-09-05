/*
 * @Author: your name
 * @Date: 2021-07-19 16:35:21
 * @LastEditTime: 2021-07-19 18:33:06
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/component/ui/list/SelectRestriceComponent.ts
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ScrollerListComponent } from "./ScrollerListComponent";
const { ccclass, property, requireComponent } = cc._decorator

@ccclass
@requireComponent(ScrollerListComponent)
export class ListSelectComponent extends BaseComponent {
    @property(ScrollerListComponent)
    list: ScrollerListComponent<any> = undefined

    @property(cc.Integer)
    restrictNum: number = 0

    private _selectDatas = []

    start() {
        if (this.list) {
            this.list.addItemTouchEvent(this.onItemTouch, this, undefined)
        }
    }

    onItemTouch(args, index: number, data) {
        if (this._selectDatas.indexOf(index) >= 0) {
            this.popTouchIndex(index)
        } else {
            if (this.restrictNum == 1) {
                if (this._selectDatas.length > 0) {
                    this.popTouchIndex(this._selectDatas[0])
                }
                this.pushTouchIndex(index)
            } else if (this.restrictNum > 0) {
                if (this._selectDatas.length < this.restrictNum) {
                    this.pushTouchIndex(index)
                }
            } else {
                this.pushTouchIndex(index)
            }
        }
    }

    private pushTouchIndex(index) {
        this._selectDatas.push(index)
        if (this.list) {
            let temComponent = this.list.getItemComponentByIndex(index)
            if (temComponent && typeof temComponent.onSelect == "function") {
                temComponent.onSelect()
            }
        }
    }

    private popTouchIndex(index) {
        let position = this._selectDatas.indexOf(index)
        if (position >= 0) {
            this._selectDatas.splice(position, 1)
            if (this.list) {
                let temComponent = this.list.getItemComponentByIndex(index)
                if (temComponent && typeof temComponent.onUnSelect == "function") {
                    temComponent.onUnSelect()
                }
            }
        }
    }

    public getSelectDatas() {
        return this._selectDatas
    }
}