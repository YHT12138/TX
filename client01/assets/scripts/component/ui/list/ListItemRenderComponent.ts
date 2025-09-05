import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ListEvent } from "./event/ListEvent";
import { ListItemRenderComponentHandler, ListItemRenderComponentHandlerAttrType } from "./ListItemRenderComponentHandler";
import { IListItem } from "./ListView";

const { ccclass, property } = cc._decorator;


@ccclass
export class ListItemRenderComponent<T> extends BaseComponent implements IListItem {

    @property([ListItemRenderComponentHandler])
    attachData?: Array<ListItemRenderComponentHandler> = [];

    protected _data?: T
    get data(): T | undefined {
        return this._data
    }
    set data(data: T | undefined) {
        this._data = data
        this.dataChanged()
    }

    index: number = 0

    originData() {
        return { data: this.data }
    }

    public dataChanged() {
        if (!this.data) return
        this.attachData?.forEach(e => {
            this.updateComponent(e)
        })
        this.onUpdateComponentDone()
    }

    public updateComponent(handler: ListItemRenderComponentHandler) {
        if (!handler.target?.target || !handler.value?.target) return
        //handler.target.component是空的？？？

        let values = {}
        let funcName = handler.value.handler
        if (funcName) {
            let thiz = this as any
            //先在自己找一下
            if (thiz[funcName]) {
                if (typeof thiz[funcName] == "function") {
                    values = thiz[funcName].call(thiz, handler.value.customEventData)
                }
            } else {
                thiz = handler.value.target && handler.value.target.getComponent((<any>handler.value)._componentName)
                if (thiz && thiz[funcName]) {
                    if (typeof thiz[funcName] == "function") {
                        values = thiz[funcName].call(thiz, handler.value.customEventData)
                    }
                }
            }
        }
        if (!values) return
        switch (handler.attrType) {
            case ListItemRenderComponentHandlerAttrType.None:
                for (const key in values) {
                    if (key == "active") {
                        handler.target.target.active = (<any>values)[key]
                    } else if (key == "color") {
                        handler.target.target.color = (<any>values)[key]
                    } else if (key == "scaleX" || key == "scaleY") {
                        let target = handler.target.target
                        let scaleX = (<any>values).scaleX
                        if (scaleX == undefined || scaleX == null) scaleX = target.scaleX
                        let scaleY = (<any>values).scaleY
                        if (scaleY == undefined || scaleY == null) scaleY = target.scaleY
                        target.setScale(scaleX, scaleY)
                    } else if (key == "setGrey") {
                        let target = handler.target.target
                        UIUtils.setGrey(target, (<any>values)[key])
                    } else if (key == "setBlack") {
                        let target = handler.target.target
                        UIUtils.setBlack(target, (<any>values)[key])
                    } else {
                        let target = handler.target.target.getComponent((<any>handler.target)._componentName) as any
                        if (!target) return
                        (<any>target)[key] = (<any>values)[key]
                    }
                }
                break
            case ListItemRenderComponentHandlerAttrType.OnlyFunc:
                break
        }

    }

    public updateComponentByKeys(keys: string[]) {
        keys.forEach(key => {
            this.attachData?.forEach(e => {
                if (e.key && e.key.toString() == key) {
                    this.updateComponent(e)
                }
            })
        })
        this.onUpdateComponentDone(keys)
    }

    getValueBykey(str: string) {
        console.log(str);
        let p = str.split(',')
        let ret = {};
        (<any>ret)[p[0]] = (<any>this._data)[p[1]];
        console.log(ret);
        return ret
    }

    onUpdateComponentDone(keys: string[] = []) {

    }


    @property(cc.Boolean)
    touchEnable: boolean = false;

    onEnable() {

        if (this.touchEnable) {
            this.node.on(cc.Node.EventType.TOUCH_END, this.onTouch, this);
        }
    }

    onDisable() {

        if (this.touchEnable) {
            this.node.off(cc.Node.EventType.TOUCH_END, this.onTouch, this);
        }
    }


    onTouch() {
        console.log("ListItemTouched", this.index)
        this.node.emit(ListEvent.ListItemTouched, this.index, true);
    }
}

