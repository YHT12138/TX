import { Mathf } from "../../../extension/basecore/Mathf";
import { LogMgr } from "../../../extension/log/LogMgr";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;
@ccclass
export class commonProgressBar extends BaseComponent {
	@property({ type: cc.Label, tooltip:"进度文本，显示为 (当前/最大)" })
	progressLb: cc.Label = undefined;

	@property({ type: cc.ProgressBar })
	progress: cc.ProgressBar = undefined;

	// 播放动画的时间
	@property({ type: cc.Float, tooltip:"动画播放时间，小于等于0时不播放动画"})
	public aniDuration: number = 0.3;


	@property
	protected  _isOverflow:boolean = false;
	@property({type:cc.Boolean, tooltip:"当前值是否能超出上限"})
	public get isOverflow():boolean {
		return this._isOverflow;
	}
	public set isOverflow(value:boolean) {
		this._isOverflow = value;
	}

	@property
	protected  _percentDecimals:number = -1;
	@property({type:cc.Integer, tooltip:"显示为百分比时保留小数点的精度，-1不显示为百分比"})
	public get percentDecimals():number {
		return this._percentDecimals;
	}
	public set percentDecimals(value:number) {
		this._percentDecimals = value;
	}

	// 最大值
	protected _maxValue: number = 0;
	// 当前值
	protected _curValue: number = 0;
	private _tempValue:number = 0;
	private _tween:cc.Tween<commonProgressBar>;

	onLoad() {
		if (!this.progress) {
			throw Error("【commonProgressBar.onLoad】未指定 progress");
		}
		this.progress.progress = 0;
		this._tempValue = 0;
	}

	/**
	 * @description: 专门加一个接口作为初始状态，初始状态不会处理动画
	 * @param {number} cur
	 * @param {number} max
	 */
	public init(cur:number, max:number){
		this.stopTween();
		this._curValue = Math.max(0, cur);
		this._maxValue = Math.max(0, max);
		this._tempValue = 0;
		this.progress.progress = this.getRate(this._curValue);
		this.updateLabel(this._curValue, this._maxValue);
	}

	/**
	 * @description: 最大值
	 */	
	public get maxValue() {
		return this._maxValue;
	}
	public set maxValue(value: number) {
		if (this._maxValue == value)
			return;

		this._maxValue = Math.max(0, value);
		this.playTween();
	}
	

	/**
	 * @description: 当前值
	 */	
	public get curValue() {
		return this._curValue;
	}
	public set curValue(value: number) {
		if (this._curValue == value)
			return;
		
		this._curValue = Math.max(0, value);
		this.playTween();
	}

	/**
	 * @description: 动画用临时变量
	 */	
	public get tempValue():number {
		return this._tempValue;
	}
	private set tempValue(value:number) {
		this._tempValue = value;
		this.progress.progress = this.getRate(value);
		this.updateLabel(value, this._maxValue);
	}

	/**
	 * @description: 播放动画
	 */	
	protected playTween() {
		this.stopTween();
		if (this._maxValue <= 0)
			return;
			
		if (this.aniDuration > 0) {
			this._tween = cc.tween(this);
			this._tween.to(this.aniDuration, { tempValue:this._curValue }, EaseUtils.GetEaseData(EaseType.OutCirc));
			this._tween.start();
		} else {
			this.progress.progress = this.getRate(this._curValue);
		}
	}

	/**
	 * @description: 停止动画
	 */	
	protected stopTween() {
		if (this._tween != null) {
			this._tween.stop();
			this._tween = null;
		}
	}

	/**
	 * @description: 更新进度条文本
	 * @param {number} cur 当前值
	 * @param {number} max 最大值
	 */
	protected updateLabel(cur:number, max:number) {
		if (this.progressLb == null || !this.progressLb.node.active)
			return;
		
		cur = this.isOverflow ? this._curValue : Mathf.clamp(cur, 0, max);
		if (this.percentDecimals >= 0) {
			//显示为百分比
			let rate = Mathf.floor((cur / max) * 100, this.percentDecimals);
			this.progressLb.string = `${rate}%`;
		} else {
			this.progressLb.string = `${Math.floor(cur)}/${max}`;
		}
	}

	/**
	 * @description: 获取当前值的百分比
	 * @param {number} value 当前值
	 * @param {number} max 指最大值，不指定时使用默认最大值
	 * @return {*}
	 */	
	protected getRate(value:number, max?:number):number {
		max = max == null ? this._maxValue : max;
		value = Mathf.clamp(value, 0, max);
		if (this._maxValue == 0) {
			return 0;
		} else {
			return value / this._maxValue;
		}
	}

	public reset() {
		// LogMgr.logWarning(`调用 commonProgressBar 中即将淘汰的接口 reset()`)
		this._maxValue = 0;
		this._curValue = 0;
		this.progress.progress = 0;
	}
}
