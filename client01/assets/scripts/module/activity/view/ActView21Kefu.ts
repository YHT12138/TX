/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-19 11:21:46
 * @LastEditors: yf
 * @LastEditTime: 2023-10-25 10:48:47
 */

import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ActivityBasePanel } from "../base/ActivityBasePanel";

@RefClass
export class ActView21Kefu extends ActivityBasePanel {
    private _lb_tip: cc.Label;
    private _btn_confirm: CommonButtonComponent;
    private _img_kefu: GameSprite;


    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView21Kefu";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._lb_tip = this.ResBase.getComponent("lb_tip", cc.Label);
        this._btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent);
        this._img_kefu = this.ResBase.getComponent("img_kefu", GameSprite);

        let source = SDKMgr.Ins.getPerformConfig(PerformType.KefuInfoImage, "")
        if (source) {
            this._img_kefu.source = `activity/ui/21/${source}`
        }
    }

    public addEvents(): void {
        super.addEvents();
        this._btn_confirm.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._btn_confirm.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        let defauleDesc = "感谢您的支持，后续我们专属客服会与您联系建立后续服务通道，也可自行添加我们官方服务管家"
        let vipWx = SDKMgr.Ins.getPerformConfig(PerformType.VipWx, defauleDesc)
        this._lb_tip.string = vipWx
    }

}