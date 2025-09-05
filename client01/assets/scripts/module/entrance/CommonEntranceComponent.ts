import { BaseComponent } from "../../extension/components/BaseComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { NoticeMgr } from "../notice/NoticeMgr";
import { EntranceConfigInterface } from "./EntranceConfigInterface";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-10-28 17:22:58
 * @LastEditors: yf
 * @LastEditTime: 2021-10-28 17:30:00
 */

const { ccclass, property } = cc._decorator;

@ccclass
export class CommonEntranceComponent extends BaseComponent {
	@property(GameSprite)
	img_bg: GameSprite = undefined;
	@property(cc.Label)
	tip1_lb: cc.Label = undefined;
	@property(cc.Label)
	name_lb: cc.Label = undefined;
	@property(cc.Label)
	tip2_lb: cc.Label = undefined;
	@property(cc.Node)
	heidi_1: cc.Node = undefined;
	@property(cc.Node)
	heidi_2: cc.Node = undefined;
	@property(cc.Node)
	testNode: cc.Node = undefined;

	private _data: EntranceConfigInterface;
	private leftTime = 0;
	private _nextStageDtPR: string = "";

	private _tipsTimeOut: NodeJS.Timer = undefined

	onEnable() {
		let component = this.node.getComponent(GameButton);
		if (component) {
			component.addListener(BtnEventType.OnTouchTap, this.onClick, this);
		}
	}

	onDisable() {
		if (this._data?.noticeType) {
			NoticeMgr.Ins.removeNoticeListener(this._data.noticeType);
		}

		this._data = undefined;

		this.unschedule(this.updateLbTime);

		let component = this.node.getComponent(GameButton);
		if (component) {
			component.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
		}
		this.stopTips2Time()
	}

	stopTips2Time() {
		if (this._tipsTimeOut) {
			clearInterval(this._tipsTimeOut)
			this._tipsTimeOut = undefined
		}
	}

	setData(data: EntranceConfigInterface) {
		if (this._data?.noticeType) {
			NoticeMgr.Ins.removeNoticeListener(this._data.noticeType);
		}
		this._data = data;
		this.updateWhenDataChange();
	}

	updateWhenDataChange() {
		if (!this._data) return;

		if (this._data.noticeType) {
			NoticeMgr.Ins.addNoticeListener(this._data.noticeType, this.node, { x: 85, y: 80 });
		}

		this.unschedule(this.updateLbTime);

		this.img_bg.source = this._data.bg;
		this.name_lb.string = i18n(this._data.playName);

		let openInfo = this._data.getOpenInfo();
		if (openInfo.isOpen) {
			// 开启了
			//this.tip1_lb.node.color = ColorUtils.hexToCCColor(openInfo.tip1Color);

			this.heidi_2.active = true;
			this.tip2_lb.node.active = true;
			this.tip2_lb.node.color = cc.color(47, 230, 189);
			this.tip2_lb.string = openInfo.tip2;

			this.img_bg.getComponent(GrayEffect).enabled = false;
			this.name_lb.getComponent(GrayEffect).enabled = false;
		} else {
			// 未开启
			this.heidi_2.active = false;
			this.tip2_lb.node.active = false;
			this.tip2_lb.node.color = cc.color(255, 255, 255);
			//this.tip1_lb.node.color = ColorUtils.hexToCCColor(openInfo.tip1Color);

			this.img_bg.getComponent(GrayEffect).enabled = true;
			this.name_lb.getComponent(GrayEffect).enabled = true;
		}

		// 不管开启与否，tip都有文字描述。nextStageDt > 0 表示有倒计时。
		if (openInfo.nextStageDt > 0) {
			this.leftTime = openInfo.nextStageDt;
			this._nextStageDtPR = openInfo.nextStageDtPR;
			this.tip1_lb.string = this._nextStageDtPR + this._getTimeFormat(this.leftTime);
			this.schedule(this.updateLbTime, 1, cc.macro.REPEAT_FOREVER);
		} else {
			this.tip1_lb.string = openInfo.tip1;
		}

		if (openInfo.tips2Dt && openInfo.tips2Dt > 0) {
			this.stopTips2Time()
			let pre = openInfo.tipsPreStr ?? ''
			let time2 = openInfo.tips2Dt
			this.tip2_lb.string = pre + TimerManager.Ins.getFormatBySecond1(openInfo.tips2Dt)

			this._tipsTimeOut = setInterval(() => {
				time2--
				if (time2 <= 0) {
					this.stopTips2Time()
					this.updateWhenDataChange();
				}
				this.tip2_lb.string = pre + TimerManager.Ins.getFormatBySecond1(time2)
			}, 1000)
		}
		else if (openInfo.isOpen && openInfo.tips2DtMax && openInfo.tips2DtType2 != undefined) {
			this.stopTips2Time();
			let pre = openInfo.tipsPreStr ?? '';
			let time2 = openInfo.tips2DtType2;
			if (time2 >= openInfo.tips2DtMax) {
				time2 = openInfo.tips2DtMax;
			}
			else {
				this._tipsTimeOut = setInterval(() => {
					time2++
					if (time2 >= openInfo.tips2DtMax) {
						this.stopTips2Time()
						this.updateWhenDataChange();
					}
					this.tip2_lb.string = pre + TimerManager.Ins.getFormatBySecond1(time2)
				}, 1000)
			}
			this.tip2_lb.string = pre + TimerManager.Ins.getFormatBySecond1(time2);
		}
		else {
			this.tip2_lb.string = openInfo.tip2
		}
		if (openInfo.forceShowTips2) {
			this.heidi_2.active = true;
			this.tip2_lb.node.active = true;
		}

		this.tip1_lb.node.color = cc.color(255,255,255);
		this.testNode.active = this._data.isTest
		// if (this._data.rotat) {

		// 	this.node.rotation = this._data.rotat;
		// }

	}

	updateLbTime() {
		this.leftTime--;
		this.tip1_lb.string = this._nextStageDtPR + this._getTimeFormat(this.leftTime);

		if (this.leftTime < 0) {
			this.updateWhenDataChange();
			this.unschedule(this.updateLbTime);
		}
	}

	/**
	 * 获取格式化时间字符串
	 * @param leftTime
	 * @returns
	 */
	private _getTimeFormat(leftTime: number) {
		let timeStr = "";
		// 大于24小时 -> xx天xx小时
		// 小于等于24小时 -> xx:xx:xx
		if (leftTime > 86400) {
			timeStr = TimerManager.Ins.getFormatBySecond2(leftTime);
		} else {
			timeStr = TimerManager.Ins.getFormatBySecond1(leftTime);
		}
		return timeStr;
	}

	onClick() {
		let openInfo = this._data.getOpenInfo();
		if (openInfo.isOpen || openInfo.isForceOpen) {
			if (this._data.clickFun) {
				this._data.clickFun();
			}
		} else {
			if (openInfo.nextStageDt > 0) {
				let countDownTime = this._getTimeFormat(this.leftTime);
				PopMgr.Ins.show(i18n`${countDownTime}后开启`);
			} else {
				UnlockMgr.Ins.checkPass(this._data.moduleId, true);
			}
		}
	}
}
