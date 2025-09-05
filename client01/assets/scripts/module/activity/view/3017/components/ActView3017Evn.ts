import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { ActView3017Area } from "./ActView3017Area";
import { ActView3017Ball } from "./ActView3017Ball";
import { ActView3017Block2 } from "./ActView3017Block2";
import { ActView3017Block } from "./ActView3017Block";
import { ActView3017Line } from "./ActView3017Line";
import { ActView3017Player } from "./ActView3017Player";
import { ActView3017Block1 } from "./ActView3017Block1";
import { GameSpine } from "../../../../../extension/game/GameSpine";
import { Mathf } from "../../../../../extension/basecore/Mathf";


const { ccclass, property } = cc._decorator;


enum GameStatus {
    STATUS0,
    STATUS1,
    STATUS1_5,
    STATUS2,
    STATUS3,
}

const BLOCK_POS = [[-300, 200], [-100,100], [100, 200]]

@ccclass
export class ActView3017Evn extends BaseComponent {

    @property(cc.Node)
    gold: cc.Node = undefined

    @property(cc.Node)
    winArror: cc.Node = undefined

    @property(ActView3017Area)
    area: ActView3017Area = undefined

    @property(ActView3017Player)
    player: ActView3017Player = undefined

    @property(ActView3017Line)
    line: ActView3017Line = undefined

    @property(ActView3017Ball)
    ball: ActView3017Ball = undefined

    @property(ActView3017Block2)
    keepGold: ActView3017Block2 = undefined

    @property(cc.Node)
    gp_defend: cc.Node = undefined

    @property(cc.Node)
    lb_tips: cc.Node = undefined

    private _blocks : ActView3017Block[] = [];

    private _winDir: cc.Vec3;

    private _status: GameStatus;
    private _cb = undefined;

    private _target: cc.Node;
    private K: number; //百分比比例
    private _goldX1: number;
    private _goldX2: number;

    //private wang: GameSpine;

    private _playerTween : cc.Tween;

    private _debug: boolean = false;

    private _hasOldGame: boolean = false;

    public startGame( config: any, callback: ( result: boolean)=> boolean){

        // console.log("配置", config);
        this.node.getChildByName("gp_scene").active = true;
        this.winArror.active = true;

        this.K = (this.gold.width - 35); //比例转换
        this._goldX1 = this.gold.x - this.gold.width * 0.5;
        this._goldX2 = this.gold.x + this.gold.width * 0.5;

        let startPos = cc.v3( config[1][0] * this.K, config[1][1] * this.K);
        //设置球门
        //this.wang = this.gold.children[0].getComponent(GameSpine);
        //this.wang.play("jingzhi", true);

        //设置区域
        this.area.node.position = startPos;
        this.area.setShape(this.K * config[2] * 0.5, this.gold.height);

        this._blocks.length = 0;
        //加入对象
        this.updateBlock(config[3]);

        //设置守门员
        this.keepGold.init((config[4][0][0] - 0.5) * this.K, (config[4][0][1] - 0.5)* this.K, config[4][1] * this.K);
        this.keepGold.node.position = cc.v3(this.gold.x, this.gold.y - 10, 0);
        this.keepGold.play();
        this._blocks.push(this.keepGold);
        
        //设置风速
        this._winDir = cc.v3(config[5][0] * this.K, config[5][1] * this.K, 0);
        let n_wind = this.winArror.getChildByName("n_wind");
        if(this._winDir.len() <= 0){
            n_wind.active = false;
        }else{
            n_wind.active = true;
            let a = Mathf.angle(cc.v2(0,0), cc.v2(0,1), cc.v2(this._winDir.x, this._winDir.y))
            a = a * 180 / Math.PI;
            n_wind.angle = a - 90;
        }
    
        //设置玩家
        this.player.init(startPos, this.gold.position);
        if(this._playerTween){
            this._playerTween.stop();
            this._playerTween = undefined;
        }
        //设置线

        //更新tips位置
        this.lb_tips.position = startPos.sub(cc.v3(0, 120, 0));
        this.lb_tips.opacity = 255;
        
        //设置球
        this.ball.stop();
        this.ball.init();
        this.ball.wind = cc.v3(this._winDir.x, this._winDir.y, 0);
        this.ball.node.position = startPos;
        this._target = this.ball.node.parent.getChildByName("target");
    
        if(!this._debug){
            this._target.opacity = 0;
        }

        this._status = GameStatus.STATUS0;
        this._cb = callback;

        this._hasOldGame = true;
    }


    public outGame(){
        this.node.getChildByName("gp_scene").active = this._hasOldGame;
        this.winArror.active = this._hasOldGame;
        this.lb_tips.opacity = this._hasOldGame ? 255:0;
    }



    private updateBlock(listData: [[]]){
        
        let index = 0;
        for (let i = 0; i < listData.length; i++) {
            let list = listData[i];
            let posI = BLOCK_POS[i];
            for (let j = 0; j < list.length; j++) {
                let style = list[j];
                
                if(style > 0){
                    let child = this.gp_defend.children[index];
                    if(!child){
                        child = cc.instantiate(this.gp_defend.children[0]);
                        this.gp_defend.addChild(child);
                    }
                    child.position = cc.v3(posI[0] + 50 * j, posI[1])
                    child.getComponent(ActView3017Block1).init(style);
                    index ++ ;
                    this._blocks.push(child.getComponent(ActView3017Block1));
                }
            }
        }


        for (let i = index; i < this.gp_defend.children.length; i++) {
            if(i > 0){
                let n = this.gp_defend.children[i];
                if(n){
                    n.destroy();
                }
            }
        }
    }

    update(dt: number){

        if(this._status == GameStatus.STATUS1){
            this.updateDir();
        }else if(this._status == GameStatus.STATUS2){
            if(this.checkBlock(dt)){
                this._doEnd(false)
            }else{
                this.checkEnd();
            }
        }
    }


    private updateDir(){

        let s = this.ball.node.position;
        let g = cc.v3(this.gold.position.x, this.gold.position.y + this.gold.height, 0);
        let p = this.player.node.position;
        let offset = s.sub(p);

        let mid = s.add(offset);
        let e = cc.v3(g.x + offset.x, g.y - offset.y, g.z);

        this.line.updateLine(s, mid, e, this.ball.targetHeight, this._debug?1:0.7);
        
        this.ball.a = s;
        this.ball.b = mid;
        this.ball.c = e;
        this.ball.d = e.clone();
        this.ball.d.x += offset.x * 0.2;
        if(offset.y < this.gold.height * -0.9){
            this.ball.d.y += 20;
        }else if(offset.y < this.gold.height * -0.2){
            this.ball.d.y -= 20;
        }

        this.ball.targetHeight = this.gold.height - offset.y;
        this.ball.targetPos = e.add(this._winDir);

        if(this._target){
            this._target.position = e;
        }
    }

    private checkBlock(dt: number) : boolean{

        let isBlock = false;
        for (let i = 0; i < this._blocks.length; i++) {
            let b = this._blocks[i];
            isBlock = b.watch(this.ball, dt);
            if(isBlock){
                break
            }
        }
        return isBlock;
    }

    private checkEnd(){

        if(  this.ball.node.y > this.ball.targetPos.y - 10){

            let ballX = this.ball.targetPos.x;
      
            if( Math.abs(ballX - this._goldX1) < 20 || Math.abs(ballX - this._goldX2) < 20){
                //撞框
                this.ball.bounce("ui_shijiebei_gd");
                this._doEnd(false);
            }else if( ballX > this._goldX1 + 20 && ballX < this._goldX2 - 20){
                // console.log("结束");
                if(ballX < - this.gold.width / 6){
                    //this.wang.play("zuo", false)
                }else if(ballX > this.gold.width / 6){
                    //this.wang.play("you", false)
                }else{
                    //this.wang.play("zhong", false)
                }
                this._doEnd(true);
            }else{

                console.log("奇怪的数据", this.ball.node.x, this.ball.targetPos.x, this._goldX1, this.gold.x)
                // console.log("结束2");
                this._doEnd(false);
            }
        }
    }

    private _doEnd(result : boolean){
        if(this._status != GameStatus.STATUS3){
            this._status = GameStatus.STATUS3;
            this._cb(result);
            // this.stop();
        }
    }

    private shoot(){
        this.ball.shoot(1.5);
    }

    private _offset : cc.Vec2;
    private onDraw(event){
        if(this._status == GameStatus.STATUS0){
            this._status = GameStatus.STATUS1;
            this.lb_tips.opacity = 0;
            let touch = event.touch as cc.Touch; 
            var pos = this.player.node.convertTouchToNodeSpaceAR(touch);
            this._offset = pos
            this.line.show();
        }

        if(this._status != GameStatus.STATUS1) return ;

        let touch = event.touch as cc.Touch;
        var pos = this.node.convertTouchToNodeSpaceAR(touch)
        let pos2 = pos.sub(this._offset);

        if(this.area.isIn(pos2)){
            this.player.node.position = cc.v3(pos2);
        }else{
            //计算接相交位置
            if(pos2.y < this.area.node.position.y){
                let pos3 = this.calEllipseLineIntersectPoint(this.area.node.width * 0.5, this.area.node.height, this.area.node.position.x , this.area.node.position.y, pos2);
                this.player.node.position = cc.v3(pos3);
            }else{
                let y = this.area.node.position.y;
                let x = pos2.x;
                if(pos2.x < this.area.node.position.x - this.area.node.width * 0.5){
                    x = this.area.node.position.x - this.area.node.width * 0.5;
                }else if(pos2.x > this.area.node.position.x + this.area.node.width * 0.5){
                    x = this.area.node.position.x + this.area.node.width * 0.5;
                }
                this.player.node.position = cc.v3(x, y);
            }

        }
    }

    private calEllipsePointRelationship(a:number, b:number,x0:number,y0:number):number{
        return x0 * x0 / (a * a) + y0 * y0 / (b * b)-1;
    }

    /**
     * 线段和椭圆的交点。公式法。
     * @param	a
     * @param	b
     * @param	offX
     * @param	offY
     * @param	p
     * @return
     */
    private calEllipseLineIntersectPoint(a:number, b:number, offX:number, offY:number, p: cc.Vec2): cc.Vec2{
        let x1 = p.x - offX;
        let y1 = p.y - offY;
        let r = this.calEllipsePointRelationship(a, b, x1, y1);
        if (r<0){
            return null;
        }
        else if(r==0){
            return cc.v2(x1+offX, y1+offY);
        }
        else{
            if (x1 == 0){
                return cc.v2(0+offX,(y1>0?b:-b)+offY);
            }
            var k:number = y1 / x1;
            var x2:number = a * b / Math.sqrt(b * b + k * k * a * a);
            if (x1*x2<0){
                x2 =-x2;
            }
            return cc.v2(x2 + offX, k * x2 + offY);
        }
        return null;
    }
    
    private onCancel(){
        if(this._status == GameStatus.STATUS1){
            this._status = GameStatus.STATUS1_5;
            this.run();
        }
    }

    private run(){
        let offset = this.ball.node.position.sub(this.player.node.position);
        let moveTime =  offset.len() / 300;
        this.player.playAction("paobu", true);
        this._playerTween = cc.tween(this.player.node).parallel(
            cc.tween(this.player.node).to(moveTime, {position : this.ball.node.position})
            ,cc.tween(this.player.node).delay(moveTime - 0.3).call(()=>{
                this.player.playAction("tiqiu", false);
            })
            ,cc.tween(this.player.node).delay(moveTime - 0.1).call(()=>{
                this.player.playAction("tiqiu", false);
                this.line.hide();
                this.shoot();
                this._status = GameStatus.STATUS2;
            })
        );
        this._playerTween .start();
    }

    public stop(){
        if(this._playerTween){
            this._playerTween.stop();
            this._playerTween = undefined;
        }
        this.ball.stop();
        this.keepGold.stop();
        this._cb = undefined;
    }

    
    onEnable() {
        this.player.node.on(cc.Node.EventType.TOUCH_MOVE, this.onDraw, this);
        this.player.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onCancel, this);
        this.player.node.on(cc.Node.EventType.TOUCH_END, this.onCancel, this);
    }

    onDisable() {
        this.player.node.off(cc.Node.EventType.TOUCH_MOVE, this.onDraw, this);
        this.player.node.off(cc.Node.EventType.TOUCH_END, this.onCancel, this);
        this.player.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onCancel, this);
        if(this._playerTween){
            this._playerTween.stop();
            this._playerTween = undefined;
        }

        this._hasOldGame = false;
    }
}