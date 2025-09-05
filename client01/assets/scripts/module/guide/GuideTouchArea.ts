/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2020-04-20 11:06:53
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-06 10:13:24
 */

import { Vector2 } from "../common/baselo/Vector2";


export interface IGuideTouchArea{
    inner(): number;
    touchIn(pos: cc.Vec2) : boolean;
    transform(pos: cc.Node, offset?:Vector2): void;
    toString(): string;
    getCenter(): cc.Vec2;
    orginPos(): cc.Vec2;
    debug(render: cc.Graphics): void;
    valid:boolean;
}


export class GuideTouchAreaCircle implements IGuideTouchArea {
    public pos: cc.Vec2;
    private _orignPos: cc.Vec2;
    public radius: number;
    private _inner: number; //内圈
    private _valid: boolean = true;

    constructor(p: cc.Vec2, r: number = 50, inner: number = 0){
        this.pos = p;
        this._orignPos = p.clone();
        this.radius = r;
        this._inner = inner;
    }
    public touchIn(pos: cc.Vec2){
        if((pos.x - this.pos.x)*(pos.x - this.pos.x) + (pos.y - this.pos.y)*(pos.y - this.pos.y) <= this.radius * this.radius){
            return true;
        }else{
            return false;
        }
    }

    public inner(): number{
        return this._inner;
    }

    public transform(node: cc.Node, offset?:Vector2){
        let pos = node.convertToWorldSpaceAR(cc.v2(this.pos.x, this.pos.y));
        if (offset != null) {
            this.pos = cc.v2(pos.x + offset.x, pos.y + offset.y);
        } else {
            this.pos = pos;
        }
    }

    public toString(): string{
        return `x:${this.pos.x},y:${this.pos.y},radius:${this.radius}`
    }

    public getCenter(): cc.Vec2{
        return this.pos;
    }

    public debug(render: cc.Graphics){
        render.clear();
        render.circle(this.pos.x, this.pos.y, this.radius);//圆形渲染有问题
        // render.rect(this.pos.x - this.radius, this.pos.y - this.radius, this.radius  * 2, this.radius* 2);
        render.stroke();
    }
    
    public orginPos(): cc.Vec2 {
        return this._orignPos;
    }

    public get valid(): boolean{
        return this._valid;
    }

    public set valid(v: boolean){
        this._valid = v;
    }
}

export class GuideTouchAreaRect implements IGuideTouchArea {
    public rect: cc.Rect;
    private _orignPos: cc.Vec2;
    public raduis : number = 0;
    private _inner: number; //内圈
    private _valid: boolean = true;

    constructor(p: cc.Vec2, width: number, height: number, inner: number = 0){
        this.rect = new cc.Rect(p.x - width * 0.5, p.y - height* 0.5, width, height);
        this._orignPos = p.clone();
        this._inner = inner;
    }

    public inner(): number{
        return this._inner;
    }

    public touchIn(pos: cc.Vec2){
        return this.rect.contains(pos);
    }
    
    public transform(node: cc.Node, offset?:Vector2){
        let p = node.convertToWorldSpaceAR(cc.v2(this.rect.x, this.rect.y));
        if (offset != null) {
            this.rect = new cc.Rect(p.x + offset.x, p.y + offset.y, this.rect.width, this.rect.height);
        } else {
            this.rect = new cc.Rect(p.x, p.y, this.rect.width, this.rect.height);
        }
        
    }

    public toString(): string{
        return `x:${this.rect.center.x},y:${this.rect.center.y},width:${this.rect.width},height:${this.rect.height}`;
    }

    public getCenter(): cc.Vec2{
        return this.rect.center;
    }

    public debug(render: cc.Graphics){
        render.clear()
        render.rect(this.rect.x, this.rect.y, this.rect.width, this.rect.height);
        // render.close(); // 组成一个封闭的路径
        render.stroke();
    }

    public orginPos(): cc.Vec2 {
        return this._orignPos;
    }

    public get valid(): boolean{
        return this._valid;
    }

    public set valid(v: boolean){
        this._valid = v;
    }
}
