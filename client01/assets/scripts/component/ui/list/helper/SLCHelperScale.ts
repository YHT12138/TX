/*
 * @Descripttion: ScrollerListComponent辅助组件 在拖动过程中会调整item的scale 可参考传承卡
 * @Usage: 挂载在ScrollerListComponent相同节点即可
 * @version: 
 * @Author: yf
 * @Date: 2022-02-28 16:44:19
 * @LastEditors: yf
 * @LastEditTime: 2022-03-08 16:03:13
 */

import { ScrollerListComponent } from "../ScrollerListComponent";
import { SLCHelperBase } from "./SLCHelperBase";

const { ccclass, property } = cc._decorator

@ccclass
export class SLCHelperScale<T> extends SLCHelperBase<T> {
    @property({ type: cc.Integer, tooltip: "scrollerView距离中心点多少距离变成最小", min: 1 })
    threshold: number = 100
    @property({ type: cc.Float, min: 0 })
    minScale: number = 1
    @property({ type: cc.Float, max: 1 })
    maxScale: number = 1
    @property()
    needSortChild: boolean = false

    private _type = cc.Layout.Type.HORIZONTAL
    private _coefficient = 1
    public init(scrollerListComponent: ScrollerListComponent<T>): void {
        super.init(scrollerListComponent)
        let layout = this.scrollerListComponent.layout
        this._type = layout.type
        this._coefficient = (this.maxScale - this.minScale) / this.threshold
    }

    public updateItem(item: { node: cc.Node; index: number; }): void {
        let offect = this.scrollerView.getScrollOffset()
        if (this._type == cc.Layout.Type.HORIZONTAL) {
            let centerX = -offect.x + this.scrollerView.node.width / 2
            let pos = this.scrollerListComponent.getItemPosition(item.index)
            let dx = Math.abs(pos.x - centerX)
            if (dx > this.threshold) {
                item.node.scale = this.minScale
            } else {
                item.node.scale = this.maxScale - dx * this._coefficient
            }
        } else if (this._type == cc.Layout.Type.VERTICAL) {
            let centerY = offect.y + this.scrollerView.node.height / 2
            let pos = this.scrollerListComponent.getItemPosition(item.index)
            let dy = Math.abs(pos.y - centerY)
            if (dy > this.threshold) {
                item.node.scale = this.minScale
            } else {
                item.node.scale = this.maxScale - dy * this._coefficient
            }
        }
        if (this.needSortChild)
            this.sortChildren()
    }

    onScrollChange() {
        let offect = this.scrollerView.getScrollOffset()
        let length = this.scrollerListComponent.dataProvider.length
        if (this._type == cc.Layout.Type.HORIZONTAL) {
            let centerX = -offect.x + this.scrollerView.node.width / 2
            for (let i = 0; i < length; i++) {
                let item = this.scrollerListComponent.getItemByIndex(i)
                if (item) {
                    let dx = Math.abs(item.x - centerX)
                    if (dx > this.threshold) {
                        item.scale = this.minScale
                    } else {
                        item.scale = this.maxScale - dx * this._coefficient
                    }
                }
            }
            if (this.needSortChild)
                this.sortChildren()
        } else if (this._type == cc.Layout.Type.VERTICAL) {
            let centerY = offect.y + this.scrollerView.node.height / 2
            for (let i = 0; i < length; i++) {
                let item = this.scrollerListComponent.getItemByIndex(i)
                if (item) {
                    let dy = Math.abs(item.y - centerY)
                    if (dy > this.threshold) {
                        item.scale = this.minScale
                    } else {
                        item.scale = this.minScale + dy * this._coefficient
                    }
                }
            }
            if (this.needSortChild)
                this.sortChildren()
        }
    }

    private sortChildren() {
        let children = this.scrollerListComponent.content.children
        let length = children.length
        //此处冒泡好
        for (let i = 0; i < length - 1; i++) {
            let changed = false
            for (let j = length - 1; j > i; j--) {
                let childA = children[j]
                let childB = children[j - 1]
                if (childA > childB) {
                    let tem = childA
                    children[j] = childB
                    children[j - 1] = tem
                    changed = true
                }
            }
            if (!changed)
                break
        }
    }
} 