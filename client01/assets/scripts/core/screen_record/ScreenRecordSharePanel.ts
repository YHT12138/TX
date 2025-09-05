/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-11-16 18:16:33
 * @LastEditors: yf
 * @LastEditTime: 2022-12-05 14:50:39
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../module/common/component/CommonButtonComponent";
import { PopMgr } from "../popMessage/PopMgr";
import { SDKMgr } from "../utils/SDKMgr";
import { BasePanel } from "../view/compoment/BasePanel";

@RefClass
export class ScreenRecordSharePanel extends BasePanel {
    private _btn_cancle: CommonButtonComponent;
    private _btn_confirm: CommonButtonComponent;

    constructor() {
        super();
        this.skinName = "resources/prefabs/view/scene_record/scene_share_panel"
        this.isClickMaskerToClose = false
    }

    public init(root: cc.Node) {
        super.init(root);
        this._btn_cancle = this.ResBase.getComponent("btn_cancle", CommonButtonComponent);
        this._btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent);
        this._btn_confirm.node.active = true
    }

    public addEvents() {
        this._btn_confirm.addListener(BtnEventType.OnTouchTap, this._onBtnConfirmTap, this)
        this._btn_cancle.addListener(BtnEventType.OnTouchTap, this._onBtnCancleTap, this)
    }

    public removeEvents() {
        this._btn_confirm.removeListener(BtnEventType.OnTouchTap, this._onBtnConfirmTap, this)
        this._btn_cancle.removeListener(BtnEventType.OnTouchTap, this._onBtnCancleTap, this)
    }


    private _onBtnCancleTap() {
        this.close()
        SDKMgr.Ins.sdk.cmd({
            type: "GameRecorder",
            subType: "abort"
        }, () => {
            PopMgr.Ins.show(i18n`放弃录制游戏画面`)
        })
    }


    private _onBtnConfirmTap() {
        SDKMgr.Ins.sdk.cmd({
            type: "GameRecorder",
            subType: "share",
        })
        this.close()
    }
}