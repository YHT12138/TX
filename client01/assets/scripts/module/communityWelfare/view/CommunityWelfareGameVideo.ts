/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2023-09-07 18:04:14
 */
import { AgentConfig } from "../../../AgentConfig";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { AgentMgr } from "../../../core/agent/AgentMgr";
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";

@RefClass
export class CommunityWelfareGameVideo extends BaseView {
    private _list_rewards: ScrollerListComponent<IEntityData>;
    private _img_title: GameSprite;
    private _lb_title: GameLabel;
    private _lb_desc: GameLabel;
    private _lb_qrCodeDesc: GameLabel;
    private _img_qrCode: GameSprite;
    private _btn_goVideo: CommonButtonComponent;
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfareGameVideo`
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

        this._btn_goVideo = this.ResBase.getComponent("btn_goVideo", CommonButtonComponent);

        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameTitleImg, "")) {
            let data = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameTitleImg, "")).split("|")
            let rootPath = data[0]
            let imgName = data[3]
            this._img_title.source = rootPath + "/" + imgName
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.GameName, "")) {
            let data = SDKMgr.Ins.getPerformConfig(PerformType.GameName, "")
            this._lb_title.string = `关注《${data}》视频号`
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameDescVideo, "")) {
            let data: string[] = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameDescVideo, "")).split("|")
            data.shift()
            this._lb_desc.string = data.join("\n")
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameVideoCodeDesc, "")) {
            this._lb_qrCodeDesc.string = SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameVideoCodeDesc, "")
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameCodeImg, "")) {
            let data: string[] = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameCodeImg, "")).split("|")
            let rootPath = data[0]
            let imgName = data[2]
            this._img_qrCode.source = rootPath + "/" + imgName
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameVideoJump, 0)) {
            this._img_qrCode.source = ""
            this._btn_goVideo.node.active = true
            this._lb_qrCodeDesc.string = ""
        } else {
            this._btn_goVideo.node.active = false
        }
    }

    public updateView() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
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
        configs[2].forEach(e => {
            arr.push({
                type: e[0],
                code: e[1],
                num: e[2],
            })
        })
        this._list_rewards.dataProvider = arr
    }
    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }

    protected addEvents(): void {
        this._btn_goVideo.addListener(BtnEventType.OnTouchTap, this._onBtnGoVideoTap, this)
    }

    protected removeEvents(): void {
        this._btn_goVideo.removeListener(BtnEventType.OnTouchTap, this._onBtnGoVideoTap, this)
    }

    private _onBtnGoVideoTap() {
        SDKMgr.Ins.sdk.cmd({
            type: "GameClub",
            subType: "jumpVideo"
        })
    }
}