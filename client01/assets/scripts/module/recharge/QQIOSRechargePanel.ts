/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-11-04 11:36:53
 * @LastEditors: yf
 * @LastEditTime: 2022-11-04 14:12:52
 */
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";

@RefClass
export class QQIOSRechargePanel extends BasePanel {
    private _lb_desc: cc.Label;
    private _btn_copy: CommonButtonComponent;

    private _url = ""
    public constructor() {
        super();
        this.skinName = "recharge/prefabs/QQIOSRechargePanel"
    }

    public init(root: cc.Node) {
        super.init(root);
        this._lb_desc = this.ResBase.getComponent("lb_desc", cc.Label);
        this._btn_copy = this.ResBase.getComponent("btn_copy", CommonButtonComponent);
    }

    public initRunData(params: any) {
        this._url = params.url
        this._lb_desc.string = i18n`您当前准备花费${params.price}元进行购买`
    }

    protected addEvents() {
        this._btn_copy.addListener(BtnEventType.OnTouchTap, this._onBtnCopyTap, this)

    }

    protected removeEvents() {
        this._btn_copy.removeListener(BtnEventType.OnTouchTap, this._onBtnCopyTap, this)

    }

    private _onBtnCopyTap() {
        if (this._url) {
            SDKMgr.Ins.sdk.copyToClipBoard(this._url, () => {
                PopMgr.Ins.show(i18n`复制成功`)
            })
        } else {
            PopMgr.Ins.show(i18n`支付链接生成失败`)
        }
    }
}