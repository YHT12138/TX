/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-30 11:31:46
 * @LastEditors: yf
 * @LastEditTime: 2023-02-06 16:36:22
 */

import { Listener } from "../eventListener/Listener";

export enum ItemListLayoutEvents {

}


export class ItemListLayout extends Listener<ItemListLayoutEvents, ItemListLayout>{
    private _scrollView: cc.ScrollView
    private _content: cc.Node
    private _layout: cc.Layout

    private _itemWidth = 0
    private _itemHeight = 0
    private _itemAnchorX = 0.5
    private _itemAnchorY = 0.5

    public useVirtualLayout: boolean = true;
    public autoFitCenter: boolean = false;

    private _dataCount = 0

    private _rowCount = 0
    private _colCount = 0

    private _beginShowIndex = -1
    get beginShowIndex() {
        return this._beginShowIndex
    }
    private _endShowIndex = -1
    get endShowIndex() {
        return this._endShowIndex
    }

    private _posCache: { [key: number]: { x: number, y: number } } = {}

    public init(scrollView: cc.ScrollView, content: cc.Node) {
        this._scrollView = scrollView
        this._content = content
        this._layout = this._content.getComponent(cc.Layout)
        if (this._layout.resizeMode == cc.Layout.ResizeMode.CHILDREN) {
            console.warn("ScrollerListComponent暂不支持Layout.ResizeMode.CHILDREN布局 将使用Layout.ResizeMode.CONTENT");
        }
    }

    set itemTemplate(itemTemplate: cc.Node) {
        this._itemWidth = itemTemplate.width * itemTemplate.scaleX
        this._itemHeight = itemTemplate.height * itemTemplate.scaleY
        this._itemAnchorX = itemTemplate.anchorX
        this._itemAnchorY = itemTemplate.anchorY
    }

    public getPos(index: number = 0): {
        x: number;
        y: number;
    } {
        if (this._posCache[index]) {
            return this._posCache[index]
        } else {
            let ret = { x: 0, y: 0 };
            if (index < 0 || index > this._dataCount) return ret
            let paddingLeft = this._layout.paddingLeft || 0;
            let paddingTop = this._layout.paddingTop || 0;

            let spacingX = this._layout.spacingX || 0;
            let spacingY = this._layout.spacingY || 0;
            let colCount = this._colCount

            let row = Math.floor(index / colCount);
            let col = index - row * colCount;

            let anchorX = this._itemAnchorX
            let anchorY = this._itemAnchorY

            let itemHeight = this._itemHeight
            let itemWidth = this._itemWidth
            let rowCount = this._rowCount

            let x = 0;
            let y = 0;
            if (this.autoFitCenter) {
                let contentWidth = this._content.width
                let contentHeight = this._content.height

                let scrollerViewWidth = (this._scrollView && this._scrollView.node.width) || contentWidth;
                let scrollerViewHeight = (this._scrollView && this._scrollView.node.height) || contentHeight;
                if (this._layout.type == cc.Layout.Type.HORIZONTAL) {
                    if (contentWidth < scrollerViewWidth) {
                        x = paddingLeft + col * (itemWidth + spacingX) + anchorX * itemWidth + (scrollerViewWidth - contentWidth) / 2;
                    } else {
                        x = paddingLeft + col * (itemWidth + spacingX) + anchorX * itemWidth;
                    }
                    y = paddingTop + row * (itemHeight + spacingY) + anchorY * itemHeight;
                } else if (this._layout.type == cc.Layout.Type.VERTICAL) {
                    if (contentHeight < scrollerViewHeight) {
                        y = paddingTop + row * (itemHeight + spacingY) + anchorY * itemHeight + (scrollerViewHeight - contentHeight) / 2;
                    } else {
                        y = paddingTop + row * (itemHeight + spacingY) + anchorY * itemHeight;
                    }
                    x = paddingLeft + col * (itemWidth + spacingX) + anchorX * itemWidth;
                } else if (this._layout.type == cc.Layout.Type.GRID) {
                    //上面两个 myScrollComp.contentWidth随data增多而增多  下面的width不变 colCount不变
                    if (this._layout.startAxis == cc.Layout.AxisDirection.HORIZONTAL) {
                        if (this._dataCount < colCount) {
                            let paddingRight = this._layout.paddingRight || 0;
                            let needWidth = paddingLeft + paddingRight + this._dataCount * (itemWidth + spacingX) - spacingX;
                            let offset = this._scrollView ? (this._scrollView.node.width - needWidth) / 2 : 0;
                            x = paddingLeft + col * (itemWidth + spacingX) + anchorX * itemWidth + offset;
                        } else {
                            x = paddingLeft + col * (itemWidth + spacingX) + anchorX * itemWidth;
                        }
                        y = paddingTop + row * (itemHeight + spacingY) + anchorY * itemHeight;
                    } else {
                        if (this._dataCount < rowCount) {
                            let paddingBottom = this._layout.paddingBottom || 0;
                            let needHeight = paddingTop + paddingBottom + this._dataCount * (itemHeight + spacingY) - spacingY;
                            let offset = this._scrollView ? (this._scrollView.node.height - needHeight) / 2 : 0;
                            y = paddingTop + row * (itemHeight + spacingY) + anchorY * itemHeight + offset;
                        } else {
                            y = paddingTop + row * (itemHeight + spacingY) + anchorY * itemHeight;
                        }
                        x = paddingLeft + col * (itemWidth + spacingX) + anchorX * itemWidth;
                    }
                }
            } else {
                x = paddingLeft + col * (itemWidth + spacingX) + anchorX * itemWidth;
                y = paddingTop + row * (itemHeight + spacingY) + anchorY * itemHeight;
            }
            //坐标系不同 要转换
            if (this._scrollView) {
                //强制01了 不需要计算
                ret = { x: x, y: -y };
            } else {
                ret = { x: x - this._content.anchorX * this._content.width, y: (1 - this._content.anchorY) * this._content.height - y };
            }
            this._posCache[index] = ret
            return ret
        }
    }

    public setDataCount(count = 0) {
        if (this._dataCount != count) {
            this._dataCount = count
            this._updateContentSize()
        }
    }

    private _updateContentSize(): void {
        if (!this._layout || this._layout.type == cc.Layout.Type.NONE) {
            this._content.width = 0
            this._content.height = 0
            this._rowCount = 0
            this._colCount = 0
        }
        let rowCount = 0;
        let colCount = 0;
        let useItemHeight = this._itemHeight
        let useItemWidth = this._itemWidth


        let paddingLeft = this._layout.paddingLeft || 0;
        let paddingRight = this._layout.paddingRight || 0;
        let paddingTop = this._layout.paddingTop || 0;
        let paddingBottom = this._layout.paddingBottom || 0;

        let spacingX = this._layout.spacingX || 0;
        let spacingY = this._layout.spacingY || 0;

        if (this._layout.type == cc.Layout.Type.HORIZONTAL) {
            rowCount = 1;
            colCount = this._dataCount
        } else if (this._layout.type == cc.Layout.Type.VERTICAL) {
            rowCount = this._dataCount
            colCount = 1;
        } else {
            if (this._layout.startAxis == cc.Layout.AxisDirection.HORIZONTAL) {
                colCount = Math.floor((this._content.width - paddingLeft - paddingRight + spacingX) / (useItemWidth + spacingX || 1));
                rowCount = Math.ceil(this._dataCount / colCount);
            } else {
                rowCount = Math.floor((this._content.height - paddingTop - paddingBottom + spacingY) / (useItemHeight + spacingY || 1));
                colCount = Math.ceil(this._dataCount / rowCount);
            }
        }
        let contentWidth = 0
        let contentHeight = 0


        contentWidth = paddingLeft + paddingRight + colCount * (useItemWidth + spacingX) - spacingX;
        contentHeight = paddingTop + paddingBottom + rowCount * (useItemHeight + spacingY) - spacingY;
        if (this._layout.type == cc.Layout.Type.HORIZONTAL) {
            this._content.width = contentWidth;
        } else if (this._layout.type == cc.Layout.Type.VERTICAL) {
            this._content.height = contentHeight;
        } else {
            if (this._layout.startAxis == cc.Layout.AxisDirection.HORIZONTAL) {
                this._content.height = contentHeight;
            } else {
                this._content.width = contentWidth;
            }
        }
        this._content.height = contentHeight
        this._content.width = contentWidth
        this._rowCount = rowCount
        this._colCount = colCount
    }

    public updateShowIndex(): void {
        if (!this._scrollView || !this.useVirtualLayout) {
            this._beginShowIndex = 0
            this._endShowIndex = this._dataCount
        }
        let scrollOffect = this._scrollView.getScrollOffset();
        scrollOffect.x = -scrollOffect.x;
        if (scrollOffect.x < 0) scrollOffect.x = 0;
        if (scrollOffect.y < 0) scrollOffect.y = 0;
        let scrollSize = this._scrollView.node.getContentSize();
        let windowLeftTop = { x: scrollOffect.x, y: scrollOffect.y };
        let windowRightBottom = { x: scrollOffect.x + scrollSize.width, y: scrollOffect.y + scrollSize.height };
        let paddingLeft = this._layout.paddingLeft || 0;
        let paddingTop = this._layout.paddingTop || 0;
        let paddingRight = this._layout.paddingRight || 0;
        let paddingBottom = this._layout.paddingBottom || 0;
        let spacingX = this._layout.spacingX || 0;
        let spacingY = this._layout.spacingY || 0;

        let beginRowIndex = 0;
        let beginColIndex = 0;
        let endRowIndex = 0;
        let endColIndex = 0;

        let useItemHeight = this._itemHeight
        let useItemWidth = this._itemWidth
        let usecolCount = this._colCount
        let userowCount = this._rowCount


        if (this._layout.type == cc.Layout.Type.HORIZONTAL) {
            beginRowIndex = 0;
            beginColIndex = Math.floor((windowLeftTop.x - paddingLeft + spacingX) / (useItemWidth + spacingX));
            endRowIndex = 0;
            endColIndex = Math.floor((windowRightBottom.x - paddingLeft) / (useItemWidth + spacingX));

            if (endColIndex >= usecolCount) endColIndex = usecolCount - 1;
            if (endColIndex <= 0) endColIndex = 1;

        } else if (this._layout.type == cc.Layout.Type.VERTICAL) {
            beginRowIndex = Math.floor((windowLeftTop.y - paddingTop + spacingY) / (useItemHeight + spacingY));
            beginColIndex = 0;
            endRowIndex = Math.floor((windowRightBottom.y - paddingTop) / (useItemHeight + spacingY));
            endColIndex = 0;

            if (endRowIndex >= userowCount) endRowIndex = userowCount - 1;
            if (endRowIndex <= 0) endRowIndex = 1;
        } else {
            beginRowIndex = Math.floor((windowLeftTop.y - paddingTop + spacingY) / (useItemHeight + spacingY));
            beginColIndex = Math.floor((windowLeftTop.x - paddingLeft + spacingX) / (useItemWidth + spacingX));
            endRowIndex = Math.floor((windowRightBottom.y - paddingTop) / (useItemHeight + spacingY));
            endColIndex = Math.floor((windowRightBottom.x - paddingLeft) / (useItemWidth + spacingX));

            if (endRowIndex >= userowCount) endRowIndex = userowCount - 1;
            if (endRowIndex <= 0) endRowIndex = 1;
            if (endColIndex >= usecolCount) endColIndex = usecolCount - 1;
            if (endColIndex <= 0) endColIndex = 1;
        }

        if (beginRowIndex < 0) beginRowIndex = 0;
        if (beginColIndex < 0) beginColIndex = 0;
        let beginIndex = beginColIndex + beginRowIndex * usecolCount;
        let endIndex = endColIndex + endRowIndex * usecolCount + 1;
        if (beginIndex < 0) beginIndex = 0;
        if (endIndex > this._dataCount) endIndex = this._dataCount;

        this._beginShowIndex = beginIndex
        this._endShowIndex = endIndex
    }

    public updateLayout(layout: cc.Layout) {
        this._layout = layout
        this._posCache = {}
    }


    public getScrollToIndexPos(index) {
        if (this._scrollView) {
            let position = this.getPos(index);
            let targetX = position.x - this._itemWidth * this._itemAnchorX - (this._layout.paddingLeft || 0);
            let targetY = -position.y - this._itemHeight * this._itemAnchorY - (this._layout.paddingTop || 0);
            return new cc.Vec2(targetX, targetY)
        } else {
            return new cc.Vec2(0, 0)
        }
    }

}