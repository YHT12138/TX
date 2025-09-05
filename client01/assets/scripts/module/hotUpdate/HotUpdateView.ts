/*
 * @Author: yg
 * @Date: 2022/01/07
 * @Description: 热更新界面
 */

import { AgentConfig } from "../../AgentConfig";
import { HotUpdateEventType } from "../../core/manager/HotUpdateMgr/HotUpdateEventType";
import { HotUpdateMgr } from "../../core/manager/HotUpdateMgr/HotUpdateMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { UIEventType } from "../../extension/view/types/UIEventType";

@RefClass
export class HotUpdateView extends BaseView {
	private _updateGroup: cc.Node;
	private _updateProgressBar: cc.ProgressBar;
	private _percentText: cc.Label;
	private _sizeText: cc.Label;
	private _updateInfo: cc.Label;
	private _cur_version_lb: cc.Label;
	private _retryBtn: cc.Node;

	public constructor() {
		super();
		this.skinName = "login/prefabs/view/hotUpdate/hotUpdateView";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._updateGroup = this.ResBase.getNode("updateGroup");
		this._updateProgressBar = this.ResBase.getComponent("updateProgressBar", cc.ProgressBar);
		this._percentText = this.ResBase.getComponent("percentText", cc.Label);
		this._sizeText = this.ResBase.getComponent("sizeText", cc.Label);
		this._updateInfo = this.ResBase.getComponent("updateInfo", cc.Label);
		this._cur_version_lb = this.ResBase.getComponent("cur_version_lb", cc.Label);
		this._retryBtn = this.ResBase.getNode("retryBtn");
	}

	public initRunData(args?: any): void {
		super.initRunData();
		this._updateGroup.active = false;
		this._updateInfo.string = i18n("检查更新中. . .");
		// this._cur_version_lb.string = `当前版本：${AgentConfig.Ins.agent.version}.${HotUpdateMgr.Ins.curJsVer}`;

		this._cur_version_lb.string = `${AgentConfig.Ins.packageVer}_${AgentConfig.Ins.resourceVer}`;

		this._percentText.string = "0%";
		this._sizeText.string = "---";

		this._updateGroup.active = true;
		HotUpdateMgr.Ins.startUpdate(AgentConfig.Ins.resourceVer);
	}

	protected addEvents(): void {
		super.addEvents();
		// UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationHandler, this);
		HotUpdateMgr.Ins.addListener(HotUpdateEventType.HotUpdateFail, this._onHotUpdateFailHandler, this);
		HotUpdateMgr.Ins.addListener(HotUpdateEventType.HotUpdateSuccess, this._onHotUpdateSuccessHandler, this);
		HotUpdateMgr.Ins.addListener(HotUpdateEventType.UpdateProgression, this._onUpdateProgressionHandler, this);

		this._retryBtn.on(cc.Node.EventType.TOUCH_END, this._onRetryBtnTouchEndHandler, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		// UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationHandler, this);
		HotUpdateMgr.Ins.removeListener(HotUpdateEventType.HotUpdateFail, this._onHotUpdateFailHandler, this);
		HotUpdateMgr.Ins.removeListener(HotUpdateEventType.HotUpdateSuccess, this._onHotUpdateSuccessHandler, this);
		HotUpdateMgr.Ins.removeListener(HotUpdateEventType.UpdateProgression, this._onUpdateProgressionHandler, this);

		this._retryBtn.off(cc.Node.EventType.TOUCH_END, this._onRetryBtnTouchEndHandler, this);
	}

	// /**界面打开完毕 */
	// private _onViewOpenAnimationHandler() {
	// 	this._updateGroup.active = true;
	// 	HotUpdateMgr.Ins.startUpdate(AgentConfig.Ins.JSVer);
	// }

	/**更新失败回调 */
	private _onHotUpdateFailHandler(target: HotUpdateMgr, args: any) {
		let tipMsg: string = args[0];
		this._updateInfo.string = tipMsg;
	}

	/**更新成功回调 */
	private _onHotUpdateSuccessHandler(target: HotUpdateMgr, args: any) {
		let tipMsg: string = args[0];
		this._updateInfo.string = tipMsg;

		this._percentText.string = `100%`;
		this._updateProgressBar.progress = 1;
	}

	/**热更进度更新 */
	private _onUpdateProgressionHandler(target: HotUpdateMgr, args: any) {
		let percent = args[0];
		let fileSizePercent = args[1];
		console.log("percent------", percent);
		if (Number.isNaN(percent)) {
			console.log("零了", percent);
			this._percentText.string = "0%";
			this._sizeText.string = "";
			this._updateProgressBar.progress = 0;
			return;
		}
		// 取两位小数
		let percentum = percent * 100;
		this._percentText.string = percentum >= 100 ? "100%" : `${Math.floor(percentum * 100) / 100}%`;
		this._sizeText.string = `${fileSizePercent}`;
		this._updateProgressBar.progress = percent;
		this._updateInfo.string = i18n("正在更新中...");
		console.log("更新进度条", this._updateProgressBar.progress, this._percentText.string);
	}

	private _onRetryBtnTouchEndHandler() {
		HotUpdateMgr.Ins._retry();
	}

	public updateView(arg?: { closeCb: Function }): void {
		super.updateView(arg);
	}
}
