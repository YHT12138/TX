import { Listener } from "../eventListener/Listener";
import { TimeMgr } from "../time/TimeMgr";
import { BaseItemRender } from "./BaseItemRender";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-30 11:31:46
 * @LastEditors: yf
 * @LastEditTime: 2023-03-24 16:03:08
 */
export enum ItemListStoreEvent {
    itemRootInitDone,

}


export class ItemListStore extends Listener<ItemListStoreEvent, ItemListStore>{
    private _useStroe: { [key: number]: BaseItemRender<any> } = {}
    get usedStroe() {
        return this._useStroe
    }

    private _useMark: { [key: number]: boolean } = {}
    private _cacheStore: BaseItemRender<any>[] = []

    private _itemRender: (new () => BaseItemRender<any>) = undefined
    private _itemTemplate: cc.Node = undefined
    set itemTemplate(v: cc.Node) {
        if (!this._itemTemplate) {
            this._itemTemplate = v
            this._instantiateNode()
        } else {
            console.error("ItemListStore：只能设置一次itemTemplate")
        }
    }

    set itemRender(value: (new () => BaseItemRender<any>)) {
        if (!this._itemRender) {
            this._itemRender = value
        } else {
            console.error("ItemListStore：只能设置一次itemRender")
        }
    }


    private _oneFrameCreatedCount = 5
    set oneFrameCreatedCount(value: number) {
        this._oneFrameCreatedCount = value
    }
    private _instantiateNodeFunc = (() => {
        this._instantiateNodeTimer = 0
        this._instantiateNode()
    }).bind(this)
    private _instantiateNodeTimer = 0
    private _instantiateNode() {
        if (!this._itemTemplate) return

        let list: BaseItemRender<any>[] = []
        let hasOneUnInstantiate = false
        for (let index in this._useStroe) {
            let item = this._useStroe[index]
            if (item && !item.root) {
                if (list.length < this._oneFrameCreatedCount)
                    list.push(item)
                else hasOneUnInstantiate = true
            }
        }

        for (let i = 0; i < list.length; i++) {
            let item = list[i]
            item.init(cc.instantiate(this._itemTemplate))
            this.dispatchEvent(ItemListStoreEvent.itemRootInitDone, item)
        }
        if (hasOneUnInstantiate && !this._instantiateNodeTimer) {
            this._instantiateNodeTimer = TimeMgr.Ins.callFew(this._instantiateNodeFunc)
        }
    }

    public instantiateNodeInFew() {
        if (!this._instantiateNodeTimer) {
            this._instantiateNodeTimer = TimeMgr.Ins.callFew(this._instantiateNodeFunc)
        }
    }

    public stopInstantiateNodeTimer() {
        if (this._instantiateNodeTimer) {
            TimeMgr.Ins.remove(this._instantiateNodeTimer)
            this._instantiateNodeTimer = 0
        }
    }

    public markAllUnuse() {
        this._useMark = {}
    }
    /**
     * @description: 根据id取 没有返回空
     * @param {number} id
     * @return {*} BaseItemRender
     */
    public getById(id: number): BaseItemRender<any> {
        if (this._useStroe[id]) {
            this._useMark[id] = true
            return this._useStroe[id]
        }
    }
    public recycleUnuse() {
        for (let id_str in this._useStroe) {
            let item = this._useStroe[id_str]
            if (item && !this._useMark[id_str]) {
                delete this._useStroe[id_str]
                this._cacheStore.push(item)
                item.x = Number.MAX_VALUE
                item.index = -1
                //@ts-ignore
                item._renderFlag |= cc.RenderFlow.FLAG_DONOTHING
            }
        }
    }
    public getFromPool(id: number) {
        if (this._useStroe[id]) {
            //@ts-ignore
            this._useStroe[id]._renderFlag &= ~cc.RenderFlow.FLAG_DONOTHING
            return this._useStroe[id]
        }
        if (this._cacheStore.length > 0) {
            this._useStroe[id] = this._cacheStore.pop()
        } else {
            this._useStroe[id] = new this._itemRender()
        }
        //@ts-ignore
        this._useStroe[id]._renderFlag &= ~cc.RenderFlow.FLAG_DONOTHING
        return this._useStroe[id]
    }


}