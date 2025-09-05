// RenderFlow遍历过程中，需要防止子节点进入的函数
//@ts-ignore
const CCRENDER = cc.RenderFlow
const skipFlag = CCRENDER.FLAG_DONOTHING | CCRENDER.FLAG_BREAK_FLOW
const const_1_255 = 1 / 255
// 通过开关控制仅在拥有该Assembler的根节点开启合批优化
//@ts-ignore
export class CustomListAssembler extends cc.Assembler {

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
        this._layers.length = 0;
    }

    protected _layers: string[] = [];
    protected _nodes = {}
    protected stack: any[] = [];
    protected _oldFlag = 0;
    protected _oldParentOpacity = 0;

    protected _customOrder : boolean = false;


    public setLayerOrder(order: string[]){
        this._customOrder = true;
        this._layers = order.concat([]);
    }

    // private _opacity: number = 0;

    fillBuffers(comp, batcher) {
        let node = comp.node;
        //此判断解决套娃问题
        // if (!(node._renderFlag & CCRENDER.FLAG_CHILDREN)) {
        //     return
        // }
        if(!this._customOrder){
            this._layers.length = 0
        }

        this._nodes = {};
        this.stack.length = 0;

        node.worldTransformFlag1 = batcher.worldMatDirty ? CCRENDER.FLAG_WORLD_TRANSFORM : 0;
        node.worldOpacityFlag1 = batcher.parentOpacityDirty ? CCRENDER.FLAG_OPACITY_COLOR : 0;
        node.cascadeOpacity1 = batcher.parentOpacity * node._opacity;
        node.cullingMask1 = this._cullingMask;

        //模拟原始深搜过程
        this.stack.push(node)

        let worldDirtyFlag, cascadeOpacity1, cullingMask;

        while (this.stack.length > 0) {
            let n = this.stack[this.stack.length - 1];
            this.stack.length = this.stack.length - 1;

            cullingMask = n.cullingMask1;
            cascadeOpacity1 = n.cascadeOpacity1;

            worldDirtyFlag = n.worldTransformFlag1 | n.worldOpacityFlag1;
            n._renderFlag &= ~CCRENDER.FLAG_CHILDREN;

            if(this._layers.indexOf(n.name)< 0){
                this._layers.push(n.name);
            }
        
            for (let i =  n._children.length - 1; i >= 0; i--) {
                let c = n._children[i];
                c._renderFlag |= worldDirtyFlag;

                if (!n._activeInHierarchy || c._opacity === 0|| (n._renderFlag & skipFlag)) continue;
                
                //这里不能跳过 不然层级在某些情况下会有问题
                if (!this._nodes[c.name]) {
                    this._nodes[c.name] = []
                }

                c.cullingMask1 = c._cullingMask = c.groupIndex === 0 ? cullingMask : 1 << c.groupIndex;
                c.cascadeOpacity1 = c._opacity * cascadeOpacity1 * const_1_255;
                c.worldTransformFlag1 = (c._renderFlag & CCRENDER.FLAG_WORLD_TRANSFORM) ? CCRENDER.FLAG_WORLD_TRANSFORM : 0;
                c.worldOpacityFlag1 = (c._renderFlag & CCRENDER.FLAG_OPACITY_COLOR) ? CCRENDER.FLAG_OPACITY_COLOR : 0;
                this._nodes[c.name].push(c)
                this.stack.push(c);
            }
        }
        this.stack.length = 0;
        node._renderFlag |= CCRENDER.FLAG_POST_RENDER;
    }

    postFillBuffers(comp: any, batcher: any) {
        let node = comp.node;
        for (let cI = 0, l = this._layers.length; cI < l; cI++) {
            let nodeName = this._layers[cI];
            if (!this._nodes[nodeName]) continue

            for (let cJ = 0, l = this._nodes[nodeName].length; cJ < l; cJ++) {
                let c = this._nodes[nodeName][cJ];
                let colorVal = c._color._val;
                c._color._fastSetA(c.cascadeOpacity1);

                //最后一帧的坐标可能发生变动，省事直接修改父节点的坐标脏标记
                if(c.worldTransformFlag1){
                    c._renderFlag |= CCRENDER.FLAG_WORLD_TRANSFORM
                }
                CCRENDER.flows[c._renderFlag]._func(c);
                c._color._val = colorVal;
     
            }
            this._nodes[nodeName].length = 0;
        }

        //最后一帧的坐标可能发生变动，省事直接修改父节点的坐标脏标记
        if(node.worldTransformFlag1){
            node._renderFlag |= CCRENDER.FLAG_WORLD_TRANSFORM;
        }
        
        // batcher.parentOpacity = this._oldParentOpacity;

        // this._layers.length = 0;
    }
}