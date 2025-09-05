
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";


@RefClass
export class CommunityWelfarePlayerGroupView extends BaseView {
    private _img_qrCode: GameSprite;
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfarePlayerGroup`
    }
    public init(root: cc.Node) {
        super.init(root)

        this._img_qrCode = this.ResBase.getComponent("img_qrCode", GameSprite);

    }

    public initRunData(args?: any): void {

        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: true
        })
        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameCodeImg, "")) {
            let data: string[] = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameCodeImg, "")).split("|")
            let rootPath = data[0]
            let imgName = data[3]
            this._img_qrCode.source = rootPath + "/" + imgName
        }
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

}