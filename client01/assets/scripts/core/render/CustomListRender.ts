import { CustomListAssembler } from "./CustomListAssembler";

const { ccclass, property, executeInEditMode} = cc._decorator

@ccclass
@executeInEditMode
export class CustomListRender extends cc.RenderComponent {

    private _orders : string [] = [];

    public get orders(): string[]{
        return this._orders;
    }

    public set orders(v: string[]){
        this._orders = v;
        //@ts-ignore
        if(this._assembler && this._assembler.setLayerOrder){
            //@ts-ignore
            this._assembler.setLayerOrder(this._orders);
        }
    }

    onEnable() {
        super.onEnable();
        if (!CC_EDITOR && !CC_NATIVERENDERER)
        //@ts-ignore
        this.node._renderFlag |= cc.RenderFlow.FLAG_POST_RENDER;
    }

    _resetAssembler() {
        // this.setVertsDirty();
        //@ts-ignore
        let assembler = this._assembler = new CustomListAssembler();
        assembler.init(this);
        assembler.setLayerOrder(this._orders);
    }

    _checkBacth(batcher, cullingMask){
        //@ts-ignore
        super._checkBacth(batcher, cullingMask);
        //@ts-ignore
        this._assembler.cullingMask = cullingMask;
    }
}