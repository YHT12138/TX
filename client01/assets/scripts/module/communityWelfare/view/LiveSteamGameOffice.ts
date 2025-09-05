/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2023-09-07 15:58:06
 */
import { BTN_COLOR, PerformType } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommunityWelfareModule } from "../CommunityWelfareModule";
import { CommunityWelfareModuleEventType } from "../type/CommunityWelfareModuleEventType";

@RefClass
export class LiveSteamGameOffice extends BaseView {
    private _img_ad: GameSprite;
    private _btn_go: CommonButtonComponent;
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/LiveSteamOffice`
    }

    public init(root: cc.Node) {
        super.init(root)
        this._img_ad = this.ResBase.getComponent("img_ad", GameSprite);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);

    }

    initRunData() {
        let time = TimerManager.Ins.getServerTime()
        time = time - time % 300
        let url = SDKMgr.Ins.getPerformConfig(PerformType.LiveSteamOfficeImgUrl, "")
        if (url) {
            this._img_ad.source = `${url}?v=${time}`
        }
    }

    public updateView(params?) {
        if (CommunityWelfareModule.Ins.noticeId) {
            let serverTime = TimerManager.Ins.getServerTime()
            if (serverTime >= CommunityWelfareModule.Ins.startTime) {
                //开始了
                this._btn_go.color = BTN_COLOR.BLUE
                this._btn_go.label.string = i18n`前往直播间`
            } else {
                switch (CommunityWelfareModule.Ins.noticeStatus) {
                    //	预告状态：0可用 1取消 2已用	   switch(CommunityWelfareModule.Ins.noticeStatus){
                    case 0:
                        this._btn_go.color = BTN_COLOR.BLUE
                        this._btn_go.label.string = i18n`预约直播`
                        break
                    case 1:
                        this._btn_go.color = BTN_COLOR.BLUE
                        this._btn_go.label.string = i18n`预约直播`
                        break
                    case 2:
                        this._btn_go.color = BTN_COLOR.GRAY
                        this._btn_go.label.string = i18n`已预约`
                        break
                }
            }
        } else {
            PopMgr.Ins.show(i18n`没有可以预约的直播`)
        }
    }

    addEvents() {
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        CommunityWelfareModule.Ins.addListener(CommunityWelfareModuleEventType.LiveNoticeStatusUpdate, this.updateView, this)
    }

    removeEvents() {
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        CommunityWelfareModule.Ins.removeListener(CommunityWelfareModuleEventType.LiveNoticeStatusUpdate, this.updateView, this)
    }

    private _onBtnGoTap() {
        if (CommunityWelfareModule.Ins.noticeStatus == 2) {
            PopMgr.Ins.show(i18n`已预约`)
            return
        }
        CommunityWelfareModule.Ins.reserveChannelsLive()
    }
}