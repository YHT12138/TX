/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-04-24 11:13:54
 * @LastEditors: yf
 * @LastEditTime: 2023-04-24 15:31:36
 */

import { AgentMgr } from "../../core/agent/AgentMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameRichText } from "../../extension/game/GameRichText";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";

@RefClass
export class WaitServerOpenPanel extends BasePanel {
	private _lb_content: GameRichText;
	private _btn_retry: CommonButtonComponent;

	private static _lastTapTime = 0
	private _timer: NodeJS.Timer
	private _cd = 5
	public constructor() {
		super();
		this.skinName = `login/prefabs/view/login/waitServerOpenPanel`;
		this.isClickMaskerToClose = false
	}

	public init(root: cc.Node) {
		super.init(root);
		this._lb_content = this.ResBase.getComponent("lb_content", GameRichText);
		this._btn_retry = this.ResBase.getComponent("btn_retry", CommonButtonComponent);
	}

	public initRunData(args?: any): void {
		let serverOpenInfo = AgentMgr.Ins.serverOpenInfo
		let now = new Date(); //UTC

		let offset_GMT = now.getTimezoneOffset(); // 本地时间和格林威治的时间差，单位为分钟，负数
		let timeZoneOffset = (8 * 60 + offset_GMT) * 60;

		let openTimeInLocal = serverOpenInfo.openTime + timeZoneOffset
		let date = new Date(openTimeInLocal * 1000)
		let year = date.getFullYear()
		let month = date.getMonth()
		let day = date.getDate()
		let h = date.getHours()

		this._lb_content.string = `服务器于${year}年${month}月${day}日${h}点开启`
	}

	protected addEvents() {
		this._btn_retry.addListener(BtnEventType.OnTouchTap, this._onBtnRetryTap, this)

		let now = new Date(); //UTC
		let curTime = now.getTime()
		let cd = this._cd
		if (curTime - WaitServerOpenPanel._lastTapTime > cd * 1000) {
			this._btn_retry.label.string = `重试`
		} else {
			cd = 5 - Math.floor((curTime - WaitServerOpenPanel._lastTapTime) / 1000)
			this._btn_retry.label.string = `${cd}秒`
			this._timer = setInterval(() => {
				cd--
				this._btn_retry.label.string = `${cd}秒`
				if (cd <= 0) {
					this._btn_retry.label.string = `重试`
					clearInterval(this._timer)
				}
			}, 1000)
		}
	}

	protected removeEvents() {
		this._btn_retry.removeListener(BtnEventType.OnTouchTap, this._onBtnRetryTap, this)
		this._timer && clearInterval(this._timer)
	}


	private _onBtnRetryTap() {
		let now = new Date(); //UTC
		let curTime = now.getTime()
		if (curTime - WaitServerOpenPanel._lastTapTime > this._cd * 1000) {
			AgentMgr.Ins.getServerList()
			WaitServerOpenPanel._lastTapTime = curTime
			this.close()
		} else {
			PopMgr.Ins.show(`点击频繁， 请稍后重试`)
		}
	}
}
