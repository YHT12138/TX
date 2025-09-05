import { commonProgressBar } from "./commonProgressBar";

const { ccclass, property } = cc._decorator;
@ccclass
export class UnequalProgressBar extends commonProgressBar {
	@property({tooltip:"分段目标值" })
	_sections:number[] = [];
	@property(cc.Boolean)
	public set sections(values: number[]) {
		this._sections = values;
		if (this._sections != null) {
			this._sections.sort((a, b) => {
				return a - b;
			});
		}

		this.playTween();
	}
	public get sections():number[] {
		return this._sections;
	}

	@property({tooltip:"首段占比，-1表示用均值" })
	_firstSectionRate: number = -1;
	public set firstSectionRate(value: number) {
		if (value <= 0) value = -1;
		if (value >= 1) value = -1;
		if (this._firstSectionRate != value) {
			this._firstSectionRate = value;

			this.playTween();
		}
	}
	public get firstSectionRate(): number {
		return this._firstSectionRate;
	}

	onLoad() {
		super.onLoad();
		//强制更新显示
		this.sections = this.sections;
	}


	/**
	 * @description: 获取当前值的百分比
	 * @param {number} value 当前值
	 * @param {number} m 指最大值，不指定时使用默认最大值
	 * @return {*}
	 */	
	protected getRate(value:number, m?:number):number {
		value = Math.max(0, value);
		if (this._sections == null || this._sections.length <= 0) {
			//数据无效
			return 0;
		}

		if (this._sections.length == 1) {
			//只有一个段
			return super.getRate(value, this._sections[0]);
		}

		let min = 0;
		let max = 0;
		let index = 0;

		for (index = 0; index < this._sections.length; index++) {
			max = this._sections[index];
			if (value <= max)
				break;

			min = max;
		}

		if (min == max)
			return 1;

		if (index < this._sections.length) {
			//找到对应的段，计算起始偏移
			let isFirstPart = index <= 0;
			let firstPartSize = this._firstSectionRate != -1 ? this._firstSectionRate : 1 / this._sections.length;
			let otherPartSize = (1 - firstPartSize) / (this._sections.length - 1);
			let partSize = isFirstPart ? firstPartSize : otherPartSize;
			//计算当前段的百分比
			let partMax = max - min;
			let partDiff = value - min;
			let partRate = partDiff / partMax * partSize;

			let offsetRate = isFirstPart ? 0 : (firstPartSize + (index - 1) * partSize);
			return offsetRate + partRate;
		}

		return 1;
	}
}
