import { Mathf } from "../../../extension/basecore/Mathf";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { Listener } from "../../../extension/eventListener/Listener";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { NodeUtils } from "../../../extension/utils/NodeUtils";
import UIAnimationAlpha from "../../../extension/view/animations/UIAnimationAlpha";
import { View } from "../../../extension/view/compoment/View";
import { EaseType } from "../../../extension/view/types/EaseType";
import { resource } from "../../../extension/resources/ResourceManager";

/**
 * @description: 
 * @author: Zeros
 */
export class ViewDarkMask extends Listener<BtnEventType, ViewDarkMask> {

    private _view: View;
    private _root: cc.Node;
    private _sprite: cc.Sprite;
    private _widget: cc.Widget;
    private _active: boolean;
    private _animation: UIAnimationAlpha;
    private _alpha: number = 0.75;

    private _cacheTexture2D: cc.Texture2D;

    constructor(alpha?:number) {
        super();

        if (alpha != null) {
            this._alpha = Mathf.clamp(alpha, 0, 1);
        }
    }

    public init(view: View) {
        this._view = view;

        this._root = new cc.Node("dark");
        this._animation = this._root.addComponent(UIAnimationAlpha);
        this._animation.openEase = EaseType.Linear;
        this._animation.closeEase = EaseType.Linear;
        this._widget = NodeUtils.addWidget(this._root, 0, 0, 0, 0);
        this._widget.top = -200;
        this._widget.bottom = -100;

        this._root.addComponent(cc.BlockInputEvents);
    }

    private updateGraphics(alpha: number) {
        if (this._root == null)
            return;

        if (this._sprite == null) {
            if (!this._cacheTexture2D) {
                this._cacheTexture2D = ColorUtils.generateTexture(1, 1, cc.color(0, 0, 0, Mathf.clamp(alpha, 0, 1) * 0xFF));
                resource.ResourceManager.sInstance.cacheAsset(this._cacheTexture2D);
            }

            this._sprite = this._root.addComponent(cc.Sprite);
            this._sprite.spriteFrame = new cc.SpriteFrame(this._cacheTexture2D);
        } else if (this._alpha != alpha) {
            if (this._sprite.spriteFrame != null) {
                this._sprite.spriteFrame.destroy();
                this._sprite.spriteFrame = null;
            }

            if (this._cacheTexture2D) {
                resource.ResourceManager.sInstance.uncacheAsset(this._cacheTexture2D);
                this._cacheTexture2D = undefined
            }

            this._cacheTexture2D = ColorUtils.generateTexture(1, 1, cc.color(0, 0, 0, Mathf.clamp(alpha, 0, 1) * 0xFF));
            resource.ResourceManager.sInstance.cacheAsset(this._cacheTexture2D);

            this._sprite.spriteFrame = new cc.SpriteFrame(this._cacheTexture2D);
            // 切换spriteFrame会改变节点大小，这里要再对齐下
            this._widget.updateAlignment();
        }
    }

    public get active() {
        return this._active;
    }
    public set active(value: boolean) {
        if (this._active == value) {
            if (value && this._root && !this._root.parent) {
                // 异常情况，会导致黑底出不来
                // 导致出现的原因是uiMgr在关闭某一layer所有界面时会标识 _isAllViewClosing 为true，跳过了更新了界面焦点，不确定当时是为了处理什么情况
                // 改动uiMgr可能影响较大，这里先粗暴处理下组件逻辑吧
                this._root.off(cc.Node.EventType.TOUCH_START, this.onTouchHandler, this);
                this._root.off(cc.Node.EventType.TOUCH_END, this.touchEndHandler, this);
                this._root.off(cc.Node.EventType.TOUCH_CANCEL, this.cancelHandler, this);
                this.logWarning('黑底出现异常情况，执行特殊逻辑');
            } else {
                return;
            }
        }

        this._active = value;
        if (this._active) {
            this.onEnable();
        } else {
            this.onDisable();
        }
    }

    public get alpha() {
        return Math.floor(this._root.opacity / 0xFF);
    }
    public set alpha(value: number) {
        this.updateGraphics(value);
        this._animation.toAlpha = Mathf.clamp(value, 0, 1);
        this._alpha = value;
    }

    /**
     * @description: 黑底动画出现的持续时间
     */
    public get maskDuration() {
        if (this._animation != null) {
            return this._animation.openDuration;
        }
        return 0;
    }
    public set maskDuration(value: number) {
        if (this._animation != null) {
            this._animation.openDuration = value;
            this._animation.closeDuration = value;
        }
    }



    protected onEnable() {
        if (this._root == null)
            return;

        this._root.removeFromParent();
        if (this._view != null && this._view.parent != null) {
            if (this._view.root == null) {
                //还没有初始化
                this._view.parent.addChild(this._root);
            } else {
                let index = Math.max(0, this._view.parent.children.indexOf(this._view.root));
                this._view.parent.insertChild(this._root, index);
            }
        }

        this._widget.updateAlignment();
        this.updateGraphics(this._alpha);

        this._root.on(cc.Node.EventType.TOUCH_START, this.onTouchHandler, this);
        this._root.on(cc.Node.EventType.TOUCH_END, this.touchEndHandler, this);
        this._root.on(cc.Node.EventType.TOUCH_CANCEL, this.cancelHandler, this);
        this._animation.doOpen(this.openAnimationHandler.bind(this));
    }



    protected onDisable() {
        if (this._root == null)
            return;

        this._root.off(cc.Node.EventType.TOUCH_START, this.onTouchHandler, this);
        this._root.off(cc.Node.EventType.TOUCH_END, this.touchEndHandler, this);
        this._root.off(cc.Node.EventType.TOUCH_CANCEL, this.cancelHandler, this);
        this._animation.doClose(this.closeAnimationHandler.bind(this));
    }

    private openAnimationHandler() {
        this.dispatchEvent(BtnEventType.DarkViewShowDone);
    }

    private closeAnimationHandler() {
        if (this._root != null)
            this._root.removeFromParent();

        this.dispatchEvent(BtnEventType.DarkViewHideDone);
    }

    private cancelHandler(event: cc.Event.EventTouch) {
        this.dispatchEvent(BtnEventType.OnTouchReleaseOutSide, event);
    }

    private onTouchHandler(event: cc.Event.EventTouch) {
        this.dispatchEvent(BtnEventType.OnTouchStart, event);
    }

    private touchEndHandler(event: cc.Event.EventTouch) {
        this.dispatchEvent(BtnEventType.OnTouchEnd, event);
    }

    public dispose() {
        if (this._cacheTexture2D) {
            resource.ResourceManager.sInstance.uncacheAsset(this._cacheTexture2D);
            this._cacheTexture2D = undefined
        }
        if (this._root != null) {
            this._root.destroy();
            this._root = null;
        }

        this._sprite = null;
        this._widget = null;
        this._view = null;
        this._animation = null;
        this.clearListeners();
    }
}