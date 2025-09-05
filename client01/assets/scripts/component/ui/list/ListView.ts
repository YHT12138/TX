
import NodePoolForLListHelper from '../../../core/pool/NodePoolForListHelper';
import { CustomListRender } from '../../../core/render/CustomListRender';
import { resource } from '../../../extension/resources/ResourceManager';
import { NodeUtils } from '../../../extension/utils/NodeUtils';
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { ListEvent } from './event/ListEvent';

const { ccclass, property, menu } = cc._decorator;

const ListViewSelectType = cc.Enum({
    Single: 0,
    Multi: 1,
});

export interface IListItem {
    data: any;
    index: number;
    renderOrders?: string[];
    isSelect?: boolean;
}

@ccclass
@menu("通用/ListView(暴力List)")
export class ListView extends BaseComponent {

    @property(cc.Layout)
    content: cc.Layout = undefined;

    @property(cc.Node)
    item?: cc.Node = undefined;

    @property(cc.Prefab)
    itemPrefab?: cc.Prefab = undefined;

    @property(cc.Float)
    itemPrefabScale: number = 1;

    @property(cc.ScrollView)
    scrollView?: cc.ScrollView = undefined;

    @property(cc.Node)
    emptyTip?: cc.Node = undefined;

    @property({ visible: true, tooltip: "json字符串" })
    _itemComponentName?: string = ""

    @property({ type: ListViewSelectType })
    selectType: number = ListViewSelectType.Single;

    @property({ type: cc.Integer, tooltip: "分帧处理，每次最大实例化item数量，0代表不限制" })
    maxCountPerProcess: number = 0;

    @property({ type: cc.Integer, tooltip: "多少帧处理一次子节点实例化", visible() { return this.maxCountPerProcess > 0 } })
    framePreProcess: number = 1;

    private _dataProvider: any[] = [];
    private _cloneObj !: cc.Node;
    private _dirty: boolean = true;
    private _nodeEnable: boolean = false;
    private _scrollerDirty: boolean = true;
    private _itemComponent?: any;
    private _listNodeDirty = false;

    private _selects: boolean[] = [];
    private _curTouchIndex: number = -1;

    private _isFirstSetDataprovider = -1;
    private _itemWidth: number = 0;
    private _itemHeight: number = 0;

    /**当前已处理数量，分帧创建时用 */
    private _curHandleCount: number = 0;
    /**当前已过帧数，分帧创建时用 */
    private _curPastFrame: number = 0;

    private _nodePoolHelper: NodePoolForLListHelper;

    onLoad(): void {
        // [3]
        if (this.content == undefined) {
            throw new Error("List需要指定带有Layout组件的Node");
        }

        if (this.itemPrefab) {
            resource.ResourceManager.sInstance.cacheAsset(this.itemPrefab);
        }

    }

    start() {


        if (this.item) {
            this._cloneObj = this.item;
            this._cloneObj.removeFromParent();
        }

        if (this.itemPrefab) {
            this._cloneObj = cc.instantiate(this.itemPrefab);
            this._cloneObj.scale = this.itemPrefabScale;
        }

        if (!this._cloneObj) {
            throw new Error("List需要指定itemrender");
        }

        this._itemWidth = this._cloneObj.width;
        this._itemHeight = this._cloneObj.height;
        this.content.enabled = false

        this._nodePoolHelper = this.getComponent(NodePoolForLListHelper);

        let customListRender = this.content.getComponent(CustomListRender);
        // if (!customListRender) {
        //     if (this.content.getComponent(cc.RenderComponent)) {
        //         this.logWarning("content含有RenderComponent组件 无法开启批次渲染")
        //     }else{
        //         customListRender = this.content.addComponent(CustomListRender)
        //     }
        // }
        if (customListRender) {
            //设置渲染队列
            let orders = [];
            NodeUtils.getRenderOrder(this._cloneObj, orders);
            // console.log("渲染队列", orders);
            customListRender.orders = orders;
        }
    }

    public setItemComponent<T extends IListItem>(c: new () => T) {
        this._itemComponent = c;
    }

    public set dataProvider(data: any[]) {
        this._dataProvider = data;

        this._scrollerDirty = true
        this._dirty = true;

        for (let i = 0; i < data.length; i++) {
            const element = data[i];
            if (element.isSelect) {
                if (this.selectType == ListViewSelectType.Single) {
                    this._curTouchIndex = i;
                    break
                } else {

                }
            }
        }
        this._isFirstSetDataprovider = 0;
        this._updateEmptyTips();
    }

    public get dataProvider(): any[] {
        return this._dataProvider;
    }

    public get itemWidth(): number {
        return this._itemWidth;
    }

    public get itemHeight(): number {
        return this._itemHeight;
    }

    /**
     * @description: 这个不会重置视图滚动值
     * @param {any} data
     * @return {*}
     */
    public set reSetDataProvider(data: any[]) {
        this.dataProvider = data;
        this._scrollerDirty = false
        this._dirty = true;
        this._updateEmptyTips();
    }

    public updateRender() {
        this._dirty = true;
    }

    public getSelectedData() {
        let ret = [];
        // console.log("???", this._selects, this._dataProvider)
        for (let i = 0; i < this._selects.length; i++) {
            if (this._selects[i]) {
                ret.push(this._dataProvider[i])
            }
        }
        return ret;
    }

    private getItemCompoent(node: cc.Node): cc.Component | null {

        if (this._itemComponentName) {
            return node.getComponent(this._itemComponentName);
        } else {
            return node.getComponent(this._itemComponent);
        }
    }

    private newNode(): cc.Node {
        let node: cc.Node = undefined;
        if (this._nodePoolHelper) {
            node = this._nodePoolHelper.getNode();
        }
        if (!node) {
            node = cc.instantiate(this._cloneObj);
        }
        return node
    }

    private destoryNode(node: cc.Node) {
        if (node && node.isValid) {
            if (this._nodePoolHelper) {
                this._nodePoolHelper.putOneNode(node);
            } else {
                node.destroy();
            }
        }
    }

    private _updateEmptyTips(): void {
        if (this.emptyTip) {
            this.emptyTip.active = this._dataProvider.length <= 0;
        }
    }

    private _initList() {
        this._selects = [];
        let start = this.maxCountPerProcess > 0 ? 0 : this.dataProvider.length;
        for (let i = start; i < this.content.node.children.length; ++i) {
            this.content.node.children[i].off(ListEvent.ListItemTouched, this.onTouched, this);
            this.content.node.children[i].active = false;
        }
    }

    private _addOneChild(): void {
        let curIndex = this._curHandleCount;
        if (curIndex >= this.dataProvider.length) return;

        const data = this._dataProvider[curIndex];
        let node = (curIndex < this.content.node.children.length) ? this.content.node.children[curIndex] : undefined;
        if (node) {
            node.active = true;
        } else {
            node = this.newNode();
            this.content.node.addChild(node, curIndex);
        }
        let itemcmp = this.getItemCompoent(node);
        if (itemcmp) {
            (<any>itemcmp).data = data;
            (<any>itemcmp).index = curIndex;
        }

        node.off(ListEvent.ListItemTouched, this.onTouched, this);
        node.on(ListEvent.ListItemTouched, this.onTouched, this);
        this._selects[curIndex] = data.isSelect || false;
        this._curHandleCount++;
    }

    /**
     * 更新指定索引item组件
     * @param index
     * @param data
     */
    public updateOneItem(index: number, data?: any) {
        let itemcmp = this.getItemCompByIndex(index);
        if (itemcmp) {
            if (!data) data = this._dataProvider[index];
            if (data)
                (<any>itemcmp).data = data;
        }
    }

    /**
     * 通过索引获取item节点
     * @param index
     * @returns
     */
    public getItemNodeByIndex(index: number): cc.Node | null {
        return this.content.node.children[index] ?? null;
    }

    /**
     * 通过索引获取item组件
     * @param index
     * @returns
     */
    public getItemCompByIndex(index: number): any | null {
        let node = this.getItemNodeByIndex(index);
        if (node) {
            let itemcmp = this.getItemCompoent(node);
            if (itemcmp) {
                return itemcmp;
            }
        }
        return null;
    }

    setItemSelect(index: number, value: boolean) {
        if (index < 0 || index >= this.content.node.children.length) return
        this._selects[index] = value;
        let child = this.content.node.children[index]
        if (child) {
            let childCmp = this.getItemCompoent(child);
            if (childCmp) {
                // console.log("刷新了", index, value);
                (<any>childCmp).isSelect = value;
            }
        }
    }

    public setSelect(index: number, selected: boolean){
        this.onTouched(index, selected)
    }

    onTouched(index: number, selected: boolean) {
        // console.log(">>>>>", index, selected);
        if (this.selectType == ListViewSelectType.Single) {
            if (selected && this._curTouchIndex >= 0 && index != this._curTouchIndex) {
                this.setItemSelect(this._curTouchIndex, false)
            }
        }
        this._curTouchIndex = index;
        this.setItemSelect(this._curTouchIndex, selected)
        this.node.emit(ListEvent.ListItemTouched, index, selected);
        // console.log("点击事件", this._curTouchIndex, selected);
    }

    update(deltaTime: number) {

        if (!this._nodeEnable) return;

        if (this._dirty) {
            this._dirty = false;
            this._curHandleCount = 0;
            this._curPastFrame = 0;
            this._initList();
            this._listNodeDirty = true;
        }

        if (this._listNodeDirty) {
            let handleCound = this.dataProvider.length;
            if (this.maxCountPerProcess > 0) {
                this._curPastFrame++;
                if (this._curPastFrame >= this.framePreProcess) {
                    this._curPastFrame = 0;
                    handleCound = this.maxCountPerProcess;
                } else {
                    handleCound = 0;
                }
            }
            // 添加本帧需要处理的节点
            for (let i = 0; i < handleCound; ++i) {
                this._addOneChild();
            }
        }

        if (this._scrollerDirty && this.scrollView) {
            this._scrollerDirty = false;
            this.scheduleOnce(() => {
                this.scrollView.scrollToTopLeft();
            })
        }

        if (this._isFirstSetDataprovider == 0) {
            this._isFirstSetDataprovider++
        } else if (this._isFirstSetDataprovider >= 1) {
            //等下一帧
            this._isFirstSetDataprovider = -1
            this.content.enabled = true
        }
    }

    protected onEnable(): void {
        this._nodeEnable = true;
    }

    protected onDisable(): void {
        this._nodeEnable = false;

    }

    onClose(){
        if (this._nodePoolHelper) {
            this._nodePoolHelper.putAllNode()
        }
    }

    protected onDestroy(): void {
        if (this.itemPrefab) {
            resource.ResourceManager.sInstance.uncacheAsset(this.itemPrefab);
        }
        this.destoryNode(this._cloneObj);
    }
}