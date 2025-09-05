import { BaseComponent } from '../../../extension/components/BaseComponent';
import { GameSpine } from '../../../extension/game/GameSpine';
const { ccclass, property, menu} = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleFlowNode")
export class BattleFlowNode extends BaseComponent {

	@property(cc.Node)
	flowNode?: cc.Node = undefined;

    @property(GameSpine)
	model?: GameSpine = undefined;

    @property(cc.String)
	node_name?: string = "";

    private _boneNode :cc.Node = undefined;
    private _hasTry: boolean =false;

    private _lasPos = cc.v2(0,0);

    protected onEnable(): void {
        this._hasTry = false;
        this.checkNode();
    }

    protected update(dt: number): void {

        if(!this._boneNode){
            this.checkNode();
        }else{
            if(this._boneNode.active){
                let pos = this._boneNode.parent.convertToWorldSpaceAR(this._boneNode.position);
                let x = Math.floor(pos.x * 100)
                let y = Math.floor(pos.y * 100)
                
                if(x!= this._lasPos.x || y != this._lasPos.y){
                    this._lasPos.x = x;
                    this._lasPos.y = y;
                    let newPos = this.node.convertToNodeSpaceAR(cc.v2(x / 100, y/ 100));
                    // console.log("newpos",newPos.x, newPos.y);
                    this.flowNode.position = cc.v3(newPos.x, newPos.y);
                }
            }else{
                this._hasTry = false;
                this._boneNode = undefined;
            }
        }
    }
    

    private checkNode(){
        if(this.model.source == "" || !this.model.isLoaded || this._hasTry) {
            return ;
        }
        
        let sk: any = this.model;
        let attachUtil = sk.attachUtil;
        // attachUtil.destroyAllAttachedNodes();
        // //生成挂点
        attachUtil.generateAllAttachedNodes();
        // //找到脚的挂点
        let boneNodes = attachUtil.getAttachedNodes(this.node_name);
        this._hasTry = true;
        //
        let boneNode = boneNodes[0];
        if (boneNode) {
            this._boneNode = boneNode;
        }
    }

    public forceCheck(){
        this.reset();
        this.checkNode();
    }

    public reset(){
        this._hasTry = false;
        this._boneNode = undefined;
    }
    
    protected onDisable(): void {
        this._hasTry = false;
        this._boneNode = undefined;
    }
}