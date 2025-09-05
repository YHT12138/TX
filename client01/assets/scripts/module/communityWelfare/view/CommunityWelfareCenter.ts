
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";


@RefClass
export class CommunityWelfareCenter extends BaseView {
    private _btn_go: CommonButtonComponent;
    private _img_qrcode: GameSprite;

    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfareCenter`
    }
    public init(root: cc.Node) {
        super.init(root)
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
        this._img_qrcode = this.ResBase.getComponent("img_qrcode", GameSprite);
    }

    public initRunData(args?: any): void {

        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
        let img = SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareCenterImg, "")
        this._img_qrcode.source = `communityWelfare/ui/${img}`
    }

    protected addEvents(): void {
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
	}

    protected removeEvents(): void {
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
	}

    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }

    public hide(): void {
        super.hide()
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }


    private _onBtnGoTap() {
        let url = SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareCenterUrl, "")
        if (url) {
            SDKMgr.Ins.sdk.openURL(url)
        }
    }

}