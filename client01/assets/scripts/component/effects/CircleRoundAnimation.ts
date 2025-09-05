/**
 * @description: 
 * @author: Zeros
 */

const { ccclass, property, menu } = cc._decorator;
 
@ccclass
@menu("UI/CircleRoundAnimation(圆形旋转动画))")
export class CircleRoundAnimation extends cc.Component {
    @property({tooltip:"中心偏移"})
    Offset:cc.Vec2 = new cc.Vec2();

    @property({type:cc.Float, tooltip:"速度"})
    Speed:number = 5;

    @property({type:cc.Float, tooltip:"半径"})
    Radius:number = 20;

    private _rotation:number = 0;
    private _initPosition:cc.Vec2 = new cc.Vec2();

    public onLoad(){
        this._initPosition.x = this.node.position.x;
        this._initPosition.y = this.node.position.y;
    }
    
    public update(dt:number) {
        this._rotation += dt * this.Speed;
        let angle = this._rotation / 180 * Math.PI;
        let dx = Math.cos(angle) * this.Radius + this._initPosition.x;
        let dy = Math.sin(angle) * this.Radius + this._initPosition.y;

        this.node.setPosition(dx, dy);
    }
 }