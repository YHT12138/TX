import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { GameSpine } from "../../../../../extension/game/GameSpine";


const { ccclass, property } = cc._decorator;


@ccclass
export class ActView3017Player extends BaseComponent {


    private spine: GameSpine;
    private _isLeft : boolean = false;
    private _ballPos: cc.Vec3;

    init(pos: cc.Vec3, gold: cc.Vec3){

        let c = pos.sub(gold).normalize().mul(60);
        this.node.position = pos.add(c);
        this._ballPos = pos;
        this._isLeft =  this.node.x < this._ballPos.x;
        
        this.node.scaleX = this._isLeft ? 1: -1;
        this.spine.source = "activity/ui/3017/spine/shemen_fqz_01/shemen_fqz_01"
        this.node.zIndex = 500 - this.node.y;
    }


    onLoad(){
        this.spine = this.getComponent(GameSpine)
    }

    update(){
        let x = this.node.position.x
        if(Math.abs(x - this._ballPos.x)>5){
            let _isLeft =  this.node.x < this._ballPos.x;
            if(this._isLeft != _isLeft){
                this._isLeft = _isLeft;
                this.node.scaleX = this._isLeft ? 1: -1;
                this.node.zIndex = 500 - this.node.y;
            }
        }
    }

    playAction(name:string, isLoop:boolean){
        this.spine.play(name, isLoop)
    }

    stop(){
        this.node.stopAllActions();
    }

    onEnable() {
        
    }

    onDisable() {

    }
}