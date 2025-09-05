// RenderFlow遍历过程中，需要防止子节点进入的函数
//@ts-ignore
const CCRENDER = cc.RenderFlow
const skipFlag = CCRENDER.FLAG_DONOTHING | CCRENDER.FLAG_BREAK_FLOW
//@ts-ignore
export class CustomOrderAssembler  extends cc.Assembler {

    private _cullingMask;
    public get cullingMask(){
        return this._cullingMask;
    }
    
    public set cullingMask(v){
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

    protected _layers: string[] = [];
    protected _nodes =  {}
    protected stack: any[] = [];
    protected _oldFlag = 0;
    protected _oldParentOpacity = 0;
    private _opacity : number = 0;

    fillBuffers(comp, batcher) {
            
        let node = comp.node;
        this._layers.length = 0
        this._nodes = {};
        this.stack.length = 0;

        let parentOpacity = batcher.parentOpacity
        this._oldParentOpacity = parentOpacity;
        this._opacity = (batcher.parentOpacity *= (node._opacity / 255));

        let worldTransformFlag = batcher.worldMatDirty ? CCRENDER.FLAG_WORLD_TRANSFORM : 0;
        let worldOpacityFlag = batcher.parentOpacityDirty ? CCRENDER.FLAG_OPACITY_COLOR : 0;
        let worldDirtyFlag = worldTransformFlag | worldOpacityFlag;
        this._oldFlag = worldDirtyFlag;
        node._renderFlag |=  worldDirtyFlag

        //深搜
        for (let i = node._children.length - 1; i >= 0 ; i--) {
            this.stack.push(node._children[i]);
        }

        let cullingMask = this.cullingMask;
        while (this.stack.length > 0) {
            let n = this.stack[this.stack.length - 1];
            this.stack.length =  this.stack.length - 1;

            n._renderFlag |= worldDirtyFlag;
            if (n.childrenCount > 0) {
                n._renderFlag &= ~ CCRENDER.FLAG_CHILDREN;
            }
            cullingMask = n._cullingMask = n.groupIndex === 0 ? cullingMask : 1 << n.groupIndex;

            if (!n._activeInHierarchy || n._opacity === 0 || (n._renderFlag & skipFlag)) continue;

            if (this._nodes[n.name]) {
                this._nodes[n.name].push(n)
            } else {
                this._layers.push(n.name);
                this._nodes[n.name] = [n]
            }

            for (let i = n._children.length - 1; i >= 0 ; i--) {
                this.stack.push(n._children[i]);
            }
        }
        this.stack.length = 0;
        node._renderFlag &= ~ CCRENDER.FLAG_CHILDREN;
        node._renderFlag |= CCRENDER.FLAG_POST_RENDER;
        
    }

    postFillBuffers(comp, batcher) {
        let node = comp.node;
        for (let cI = 0, l = this._layers.length; cI < l; cI++) {
            let nodeName = this._layers[cI];
            if (!this._nodes[nodeName]) continue

            for (let cJ = 0, l = this._nodes[nodeName].length; cJ < l; cJ++) {
                let c = this._nodes[nodeName][cJ];
                
                let colorVal = c._color._val;
                c._color._fastSetA(c._opacity * this._opacity);
                CCRENDER.flows[c._renderFlag]._func(c);
                c._color._val = colorVal;
                c._renderFlag &= ~this._oldFlag;
            
            }
            this._nodes[nodeName].length = 0;
        }
        node._renderFlag &= ~this._oldFlag
        this._layers.length = 0;
        batcher.parentOpacity = this._oldParentOpacity;

    }
}