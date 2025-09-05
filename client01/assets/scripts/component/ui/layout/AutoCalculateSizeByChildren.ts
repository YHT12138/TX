
const { ccclass, property, executeInEditMode, menu} = cc._decorator;

@ccclass
// @executeInEditMode
@menu("通用/AutoCalculateSizeByChildren(自适配大小)")
export class AutoCalculateSizeByChildren extends cc.Component {


    @property
    top: number = 0;

    @property
    bottom: number = 0;

    @property
    left: number = 0;

    @property
    right: number = 0;

    private _dirty : boolean = false;
    start () {
        // [3]
        this._dirty = true;
    }

    onEnable(){

        let children = this.node.children;
        for(let i = 0; i < this.node.children.length; i++){

            let child = this.node.children[i];

            child.on(cc.Node.EventType.SIZE_CHANGED, this.onChildSizeChanged, this);
        }
    }

    onDisable(){
        let children = this.node.children;
        for(let i = 0; i < this.node.children.length; i++){
            let child = this.node.children[i];
            child.off(cc.Node.EventType.SIZE_CHANGED, this.onChildSizeChanged, this);
        }
    }

    onChildSizeChanged(){
        this._dirty = true;
    }

    update (deltaTime: number) {
        if(this._dirty || CC_EDITOR){
            this._dirty = false;

            let selfUITransform = this.node
            if(!selfUITransform) return ;

            let maxWidth = 0;
            let maxHeight = 0;
            let minX = 999999;
            let maxX = -999999;
            let minY = 999999;
            let maxY = -999999;
            
            for(let i = 0; i < this.node.children.length; i++){
                let child = this.node.children[i];
                if(!child.active) continue;

                let uiTramsforn = child
                if(uiTramsforn){

                    let tmpW = 0;
                    let tmpH = 0;
                    let useX = true;
                    let useY = true;
                    let ignoreX = false;
                    let ignoreY = false;

                    let widget = child.getComponent(cc.Widget);
                    if(widget){
                        // if( (widget.alignFlags & (1 << 3)) && (widget.alignFlags & (1 << 5)) ){
                        //     ignoreX = true;
                        // }else{
                        //     if(widget.alignFlags & (1 << 3)){//左对齐
                        //         tmpW += widget.left;
                        //         useX = false;
                        //     }
                        //     if(widget.alignFlags & (1 << 5)){ //右对齐
                        //         tmpW += widget.right
                        //         useX = false;
                        //     }
                        // }
                        // if( (widget.alignFlags & (1 << 0)) && (widget.alignFlags & (1 << 2)) ){
                        //     ignoreY = true;
                        // }else{
                        //     if(widget.alignFlags & (1 << 0)){
                        //         tmpH += widget.top;
                        //         useY = false;
                        //     }

                        //     if(widget.alignFlags & (1 << 2)){
                        //         tmpH += widget.bottom;
                        //         useY = false;
                        //     }
                        // }

                        if( widget.isAlignLeft && widget.isAlignRight){
                            ignoreX = true;
                        }else{
                            if(widget.isAlignLeft){//左对齐
                                tmpW += widget.left;
                                useX = false;
                            }
                            if(widget.isAlignRight){ //右对齐
                                tmpW += widget.right
                                useX = false;
                            }
                        }
                        
                        if( widget.isAlignTop && widget.isAlignBottom){
                            ignoreY = true;
                        }else{
                            if(widget.isAlignTop){
                                tmpH += widget.top;
                                useY = false;
                            }

                            if(widget.isAlignBottom){
                                tmpH += widget.bottom;
                                useY = false;
                            }
                        }
                    }

                    if(!ignoreX){
                        if(useX){
                            let x1 = child.position.x + (0 - uiTramsforn.anchorX) * uiTramsforn.width * child.scaleX;
                            let x2 = child.position.x + (1 - uiTramsforn.anchorX) * uiTramsforn.width * child.scaleX;
                            minX = Math.min(minX, x1)
                            maxX = Math.max(maxX, x2)
                        }else{
                            tmpW += uiTramsforn.width * child.scaleX;
                            maxWidth = Math.max(maxWidth, tmpW)
                        }
                    }

                    if(!ignoreY){
                        if(useY){
                            let y1 = child.position.y + (0 - uiTramsforn.anchorY) * uiTramsforn.height * child.scaleY;
                            let y2 = child.position.y + (1 - uiTramsforn.anchorY) * uiTramsforn.height * child.scaleY;
                            minY = Math.min(minY, y1)
                            maxY = Math.max(maxY, y2)
                        }else{
                            tmpH += uiTramsforn.height * child.scaleY;
                            maxHeight = Math.max(maxHeight, tmpH)
                        }
                    }
                }
            }

            minX -= this.left;
            maxX += this.right;
            minY -= this.bottom;
            maxY += this.top;
            
            if(selfUITransform){
                selfUITransform.width = Math.max(maxX - minX, maxWidth);
                selfUITransform.height = Math.max(maxY - minY, maxHeight);
                (<any>selfUITransform).setLocalDirty(cc.Node._LocalDirtyFlag.ALL);
                // console.log("刷新位置", this.node.name, selfUITransform.width, selfUITransform.height )
                for(let i = 0; i < this.node.children.length; i++){
                    let child = this.node.children[i];
                    (<any>child).setLocalDirty(cc.Node._LocalDirtyFlag.ALL);
                    // (<any>child).updateLocalMatrix2D()
                    let widget = child.getComponent(cc.Widget);
                    if(widget){
                        widget.updateAlignment()
                    }
                }
            }
            this.node.emit(cc.Node.EventType.SIZE_CHANGED);
        }
    }
}

/**
 * [1] Class member could be defined like this.
 * [2] Use `property` decorator if your want the member to be serializable.
 * [3] Your initialization goes here.
 * [4] Your update function goes here.
 *
 * Learn more about scripting: https://docs.cocos.com/creator/3.0/manual/en/scripting/
 * Learn more about CCClass: https://docs.cocos.com/creator/3.0/manual/en/scripting/ccclass.html
 * Learn more about life-cycle callbacks: https://docs.cocos.com/creator/3.0/manual/en/scripting/life-cycle-callbacks.html
 */
