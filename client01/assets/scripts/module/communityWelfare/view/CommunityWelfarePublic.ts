/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:51:12
 * @LastEditors: yf
 * @LastEditTime: 2023-08-17 15:52:47
 */
import { AgentConfig } from "../../../AgentConfig";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { DeviceUtils } from "../../../extension/utils/DeviceUtils";
import { Vector2 } from "../../common/baselo/Vector2";
import { IEntityData } from "../../common/entites/base/IEntityData";

@RefClass
export class CommunityWelfarePublic extends BaseView {
    private _list_rewards: ScrollerListComponent<IEntityData>;
    private _img_title: GameSprite;
    private _lb_title: GameLabel;
    private _lb_desc: GameLabel;
    private _lb_qrCodeDesc: GameLabel;
    private _img_qrCode: GameSprite;

    private _gp_content: cc.Node;
    private _img_cover: cc.Node;
    private _img_guide: GameSprite;
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfarePublic`
    }
    public init(root: cc.Node) {
        super.init(root)
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._list_rewards.setItemComponent(BaseItem)


        this._img_title = this.ResBase.getComponent("img_title", GameSprite);
        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this._lb_desc = this.ResBase.getComponent("lb_desc", GameLabel);

        this._lb_qrCodeDesc = this.ResBase.getComponent("lb_qrCodeDesc", GameLabel);
        this._img_qrCode = this.ResBase.getComponent("img_qrCode", GameSprite);

        this._gp_content = this.ResBase.getNode("gp_content");
        this._img_cover = this.ResBase.getNode("img_cover");
        this._img_guide = this.ResBase.getComponent("img_guide", GameSprite);

        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameTitleImg, "")) {
            let data = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameTitleImg, "")).split("|")
            let rootPath = data[0]
            let imgName = data[2]
            this._img_title.source = rootPath + "/" + imgName
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.GameName, "")) {
            let data = SDKMgr.Ins.getPerformConfig(PerformType.GameName, "")
            this._lb_title.string = `关注《${data}》公众号`
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameDescPublic, "")) {
            let data: string[] = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameDescPublic, "")).split("|")
            data.shift()
            this._lb_desc.string = data.join("\n")
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGamePublicCodeDesc, "")) {
            this._lb_qrCodeDesc.string = SDKMgr.Ins.getPerformConfig(PerformType.WelfareGamePublicCodeDesc, "")
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameCodeImg, "")) {
            let data: string[] = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameCodeImg, "")).split("|")
            let rootPath = data[0]
            let imgName = data[1]
            this._img_qrCode.source = rootPath + "/" + imgName
        }
    }
    public updateView() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfarePublicCover, "") != "") {
            this._gp_content.active = false
            this._img_cover.active = true

            let size = cc.view.getCanvasSize();
            let height = 720 / size.width * size.height

            this._img_guide.node.y = this._img_cover.convertToNodeSpace(new cc.Vec2(0, height - DeviceUtils.Ins.statusBarHeight + 45)).y
        } else {
            this._gp_content.active = true
            this._img_cover.active = false

            let configs: number[][][] = [[[1, 1, 1]], [[1, 1, 2]], [[1, 1, 3]]]
            let agentCode = AgentConfig.Ins.AGENT_CODE
            let configStr = ConstLO.get("CommunityWelfare_" + agentCode)
            if (!configStr) {
                configStr = ConstLO.get("CommunityWelfare")
            }
            if (configStr) {
                configs = JSON.parse(configStr.constValue)
            }

            let arr = []
            configs[1].forEach(e => {
                arr.push({
                    type: e[0],
                    code: e[1],
                    num: e[2],
                })
            })
            this._list_rewards.dataProvider = arr
        }
    }


    addEvents() {
    }
    removeEvents() {
    }
    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }
}