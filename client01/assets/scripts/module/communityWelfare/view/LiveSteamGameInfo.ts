/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2023-05-29 17:12:11
 */
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommunityWelfareModule } from "../CommunityWelfareModule";

@RefClass
export class LiveSteamGameInfo extends BaseView {
    private _lb_desc: GameLabel;
    private _img_title: GameSprite;
    private _btn_go: CommonButtonComponent;
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/LiveSteamInfo`
    }

    public init(root: cc.Node) {
        super.init(root)
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
        this._lb_desc = this.ResBase.getComponent("lb_desc", GameLabel);
        this._img_title = this.ResBase.getComponent("img_title", GameSprite);

    }

    initRunData() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.LiveSteamDesc, "") != "") {
            this._lb_desc.string = SDKMgr.Ins.getPerformConfig(PerformType.LiveSteamDesc, "")
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.LiveSteamImg, "") != "") {
            this._img_title.source = "communityWelfare/ui/" + SDKMgr.Ins.getPerformConfig(PerformType.LiveSteamImg, "")
        }
    }

    public updateView(params?) {

    }

    addEvents() {
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)

    }

    removeEvents() {
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)

    }

    private _onBtnGoTap() {
        CommunityWelfareModule.Ins.startGameLive()
    }
}