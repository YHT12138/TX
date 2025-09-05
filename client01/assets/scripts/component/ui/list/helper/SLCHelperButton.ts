/*
 * @Descripttion: ScrollerListComponent辅助组件 给两个切换上一下下一个按钮用
 * @Usage: 挂载在ScrollerListComponent相同节点 再挂上两个按钮
 * @version: 
 * @Author: yf
 * @Date: 2022-02-28 16:44:19
 * @LastEditors: yf
 * @LastEditTime: 2022-03-15 14:12:15
 */


import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { ScrollerListComponent } from "../ScrollerListComponent";
import { SLCHelperBase } from "./SLCHelperBase";

const { ccclass, property } = cc._decorator

@ccclass
export class SLCHelperButton<T> extends SLCHelperBase<T> {
    @property({ type: cc.Integer, tooltip: "切换缓动时间", min: 0 })
    tweenTime: number = 1
    @property({ type: GameButton, tooltip: "切换到上一个" })
    btn_last: GameButton = undefined
    @property({ type: GameButton, tooltip: "切换到上一个" })
    btn_next: GameButton = undefined

    private _dirty = false
    setIndex(index: number) {
        if (index != this.index) {
            this.index = index
            this._dirty = true
        }
    }

    public init(scrollerListComponent: ScrollerListComponent<T>): void {
        super.init(scrollerListComponent)

        if (this.scrollerListComponent) {
            this.scrollerListComponent.addItemTouchEvent(this._onItemTap, this)
            this._dirty = true
        }
    }


    protected update(dt: number): void {
        if (this._dirty) {
            let length = this.scrollerListComponent.dataProvider.length
            this.btn_last.node.active = this.index > 0 && length > 0
            this.btn_next.node.active = this.index < length - 1 && length > 0
            this._dirty = false
        }
    }

    onBtnLastOneTap() {
        if (this.index > 0) {
            this.scrollerListComponent.setSLCHelperIndex(this.index - 1)
            this.scrollerListComponent.scrollToIndex(this.index, this.tweenTime)
            this.scrollerListComponent.callItemTapFunc(this.index)
        }
    }

    onBtnNextOneTap() {
        let length = this.scrollerListComponent.dataProvider.length
        if (this.index + 1 < length) {
            this.scrollerListComponent.setSLCHelperIndex(this.index + 1)
            this.scrollerListComponent.scrollToIndex(this.index, this.tweenTime)
            this.scrollerListComponent.callItemTapFunc(this.index)
        }
    }

    protected onEnable(): void {
        this.btn_last.addListener(BtnEventType.OnTouchTap, this.onBtnLastOneTap, this)
        this.btn_next.addListener(BtnEventType.OnTouchTap, this.onBtnNextOneTap, this)

        if (this.scrollerListComponent) {
            this.scrollerListComponent.removeItemTouchEvent(this._onItemTap, this)
            this.scrollerListComponent.addItemTouchEvent(this._onItemTap, this)
        }
    }

    protected onDisable(): void {
        this.btn_last.removeListener(BtnEventType.OnTouchTap, this.onBtnLastOneTap, this)
        this.btn_next.removeListener(BtnEventType.OnTouchTap, this.onBtnNextOneTap, this)

        if (this.scrollerListComponent)
            this.scrollerListComponent.removeItemTouchEvent(this._onItemTap, this)
    }


    private _onItemTap(args: any, index: number, data: any) {
        this.index = index
        this._dirty = true
    }
} 