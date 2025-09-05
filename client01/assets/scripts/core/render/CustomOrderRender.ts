import { CustomOrderAssembler } from "./CustomOrderAssembler";

const { ccclass, property, executeInEditMode} = cc._decorator

@ccclass
@executeInEditMode
export class CustomOrderRender extends cc.RenderComponent {

    onEnable() {
        super.onEnable();
        if (!CC_EDITOR && !CC_NATIVERENDERER)
        //@ts-ignore
        this.node._renderFlag |= cc.RenderFlow.FLAG_POST_RENDER;
    }

    _resetAssembler() {
        // this.setVertsDirty();
        //@ts-ignore
        let assembler = this._assembler = new CustomOrderAssembler();
        assembler.init(this);
    }

    _checkBacth(batcher, cullingMask){
        //@ts-ignore
        super._checkBacth(batcher, cullingMask);
        //@ts-ignore
        this._assembler.cullingMask = cullingMask;
    }
}