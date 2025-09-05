import { BaseComponent } from "../../../extension/components/BaseComponent";

/*
 * @Descripttion: 如果节点的父节点变高了 节点高度不变，否则跟着一起变小
 * @version: 
 * @Author: yf
 * @Date: 2022-08-12 14:49:07
 * @LastEditors: yf
 * @LastEditTime: 2022-08-12 18:16:06
 */
const { ccclass, property } = cc._decorator
@ccclass
export class AutoSuitHeight extends BaseComponent {

    @property(cc.Boolean)
    useExtHeight = true

    _extHeight = 0

    private _originHeight = 0
    set originHeight(value: number) {
        this._originHeight = value
        this.updateHeight()
    }

    start() {
        this._originHeight = this.node.height
        this._extHeight = this.node.parent.height - this.node.height
        this.updateHeight()
    }

    updateHeight() {
        if (!this.node || !this.node.parent) return
        let extHeight = this._extHeight
        if (!this.useExtHeight)
            extHeight = 0
        let parentHeight = this.node.parent.height
        if (parentHeight > this._originHeight + extHeight) {
            this.node.height = this._originHeight
        } else {
            this.node.height = parentHeight - extHeight
        }
    }

    onEnable() {
        this.node.parent.on(cc.Node.EventType.SIZE_CHANGED, this.updateHeight, this)
    }
    onDisable() {
        this.node.parent.off(cc.Node.EventType.SIZE_CHANGED, this.updateHeight, this)
    }
}