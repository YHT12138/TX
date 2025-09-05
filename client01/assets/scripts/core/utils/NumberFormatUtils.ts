import { Mathf } from "../../extension/basecore/Mathf";
import { MathLabel } from "../../extension/game/MathLabel";

export class NumberFormatUtils {
	/**
	 * 通用法则1（适用于资源）
	 */
	public static formatNumStyle1(num: number = 0, prefix: string = ""): string {
		let result: string = num.toString();
		if (num >= 100000) {
			//10万以上再转
			let sig = 4;
			let denominator: number;
			let suffix = "";
			if (num >= 10000 && num < 100000000) {
				denominator = 10000;
				suffix = i18n("万");
			} else if (num >= 100000000 && num < 1000000000000) {
				denominator = 100000000;
				suffix = i18n("亿");
			} else if (num >= 1000000000000 && (num / 10000 < 1000000000000)) {
				denominator = 1000000000000;
				suffix = i18n("兆");
			}
			else if ((num / 10000) >= 1000000000000) {
				denominator = 1000000000000 * 10000;
				suffix = i18n("万兆");
			}
			if (denominator) {
				result = Mathf.limitFloor(num / denominator, sig) + suffix;
				// let s = (num / denominator).toPrecision(sig);
				// result = parseFloat(s.toString().substring(0, s.length - 1)) + suffix;
			}
		}
		return prefix + result;
	}

	/**
	 * @description: 通用数字显示设置到数字组件中
	 * @param {number} num 值
	 * @param {MathLabel} label 组件
	 * @param {string} prefix 前缀
	 */
	public static formatNumStyleToMathValue(num: number, label: MathLabel, prefix: string = "") {
		let result = num;
		let suffix: string = "";
		if (num >= 100000) {
			//10万以上再转
			let sig = 4;
			let denominator: number;
			if (num >= 10000 && num < 100000000) {
				denominator = 10000;
				suffix = i18n("万");
			} else if (num >= 100000000 && num < 1000000000000) {
				denominator = 100000000;
				suffix = i18n("亿");
			} else if (num >= 1000000000000) {
				denominator = 1000000000000;
				suffix = i18n("兆");
			}
			if (denominator) {
				result = Mathf.limitFloor(num / denominator, sig);
			}
		}

		if (label != null) {
			label.prefix = prefix;
			label.suffix = suffix;
			label.value = result;
		}
	}

	/**
	 * 数字转换为中文数字
	 * @param num 
	 * @returns 
	 */
	public static formatToCNNum(num) {
		if (num > 999999999999) {
			console.error('数字单位过大, 暂不支持');
			return
		}
		const cnNumArr = ['', i18n('一'), i18n('二'), i18n('三'), i18n('四'), i18n('五'), i18n('六'), i18n('七'), i18n('八'), i18n('九'), i18n('十')];
		const cnArr = ['', '', i18n('十'), i18n('百'), i18n('千'), i18n('万'), i18n('十'), i18n('百'), i18n('千'), i18n('亿'), i18n('十'), i18n('百'), i18n('千'), i18n('万')];
		let arr = (num + '').split('');
		let str = ''
		for (let i = 0; i < arr.length; i++) {
			str += cnNumArr[arr[i]] + cnArr[arr.length - i]
		}
		return str;
	}

}
