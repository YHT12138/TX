
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";


@RefClass
export class GameClub4399MainView extends BaseView {
    private _bg: GameSprite;
    public constructor() {
        super()
        this.skinName = 'communityWelfare/prefabs/GameClub4399MainView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._bg = this.ResBase.getComponent("bg", GameSprite);

    }

    public initRunData(args?: any): void {
        this._bg.source = 'communityWelfare/ui/4399/yxq_img_banner'
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: true
        })
    }

    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: true
        })
    }

    public hide(): void {
        super.hide()
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }

}