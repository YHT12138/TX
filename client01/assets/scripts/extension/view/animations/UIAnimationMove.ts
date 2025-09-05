import { EaseUtils } from "../utils/EaseUtils";
import { ViewAnimation } from "./ViewAnimation";

/**
 * @description: UI移动动画
 * @author: Zeros
 */

const { ccclass, property, menu } = cc._decorator
@ccclass
@menu("动画/UIAnimationMove(位移动画)")
export default class UIAnimationMove extends ViewAnimation {
    @property(cc.Vec3)
    fromOffset: cc.Vec3 = new cc.Vec3(0, 0, 0);

    @property(cc.Vec3)
    toOffset: cc.Vec3 = new cc.Vec3(0, 0, 0);

    private _fromPosition!: cc.Vec3;
    private _toPosition!: cc.Vec3;

    public start() {
        super.start();
    }

    public setArgs() {
        this._fromPosition = this.node.position.add(this.fromOffset);
        this._toPosition = this.node.position.add(this.toOffset);
    }

    /**
     * @description: 延迟开始动画，主要解决widget的更新居然在start之后的问题
     */
    protected lateStartHandler() {
        this.node.position = this._fromPosition;
        this._tween = cc.tween<cc.Node>(this.node);

        if (this.openDelay > 0)
            this._tween.delay(this.openDelay);

        this._tween.to(this.openDuration, { position: this._toPosition }, { easing: EaseUtils.GetEaseFun(this.openEase) });
        this._tween.call(this.onCompleteHandler.bind(this));
        this._tween.start();
    }

    /**
     * @description: 开始播放关闭界面动画
     * @param callback 动画完成的回调函数
     */
    public doClose(callback: Function) {
        this.stop();
        this._callback = callback;

        if (!this.playCloseAnimation) {
            this.onCompleteHandler();
            return;
        }

        this.node.position = this._toPosition;
        this._tween = cc.tween<cc.Node>(this.node);

        if (this.closeDelay > 0)
            this._tween.delay(this.closeDelay);

        this._tween.to(this.closeDuration, { position: this._fromPosition }, { easing: EaseUtils.GetEaseFun(this.closeEase) });
        this._tween.call(this.onCompleteHandler.bind(this));
        this._tween.start();
    }

    public doneOpenImmediately(callback?: Function) {
        this.stop();
        this.node.position = this._toPosition;
        callback && callback();
    }
}