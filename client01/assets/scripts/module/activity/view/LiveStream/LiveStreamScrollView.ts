import { LiveStreamLayout } from "./LiveStreamLayout";

const { ccclass, property } = cc._decorator;
const EPSILON = 1e-4;
export interface HeaderAndFooterEvent {
    action: boolean,
    progress: number,
    /** 当前进度状态 
     * touch=触摸中 正在触摸滑动中 
     * wait=等待中 已经满足了触发的更新动作的条件 
     * lock=锁定中 当前正在执行刷新或加载
     * release=释放中 
     */
    progressStage: "touch" | "wait" | "lock" | "release"
}
@ccclass
export class LiveStreamScrollView extends cc.ScrollView {
    public get view(): cc.Node { return this['_view'] }
    public set autoScrolling(value: boolean) { this['_autoScrolling'] = value }
    public get autoScrolling() { return this['_autoScrolling'] }
    private isMoveHeader: boolean = false
    private isMoveFooter: boolean = false
    private isLockHeader: boolean = false
    private isLockFooter: boolean = false
    private headerProgress: number = 0
    private footerProgress: number = 0
    private _layout: LiveStreamLayout = null
    private get layout(): LiveStreamLayout {
        if (this._layout == null) this._layout = this.content.getComponent(LiveStreamLayout)
        return this._layout
    }
    /** 当前头部的item是否真的是数据的开头 也就是0 */
    private get isHeader() {
        if (this.layout.headerToFooter) {
            if (this.layout?.header) {
                return this.layout?.header['index'] == 0
            }
        } else {
            if (this.layout?.footer) {
                return this.layout?.footer['index'] == this.layout.maxItemTotal - 1
            }
        }
        return true
    }
    /** 当前尾部的item是否真的是数据的结尾 */
    private get isFooter() {
        if (this.layout.headerToFooter) {
            if (this.layout?.footer) {
                return this.layout.footer['index'] == this.layout.maxItemTotal - 1
            }
        } else {
            if (this.layout?.header) {
                return this.layout?.header['index'] == 0
            }
        }
        return true
    }
    public calculateBoundary() {
        this['_calculateBoundary']()
    }
    public getHowMuchOutOfBoundary(offset?: cc.Vec2) {
        return this['_getHowMuchOutOfBoundary'](offset)
    }
    onLoad() {
        this.node.on(cc.Node.EventType.SIZE_CHANGED, this.onChangeSize, this)
    }
    onDestroy() {
        this.node.off(cc.Node.EventType.SIZE_CHANGED, this.onChangeSize, this)
    }
    private onChangeSize() {
        let widget = this.view.getComponent(cc.Widget)
        if (!widget) return
        widget.updateAlignment()
    }
    /** 释放 功能用于上拉加载下拉刷新 解锁头尾固定的尺寸 */
    public release() {
        this.isMoveHeader = false
        this.isMoveFooter = false
        if (this.isLockHeader || this.isLockFooter) {
            let outOfBoundary = this.getHowMuchOutOfBoundary()
            let offset = this.vertical ? outOfBoundary.y : -outOfBoundary.x
            let autoScroll = true
            if (offset == 0 || this.isLockHeader && offset < 0 || this.isLockFooter && offset > 0) {
                this.clearProgress()
                autoScroll = false
            }
            this.isLockHeader = false
            this.isLockFooter = false
            if (autoScroll) {
                this['_outOfBoundaryAmountDirty'] = true
                this['_processInertiaScroll']()
            }
        } else {
            this.clearProgress()
        }
    }

    /**重置列表 当列表滑动到底部时 然后不管通过什么方式(同步|异步)减少了整体的(高度|缩放|尺寸) 时保证内容显示正确 */
    public reset() {
        this['_outOfBoundaryAmountDirty'] = true
        let offset = this.getHowMuchOutOfBoundary()
        if (!offset.fuzzyEquals(cc.v2(0, 0), EPSILON)) {
            this['_processInertiaScroll']()
        }
    }
    private _onTouchMoved(event: cc.Event.EventTouch, captureListeners) {
        super['_onTouchMoved'](event, captureListeners)
    }

    private _dispatchEvent(event) {
        super['_dispatchEvent'](event)
        if (event == 'scroll-ended') {
            this.layout.scrollToHeaderOrFooter = false //功能用于控制循环滚动时使用scrollTo方法滚动带来的效果问题 
        }
    }
    private _getContentTopBoundary() {
        let viewSize = this.view.getContentSize()
        let local = 0
        if (this.layout?.header && this.layout.getReallySize().height > viewSize.height) {
            local = this.layout.topBoundary //返回头部item上边距
        } else {
            //功能用于无内容/少量内容时也可以上拉加载下拉刷新 如果所有item加起来的尺寸不足以撑满整个可视区域时 直接使用view可视尺寸
            local = this._getContentBottomBoundary() + viewSize.height
        }
        return local
    }
    private _getContentBottomBoundary() {
        let viewSize = this.view.getContentSize()
        let local = 0
        if (this.layout?.footer && this.layout.getReallySize().height > viewSize.height) {
            local = this.layout.bottomBoundary //返回尾部item上边距
        } else {
            //功能用于无内容/少量内容时也可以上拉加载下拉刷新 如果所有item加起来的尺寸不足以撑满整个可视区域时 直接使用view可视尺寸
            local = this.layout.node.y - this.layout.node.getAnchorPoint().y * viewSize.height;
        }
        return local
    }
    private _getContentLeftBoundary() {
        let viewSize = this.view.getContentSize()
        let local = 0
        if (this.layout?.header && this.layout.getReallySize().width > viewSize.width) {
            local = this.layout.leftBoundary //返回头部item左边距
        } else {
            //功能用于无内容/少量内容时也可以上拉加载下拉刷新 如果所有item加起来的尺寸不足以撑满整个可视区域时 直接使用view可视尺寸
            local = this.layout.node.x - this.layout.node.getAnchorPoint().x * viewSize.width;
        }
        return local
    }
    private _getContentRightBoundary() {
        let viewSize = this.view.getContentSize()
        let local = 0
        if (this.layout?.footer && this.layout.getReallySize().width > viewSize.width) {
            local = this.layout.rightBoundary //返回头部item右边距
        } else {
            //功能用于无内容/少量内容时也可以上拉加载下拉刷新 如果所有item加起来的尺寸不足以撑满整个可视区域时 直接使用view可视尺寸
            local = this._getContentLeftBoundary() + viewSize.width
        }
        return local
    }

    private _startAutoScroll(deltaMove, timeInSecond, attenuated) {
        super['_startAutoScroll'](deltaMove, timeInSecond, attenuated)
    }

    private _updateScrollBar(outOfBoundary) {
        super['_updateScrollBar'](outOfBoundary)
    }
    
    private clearProgress() {
        this.headerProgress = 0
        this.footerProgress = 0
    }
}