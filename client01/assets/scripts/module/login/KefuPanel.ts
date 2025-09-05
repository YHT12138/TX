/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-07-18 10:39:22
 * @LastEditors: yf
 * @LastEditTime: 2023-06-07 17:48:29
 */
import { PerformType } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";

@RefClass
export class KefuPanel extends BasePanel {
	private _lb_name0: cc.Label;
	private _lb_info0: cc.Label;
	private _lb_name1: cc.Label;
	private _lb_info1: cc.Label;
	private _btn_copy: CommonButtonComponent;
	private _btn_copy2: CommonButtonComponent;
	private _btn_connect: CommonButtonComponent;
	private _img_kefu: GameSprite;
	private _gp_main: cc.Node;
	public constructor() {
		super();
		this.skinName = `player/prefabs/KefuPanel`;
	}

	public init(root: cc.Node) {
		super.init(root);

		this._lb_name0 = this.ResBase.getComponent("lb_name0", cc.Label);
		this._lb_info0 = this.ResBase.getComponent("lb_info0", cc.Label);
		this._lb_name1 = this.ResBase.getComponent("lb_name1", cc.Label);
		this._lb_info1 = this.ResBase.getComponent("lb_info1", cc.Label);
		this._btn_copy = this.ResBase.getComponent("btn_copy", CommonButtonComponent);
		this._btn_copy2 = this.ResBase.getComponent("btn_copy2", CommonButtonComponent);
		this._btn_connect = this.ResBase.getComponent("btn_connect", CommonButtonComponent);

		this._img_kefu = this.ResBase.getComponent("img_kefu", GameSprite);
		this._gp_main = this.ResBase.getNode("gp_main");
	}

	public initRunData(args?: any): void {
		super.initRunData();
		if (SDKMgr.Ins.getPerformConfig(PerformType.kefuImgCover, "") != "") {
			this._gp_main.active = false
			this._img_kefu.source = "player/kefu/" + SDKMgr.Ins.getPerformConfig(PerformType.kefuImgCover, "")
		} else {
			this._gp_main.active = true
			this._img_kefu.source = ""
			let info0 = (SDKMgr.Ins.getPerformConfig(PerformType.KefuInfo0, "")).split(",")
			this._lb_name0.string = info0[0] || ""
			this._lb_info0.string = info0[1] || ""
			this._btn_copy.label.string = i18n`复制${info0[0]}`

			let KefuInfo1 = SDKMgr.Ins.getPerformConfig(PerformType.KefuInfo1, "")
			if (KefuInfo1) {
				this._lb_name1.node.parent.active = true
				let info1 = KefuInfo1.split(",")
				this._lb_name1.string = info1[0] || ""
				this._lb_info1.string = info1[1] || ""
				this._btn_copy2.node.active = true
				this._btn_copy2.label.string = i18n`复制${info1[0]}`
			} else {
				this._lb_name1.node.parent.active = false
				this._btn_copy2.node.active = false
			}
		}
		let ConnectService = SDKMgr.Ins.getPerformConfig(PerformType.ConnectService, 0)
		this._btn_connect.node.active = !!ConnectService
	}

	protected addEvents() {
		this._btn_connect.addListener(BtnEventType.OnTouchTap, this._onBtnConnectTap, this)
		this._btn_copy.addListener(BtnEventType.OnTouchTap, this._onBtnCopyTap, this)
		this._btn_copy2.addListener(BtnEventType.OnTouchTap, this._onBtnCopy2Tap, this)
	}

	protected removeEvents() {
		this._btn_connect.removeListener(BtnEventType.OnTouchTap, this._onBtnConnectTap, this)
		this._btn_copy.removeListener(BtnEventType.OnTouchTap, this._onBtnCopyTap, this)
		this._btn_copy2.removeListener(BtnEventType.OnTouchTap, this._onBtnCopy2Tap, this)

	}


	private _onBtnCopyTap() {
		SDKMgr.Ins.sdk.copyToClipBoard(this._lb_info0.string, (ret) => {
			if (ret)
				PopMgr.Ins.show(i18n`复制成功`)
			else PopMgr.Ins.show(i18n`复制失败`)
		})
	}

	private _onBtnCopy2Tap() {
		SDKMgr.Ins.sdk.copyToClipBoard(this._lb_info1.string, (ret) => {
			if (ret)
				PopMgr.Ins.show(i18n`复制成功`)
			else PopMgr.Ins.show(i18n`复制失败`)
		})
	}

	private _onBtnConnectTap() {
		SDKMgr.Ins.sdk.cmd({
			type: CmdType.ConnectService
		})
	}
}
