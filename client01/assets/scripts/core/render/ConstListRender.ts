/*
 * @Descripttion: 本组件只支持子节点结构一致且不会增加/减少子（孙）节点的节点，且不能套娃
 * @version: 
 * @Author: yf
 * @Date: 2022-07-21 15:33:11
 * @LastEditors: yf
 * @LastEditTime: 2022-07-29 16:35:15
 */
import { ConstListAssembler } from "./ConstListAssembler";

const { ccclass, property, executeInEditMode } = cc._decorator

@ccclass
@executeInEditMode
export class ConstListRender extends cc.RenderComponent {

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

                //如果子节点不被其他节点使用的话 可以不跑
                for (let i = 0, l = this.node.children.length; i < l; i++) {
                    let child = this.node.children[i]
                    //@ts-ignore
                    let layers: cc.Node[] = child._layers
                    layers && layers.forEach(e => {
                        if (e.children.length > 0) {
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
                    e._layers = undefined
                })
            }
        }
    }

    _resetAssembler() {
        // this.setVertsDirty();
        // @ts-ignore
        let assembler = this._assembler = new ConstListAssembler();
        assembler.init(this);
    }

    _checkBacth(batcher: any, cullingMask: any) {
        //@ts-ignore
        super._checkBacth(batcher, cullingMask);
        //@ts-ignore
        this._assembler.cullingMask = cullingMask;
    }

    private onChildAdd(child: cc.Node) {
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
            //@ts-ignore
            c._renderFlag &= ~cc.RenderFlow.FLAG_CHILDREN;

            let len = c.children.length
            for (let i = len - 1; i >= 0; i--) {
                stack.push(c.children[i])
            }
        }
        //@ts-ignore
        node._layers = _layers
    }
}