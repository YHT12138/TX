/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-13 17:53:15
 * @LastEditors: yf
 * @LastEditTime: 2022-12-19 17:41:07
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameButton } from "../../extension/game/GameButton";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GMModule } from "./GMModule";
import { DateUtils } from "../../extension/utils/DateUtils";
import { TimerManager } from "../../core/manager/TimerManager";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";

@RefClass
export class GMView extends BasePanel {
	private btn_close: GameButton;
	private info_lb: cc.Label;

	private _timeSchel: NodeJS.Timer;

	constructor() {
		super();
		this.skinName = "gm/prefabs/gm_view";
		this.useDefaultAnimation = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		this.btn_close = this.ResBase.getComponent("btn_close", GameButton);
		this.info_lb = this.ResBase.getComponent("info_lb", cc.Label);
	}

	//在此处初始化界面数据
	public initRunData() {
		if (!this._timeSchel) {
			this._timeSchel = setInterval(this._updateInfo.bind(this), 1000);
			this._updateInfo();
		}

		//得把东西都还原到初始状态 不然再次打开会混乱
		// this._list.removeAllChildren()
	}

	updateView() {

	}


	//添加监听 在这里添加的监听会在界面隐藏时候移除
	public addEvents() {
		this.btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
	}

	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		this.btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
	}

	private _updateInfo() {
		let serverTime = TimerManager.Ins.getServerTime(false);
		let date = new Date(serverTime * 1000);
		let day = date.getDay();
		this.info_lb.string = `${DateUtils.formatTime(serverTime * 1000, i18n("yyyy年MM月dd日hh:mm:ss"))}    星期${day}    ${TimerManager.Ins.isOddWeek(serverTime) ? i18n("单") : i18n("双")}周\n账号：${AgentMgr.Ins.account}    开服天数：${TimerManager.Ins.getServerOpenDays()}`;
	}

	public onClose() {
		GMModule.Ins.saveCacheData();
		if (this._timeSchel) {
			clearInterval(this._timeSchel);
			this._timeSchel = undefined;
		}
		super.onClose();
	}
}
