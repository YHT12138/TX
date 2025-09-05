/*
 * @Author: your name
 * @Date: 2021-03-31 10:59:53
 * @LastEditTime: 2021-07-20 16:27:37
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /client/assets/scripts/extension/view/BasePanel.ts
 */
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import UIAnimationScale from "../../../extension/view/animations/UIAnimationScale";
import { BaseView } from "./BaseView";
import { ViewDarkMask } from "./ViewDarkMask";

@RefClass
export class BasePanel extends BaseView {
	//黑底
	private _masker: ViewDarkMask;
	//使用默认动画
	private _useDefaultAnimation: boolean = true;
	//点击黑底可关闭界面
	private _isClickMaskerToClose: boolean = true;

	public constructor() {
		super();

		this._masker = new ViewDarkMask();
		this._masker.init(this);
		this._masker.addListener(BtnEventType.OnTouchEnd, this.onTouchDarkHandler, this);
	}

	/**
	 * @description: 黑底透明度[0 ~ 1]
	 */
	protected get darkAlpha(): number {
		return this._masker.alpha;
	}
	protected set darkAlpha(value: number) {
		this._masker.alpha = value;
	}

	/**
	 * @description: 是否使用默认ui动画，该参数只有在构造函数内设置才生效
	 */
	protected get useDefaultAnimation(): boolean {
		return this._useDefaultAnimation;
	}
	protected set useDefaultAnimation(value: boolean) {
		this._useDefaultAnimation = value;
	}

	/**
	 * @description: 是否点击黑底可关闭界面
	 */
	protected get isClickMaskerToClose(): boolean {
		return this._isClickMaskerToClose;
	}
	protected set isClickMaskerToClose(value: boolean) {
		this._isClickMaskerToClose = value;
	}

	/**
	 * @description: 黑底动画出现的持续时间
	 */
	public get maskDuration() {
		return this._masker.maskDuration;
	}
	public set maskDuration(value: number) {
		this._masker.maskDuration = value;
	}

	// public initRunData() {
	//     super.initRunData();

	//     if (this._masker != null) {
	//         this._masker.active = this.isFocus && this.root != null && this.root.active;
	//     }
	// }

	protected init(root: cc.Node) {
		if (this.useDefaultAnimation) {
			let uIAnimationScale = root.addComponent(UIAnimationScale);
			uIAnimationScale.toScale = root.scaleX;
		}

		super.init(root, false);
	}

	/**
	 * @description:
	 * @param {ViewDarkMask} target
	 * @param {any} args
	 */
	private onTouchDarkHandler(target: ViewDarkMask, args: any[]) {
		if (this.root == null || this.isLoadError || !this.isClickMaskerToClose || this.isPlayAnimation) return;

		this.close();
	}

	/**
	 * @description: 当前是否属于焦点状态，主要用于处理弹出界面的黑底
	 */
	protected onFocusUpdate() {
		super.onFocusUpdate();

		if (this._masker != null) {
			this._masker.active = this.isFocus && (this.root == null || this.root.activeInHierarchy);
		}
	}

	/**
	 * @description: 播放关闭窗口动画，完成后将会自动执行关闭窗口
	 * @param {*} callback
	 * @param {boolean} isSkip
	 * @param {boolean} isDestroy
	 */
	public playCloseAnimation(callback: (name: string) => void, isSkip: boolean, isDestroy: boolean = false) {
		super.playCloseAnimation(callback, isSkip, isDestroy);
		if (this._masker != null) {
			this._masker.active = false;
		}
	}

	public destroy() {
		if (this._masker != null) {
			this._masker.dispose();
			this._masker = null;
		}

		super.destroy();
	}
}
