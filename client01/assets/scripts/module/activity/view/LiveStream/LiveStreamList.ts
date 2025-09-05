import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { ListEvent } from "../../../../component/ui/list/event/ListEvent";
import { IListItem, ListView } from "../../../../component/ui/list/ListView";
import { Listener } from "../../../../extension/eventListener/Listener";

const { ccclass, property } = cc._decorator;

@ccclass
export class LiveStreamList extends BaseComponent {
    @property(ListView)
    list: ListView = undefined;

    @property(cc.ScrollView)
    scrollView: cc.ScrollView = undefined;

    @property({ type: cc.Float, tooltip: "滚动中最大缩放值" })
    maxScale: number = 1.0;

    @property({ type: cc.Float, tooltip: "滚动中最小缩放值" })
    minScale: number = 0.8;

    /**点击左右按钮时的滚动时间 */
    public scrollTime = 0.3;
    /** 选中list中item下标 */
    private _currentSelectIndex: number = 0;
    get currentSelectIndex() {
        return this._currentSelectIndex;
    }
    /**等待滚动函数 */
    private _waitScrollFunc: Function = undefined;
    /** 点击回调item */
    private itemTapCB: Function;
    /**上次滚动的偏移值，用于确定滚动方向 */
    private _lastOffset: cc.Vec2 = new cc.Vec2();
    /** 环形队列数据 */
    private circularArray:any;

    protected onEnable(): void {
        this.list.node.on(ListEvent.ListItemTouched, this._onTouchTap.bind(this));
        this.scrollView.node.on("scrolling", this._onScrollerChange, this);
        this.scrollView.node.on("scroll-ended", this._onScrollerEnd, this);
    }

    protected onDisable(): void {
        this.list.node.off(ListEvent.ListItemTouched, this._onTouchTap.bind(this));
        this.scrollView.node.off("scrolling", this._onScrollerChange, this);
        this.scrollView.node.off("scroll-ended", this._onScrollerEnd, this);
    }

    protected update(dt: number): void {
        if (this._waitScrollFunc) {
            // 需要等待的情况只有在初始化界面的时候才会出现
            let temp = this._waitScrollFunc;
            this._waitScrollFunc = undefined;
            temp();
            this._lastOffset = this._getItemOffsetPos(this._currentSelectIndex);
        }
    }

    /**
     * 设置list数据
     */
    public setData(data: any[], resetScroll = true): void {
        if (resetScroll) {
            this.list.dataProvider = data;
            this._lastOffset.x = this._lastOffset.y = 0;
        } else {
            this.list.reSetDataProvider = data;
        }
    }
    /**
     * 设置list中的item组件
     */
    public setItemComponent<T extends IListItem>(c: new () => T): void {
        this.list.setItemComponent(c);
    }

    /**
     * 获取对应index的偏移量
     */
    private _getItemOffsetPos(index: number): cc.Vec2 {
        let gap = this.list.content.spacingX || 0;
        let paddingLeft = this.list.content.paddingLeft || 0;
        let curOffset = this.scrollView.getScrollOffset();
        let curOffsetX = paddingLeft + (this.list.itemWidth * index) + (gap * (index - 1 > 0 ? index - 1 : 0));
        return new cc.Vec2(curOffsetX, curOffset.y);

    }

    /**
     * 点击
     */
    private _onTouchTap(index: number, selected: boolean): void {
        this._doChangeAnim(index - this._currentSelectIndex);
    }

    /**
     * 滑动
     */
    private _onScrollerChange(): void {
        this._updateScale();
        // let scrollOffset = this.scrollView.getScrollOffset();
        // let scrollOffsetX = Math.abs(scrollOffset.x);
        // let compareIndex = this._currentSelectIndex + (scrollOffsetX > Math.abs(this._lastOffset.x) ? 1 : -1);
        // if (this.list.dataProvider[compareIndex]) {
        //     // 判断是否需要改变当前选中item
        //     let itemRange = (this.list.content.spacingX + this.list.itemWidth) * 1.5;
        //     let comparePosX = this._getItemOffsetPos(compareIndex).x;
        //     let distance = Math.abs(comparePosX - scrollOffsetX);
        //     let halfItemRange = itemRange / 2;
        //     if (distance < halfItemRange) {
        //         this._changeCurIndex(compareIndex);
        //     }
        // }
        // this._lastOffset = scrollOffset;
    }

    /**
     * 滑动结束
     */
    private _onScrollerEnd(): void {
        let curOffset = this.scrollView.getScrollOffset();
        let targetPos = this._getItemOffsetPos(this._currentSelectIndex);
        if (!this._isEqual(Math.abs(curOffset.x), Math.abs(targetPos.x)))
            this.scrollView.scrollToOffset(targetPos, 0.2);
    }

    private _isEqual(a: number, b: number): boolean {
        // 精度问题，差距很小时就认为相同位置
        return Math.abs(a - b) < 1;
    }

    /**
     * 切换item动画
     * @param different 偏移量
     * @param needScroll 是否播放动画
     * @param needCallBack 回调，不滚动时生效
     * @returns 
     */
    private _doChangeAnim(different: number, needScroll = true, needCallBack = true): void {
        let tempIndex = this._currentSelectIndex + different
        if (tempIndex < 0) {
            tempIndex = 0;
        } else if (tempIndex > this.list.dataProvider.length - 1) {
            tempIndex = this.list.dataProvider.length - 1;
        }

        let needLater = true
        if (this.list.itemWidth) {
            let maxScrollX = this.scrollView.getMaxScrollOffset().x;
            let targetOffset = this._getItemOffsetPos(tempIndex);
            if (maxScrollX > 0 && maxScrollX >= targetOffset.x) {
                needLater = false;
                let time = needScroll ? this.scrollTime : undefined;
                this.scrollView.scrollToOffset(targetOffset, time);
            }
        }
        if (needLater) {
            this._waitScrollFunc = () => {
                this._doChangeAnim(different, needScroll, needCallBack);
            }
            return;
        }
        if (!needScroll) {
            this._changeCurIndex(tempIndex, needCallBack);
            this._updateScale();
        }
    }

    private _changeCurIndex(index: number, needCallBack = true): void {
        if (this.list.dataProvider[index]) {
            if (this.list.dataProvider[this._currentSelectIndex])
                this.list.dataProvider[this._currentSelectIndex].chosen = false;
            this.list.dataProvider[index].chosen = true;
            this.list.updateOneItem(this._currentSelectIndex);
            this.list.updateOneItem(index);
            this._currentSelectIndex = index;
            this.list.updateRender();
            if (needCallBack) {
                this._callItemTapCB(this._currentSelectIndex);
            }

        }
    }

    /**
     * 更新节点scale值
     */
    private _updateScale(): void {
        if (this.maxScale < this.minScale || this.maxScale == 0) return;
        let curOffsetX = this.scrollView.getScrollOffset().x;

        let paddingLeft = (this.list.content as cc.Layout)?.paddingLeft || 0;
        let spacingX = (this.list.content as cc.Layout)?.spacingX || 0;

        let itemRangeStart = paddingLeft + (2 * this.list.itemWidth) + spacingX;
        let itemRangeCenter = paddingLeft + (2 * (this.list.itemWidth + spacingX)) + (this.list.itemWidth / 2);
        let itemRangeEnd = paddingLeft + 3 * (spacingX + this.list.itemWidth);

        for (let i = 0; i < this.list.content.node.children.length; i++) {
            let node = this.list.content.node.children[i];
            let pointX = node.getPosition().x;
            let endPosX = pointX + curOffsetX;
            if (endPosX > 0.8 * itemRangeStart && endPosX < itemRangeCenter) {
                node.scale = endPosX / itemRangeStart;
            } else if (endPosX > itemRangeCenter && endPosX < ((2 * itemRangeCenter) - (0.8 * itemRangeStart))) {
                node.scale = (itemRangeCenter - endPosX + itemRangeCenter) / itemRangeStart;
            } else {
                node.scale = this.minScale;
            }
        }
    }

    private _callItemTapCB(index: number): void {
        if (!this.itemTapCB) {
            return;
        }
        this.itemTapCB(index);
    }

    /**设置item点击回调 */
    public addItemTapEvent(callBack: (index: number) => any): void {
        this.itemTapCB = callBack;
    }

    /**修改当前item到对应下标，不滚动 */
    public changeTo(itemIndex: number, needTween = false): void {
        this._doChangeAnim(itemIndex - this._currentSelectIndex, needTween);
        this._lastOffset = this._getItemOffsetPos(itemIndex);
    }

}