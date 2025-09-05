import { ViewAnimation } from "../../../extension/view/animations/ViewAnimation";
import { ScrollerListComponent } from "./ScrollerListComponent";


const { ccclass, property } = cc._decorator;
const { Layout } = cc;
@ccclass
export class ScroLayoutTool {


    private myScrollComp: ScrollerListComponent<any> = undefined;
    init(scro: ScrollerListComponent<any>) {
        this.myScrollComp = scro
    }

    ////////////////////////////////////////计算器部分////////////////////////////////////////


    /**拿到起始和结束的index */
    public updateShowIndexRange(): number[] {
        if (!this.myScrollComp.scrollerView || !this.myScrollComp.useVirtualLayout) {
            return [0, this.myScrollComp.dataProvider.length]
        }
        let scrollOffect = this.myScrollComp.scrollerView.getScrollOffset();
        scrollOffect.x = -scrollOffect.x;
        if (scrollOffect.x < 0) scrollOffect.x = 0;
        if (scrollOffect.y < 0) scrollOffect.y = 0;
        let scrollSize = this.myScrollComp.scrollerView.node.getContentSize();
        let windowLeftTop = { x: scrollOffect.x, y: scrollOffect.y };
        let windowRightBottom = { x: scrollOffect.x + scrollSize.width, y: scrollOffect.y + scrollSize.height };
        let paddingLeft = this.myScrollComp.layout.paddingLeft || 0;
        let paddingTop = this.myScrollComp.layout.paddingTop || 0;
        let paddingRight = this.myScrollComp.layout.paddingRight || 0;
        let paddingBottom = this.myScrollComp.layout.paddingBottom || 0;
        let spacingX = this.myScrollComp.layout.spacingX || 0;
        let spacingY = this.myScrollComp.layout.spacingY || 0;

        let beginRowIndex = 0;
        let beginColIndex = 0;
        let endRowIndex = 0;
        let endColIndex = 0;

        let useItemHeight = this.myScrollComp.itemHeight
        let useItemWidth = this.myScrollComp.itemWidth
        let usecolCount = this.myScrollComp.colCount
        let userowCount = this.myScrollComp.rowCount


        if (this.myScrollComp.layout.type == Layout.Type.HORIZONTAL) {
            beginRowIndex = 0;
            beginColIndex = Math.floor((windowLeftTop.x - paddingLeft + spacingX) / (useItemWidth + spacingX));
            endRowIndex = 0;
            endColIndex = Math.floor((windowRightBottom.x - paddingLeft) / (useItemWidth + spacingX));

            if (endColIndex >= usecolCount) endColIndex = usecolCount - 1;
            if (endColIndex <= 0) endColIndex = 1;

        } else if (this.myScrollComp.layout.type == Layout.Type.VERTICAL) {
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
        if (endIndex > this.myScrollComp.dataProvider.length) endIndex = this.myScrollComp.dataProvider.length;

        return [beginIndex, endIndex]
    }



    public updateContentSize(): { contentHeight: number, contentWidth: number, rowCount: number, colCount: number } {
        if (!this.myScrollComp.layout || this.myScrollComp.layout.type == Layout.Type.NONE) {
            return {
                contentHeight: 0,
                contentWidth: 0,
                rowCount: 1,
                colCount: 1,
            }
        }
        let rowCount = 0;
        let colCount = 0;
        let useItemHeight = this.myScrollComp.itemHeight
        let useItemWidth = this.myScrollComp.itemWidth


        let paddingLeft = this.myScrollComp.layout.paddingLeft || 0;
        let paddingRight = this.myScrollComp.layout.paddingRight || 0;
        let paddingTop = this.myScrollComp.layout.paddingTop || 0;
        let paddingBottom = this.myScrollComp.layout.paddingBottom || 0;

        let spacingX = this.myScrollComp.layout.spacingX || 0;
        let spacingY = this.myScrollComp.layout.spacingY || 0;

        if (this.myScrollComp.layout.type == Layout.Type.HORIZONTAL) {
            rowCount = 1;
            colCount = this.myScrollComp.dataProvider.length;
        } else if (this.myScrollComp.layout.type == Layout.Type.VERTICAL) {
            rowCount = this.myScrollComp.dataProvider.length;
            colCount = 1;
        } else {
            if (this.myScrollComp.layout.startAxis == Layout.AxisDirection.HORIZONTAL) {
                colCount = Math.floor((this.myScrollComp.content.width - paddingLeft - paddingRight + spacingX) / (useItemWidth + spacingX || 1));
                rowCount = Math.ceil(this.myScrollComp.dataProvider.length / colCount);
            } else {
                rowCount = Math.floor((this.myScrollComp.content.height - paddingTop - paddingBottom + spacingY) / (useItemHeight + spacingY || 1));
                colCount = Math.ceil(this.myScrollComp.dataProvider.length / rowCount);
            }
        }
        let contentWidth = 0
        let contentHeight = 0


        contentWidth = paddingLeft + paddingRight + colCount * (useItemWidth + spacingX) - spacingX;
        contentHeight = paddingTop + paddingBottom + rowCount * (useItemHeight + spacingY) - spacingY;
        if (this.myScrollComp.layout.type == Layout.Type.HORIZONTAL) {
            this.myScrollComp.content.width = contentWidth;
        } else if (this.myScrollComp.layout.type == Layout.Type.VERTICAL) {
            this.myScrollComp.content.height = contentHeight;
        } else {
            if (this.myScrollComp.layout.startAxis == Layout.AxisDirection.HORIZONTAL) {
                this.myScrollComp.content.height = contentHeight;
            } else {
                this.myScrollComp.content.width = contentWidth;
            }
        }
        return {
            contentHeight: contentHeight,
            contentWidth: contentWidth,
            rowCount: rowCount,
            colCount: colCount,
        }
    }

    public getItemPosition(index: number): { x: number, y: number } {
        if (index < 0 || index > this.myScrollComp.dataProvider.length) return;
        let paddingLeft = this.myScrollComp.layout.paddingLeft || 0;
        let paddingTop = this.myScrollComp.layout.paddingTop || 0;

        let spacingX = this.myScrollComp.layout.spacingX || 0;
        let spacingY = this.myScrollComp.layout.spacingY || 0;
        let usecolCount = this.myScrollComp.colCount


        let row = Math.floor(index / usecolCount);
        let col = index - row * usecolCount;


        let useAnchorX = this.myScrollComp.itemAnchorX
        let useAnchorY = this.myScrollComp.itemAnchorY

        let useItemHeight = this.myScrollComp.itemHeight
        let useItemWidth = this.myScrollComp.itemWidth
        let userowCount = this.myScrollComp.rowCount

        let usecontentWidth = this.myScrollComp.contentWidth
        let usecontentHeight = this.myScrollComp.contentHeight


        let x = 0;
        let y = 0;
        if (this.myScrollComp.autoFitCenter) {
            let scrollerViewWidth = (this.myScrollComp.scrollerView && this.myScrollComp.scrollerView.node.width) || usecontentWidth;
            let scrollerViewHeight = (this.myScrollComp.scrollerView && this.myScrollComp.scrollerView.node.height) || usecontentHeight;
            if (this.myScrollComp.layout.type == Layout.Type.HORIZONTAL) {
                if (usecontentWidth < scrollerViewWidth) {
                    x = paddingLeft + col * (useItemWidth + spacingX) + useAnchorX * useItemWidth + (scrollerViewWidth - usecontentWidth) / 2;
                } else {
                    x = paddingLeft + col * (useItemWidth + spacingX) + useAnchorX * useItemWidth;
                }
                y = paddingTop + row * (useItemHeight + spacingY) + useAnchorY * useItemHeight;
            } else if (this.myScrollComp.layout.type == Layout.Type.VERTICAL) {
                if (usecontentHeight < scrollerViewHeight) {
                    y = paddingTop + row * (useItemHeight + spacingY) + useAnchorY * useItemHeight + (scrollerViewHeight - usecontentHeight) / 2;
                } else {
                    y = paddingTop + row * (useItemHeight + spacingY) + useAnchorY * useItemHeight;
                }
                x = paddingLeft + col * (useItemWidth + spacingX) + useAnchorX * useItemWidth;
            } else if (this.myScrollComp.layout.type == Layout.Type.GRID) {
                //上面两个 myScrollComp.contentWidth随data增多而增多  下面的width不变 colCount不变
                if (this.myScrollComp.layout.startAxis == Layout.AxisDirection.HORIZONTAL) {
                    if (this.myScrollComp.dataProvider.length < usecolCount) {
                        let paddingRight = this.myScrollComp.layout.paddingRight || 0;
                        let needWidth = paddingLeft + paddingRight + this.myScrollComp.dataProvider.length * (useItemWidth + spacingX) - spacingX;
                        let offset = this.myScrollComp.scrollerView ? (this.myScrollComp.scrollerView.node.width - needWidth) / 2 : 0;
                        x = paddingLeft + col * (useItemWidth + spacingX) + useAnchorX * useItemWidth + offset;
                    } else {
                        x = paddingLeft + col * (useItemWidth + spacingX) + useAnchorX * useItemWidth;
                    }
                    y = paddingTop + row * (useItemHeight + spacingY) + useAnchorY * useItemHeight;
                } else {
                    if (this.myScrollComp.dataProvider.length < userowCount) {
                        let paddingBottom = this.myScrollComp.layout.paddingBottom || 0;
                        let needHeight = paddingTop + paddingBottom + this.myScrollComp.dataProvider.length * (useItemHeight + spacingY) - spacingY;
                        let offset = this.myScrollComp.scrollerView ? (this.myScrollComp.scrollerView.node.height - needHeight) / 2 : 0;
                        y = paddingTop + row * (useItemHeight + spacingY) + useAnchorY * useItemHeight + offset;
                    } else {
                        y = paddingTop + row * (useItemHeight + spacingY) + useAnchorY * useItemHeight;
                    }
                    x = paddingLeft + col * (useItemWidth + spacingX) + useAnchorX * useItemWidth;
                }
            }
        } else {
            x = paddingLeft + col * (useItemWidth + spacingX) + useAnchorX * useItemWidth;
            y = paddingTop + row * (useItemHeight + spacingY) + useAnchorY * useItemHeight;
        }
        //坐标系不同 要转换
        if (this.myScrollComp.scrollerView) {
            //强制01了 不需要计算
            return { x: x, y: -y };
        } else {
            return { x: x - this.myScrollComp.content.anchorX * this.myScrollComp.content.width, y: (1 - this.myScrollComp.content.anchorY) * this.myScrollComp.content.height - y };
        }
    }




    ////////////////////////////////////////动画部分////////////////////////////////////////



    private _animationDelayTimes: { openDelay: number; closeDelay: number }[] = [];

   

    public setNodeAnimation(node: cc.Node, delay: number = 0) {
        let components = node.getComponents(ViewAnimation);
        if (components.length <= 0) {
            return;
        }
        if (this.myScrollComp.hasPlayAnimation) {
            components.forEach((e) => {
                e.enabled && (e.enabled = false);
            });
            return;
        } else {
            components.forEach((e) => {
                !e.enabled && (e.enabled = true);
            });
        }

        components.forEach((component, componentIndex) => {
            component.setArgs();
            component.isAutoStart = false;

            if (this._animationDelayTimes[componentIndex] == undefined) {
                this._animationDelayTimes[componentIndex] = { openDelay: component.openDelay, closeDelay: component.closeDelay };
            }
            component.openDelay = this._animationDelayTimes[componentIndex].openDelay + delay;
            component.closeDelay = this._animationDelayTimes[componentIndex].closeDelay + delay;
        });
    }

}
