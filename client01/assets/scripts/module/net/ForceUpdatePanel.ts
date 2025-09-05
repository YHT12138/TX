/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-07-27 14:24:07
 * @LastEditors: yf
 * @LastEditTime: 2022-07-27 14:30:53
 */
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";


@RefClass
export class ForceUpdateView extends BasePanel {
	private _btn_confirm: CommonButtonComponent;

	constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/net/forceUpdatePanel");
		this.isClickMaskerToClose = false;
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent);

	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	public addEvents() {
		this._btn_confirm.addListener(BtnEventType.OnTouchTap, this._onBtnConfirmTap, this)

	}

	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		this._btn_confirm.removeListener(BtnEventType.OnTouchTap, this._onBtnConfirmTap, this)

	}

	private _onBtnConfirmTap() {
		SDKMgr.Ins.sdk.restart()
	}
}
