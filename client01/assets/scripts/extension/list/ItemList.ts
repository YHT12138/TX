/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-30 11:31:46
 * @LastEditors: yf
 * @LastEditTime: 2023-02-06 16:37:46
 */
import { Listener } from "../eventListener/Listener"
import { LogMgr } from "../log/LogMgr"
import { resource } from "../resources/ResourceManager"
import { BaseItemRender } from "./BaseItemRender"
import { ItemListAnimation, ItemListAnimationEvents } from "./ItemListAnimation"
import { ItemListLayout } from "./ItemListLayout"
import { ItemListStore, ItemListStoreEvent } from "./ItemListStore"

export enum ItemListEvent {
    ScrollBegin,
    ScrollEnd,

    AnimationPlayStart,
    AnimationPlayEnd,
}


export class ItemList extends Listener<ItemListEvent, ItemList>{
    private _scrollView: cc.ScrollView
    private _content: cc.Node

    private _loadId = 0
    private _initDone = false

    private _isNewestData: { [key: number]: boolean } = {}

    private _curBeginShowIndex = -1
    private _curEndShowIndex = -1
    private _scrollerToIndex = -1

    private _dataProvider: any[]
    set dataProvider(v: any[]) {
        this._scrollerToIndex = -1
        this._dataProvider = v
        this._scrollView.stopAutoScroll()
        this._scrollView.scrollToTopLeft()
        this._listLayout.setDataCount(this._dataProvider.length)
        if (this._listLayout.autoFitCenter) {
            this._listLayout.updateLayout(this._content.getComponent(cc.Layout))
        }
        this._listLayout.updateShowIndex()
        this._isNewestData = {}
        this._update()
    }

    private _isShow = false


    _itemAnimation: ItemListAnimation = new ItemListAnimation()
    /**
     * @description: 每一个之间动画播放间隔(单位秒)
     */
    set animationInterval(value: number) {
        this._itemAnimation.animationInterval = value
    }
    /**
     * @description: 一次播放多少个,不得大于每帧创建数量
     */
    set oncePlayCount(value: number) {
        this._itemAnimation.oncePlayCount = value
    }
    /**
     * @description: 是否播过动画了
     */
    set hasPlayAnimation(value: boolean) {
        this._itemAnimation.hasPlayAnimation = value
    }
    get hasPlayAnimation() {
        return this._itemAnimation.hasPlayAnimation
    }


    _listLayout: ItemListLayout = new ItemListLayout()
    /**
    * @description: layout更新后调用此接口（必须调用）
    */
    public updateLayout(layout: cc.Layout) {
        this._listLayout.updateLayout(layout)
        this._listLayout.updateShowIndex()
        this._update()
    }

    _itemStore: ItemListStore = new ItemListStore()
    /**
    * @description: 每帧创建数量
    */
    set oneFrameCreatedCount(value: number) {
        this._itemStore.oneFrameCreatedCount = value
    }


    public init(scrollView: cc.ScrollView, content: cc.Node,
        itemTemplate: (cc.Node | string), itemRender: (new () => BaseItemRender<any>)) {
        this._scrollView = scrollView
        this._content = content
        this._listLayout.init(scrollView, content)
        this._itemStore.itemRender = itemRender

        if (typeof itemTemplate == "string") {
            this._loadItemTemplate(itemTemplate)
        } else {
            let t = cc.instantiate(itemTemplate)
            this._itemStore.itemTemplate = t
            this._listLayout.itemTemplate = t
            this._initDone = true
        }
        this._content.destroyAllChildren();

        //强制左上角
        if (this._scrollView) {
            this._content.anchorX = 0;
            this._content.anchorY = 1;
            this._content.x = -this._scrollView.node.width / 2
            this._content.y = this._scrollView.node.height / 2
        }
        // 如果不关闭widget，滚动位置后再打开界面会显示不全
        let widget = this._content.getComponent(cc.Widget);
        if (widget) {
            widget.enabled = false;
            console.warn("content不用带有widget")
        }
    }

    private _update() {
        if (!this._initDone || !this._isShow)
            return

        let beginIndex = this._listLayout.beginShowIndex
        let endIndex = this._listLayout.endShowIndex


        this._itemStore.markAllUnuse()
        let temList = []
        for (let index = beginIndex; index < endIndex; index++) {
            let data = this._dataProvider[index]
            if (data) {
                let id = data.id || index
                let item = this._itemStore.getById(id)
                if (item) {
                    //优先使用同id的
                    if (!this._isNewestData[id]) {
                        item.data = data
                        this._isNewestData[id] = true
                    }
                    item.index = index
                    item.parent = this._content
                    let pos = this._listLayout.getPos(index)
                    item.x = pos.x
                    item.y = pos.y

                    if (item.root) {
                        item.data = data
                        item.onDataChanged()
                        this._itemAnimation.startAnimation(item, index - beginIndex)
                    }
                } else {
                    temList.push(index)
                }

            }
        }
        this._itemStore.recycleUnuse()

        for (let i = 0; i < temList.length; i++) {
            let index = temList[i]
            let data = this._dataProvider[index]
            if (data) {
                let id = data.id || index
                let item = this._itemStore.getFromPool(id)
                item.index = index
                if (!this._isNewestData[id]) {
                    item.data = data
                    this._isNewestData[id] = true
                }

                item.index = index
                item.parent = this._content
                let pos = this._listLayout.getPos(index)
                item.x = pos.x
                item.y = pos.y

                if (item.root) {
                    item.data = data
                    item.onDataChanged()
                    this._itemAnimation.startAnimation(item, index - beginIndex)
                }
            }
        }

        this._itemAnimation.needPlayCount = endIndex - beginIndex
        this._itemStore.instantiateNodeInFew()

        this._curBeginShowIndex = beginIndex
        this._curEndShowIndex = endIndex
    }


    public scrollToIndex(index: number, tweenTime: number) {
        if (this._scrollView) {
            let position = this._listLayout.getScrollToIndexPos(index);
            this._scrollView.stopAutoScroll();
            if (tweenTime > 0) {
                //可能会有时序问题
                this._scrollView.scrollToOffset(position, tweenTime);
            } else {
                this._scrollerToIndex = index
                this._scrollView.scrollToOffset(position, 0);
                this._listLayout.updateShowIndex()
                this._update()
            }
            // this.setSLCHelperIndex(index);
        }
    }



    public onShow() {
        if (this._scrollView) {
            this._scrollView.node.on(cc.Node.EventType.SIZE_CHANGED, this._onScrollerViewSizeChanged, this);
            this._scrollView.node.on("scroll-began", this._onScrollBegin, this);
            this._scrollView.node.on("scrolling", this._onScrollerChange, this);
            this._scrollView.node.on("scroll-ended", this._onScrollEnd, this);

            this._content.on(cc.Node.EventType.POSITION_CHANGED, this._onContentPosChange, this)
        }

        this._itemStore.addListener(ItemListStoreEvent.itemRootInitDone, this._onItemRootInitDone, this)

        this._itemAnimation.addListener(ItemListAnimationEvents.PlayStart, this._onAnimationPlayStart, this)
        this._itemAnimation.addListener(ItemListAnimationEvents.PlayEnd, this._onAnimationPlayEnd, this)

        if (this._scrollView) {
            this._content.x = -this._scrollView.node.width / 2
            this._content.y = this._scrollView.node.height / 2
        }

        this._isShow = true
        this._itemAnimation.hasPlayAnimation = false
        this._update()
    }
    public onHide() {
        this._itemStore.removeListener(ItemListStoreEvent.itemRootInitDone, this._onItemRootInitDone, this)
        this._itemStore.stopInstantiateNodeTimer()
        if (this._loadId) {
            resource.ResourceManager.sInstance.stopLoad(this._loadId)
            this._loadId = 0
        }

        if (this._scrollView) {
            this._scrollView.node.off(cc.Node.EventType.SIZE_CHANGED, this._onScrollerViewSizeChanged, this);
            this._scrollView.node.off("scroll-began", this._onScrollBegin, this);
            this._scrollView.node.off("scrolling", this._onScrollerChange, this);
            this._scrollView.node.off("scroll-ended", this._onScrollEnd, this);

            this._content.off(cc.Node.EventType.POSITION_CHANGED, this._onContentPosChange, this)
        }

        this._itemAnimation.removeListener(ItemListAnimationEvents.PlayStart, this._onAnimationPlayStart, this)
        this._itemAnimation.removeListener(ItemListAnimationEvents.PlayEnd, this._onAnimationPlayEnd, this)

        this._isShow = false
    }


    private _onItemRootInitDone(source: ItemListStore, args: any[]) {
        let item: BaseItemRender<any> = args[0]
        let index = item.index
        let data = this._dataProvider[index]
        if (data) {
            item.data = data
            item.onDataChanged()
            this._itemAnimation.startAnimation(item, index)
        }
    }


    private _onScrollBegin() {
        // this._helpers.forEach((e) => {
        //     e.onScrollBegin();
        // });
        this._scrollerToIndex = -1
        this.dispatchEvent(ItemListEvent.ScrollBegin)

        let store = this._itemStore.usedStroe
        for (let index in store) {
            let item = store[index]
            this._itemAnimation.doneItemAnimation(item, item.index)
        }
        this._itemAnimation.hasPlayAnimation = true
    }

    private _onScrollerChange() {
        this._listLayout.updateShowIndex()
        if (this._curBeginShowIndex != this._listLayout.beginShowIndex
            || this._curEndShowIndex != this._listLayout.endShowIndex) {
            this._update()
        }
        // this._helpers.forEach((e) => {
        //     e.onScrollChange();
        // });
    }

    private _onScrollEnd() {
        // this._helpers.forEach((e) => {
        //     e.onScrollEnd();
        // });
        this.dispatchEvent(ItemListEvent.ScrollEnd)
    }

    private _onContentPosChange() {
        if (this._scrollView.isScrolling())
            return
        //引擎底层调整位置
        if (this._scrollerToIndex >= 0) {
            let position = this._listLayout.getScrollToIndexPos(this._scrollerToIndex);
            this._scrollView.scrollToOffset(position, 0);
            this._scrollerToIndex = -1
        }
        // this._listLayout.updateShowIndex()
        // this._update()
    }

    private _onScrollerViewSizeChanged() {
        this._scrollView.scrollToTopLeft()
        let widget = this._content.parent?.getComponent(cc.Widget);
        if (widget) {
            //mask的大小也要调整
            widget.updateAlignment();
        }
        this._listLayout.updateShowIndex()
        this._update()
    }

    private _loadItemTemplate(source: string) {
        if (this._loadId > 0) {
            //正在加载
            return;
        }
        if (!this._initDone) {
            //已加载过
            this._update()
            return;
        }

        this._loadId = resource.ResourceManager.sInstance.load(source, cc.Prefab, (err: Error, prefab: cc.Prefab) => {
            this._loadId = 0;
            if (err != null) {
                LogMgr.logError("ItemTemplate加载失败:", source);
                this._loadId = -1;
                return;
            }
            //大概率不是复用的 不缓存
            // resource.ResourceManager.sInstance.cacheAsset(prefab);

            let itemTemplate = cc.instantiate(prefab);

            this._itemStore.itemTemplate = itemTemplate
            this._listLayout.itemTemplate = itemTemplate

            this._initDone = true

            this._update()
        });
    }



    private _onAnimationPlayStart(source: ItemListAnimation, args: any[]) {
        this.dispatchEvent(ItemListEvent.AnimationPlayStart, ...args)
    }
    private _onAnimationPlayEnd(source: ItemListAnimation, args: any[]) {
        this.dispatchEvent(ItemListEvent.AnimationPlayEnd, ...args)
    }
}