import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { GameSpine } from "../../../../../extension/game/GameSpine";
import { ActView3017Ball } from "./ActView3017Ball";
import { ActView3017Block } from "./ActView3017Block";


const { ccclass, property } = cc._decorator;

const BLOCK_SIZE = cc.size(50,100);


@ccclass
export class ActView3017Block2 extends ActView3017Block {

    private x1: number;
    private x2: number;
    private speed: number;

    private dirV :cc.Vec3  = undefined;

    private _rect: cc.Rect;
    private isAction: boolean = false;
    private _tween : cc.Tween;
    private _OK: boolean = false;

    private spine: GameSpine;

    init(moveX1: number, moveX2: number, speed: number){
        this.x1 = moveX1;
        this.x2 = moveX2;
        this.speed = speed;
        this._rect = new cc.Rect(0, 0, BLOCK_SIZE.width, BLOCK_SIZE.height);
        this.spine.source = "activity/ui/3017/spine/shemen_smy_01/shemen_smy_01"
        this.spine.play("yidong", true);
        this.isAction = false;
        this.node.zIndex = 500 - 335;
        this._OK = false;
    }

    onLoad(){
        this.spine = this.getComponent(GameSpine)
    }

    play(){
        this.dirV = cc.v3(this.speed, 0)
    }

    stop(){
        this.dirV =  undefined;
    }

    update(dt: number){
        if(this.dirV){
            let v = this.dirV.mul(dt);
            let pos = this.node.position.add(v);
            this.node.position = pos

            if((pos.x < this.x1 && this.dirV.x < 0) || (pos.x > this.x2 && this.dirV.x > 0)){
                this.dirV.x *= - 1;
            }
        }
    }


    watch( ball: ActView3017Ball , dt: number ): boolean{
        if(this._OK) return ;

        if(this.isAction){
            // console.log("金秋税局", ball.node.x, ball.node.y, this.node.x, this.node.y, ball.targetHeight);
            if(ball.node.y > ball.targetPos.y - 20){

                if(ball.targetPos.x >= this.node.x + this._rect.xMin && ball.targetPos.x <= this._rect.xMax + this.node.x
                    && ball.targetHeight >= this._rect.yMin && ball.targetHeight <= this._rect.yMax){
                    ball.bounce("ui_shijiebei_gd");

                    this._OK = true;
                    return true;
                }else{
                    ball.goOnMove();
                    this._OK = true;
                    return false;
                }
            }
        }else{
            if(ball.node.y > this.node.y - 50){
                this.isAction = true;
                this.dirV = undefined;
                //预测球路
                let x = ball.targetPos.x - this.node.x;
                if(x < - 75){
                    x = -75
                }

                if(x > 75){
                    x = 75
                }

                // console.log("xxx", x, x > 0 ? "pujiu1" : "pujiu2");
                this.spine.play(x > 0 ? "pujiu1" : "pujiu2", false);

                if(this._tween){
                    this._tween.stop();
                }
                this._tween = cc.tween(this.node).delay(0.1).by(0.3, {position: cc.v3(x,0,0)})
                this._tween.start();
                console.log("移动了啊", x);
            }
        }
    }

    onDisable(){
        if(this._tween){
            this._tween.stop();
        }
        this._tween = undefined
    }
}