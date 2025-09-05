import { EaseUtils } from "../utils/EaseUtils";
import { ViewAnimation } from "./ViewAnimation";

/**
 * @description: UI移动动画
 * @author: Zeros
 */

const { ccclass, property, menu } = cc._decorator
@ccclass
@menu("动画/UIAnimationAlpha(淡入淡出动画)")
export default class UIAnimationAlpha extends ViewAnimation {
    @property
    fromAlpha: number = 0;

    @property
    toAlpha: number = 1;

    private readonly Bit16:number = 0xFF;

    /**
     * @description: 延迟开始动画，主要解决widget的更新居然在start之后的问题
     */
    protected lateStartHandler() {
        this.node.opacity = this.fromAlpha * this.Bit16;
        this._tween = cc.tween(this.node);

        if (this.openDelay > 0)
            this._tween.delay(this.openDelay);

        this._tween.to(this.openDuration, { opacity: this.toAlpha * this.Bit16 }, { easing: EaseUtils.GetEaseFun(this.openEase) });
        this._tween.call(this.onCompleteHandler.bind(this));
        this._tween.start();
    }

    /**
     * @description: 开始播放关闭界面动画
     * @param callback 动画完成的回调函数
     */
    public doClose(callback?: Function) {
        this.stop();
        this._callback = callback;

        if (!this.playCloseAnimation) {
            this.onCompleteHandler();
            return;
        }

        this.node.opacity = this.toAlpha * this.Bit16;
        this._tween = cc.tween(this.node);

        if (this.closeDelay > 0)
            this._tween.delay(this.closeDelay);

        this._tween.to(this.closeDuration, { opacity: this.fromAlpha * this.Bit16 }, { easing: EaseUtils.GetEaseFun(this.closeEase) });
        this._tween.call(this.onCompleteHandler.bind(this));
        this._tween.start();
    }

    public doneOpenImmediately(callback?: Function) {
        this.stop();
        this.node.opacity = this.toAlpha * this.Bit16;
        callback && callback();
    }
}