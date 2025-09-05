/*
 * @Descripttion: 批次渲染 支持动态节点 但需要为其加上CustomBatchLeaf组件
 * @version: 
 * @Author: yf
 * @Date: 2022-07-21 15:33:11
 * @LastEditors: yf
 * @LastEditTime: 2022-07-29 16:35:22
 */

import { CustomBatchAssembler } from "./CustomBatchAssembler";
import { CustomBatchLeaf } from "./CustomBatchLeaf";

const { ccclass, property, executeInEditMode } = cc._decorator

@ccclass
@executeInEditMode
export class CustomBatchRender extends cc.RenderComponent {

    onEnable() {
        super.onEnable();
        if (!CC_EDITOR && !CC_NATIVERENDERER) {
            //@ts-ignore
            this.node._renderFlag |= cc.RenderFlow.FLAG_POST_RENDER;
            this.node.on(cc.Node.EventType.CHILD_ADDED, this.onChildAdd, this)
            this.node.on(cc.Node.EventType.CHILD_REMOVED, this.onChildRemove, this)

            //@ts-ignore
            this.node._renderFlag &= ~cc.RenderFlow.FLAG_CHILDREN
            this.node.children.forEach(e => {
                this.setRenderLayer(e)
            })
        }
    }

    protected onDisable(): void {
        super.onDisable();
        if (!CC_EDITOR && !CC_NATIVERENDERER) {
            this.node.off(cc.Node.EventType.CHILD_ADDED, this.onChildAdd, this)
            this.node.off(cc.Node.EventType.CHILD_REMOVED, this.onChildRemove, this)

            //下面是一顿还原
            //@ts-ignore
            this.node._renderFlag &= ~cc.RenderFlow.FLAG_POST_RENDER;
            if (this.node.children.length > 0) {
                //@ts-ignore
                this.node._renderFlag |= cc.RenderFlow.FLAG_CHILDREN
                //@ts-ignore
                this.node._renderFlag &= ~cc.RenderFlow.FLAG_DONOTHING

                for (let i = 0, l = this.node.children.length; i < l; i++) {
                    let child = this.node.children[i]
                    //@ts-ignore
                    let layers: cc.Node[] = child._layers
                    layers && layers.forEach(e => {
                        if (e && e.children.length > 0) {
                            //@ts-ignore
                            e._renderFlag |= cc.RenderFlow.FLAG_CHILDREN
                            //@ts-ignore
                            e._renderFlag &= ~cc.RenderFlow.FLAG_DONOTHING
                        }
                    })
                }
                //去除引用
                this.node.children.forEach(e => {
                    //@ts-ignore
                    e && (e._layers = undefined)
                })
            }
        }
    }

    _resetAssembler() {
        // this.setVertsDirty();
        // @ts-ignore
        let assembler = this._assembler = new CustomBatchAssembler();
        assembler.init(this);
    }

    _checkBacth(batcher: any, cullingMask: any) {
        //@ts-ignore
        super._checkBacth(batcher, cullingMask);
        //@ts-ignore
        this._assembler.cullingMask = cullingMask;
    }

    private onChildAdd(child: cc.Node) {
        if (!CC_EDITOR && !CC_NATIVERENDERER)
            this.setRenderLayer(child)
    }

    private onChildRemove(child: cc.Node) {
        //@ts-ignore
        let _layers: cc.Node[] = child._layers
        _layers.forEach(e => {
            if (e.children && e.children.length > 0)
                //@ts-ignore
                e._renderFlag |= cc.RenderFlow.FLAG_CHILDREN;
        })
        //@ts-ignore
        child._layers = undefined
    }

    public setRenderLayer(node: cc.Node) {
        let _layers = []
        let stack = [node]
        while (stack.length > 0) {
            let c = stack.pop()
            _layers.push(c)
            if (!c.getComponent(CustomBatchLeaf)) {
                //@ts-ignore
                c._renderFlag &= ~cc.RenderFlow.FLAG_CHILDREN;

                let len = c.children.length
                for (let i = len - 1; i >= 0; i--) {
                    stack.push(c.children[i])
                }
            }
        }
        //@ts-ignore
        node._layers = _layers
    }
}