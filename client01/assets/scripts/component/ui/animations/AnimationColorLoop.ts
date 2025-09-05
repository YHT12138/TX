// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { BaseComponent } from "../../../extension/components/BaseComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu("动画/AnimationColorLoop(颜色循环)")
export default class AnimationColorLoop extends BaseComponent {

    @property
    _color_1: cc.Color = cc.Color.WHITE;
    @property({type:cc.color, tooltip:"颜色1"})
    public get color_1():cc.Color {
        return this._color_1;
    }
    public set color_1(value:cc.Color) {
        this._color_1 = value;
        this.play();
    }

    @property
    _color_2: cc.Color = cc.Color.WHITE;
    @property({type:cc.color, tooltip:"颜色2"})
    public get color_2():cc.Color {
        return this._color_2;
    }
    public set color_2(value:cc.Color) {
        this._color_2 = value;
        this.play();
    }

    @property
    _interval: number = 1;
    @property({type:cc.Float, tooltip:"间隔时间"})
    public get interval():number {
        return this._interval;
    }
    public set interval(value:number) {
        this._interval = value;
        this.play();
    }

    private _tween:cc.Tween;

    public onEnable() {
        this.play();
    }
    public onDisable() {
        this.stop();
    }

    private play() {
        this.stop();

        this.node.color = this.color_1;
        this.node.opacity = this.color_1.a;
        this._tween = cc.tween(this.node)
        .to(this.interval, {color : this.color_2, opacity: this._color_2.a})
        .to(this.interval, {color : this.color_1, opacity: this._color_1.a})
        .union()
        .repeatForever()
        .start();
    }

    private stop() {
        if (this._tween != null) {
            this._tween.stop();
            this._tween = null;
        }
    }

    // update (dt) {}
}
