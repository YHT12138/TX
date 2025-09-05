import { Mathf } from "../../../../../extension/basecore/Mathf";
import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { GameSpine } from "../../../../../extension/game/GameSpine";
import { EaseType } from "../../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../../extension/view/utils/EaseUtils";


const { ccclass, property } = cc._decorator;


@ccclass
export class ActView3017Ball extends BaseComponent {


    @property(cc.Node)
    ball: cc.Node = undefined

    @property(GameSpine)
    effect: GameSpine = undefined


    private _a: cc.Vec3;
    public get a (): cc.Vec3{
        return this._a;
    }
    public set a( a : cc.Vec3){
        this._a = a;
    }

    private _b: cc.Vec3;
    public get b (): cc.Vec3{
        return this._b;
    }
    public set b( b : cc.Vec3){
        this._b = b;
    }

    private _c: cc.Vec3;
    public get c (): cc.Vec3{
        return this._c;
    }
    public set c( c : cc.Vec3){
        this._c = c;
    }

    private _d: cc.Vec3;
    public get d (): cc.Vec3{
        return this._d;
    }

    
    public set d( d : cc.Vec3){
        this._d = d;
    }
    private _wind: cc.Vec3;
    public get wind (): cc.Vec3{
        return this._wind;
    }
    public set wind( wind : cc.Vec3){
        this._wind = wind;
    }

    private _targetHeight:  number;
    public get targetHeight ():  number{
        return this._targetHeight;
    }
    public set targetHeight( h :  number){
        this._targetHeight = h;
    }

    private _targetPos:  cc.Vec3;
    public get targetPos ():  cc.Vec3{
        return this._targetPos;
    }
    public set targetPos( pos :  cc.Vec3){
        this._targetPos = pos;
    }


    private _tt: number = 0;
    private _speed: number = 0;
    private _tfun;
    private _offset: cc.Vec3;
    private _startY: number;
    private _tween: cc.Tween;

    public init(){
        this.node.scale = 1;
        this.ball.opacity = 255;
        this.effect.source = "";
        if(this._tween){
            this._tween.stop();
        }
        this.node.zIndex = 200;
        this._tween = undefined;
    }

    public shoot(speed : number){
        this._tt = 0;
        this._speed = speed;
        this._tfun = EaseUtils.GetEaseFun(EaseType.OutQuint)
        this.node.position = this.a;
        this._startY = this.a.y;
    }

    public stop(){
        this._tt = 0;
        this._speed = 0;
    }

    update(dt: number){
        if(this._speed > 0){
            if(this._tt < 1){
                this._tt = this._tt + this._speed * dt;
                // console.log("刷新", this._tt, this._speed, dt);
                let pos = Mathf.bezier2(this.a, this.b, this.c,  this._tfun(this._tt));
                pos =pos. add(this.wind.mul(this._tfun(this._tt)))
                this._offset = pos.sub(this.node.position);
                this.node.position = pos;
                this.node.zIndex = 500 - pos.y;
                this.node.scale = (1 - Math.min(pos.y - this._startY, 1000) / 1600);
            }
        }
    }

    isOK(){
        return this.isOK;
    }

    realTime(): number{
        return this._tt;
    }

    offset(): cc.Vec3{
        return this._offset;
    }

    forecast(t: number){
        let nt =  this._tt + t;
        return Mathf.bezier2(this.a, this.b, this.c,  this._tfun(nt));
    }

    bounce(name:  string){
        this._speed = 0;
        this.ball.opacity = 0;
        this.effect.source = `activity/ui/3017/spine/ui/${name}`;
        this.effect.play(name)
    }

    goOnMove(){
        // let t = this.d.sub(this.node.position).len() / this.offset().len();
        // this._tween = cc.tween(this.node).to( 0.4, {position: this.d}).start();
    }

    onEnable() {
        
    }

    onDisable() {
        if(this._tween){
            this._tween.stop();
        }
        this._tween = undefined;
    }
}