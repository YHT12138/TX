/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-02-28 16:44:19
 * @LastEditors: yf
 * @LastEditTime: 2022-03-08 17:58:53
 */

import { BaseComponent } from "../../../../extension/components/BaseComponent"
import { ScrollerListComponent } from "../ScrollerListComponent"



const { ccclass, requireComponent } = cc._decorator

@ccclass
//requireComponent无法引用泛型组件。。。。。。。
// @requireComponent(ScrollerListComponent)
export class SLCHelperBase<T> extends BaseComponent {

    scrollerListComponent: ScrollerListComponent<T> = undefined
    content: cc.Node = undefined
    scrollerView: cc.ScrollView = undefined

    protected index = 0
    public setIndex(index: number) {
        this.index = index
    }

    public init(scrollerListComponent: ScrollerListComponent<T>): void {
        this.scrollerListComponent = scrollerListComponent
        this.content = scrollerListComponent.content
        this.scrollerView = scrollerListComponent.scrollerView
    }

    public updateItem(item: { node: cc.Node, index: number }) {

    }

    public initItem(item: cc.Node) {

    }

    public onScrollChange() {

    }

    public onScrollBegin() {

    }
    public onScrollEnd() {

    }


    protected onEnable(): void {

    }

    protected onDisable(): void {

    }

} 