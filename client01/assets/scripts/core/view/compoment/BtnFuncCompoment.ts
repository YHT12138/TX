/*
 * @Author: your name
 * @Date: 2021-04-12 10:19:45
 * @LastEditTime: 2022-02-14 17:07:38
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client/assets/scripts/extension/view/compoment/JumpCompoment.ts
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { ClassUtils } from "../../../extension/utils/ClassUtils";

var ViewType = cc.Enum({
    None: 0,
    View: 1,
    Instance: 2,
    Func: 3,
});

var QuickSet = cc.Enum({
    None: 0,
    Open: 1, //打开界面
    Close: 2,//关闭界面
});

const { ccclass, property, menu, requireComponent } = cc._decorator
@ccclass
@requireComponent(GameButton)
@menu("通用/BtnFuncCompoment(按钮回调)")
export class BtnFuncCompoment extends BaseComponent {

    @property({ visible: true, tooltip: "函数所在类名" })
    _viewName: string = ""

    @property({ visible: true, tooltip: "函数名" })
    _funcName: string = ""

    @property({ type: ViewType, visible: true, tooltip: "函数所在类的类型  View:普通界面 Instance:各种单例" })
    _type: number = 0

    @property({ type: QuickSet, visible: true, tooltip: "快速设置 open:打开界面 clsoe:关闭界面" })
    _quickSet: number = 0

    @property({ type: [cc.String], visible: true, tooltip: "json字符串" })
    _paramsList: Array<string> = []

    @property({ visible: true, tooltip: "是否格式化字符串" })
    _parseParams: boolean = false

    @property({ visible: true, tooltip: "获取参数的函数" })
    _paramFunc?: cc.Component.EventHandler = new cc.Component.EventHandler();

    @property({ type: cc.Node, visible: true, tooltip: "传给paramFunc" })
    _customEventNode?: cc.Node = null

    start() {

    }

    public onEnable() {
        // this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this)
        this.node.getComponent(GameButton)?.addListener(BtnEventType.OnTouchEnd, this.onClick, this);
    }
    public onDisable() {
        // this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this)
        this.node.getComponent(GameButton)?.removeListener(BtnEventType.OnTouchEnd, this.onClick, this);
    }

    private onClick() {
        if (this._quickSet) {
            switch (this._quickSet) {
                case QuickSet.Open:
                case QuickSet.Close:
                    if (this._viewName) {
                        let params: Array<any> = []
                        if (this._paramsList.length > 0) {
                            this._paramsList.forEach(e => {
                                params.push(JSON.parse(e))
                            })
                        } else if (this._paramFunc && this._paramFunc.target) {
                            let target = this._paramFunc.target.getComponent((<any>this._paramFunc)._componentName) as any
                            if (target && target[this._paramFunc.handler]) {
                                let param = target[this._paramFunc.handler].call(target)
                                params.push(param)
                            }
                        }
                        if (this._quickSet == QuickSet.Open) {
                            JumpMgr.Ins.jumpTo(this._viewName, params[0])
                        } else {
                            JumpMgr.Ins.close(this._viewName, true)
                        }
                    }
            }
        } else {
            switch (this._type) {
                case ViewType.None:
                    console.log("未指定 BtnFuncCompoment ViewType")
                    break
                case ViewType.View:
                    {
                        if (this._viewName && this._type && this._funcName) {
                            let params = this.getParamsList()
                            let view: any = UIMgr.Ins.getView(this._viewName)
                            if (view) {
                                let func = view[this._funcName]
                                if (func && typeof func == "function") {
                                    func.call(view, ...params)
                                }
                            }
                        } else {
                            console.log("点击组件参数不足", this._viewName, this._type, this._funcName)
                        }
                        break
                    }
                case ViewType.Instance:
                    {
                        if (this._viewName && this._type && this._funcName) {
                            let params = this.getParamsList()
                            let view = ClassUtils.getClass(this._viewName)
                            if (view) {
                                let func = view.Ins && view.Ins[this._funcName]
                                if (func && typeof func == "function") {
                                    func.call(view.Ins, ...params)
                                }
                            }
                        } else {
                            console.log("点击组件参数不足", this._viewName, this._type, this._funcName)
                        }
                        break
                    }
                case ViewType.Func: {
                    if (this._paramFunc && this._paramFunc.target) {
                        let target = this._paramFunc.target.getComponent((<any>this._paramFunc)._componentName) as any
                        if (target && target[this._paramFunc.handler]) {
                            target[this._paramFunc.handler].call(target, this._paramFunc.customEventData, this._customEventNode || this.node)
                        }
                    } else {
                        console.log("点击组件参数不足", this._paramFunc)
                    }
                    break
                }
            }
        }

    }

    public getParamsList() {
        let params: Array<any> = []
        if (this._paramsList.length > 0) {
            this._paramsList.forEach(e => {
                if (this._parseParams)
                    params.push(JSON.parse(e))
                else
                    params.push(e)
            })
        } else if (this._paramFunc && this._paramFunc.target) {
            let target = this._paramFunc.target.getComponent((<any>this._paramFunc)._componentName) as any
            if (target && target[this._paramFunc.handler]) {
                let param = target[this._paramFunc.handler].call(target)
                params.push(param)
            }
        }
        return params
    }

    public onDestroy() {
        this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this)
    }

}

