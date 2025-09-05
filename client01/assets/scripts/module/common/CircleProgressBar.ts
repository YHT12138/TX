import { BaseComponent } from "../../extension/components/BaseComponent";
import { Mathf } from "../../extension/basecore/Mathf";

const ClockwiseTurn = cc.Enum({
	// 顺时针
	Clockwise: 0,
	// 逆时针
	Counterclockwise: 1,
});

export interface CircleProgressBarData {
	maxValue: number;
	curValue?: number; //  默认零
}

/** 进度条的参数
 * 实现思路其实就是再进度条图片的父级加一层遮罩，
 * 遮罩层设置为 type=GRAPHICS_STENCIL，
 * 利用 Graphics 将遮罩裁剪成扇形，通过控制扇形面积来显示进度 */
const { ccclass, property } = cc._decorator;
@ccclass
export class CircleProgressBar extends BaseComponent {
	@property(cc.Mask)
	mask: cc.Mask = undefined;

	@property(cc.Label)
	progressLb: cc.Label = undefined;

	@property({ type: cc.Float, tooltip: "开始角度", slide: true, min: 0, max: 360 })
	startAngle: number = 0;

	@property({ type: cc.Float, tooltip: "结束角度", slide: true, min: 0, max: 360 })
	endAngle: number = 0;

	@property({ type: cc.Float, tooltip: "圆半径", min: 0 })
	radius: number = 0;

	@property({ type: ClockwiseTurn, tooltip: "顺/逆时针" })
	clockwiseTurn: number = ClockwiseTurn.Clockwise;

	// 数据脏标记
	private _dirty: boolean;

	private _data: CircleProgressBarData;
	public get data(): CircleProgressBarData {
		return this._data;
	}
	public set data(data: CircleProgressBarData) {
		this._data = data;
		this._dirty = true;
	}

	// 当前值脏标志
	private _valueDirty: boolean;

	// 进度文字显示样式外部设置
	private _lbFun: (curValue: number, maxValue: number) => string;

	/** 进度条变量 */
	// 开始位置
	private _startPoint = new cc.Vec2(0, 0);
	// 扇形结束的点
	private _endPoint = new cc.Vec2(0, 0);
	// 当前进度值
	private _curValue: number = 0;
	// 最大进度值
	private _maxValue: number = 0;
	// 圆半径
	// private _radius: number = 0;

	start() {
		// this._radius = this.mask.node.width / 2;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this._maxValue = this._data.maxValue;
			this._curValue = this._data.curValue;
			this._valueDirty = true;
		}

		if (this._valueDirty) {
			this._valueDirty = false;
			this._draw();
			this._updateProgressLb();
		}
	}

	/**
	 * 绘制扇形
	 */
	private _draw() {
		let curRatio = this.getRate(this._curValue);
		let endAngleTmp = 0;

		if (this.clockwiseTurn == ClockwiseTurn.Clockwise) {
			let allAngle = 0;

			if (this.startAngle > this.endAngle) {
				allAngle = this.startAngle - this.endAngle;
				endAngleTmp = this.startAngle - allAngle * curRatio;
			} else {
				allAngle = 360 - (this.endAngle - this.startAngle);
				endAngleTmp = this.endAngle - allAngle * curRatio;
				endAngleTmp = endAngleTmp < 0 ? 360 + endAngleTmp : endAngleTmp;
			}
		} else {
			let allAngle = 0;

			if (this.startAngle > this.endAngle) {
				allAngle = 360 - (this.startAngle - this.endAngle);
				endAngleTmp = this.startAngle + allAngle * curRatio;
				endAngleTmp = endAngleTmp > 360 ? endAngleTmp - 360 : endAngleTmp;
			} else {
				allAngle = this.endAngle - this.startAngle;
				endAngleTmp = this.startAngle + allAngle * curRatio;
			}
		}

		let point1 = cc.v2(Math.cos(this.startAngle) * this.radius, Math.sin(this.startAngle) * this.radius);

		// let curAngle = curRatio * this.endAngle;
		// let startRadians = 180; //起始角度
		// let endRadian = startRadians + curAngle; //结束角度
		// let point1 = new cc.Vec2(Math.cos(startRadians) * this._radius + this._startPoint.x, Math.sin(startRadians) * this._radius + this._startPoint.y);

		// let point2 = new cc.Vec2(Math.cos(endRadian) * r + start.x, Math.sin(endRadian) * r + start.y);
		// let graphics = mask.graphics;
		// graphics.clear();
		// graphics.moveTo(this._startPoint.x, this._startPoint.y);
		// graphics.lineTo(point1.x, point1.y);
		// graphics.arc(this._startPoint.x, this._startPoint.y, this._radius, (Math.PI / 180) * startRadians, (Math.PI / 180) * endRadian, true);
		// graphics.lineTo(this._startPoint.x, this._startPoint.y);
		// graphics.fill();

		// this.mask是遮罩组件，遮罩类型须是矩形或椭圆，不能是纹理，其它属性随意，会被下面函数改写。
		(<any>this.mask)._updateGraphics = () => {
			let graphics = (<any>this.mask)._graphics;
			graphics.clear();
			graphics.moveTo(0, 0);
			graphics.lineTo(point1.x, point1.y);
			graphics.arc(0, 0, this.radius, (Math.PI / 180) * this.startAngle, (Math.PI / 180) * endAngleTmp, true);
			graphics.lineTo(0, 0);
			graphics.fill();
		};
		(<any>this.mask)._updateGraphics();
	}

	/**
	 * 更新进度文字显示
	 */
	private _updateProgressLb() {
		if (null == this.progressLb) {
			return;
		}
		this.progressLb.string = this._lbFun ? this._lbFun(this._curValue, this._maxValue) : `${this._curValue}/${this._maxValue}`;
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

	public set curValue(curValue: number) {
		this._curValue = curValue;
		this._valueDirty = true;
	}

	public set lbFun(fun: (curValue: number, maxValue: number) => string) {
		this._lbFun = fun;
	}
}
