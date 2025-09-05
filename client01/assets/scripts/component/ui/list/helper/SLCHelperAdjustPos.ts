/*
 * @Descripttion: ScrollerListComponent辅助组件 在拖动过程中会调用itemTap函数 拖动结束后如果对不准 会把位置对准  表现可参考天赋界面
 * @Usage: 挂载在ScrollerListComponent相同节点即可
 * @version: 
 * @Author: yf
 * @Date: 2022-02-28 16:44:19
 * @LastEditors: yf
 * @LastEditTime: 2022-03-15 14:11:16
 */

import { SLCHelperBase } from "./SLCHelperBase";

const { ccclass, property } = cc._decorator

@ccclass
export class SLCHelperAdjustPos<T> extends SLCHelperBase<T> {
    @property({ type: cc.Integer, tooltip: "拖动多少距离视为切换到另一个" })
    threshold: number = 100
    @property({ type: cc.Integer, tooltip: "自动校正缓动时间" })
    adjustTime: number = 1

    private indexOnBegin = -1
    private offectOnBegin = { x: 0, y: 0 }

    onScrollBegin() {
        this.indexOnBegin = this.index
        let offect = this.scrollerView.getScrollOffset()
        this.offectOnBegin.x = offect.x
        this.offectOnBegin.y = offect.y
    }

    onScrollChange() {
        if (this.indexOnBegin >= 0) {
            let offect = this.scrollerView.getScrollOffset()
            let dx = offect.x - this.offectOnBegin.x
            let dy = offect.y - this.offectOnBegin.y
            if ((dx >= this.threshold || dy >= this.threshold)) {
                if (this.index != this.indexOnBegin - 1 && this.indexOnBegin - 1 >= 0) {
                    this.index = this.indexOnBegin - 1
                    this.scrollerListComponent.callItemTapFunc(this.index)
                }
                return
            }
            if ((dx <= -this.threshold || dy <= -this.threshold)) {
                if (this.index != this.indexOnBegin + 1 && this.indexOnBegin + 1 < this.scrollerListComponent.dataProvider.length) {
                    this.index = this.indexOnBegin + 1
                    this.scrollerListComponent.callItemTapFunc(this.index)
                }
                return
            }
            if (this.index != this.indexOnBegin) {
                this.index = this.indexOnBegin
                this.scrollerListComponent.callItemTapFunc(this.index)
                return
            }
        }
    }

    onScrollEnd() {
        //在归位过程中 如果再次点击屏幕 会额外触发一次end事件  此事件是不需要响应的 故增加判断
        if (this.indexOnBegin >= 0) {
            let index = this.index
            let scrollOffect = this.scrollerView.getScrollOffset()
            //此offect表示的是content锚点相对于scrollerView左上角的位置 在cocos坐标系下往左拖动其x为负数
            scrollOffect.x = - scrollOffect.x
            let scrollSize = this.scrollerView.node.getContentSize()
            let centerPos = { x: scrollOffect.x + scrollSize.width / 2, y: scrollOffect.y + scrollSize.height / 2 }
            let shouldInPos = this.scrollerListComponent.getItemPosition(index)
            //由于锚点在左上角 得到的坐标系和cocos本身的坐标系的y轴是反的
            shouldInPos.y = - shouldInPos.y
            if (this.isEqual(centerPos.x, shouldInPos.x) && this.isEqual(centerPos.y, shouldInPos.y)) {
            } else {
                this.scrollerListComponent.scrollToIndex(index, this.adjustTime)
            }
            this.indexOnBegin = -1
        }
    }

    isEqual(a: number, b: number) {
        return Math.abs(a - b) < 0.1
    }
} 