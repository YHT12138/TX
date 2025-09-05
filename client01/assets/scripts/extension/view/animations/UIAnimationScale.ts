import { EaseUtils } from "../utils/EaseUtils";
import { ViewAnimation } from "./ViewAnimation";

/**
 * @description: UI移动动画
 * @author: Zeros
 */

const { ccclass, property, menu } = cc._decorator
@ccclass
@menu("动画/UIAnimationScale(缩放动画)")
export default class UIAnimationScale extends ViewAnimation {
    @property
    fromScale: number = 0.5;

    @property
    toScale: number = 1;

    //cocos 会奇怪的将改过scale且左右上下对齐的Widget修改它宽高属性，导致改scale后宽高直接发生了改变，因此Widget为上下/左右对齐的不能使用scale动画

    /**
     * @description: 延迟开始动画，主要解决widget的更新居然在start之后的问题
     */
     protected lateStartHandler() {
        this.node.scale = this.fromScale;
        this._tween = cc.tween(this.node);

        if (this.openDelay > 0)
            this._tween.delay(this.openDelay);

        this._tween.to(this.openDuration, { scale: this.toScale }, { easing: EaseUtils.GetEaseFun(this.openEase) });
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

        this.node.scale = this.toScale;
        this._tween = cc.tween(this.node);

        if (this.closeDelay > 0)
            this._tween.delay(this.closeDelay);

        this._tween.to(this.closeDuration, { scale: this.fromScale }, { easing: EaseUtils.GetEaseFun(this.closeEase) });
        this._tween.call(this.onCompleteHandler.bind(this));
        this._tween.start();
    }

    public doneOpenImmediately(callback?: Function) {
        this.stop();
        this.node.scale = this.toScale;
        callback && callback();
    }
}