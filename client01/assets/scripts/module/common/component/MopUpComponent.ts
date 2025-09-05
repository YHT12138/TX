/*
 * @Author: your name
 * @Date: 2021-08-06 17:19:48
 * @LastEditTime: 2021-11-10 17:43:20
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/common/component/MopUpComponent.ts
 */

import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem } from '../../../component/ui/list/ListView';
import { CommonModule } from '../CommonModule';
import { CommonModuleEventType } from '../types/CommonModuleEventType';
const { ccclass, property } = cc._decorator;

interface MopUpComponentConfig {
    getDataRequest: Function, //拉取数据
    canStop?: Function, //根据最后一次返回的数据返回是否停止（比如失败了就停）
}

/**
 * @description: 概念是冒泡，添加一个单位，然后scroller拉到最低 
 *  用法是 getDataRequest发起请求/直接发出事件 组件接收事件后创建实例 并把事件数据传递给实例 然后执行动画
 *          canStop 根据事件的数据判断是否自动进行下一次getDataRequest
 */
@ccclass
export class MopUpComponent extends BaseComponent {
    @property(cc.Layout)
    content: cc.Layout = undefined

    @property(cc.ScrollView)
    scrollerView: cc.ScrollView = undefined

    @property(cc.Node)
    item: cc.Node = undefined

    @property(cc.Prefab)
    itemPrefab: cc.Prefab = undefined
    @property(cc.Float)
    itemPrefabScale: number = 1;

    @property(cc.String)
    itemComponentName: string = ""

    private _itemComponent?: any;
    private _cloneObj: cc.Node
    private _timer: any

    private _config: MopUpComponentConfig
    set config(v: MopUpComponentConfig) {
        this._config = v
    }
    get config() {
        return this._config
    }

    private _hasMopUpTimes = 0
    private _mopUpTimes: number = 0
    set mopUpTimes(v: number) {
        this._mopUpTimes = v
    }
    get mopUpTimes() {
        return this._mopUpTimes
    }

    private _scrollTime: number = 1500
    /**
     * @description: 一项的滚动时间
     */
    set scrollTime(value: number) {
        this._scrollTime = value
    }
    get scrollTime() {
        return this._scrollTime
    }

    private _holdTime: number = 300
    /**
     * @description: 一项显示完毕后停留时间
     */
    set holdTime(value: number) {
        this._holdTime = value
    }
    get holdTime() {
        return this._holdTime
    }

    private _goNextBeforeLoad = false

    onLoad() {
        if (this.item) {
            this._cloneObj = cc.instantiate(this.item);
            this._cloneObj.active = true;
        }

        if (!this._cloneObj && this.itemPrefab) {
            this._cloneObj = cc.instantiate(this.itemPrefab);
            this._cloneObj.scale = this.itemPrefabScale || 1
        }
        this.content.node.removeAllChildren()

        if (!this._cloneObj) {
            throw new Error("List需要指定itemrender");
        }
    }


    public goNext() {
        if (this._mopUpTimes <= 0) { console.log("扫荡次数不足"); return }
        if (this._config && this._config.getDataRequest) {
            if (!this._cloneObj) {
                this._goNextBeforeLoad = true
            } else {
                this._config.getDataRequest()
            }
        }
    }

    private onDataCome(source: any, datas: any) {
        if (this._mopUpTimes - this._hasMopUpTimes <= 0) return
        this._hasMopUpTimes++
        let node = this.getOneNode()
        let temComponent = node.getComponent(this.itemComponentName || this._itemComponent) as any
        if (temComponent) {
            temComponent.data = { data: datas[0], count: this._hasMopUpTimes }
        }
        this.content.node.addChild(node)
        if (this.scrollerView) {
            let curOffect = this.scrollerView.getScrollOffset()
            if (this.content.type == cc.Layout.Type.HORIZONTAL) {
                this.content.node.width += this._cloneObj.width + (this.content.spacingX || 0)
                curOffect.x = curOffect.x + this._cloneObj.width + (this.content.spacingX || 0)
            } else if (this.content.type == cc.Layout.Type.VERTICAL) {
                this.content.node.height += this._cloneObj.height + (this.content.spacingY || 0)
                curOffect.y = curOffect.y + this._cloneObj.height + (this.content.spacingY || 0)
            } else {
                console.warn("MopUpComponent不支持非横或竖布局")
            }
            this.scrollerView.stopAutoScroll()
            this.scrollerView.scrollToOffset(curOffect, this._scrollTime / 1000)
        }
        if (this._timer) {
            clearInterval(this._timer)
        }
        let stop = this._mopUpTimes - this._hasMopUpTimes <= 0
        if (this._config.canStop) {
            let canStop = this._config.canStop(datas[0])
            if (canStop) {
                stop = true
            }
        }
        if (!stop)
            this._timer = setTimeout(this.goNext.bind(this), this._scrollTime + this._holdTime);
    }

    public stop() {
        if (this._timer) {
            clearInterval(this._timer)
        }
        this.mopUpTimes = 0
        this.scrollerView && this.scrollerView.stopAutoScroll()
    }

    private getOneNode() {
        let node = cc.instantiate(this._cloneObj)
        return node
    }

    public setItemComponent<T extends IListItem>(c: new () => T) {
        this._itemComponent = c;
    }


    onEnable() {
        CommonModule.Ins.addListener(CommonModuleEventType.MopUpDataCome, this.onDataCome, this)
        this._hasMopUpTimes = 0
        if (this._goNextBeforeLoad) {
            this._goNextBeforeLoad = false
            this.goNext()
        }
    }

    onDisable() {
        CommonModule.Ins.removeListener(CommonModuleEventType.MopUpDataCome, this.onDataCome, this)
        this._goNextBeforeLoad = false
        this.stop()
    }
}