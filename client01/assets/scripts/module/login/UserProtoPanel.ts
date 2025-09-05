/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-04-20 16:37:16
 * @LastEditors: yf
 * @LastEditTime: 2023-04-20 17:07:08
 */

import { AgentMgr } from "../../core/agent/AgentMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { Json } from "../../extension/basecore/Json";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { UserCacheVo } from "../../extension/stream/vos/UserCacheVo";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { LoginMgr } from "./LoginMgr";
import { NoticeBoardPanel, NoticeContentType } from "./NoticeBoardPanel";
import { LoginMgrEventType } from "./types/LoginMgrEventType";

@RefClass
export class UserProtoPanel extends BasePanel {
    private _lb_private0: GameButton;
    private _lb_uerProto0: GameButton;
    private _lb_private1: GameButton;
    private _lb_uerProto1: GameButton;
    private _btn_reject: GameButton;
    private _btn_sure: GameButton;
    private _toggle_agree: cc.Toggle;
    public constructor() {
        super()
        this.skinName = `login/prefabs/view/login/userProtoPanel`;
        this.isClickMaskerToClose = false
    }

    public init(root: cc.Node) {
        super.init(root);
        this._lb_private0 = this.ResBase.getComponent("lb_private0", GameButton);
        this._lb_uerProto0 = this.ResBase.getComponent("lb_uerProto0", GameButton);
        this._lb_private1 = this.ResBase.getComponent("lb_private1", GameButton);
        this._lb_uerProto1 = this.ResBase.getComponent("lb_uerProto1", GameButton);
        this._btn_reject = this.ResBase.getComponent("btn_reject", GameButton);
        this._btn_sure = this.ResBase.getComponent("btn_sure", GameButton);
        this._toggle_agree = this.ResBase.getComponent("toggle_agree", cc.Toggle);
    }


    public initRunData(args?: any): void {
        this._toggle_agree.isChecked = false
    }

    protected addEvents() {
        this._lb_private0.addListener(BtnEventType.OnTouchTap, this._showPrivacy, this)
        this._lb_private1.addListener(BtnEventType.OnTouchTap, this._showPrivacy, this)

        this._lb_uerProto0.addListener(BtnEventType.OnTouchTap, this._showUserProto, this)
        this._lb_uerProto1.addListener(BtnEventType.OnTouchTap, this._showUserProto, this)

        this._btn_reject.addListener(BtnEventType.OnTouchTap, this._onBtnRejectTap, this)
        this._btn_sure.addListener(BtnEventType.OnTouchTap, this._onBtnSureTap, this)
    }

    protected removeEvents() {
        this._lb_private0.removeListener(BtnEventType.OnTouchTap, this._showPrivacy, this)
        this._lb_private1.removeListener(BtnEventType.OnTouchTap, this._showPrivacy, this)

        this._lb_uerProto0.removeListener(BtnEventType.OnTouchTap, this._showUserProto, this)
        this._lb_uerProto1.removeListener(BtnEventType.OnTouchTap, this._showUserProto, this)

        this._btn_reject.removeListener(BtnEventType.OnTouchTap, this._onBtnRejectTap, this)
        this._btn_sure.removeListener(BtnEventType.OnTouchTap, this._onBtnSureTap, this)
    }


    private _showUserProto() {
        UIMgr.Ins.open(NoticeBoardPanel, UILayerType.View, { type: NoticeContentType.UserProto, hideBtn: true })
    }
    private _showPrivacy() {
        UIMgr.Ins.open(NoticeBoardPanel, UILayerType.View, { type: NoticeContentType.PrivacyProto, hideBtn: true })
    }


    private _onBtnSureTap() {
        if (!this._toggle_agree.isChecked) {
            PopMgr.Ins.show(`请先同意用户协议和隐私政策`)
            return
        }
        let cacheKey = "UserProtocol" + AgentMgr.Ins.account
        let cur = 0
        let cache = (UserCacheMgr.Ins.getGlobalData(cacheKey) as UserCacheVo) || new UserCacheVo()
        if (cache && cache.data) {
            cur = parseInt(cache.data)
        }
        cur |= 1 << NoticeContentType.UserProto
        cur |= 1 << NoticeContentType.PrivacyProto
        cache.data = Json.stringify(cur)
        cache.type = "number"
        UserCacheMgr.Ins.saveGlobalData(cacheKey, cache)

        this.close()
        LoginMgr.Ins.dispatchEvent(LoginMgrEventType.AgreeProtocol);
    }

    private _onBtnRejectTap() {
        SDKMgr.Ins.sdk.exitGame()
    }


}