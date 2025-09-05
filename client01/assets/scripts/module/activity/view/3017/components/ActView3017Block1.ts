import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { GameSpine } from "../../../../../extension/game/GameSpine";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { ActView3017Ball } from "./ActView3017Ball";
import { ActView3017Block } from "./ActView3017Block";


const { ccclass, property } = cc._decorator;


const BLOCK_SIZE = cc.size(50,70);

//普通守卫
@ccclass
export class ActView3017Block1 extends ActView3017Block {


    private _rect: cc.Rect;
    private isAction: boolean = false;
    private _OK: boolean = false;
    private spine: GameSpine;

    private action1 : string = ""
    private action2 : string = ""
    private action3 : string = ""
    private _style: number = 0;

    private _k: number;

    private _start: boolean = false;
                    // "jinzhi"
                // "jinzhi2"
                // "tiaoyue1"
                // "tiaoyue2"
                // "xiadun1"
                // "xiadun2"

    onLoad(){
        this._start = false;
        this.spine = this.getComponent(GameSpine)
    }
    start() {
        this._start = true;
        this.updateStyle();
    }

    init(style: number){
        this._OK = false;
        this.isAction = false;
        this._style = style;
        this.updateStyle();
    }

    updateStyle(){
    
        if(this._style <=0 || !this._start) return ;
        
        this.spine.source = ""
        switch(this._style){
            case 1:{
                this._rect = new cc.Rect(this.node.x - BLOCK_SIZE.width * 0.5, 0, BLOCK_SIZE.width, BLOCK_SIZE.height);
                this.spine.source = "activity/ui/3017/spine/shemen_rq02_01/shemen_rq02_01"
                this.action1 = "jingzhi1"
                this.action2 = "jingzhi1"
                this.action3 = "jingzhi2"
                this._k = 0.7
                break;
            }
            case 2:{
                this._rect = new cc.Rect(this.node.x - BLOCK_SIZE.width * 0.5, BLOCK_SIZE.height* 0.5, BLOCK_SIZE.width, BLOCK_SIZE.height);
                this.action1 = "jingzhi1"
                this.action2 = "tiaoyue1"
                this.action3 = "tiaoyue2"
                this.spine.source = "activity/ui/3017/spine/shemen_rq02_01/shemen_rq02_01"
                this._k = 0.7
                break;
            }
            case 3:{
                this._rect = new cc.Rect(this.node.x - BLOCK_SIZE.width * 0.5, 0, BLOCK_SIZE.width, BLOCK_SIZE.height * 0.7);
                this.action1 = "jingzhi"
                this.action2 = "xiadun1"
                this.action3 = "xiadun2"
                this._k = 0.7
                this.spine.source = "activity/ui/3017/spine/shemen_rq01_01/shemen_rq01_01"
                break;
            }
        }
        this.node.parent.zIndex = 500 - (this.node.y) - this._rect.height;
        this.spine.play(this.action1, true);
        this.isAction = false;
        this._OK = false;
    }

    watch( ball: ActView3017Ball): boolean{
        if(this._OK) return ;

        if(this.isAction){
            if(ball.node.y > this.node.y + this._rect.height * this._k){
                // console.log("格挡数据", this._style,  ball.node.x, ball.node.y, ball.targetHeight, this._rect.yMin, this._rect.yMax);
                if(ball.node.x > this._rect.xMin && ball.node.x < this._rect.xMax
                    && ball.targetHeight > this._rect.yMin && ball.targetHeight < this._rect.yMax){
                    ball.bounce("ui_shijiebei_zz");
                    this._OK = true;
                    return true;
                }else{
                    this._OK = true;
                    return false;
                }
            }
        }else{
            if(ball.node.y > this.node.y - 150){
                this.isAction = true;
                this.spine.timeScale = 2.5;
                let fpos = ball.forecast(0.2);


                let t = Math.abs(fpos.x - this.node.x) < 50;
                if(t){
                    this.spine.play(this.action3, false)
                }else{
                    this.spine.play(this.action2, false)
                }

                if(this._style == 2){

                    if(ball.targetHeight < this._rect.yMin){
                        //穿过
                        this.node.parent.zIndex = 500 - this.node.y + this._rect.height;
                        this._k = 0
                    }else{

                    }
                }
            }
        }
    }

}