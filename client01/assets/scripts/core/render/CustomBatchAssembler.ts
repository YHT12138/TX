/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-07-22 17:36:29
 * @LastEditors: yf
 * @LastEditTime: 2022-07-29 21:21:42
 */

// RenderFlow遍历过程中，需要防止子节点进入的函数
//@ts-ignore
const CCRENDER = cc.RenderFlow
const dirtyFlag = CCRENDER.FLAG_WORLD_TRANSFORM | CCRENDER.FLAG_OPACITY_COLOR
const const_1_255 = 1 / 255
const skipFlag = CCRENDER.FLAG_DONOTHING | CCRENDER.FLAG_BREAK_FLOW
// 通过开关控制仅在拥有该Assembler的根节点开启合批优化
// @ts-ignore
export class CustomBatchAssembler extends cc.Assembler {

    private _cullingMask: number;
    public get cullingMask() {
        return this._cullingMask;
    }

    public set cullingMask(v) {
        this._cullingMask = v;
    }

    init(comp: cc.RenderComponent) {
        super.init(comp);

        // cc.Assembler2D的初始化放在constructor里
        // 此处把初始化放在init里，以便成员变量能够有机会修改

        //@ts-ignore
        this._renderData = new cc.RenderData();
        //@ts-ignore
        this._renderData.init(this);
    }

    fillBuffers(comp, batcher) {
        if (CC_EDITOR) {
            return
        }
        let node = comp.node;
        if (node._renderFlag & CCRENDER.FLAG_CHILDREN) {
            node._renderFlag &= ~CCRENDER.FLAG_CHILDREN
        }

        let worldTransformFlag = batcher.worldMatDirty ? CCRENDER.FLAG_WORLD_TRANSFORM : 0;
        let worldOpacityFlag = batcher.parentOpacityDirty ? CCRENDER.FLAG_OPACITY_COLOR : 0;
        let worldDirtyFlag = worldTransformFlag | worldOpacityFlag;
        node._renderFlag |= worldDirtyFlag;
        node.cascadeOpacity1 = batcher.parentOpacity * node._opacity

        let _children = node._children
        let count = _children[0]?._layers?.length || 0
        for (let j = 0; j < count; j++) {
            for (let i = 0, l = _children.length; i < l; i++) {
                let c = _children[i]._layers[j];
                if (!c) continue
                if (!c._parent) continue

                //传递脏标记  必须做
                c._renderFlag |= (c._parent._renderFlag & dirtyFlag);
            }

        }
        node._renderFlag &= ~worldDirtyFlag;
    }

    postFillBuffers(comp: any, batcher: any) {
        if (CC_EDITOR) {
            return
        }
        let node = comp.node;

        let oldOpacity = batcher.parentOpacity
        let _children = node._children
        let count = _children[0]?._layers?.length || 0
        for (let j = 0; j < count; j++) {
            for (let i = 0, l = _children.length; i < l; i++) {
                let c = _children[i]._layers[j];
                if (!c) continue
                //后续节点不会跳过渲染 得把透明度传递下去
                //cascadeOpacity  保留字 不能用
                if (!c._parent) continue
                c.cascadeOpacity1 = c._opacity * c._parent.cascadeOpacity1 * const_1_255
                if (!c._activeInHierarchy || c.cascadeOpacity1 === 0 || (c._renderFlag & skipFlag)) {
                    continue
                } else {
                    let colorVal = c._color._val;
                    c._color._fastSetA(c.cascadeOpacity1);
                    if (c._asLeaf) {
                        batcher.parentOpacity = c._parent.cascadeOpacity1 * const_1_255
                    }
                    CCRENDER.flows[c._renderFlag]._func(c);
                    c._color._val = colorVal;
                }
                //摄像头层级相关
                // _cullingMask = c._cullingMask = c.groupIndex === 0 ? cullingMask : 1 << c.groupIndex;
            }
        }
        batcher.parentOpacity = oldOpacity
    }
}