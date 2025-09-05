/*
 * @Author: your name
 * @Date: 2021-05-10 15:05:18
 * @LastEditTime: 2021-07-27 15:47:21
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /client/assets/scripts/component/ui/list/ListItemRenderComponentHandler.ts
 */
const { ccclass, property } = cc._decorator;

export var ListItemRenderComponentHandlerAttrType = cc.Enum({
    None: 0,
    OnlyFunc: 2,  //只调用函数 不赋值
});

@ccclass("ListItemRenderComponentHandler")
export class ListItemRenderComponentHandler {
    @property({ type: cc.Component.EventHandler })
    target?: cc.Component.EventHandler = new cc.Component.EventHandler();

    @property({ type: ListItemRenderComponentHandlerAttrType })
    attrType?: number = ListItemRenderComponentHandlerAttrType.None;

    @property(cc.Component.EventHandler)
    value?: cc.Component.EventHandler = new cc.Component.EventHandler();

    @property(cc.String)
    key?: string = ""
}