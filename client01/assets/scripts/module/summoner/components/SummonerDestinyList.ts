/*
 * @Author: yg
 * @Date: 2022/08/30
 * @Description: 主角天命列表
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { SummonerDestinyItem } from "../items/SummonerDestinyItem";

const { ccclass, property } = cc._decorator;

@ccclass
export class SummonerDestinyList<T> extends BaseComponent {
    @property(cc.ScrollView)
    scrollView: cc.ScrollView = undefined;
    @property(cc.Node)
    itemContent: cc.Node = undefined;
    @property(cc.Node)
    item: cc.Node = undefined;
    @property(cc.Node)
    pointContent: cc.Node = undefined;
    @property(cc.Node)
    point: cc.Node = undefined;
    @property(cc.Boolean)
    bottomToTop: boolean = false;

    /**数据脏标记 */
    private _dataDirty = false;
    /**滚动脏标记 */
    private _scrollDirty = false;
    /**滚动到对应位置脏标记 */
    private _scrollIndexDirty = false;
    /**数据源 */
    private _dataProvider: T[] = [];

    /**首个显示item的下标 */
    private _startIndex: number;
    /**最后一个显示item的下标 */
    private _endIndex: number;

    /**节点池 */
    private _itemPool = new Dictionary<number, cc.Node>();

    /**初始位置 */
    private _startPos: cc.Vec2 = new cc.Vec2(83.5, -40);
    /**循环数 */
    private _cycleCount: number;
    private get cycleCount() {
        if (!this._cycleCount) {
            this._cycleCount = this._posArray.length - 1;
        }
        return this._cycleCount;
    }
    /**一个循环的高度，这里是严格高度，只计算点之间的距离，不考虑item大小 */
    private _cycleHeight: number;
    private get cycleHeight() {
        if (!this._cycleHeight) {
            // 因为点可能往下，所以这里要记录的是最大值
            let max = 0;
            let startPos = this._posArray[0];
            for (let i = 1; i < this._posArray.length; i++) {
                let temp = Math.abs(this._posArray[i][1] - startPos[1]);
                if (temp > max) max = temp;
            }
            // 注意这里一个循环的高度已经到了下一个循环的起点
            this._cycleHeight = max;
        }
        return this._cycleHeight;
    }
    /**坐标偏移映射表 */
    private _offsetMap: { [index: number]: { lastOffsetX: number, lastOffsetY: number, nextOffsetX: number, nextOffsetY: number } };
    private get offsetMap() {
        if (!this._offsetMap) {
            this._offsetMap = {};
            for (let i = 0; i < this._posArray.length; i++) {
                let index = i % this.cycleCount;
                if (!this._offsetMap[index]) {
                    this._offsetMap[index] = { lastOffsetX: 0, lastOffsetY: 0, nextOffsetX: 0, nextOffsetY: 0 };
                }
                let curPos = this._posArray[i];
                let lastPos = this._posArray[i - 1];
                if (lastPos) {
                    this._offsetMap[index].lastOffsetX = lastPos[0] - curPos[0];
                    this._offsetMap[index].lastOffsetY = lastPos[1] - curPos[1];
                }
                let nextPos = this._posArray[i + 1];
                if (nextPos) {
                    this._offsetMap[index].nextOffsetX = nextPos[0] - curPos[0];
                    this._offsetMap[index].nextOffsetY = nextPos[1] - curPos[1];
                }
            }
        }
        return this._offsetMap;
    }

    /**scrollView包围盒 */
    private _scrollViewRect: cc.Rect;
    private get scrollViewRect() {
        if (!this._scrollViewRect) {
            let scrollViewNode = this.scrollView.node;
            this._scrollViewRect = this._getWorldRect(0, 0, scrollViewNode.width, scrollViewNode.height, scrollViewNode.anchorX, scrollViewNode.anchorY, scrollViewNode);
        }
        return this._scrollViewRect;
    }
    // 一些变量，防止重复创建消耗性能
    private _tempLeftBottomPos = new cc.Vec2();
    private _tempItemPos = new cc.Vec2();
    private _tempItemRect = new cc.Rect();

    /**完整循环所包含的点，这里仅用来计算偏移数据 */
    private _posArray: number[][] = [
        [83.5, -15],
        [203, -147],
        [-59, -118],
        [-173.5, -303],
        [54.5, -325],
        [220, -423],
        [129, -582],
        [-85, -504.5],
        [-214, -664.5],
        // 注意这里包含下一个循环的起始点，计算第一个点相对于上一个点的偏移和循环高度时要用到
        [83.5, -738]
    ];

    protected start(): void {
        this.item.removeFromParent();
        this.point.removeFromParent();
    }

    protected onEnable(): void {
        this.scrollView.node.on("scrolling", this._onScrolling, this);
    }

    protected update(dt: number): void {
        if (this._dataDirty) {
            this._calculateContentHeight();
        }

        if (this._dataDirty || this._scrollIndexDirty) {
            this._dataDirty = false;
            this._scrollIndexDirty = false;
            this._calculateStartIndex();
            this._recoverAllNode();
            this.getItemPos(this._startIndex, this._tempItemPos);
            // 先添加第一个子节点
            this._addNode(this._tempItemPos, this._startIndex);
            // 存在下一个节点不在可视范围，但下下一个节点及其之后的节点在可视范围的情况
            // 这里认为连续两个节点不在可视范围才结束，虽然无法完全避免上述情况，但足以适应大多数
            let nextNextPos = new cc.Vec2();
            let len = this._dataProvider.length;
            for (let i = this._startIndex + 1; i < len; ++i) {
                this._getNextItemPos(i - 1, this._tempItemPos);
                if (!this._checkItemShow(this._tempItemPos)) {
                    if (i < len - 1) {
                        nextNextPos.set(this._tempItemPos);
                        this._getNextItemPos(i, nextNextPos);
                        if (!this._checkItemShow(nextNextPos)) break;
                    } else {
                        break;
                    }
                }
                this._addTailNode();
                this._endIndex = i;
            }
            this._updatePointContent();
        }

        if (this._scrollDirty) {
            let needUpdateLine = false;
            this._scrollDirty = false;
            // 删除尾部多余节点
            for (let i = this.itemContent.children.length - 1; i >= 0; --i) {
                let node = this.itemContent.children[i];
                node.getPosition(this._tempItemPos);
                if (!this._checkItemShow(this._tempItemPos)) {
                    this._endIndex--;
                    this._delNode(node);
                    needUpdateLine = true;
                } else {
                    break;
                }
            }
            // 删除首部多余节点
            for (let i = 0; i <= this.itemContent.children.length - 1; ++i) {
                let node = this.itemContent.children[i];
                node.getPosition(this._tempItemPos);
                if (!this._checkItemShow(this._tempItemPos)) {
                    this._startIndex++;
                    this._delNode(node);
                    needUpdateLine = true;
                } else {
                    break;
                }
            }
            let childLen = this.itemContent.children.length;
            if (childLen > 0) {
                // 添加首部缺少节点
                let childNode = this.itemContent.children[0];
                childNode.getPosition(this._tempItemPos);
                for (let i = this._startIndex; i > 0; --i) {
                    this._getLastItemPos(i, this._tempItemPos);
                    if (!this._checkItemShow(this._tempItemPos)) break;
                    this._addHeadNode();
                    needUpdateLine = true;
                }
                // 添加尾部缺少节点
                childNode = this.itemContent.children[childLen - 1];
                childNode.getPosition(this._tempItemPos);
                for (let i = this._endIndex; i < this._dataProvider.length - 1; ++i) {
                    this._getNextItemPos(i, this._tempItemPos);
                    if (!this._checkItemShow(this._tempItemPos)) break;
                    this._addTailNode();
                    needUpdateLine = true;
                }
            }
            if (needUpdateLine) {
                this._updatePointContent();
            }
        }
    }

    protected onDisable(): void {
        this.scrollView.node.off("scrolling", this._onScrolling, this);
    }

    protected onDestroy(): void {
        this._itemPool.foreach((index, node) => node.destroy());
        this._itemPool.clear();
        this.item.destroy();
        this.point.destroy();
    }

    /**获取上一个item的位置，前提是out已经在当前item点上 */
    private _getLastItemPos(index: number, out: cc.Vec2): cc.Vec2 {
        let offset = this.offsetMap[index % this.cycleCount];
        out.x += offset.lastOffsetX;
        out.y += offset.lastOffsetY;
        return out;
    }

    /**获取下一个item的位置，前提是out已经在当前item点上 */
    private _getNextItemPos(index: number, out: cc.Vec2): cc.Vec2 {
        let offset = this.offsetMap[index % this.cycleCount];
        out.x += offset.nextOffsetX;
        out.y += offset.nextOffsetY;
        return out;
    }

    private _updatePointContent(): void {
        let childLen = this.itemContent.children.length;
        if (childLen > 0) {
            let originPos = new cc.Vec2();
            let targetPos = new cc.Vec2();
            let lenVec = new cc.Vec2();
            for (let i = 0; i <= childLen; i++) {
                let isEnd = i == childLen;
                let itemNode = this.itemContent.children[isEnd ? i - 1 : i];
                let itemComp = this._getItemComponent(itemNode);
                let dataIndex = itemComp.index;
                // 第一个节点时不显示上一条线
                if (dataIndex <= 0) continue;
                // 最后一个节点时不显示下一条线
                if (dataIndex >= this._dataProvider.length - 1 && isEnd) break;
                let lineNode = this.pointContent.children[i];
                if (!lineNode) {
                    lineNode = cc.instantiate(this.point);
                    this.pointContent.addChild(lineNode);
                }
                itemNode.getPosition(originPos);
                targetPos.set(originPos);
                isEnd ? this._getNextItemPos(dataIndex, targetPos) : this._getLastItemPos(dataIndex, targetPos);
                targetPos.sub(originPos, lenVec);
                lineNode.width = lenVec.len();
                lineNode.setPosition(originPos);
                let rotation = Math.atan2(lenVec.y, lenVec.x) * 180 / Math.PI;
                lineNode.angle = rotation;

                let light = isEnd ? itemComp.data.actived : (itemComp.data.actived || itemComp.data.selected)
                lineNode.color = new cc.Color().fromHEX(light ? '#ffffff' : '#aaaaaa');
            }
        }
    }

    /**添加首节点 */
    private _addHeadNode(): void {
        if (this._startIndex <= 0) {
            this.logWarning('尝试添加不存在的首节点');
            return;
        }
        this.itemContent.children[0].getPosition(this._tempItemPos);
        this._getLastItemPos(this._startIndex, this._tempItemPos);
        this._startIndex--;
        this._addNode(this._tempItemPos, this._startIndex, 0);
    }

    /**添加尾节点 */
    private _addTailNode(): void {
        if (this._endIndex >= this._dataProvider.length - 1) {
            this.logWarning('尝试添加不存在的尾节点');
            return;
        }
        let childLen = this.itemContent.children.length;
        this.itemContent.children[childLen - 1].getPosition(this._tempItemPos);
        this._getNextItemPos(this._endIndex, this._tempItemPos);
        this._endIndex++;
        this._addNode(this._tempItemPos, this._endIndex);
    }

    private _addNode(pos: cc.Vec2, index: number, insertZ = -1): void {
        if (index < 0 || index > this._dataProvider.length - 1) {
            this.logWarning('尝试添加不存在数据的节点');
            return;
        }
        let itemNode = this._getNode(index);
        this.itemContent.addChild(itemNode);
        if (insertZ != -1) {
            itemNode.setSiblingIndex(insertZ);
        }
        itemNode.setPosition(pos);
        this._setItemData(itemNode, index);
    }

    private _delNode(node: cc.Node): void {
        this._putNode(node);
        node.removeFromParent();
    }

    private _getNode(index: number): cc.Node {
        let node = this._itemPool.remove(index);
        if (!node) {
            node = this._itemPool.removeAt(0);
        }
        if (!node) {
            node = cc.instantiate(this.item);
        }
        node.active = true;
        return node;
    }

    private _putNode(node: cc.Node): void {
        node.active = false;
        let comp = this._getItemComponent(node);
        if (comp?.index != undefined) {
            this._itemPool.add(comp.index, node);
        } else {
            // 这里不应该进来的
            this.logWarning('逻辑错误，入池节点没有数据下标');
            node.destroy();
        }
    }

    private _recoverAllNode(): void {
        this.itemContent.children.forEach((node) => this._putNode(node));
        this.itemContent.removeAllChildren();
    }

    private _calculateContentHeight(): void {
        if (this._dataProvider.length) {
            let totalHeight = 0;
            let num = Math.floor(this._dataProvider.length / this.cycleCount);
            totalHeight += (num * this.cycleHeight);
            let surplusNum = this._dataProvider.length % this.cycleCount;
            let scale = this.bottomToTop ? 1 : -1;
            if (surplusNum > 0) {
                // 有多余的点，计算剩余点的高度偏移，注意这里其实高度已经是第一个点了，所以i从1开始
                // 这里有些点会比之前的点低，所以要记录最大值
                let temp = totalHeight;
                for (let i = 1; i < surplusNum; i++) {
                    let lastIndex = (i - 1 + this.cycleCount) % this.cycleCount;
                    temp += (this.offsetMap[lastIndex].nextOffsetY * scale);
                    if (temp > totalHeight) totalHeight = temp;
                }
            } else {
                // 完整的循环，去掉最后一个点的偏移
                let posLen = this._posArray.length;
                let laseOffsetHeight = (this._posArray[posLen - 1][1] - this._posArray[posLen - 2][1]) * scale;
                if (laseOffsetHeight > 0) {
                    // 防止下个循环的起点比循环终点低的情况
                    totalHeight -= laseOffsetHeight;
                }
            }
            // 追加高度以显示完整item
            totalHeight += (this.item.height / 2 + this._startPos.y * scale);
            this.scrollView.content.height = totalHeight;
        }
    }

    private _calculateStartIndex(): void {
        this._tempItemPos.set(this._startPos);
        this._startIndex = this._endIndex = -1;
        for (let i = 0; i < this._dataProvider.length; i++) {
            if (this._checkItemShow(this._tempItemPos)) {
                this._startIndex = i;
                this._endIndex = i;
                break;
            }
            this._getNextItemPos(i, this._tempItemPos);
        }
    }

    /**判断对应坐标item是否在可视范围内 */
    private _checkItemShow(itemPos: cc.Vec2): boolean {
        this._getWorldRect(itemPos.x, itemPos.y, this.item.width, this.item.height, this.item.anchorX, this.item.anchorY, this.itemContent, this._tempItemRect);
        return this.scrollViewRect.intersects(this._tempItemRect);
    }

    /**获取世界坐标系下的包围盒 */
    private _getWorldRect(offsetX: number, offsetY: number, nodeWidth: number, nodeHeight: number, nodeAx: number, nodeAy: number, parentNode: cc.Node, out?: cc.Rect): cc.Rect {
        if (!out) out = new cc.Rect();
        this._caculateLeftBottiomPos(offsetX, offsetY, nodeWidth, nodeHeight, nodeAx, nodeAy, this._tempLeftBottomPos);
        this._tempLeftBottomPos = parentNode.convertToWorldSpaceAR(this._tempLeftBottomPos);
        out.x = this._tempLeftBottomPos.x;
        out.y = this._tempLeftBottomPos.y;
        out.width = nodeWidth;
        out.height = nodeHeight;
        return out;
    }

    /**计算包围盒左下角坐标 */
    private _caculateLeftBottiomPos(offsetX: number, offsetY: number, nodeWidth: number, nodeHeight: number, nodeAx: number, nodeAy: number, out?: cc.Vec2): cc.Vec2 {
        if (!out) out = new cc.Vec2();
        out.x = 0 - nodeAx * nodeWidth + offsetX;
        out.y = 0 - nodeAy * nodeHeight + offsetY;
        return out;
    }

    private _onScrolling(): void {
        this._scrollDirty = true;
    }

    private _getItemComponent(node: cc.Node): SummonerDestinyItem | undefined {
        return node.getComponent(SummonerDestinyItem);
    }

    private _setItemData(node: cc.Node, index: number): void {
        let data = this._dataProvider[index];
        if (data) {
            let comp = this._getItemComponent(node);
            if (comp) {
                // @ts-ignore
                comp.data = data;
                comp.index = index;
            }
        }
    }


    /****************** 接口 ************************/

    public set dataProvider(value: Array<T>) {
        this._dataProvider = value;
        this._dataDirty = true;
    }

    public get dataProvider() {
        return this._dataProvider;
    }

    public getItemPos(index: number, out?: cc.Vec2): cc.Vec2 {
        if (!out) out = new cc.Vec2();
        if (index >= 0 && index < this.dataProvider.length) {
            let num = Math.floor(index / this.cycleCount);
            let scale = this.bottomToTop ? 1 : -1;
            let cycleHeight = num * this.cycleHeight * scale;
            out.set(this._startPos);
            let surplusNum = index % this.cycleCount;
            for (let i = 1; i <= surplusNum; i++) {
                this._getNextItemPos(i - 1, out);
            }
            out.y += cycleHeight;
        }
        return out;
    }

    public updateItem(index: number, data: T): void {
        if (index >= 0 && index < this._dataProvider.length) {
            this._dataProvider[index] = data;
            if (index >= this._startIndex && index <= this._endIndex) {
                this._setItemData(this.itemContent.children[index - this._startIndex], index);
            }
        }
    }

    public scrollToIndex(index: number, time = 0.3): void {
        if (index >= 0 && index < this._dataProvider.length) {
            if (this._dataDirty) {
                // content大小计算好后再滚动
                this.scheduleOnce(() => {
                    this.scrollToIndex(index, time);
                }, 0);
            } else {
                let itemPosY = this.getItemPos(index).y;
                this.scrollView.stopAutoScroll();
                let base = this.bottomToTop ? this.scrollView.content.height : 0;
                let targetY = base - itemPosY - this.scrollView.node.height / 2;
                this.scrollView.scrollToOffset(new cc.Vec2(0, targetY), time);
                this._scrollIndexDirty = true;
            }
        }
    }

    public isItemShow(index: number): boolean {
        if (index >= 0 && index < this._dataProvider.length) {
            let itemPos = this.getItemPos(index);
            return this._checkItemShow(itemPos);
        }
        return false;
    }
}