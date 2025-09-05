/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-02-28 16:44:19
 * @LastEditors: yf
 * @LastEditTime: 2022-03-21 17:08:58
 */

import { ScrollerListComponent } from "../ScrollerListComponent";
import { SLCHelperBase } from "./SLCHelperBase"



const { ccclass, property } = cc._decorator

@ccclass
export class SLCHelperBatchRender<T> extends SLCHelperBase<T> {
    @property
    private _batchRender: boolean = true;
    @property({ tooltip: "是否开启合批渲染" })
    set batchRender(value: boolean) {
        if (this._batchRender != value) {
            this._batchRender = value
            this.updateRenderFlag()
        }
    }
    get batchRender(): boolean {
        return this._batchRender;
    }

    @property(cc.Node)
    private unListNode: cc.Node = undefined;

    protected start(): void {
        if (this.unListNode) {
            this.initForUnListNode(this.unListNode)
        }
    }

    public init(scrollerListComponent: ScrollerListComponent<T>): void {
        super.init(scrollerListComponent)
        this.updateRenderFlag()
    }

    public initItem(item: cc.Node) {
        this._renderIndex = 1
        this.setRenderIndex(item)
    }

    updateRenderFlag() {
        //@ts-ignore
        if (cc.RenderFlow.FLAG_CHILDREN_BATCH_RENDER) {
            if (this.batchRender) {
                //@ts-ignore
                this.content._renderFlag |= cc.RenderFlow.FLAG_CHILDREN_BATCH_RENDER
            } else {
                //@ts-ignore
                this.content._renderFlag &= ~cc.RenderFlow.FLAG_CHILDREN_BATCH_RENDER
            }
        }
    }

    //给深搜使用的 无实际意义
    private _renderIndex = 1
    private setRenderIndex(obj: cc.Node) {
        //@ts-ignore
        if (this.batchRender && cc.RenderFlow.FLAG_CHILDREN_BATCH_RENDER) {
            //@ts-ignore
            obj.renderIndex = this._renderIndex++
            //@ts-ignore
            if (obj._renderFlag & cc.RenderFlow.FLAG_CHILDREN_BATCH_RENDER) {

            } else {
                obj.children.forEach(e => {
                    this.setRenderIndex(e)
                })
            }
        }
    }

    //给非List节点使用
    public initForUnListNode(content: cc.Node) {
        this.content = content
        this.updateRenderFlag()
        this._renderIndex = 1
        this.content.children.forEach(e => {
            this.initItem(e)
        })
    }
} 