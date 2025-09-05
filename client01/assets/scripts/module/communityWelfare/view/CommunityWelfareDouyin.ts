/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2023-09-06 15:12:38
 */
import { AgentConfig } from "../../../AgentConfig";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";

@RefClass
export class CommunityWelfareDouyin extends BaseView {
    private _list_rewards: ScrollerListComponent<IEntityData>;
    private _lb_title: GameLabel;
    private _img_qrCode: GameSprite;
    private _btn_go: CommonButtonComponent;
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfareDouyin`
    }
    public init(root: cc.Node) {
        super.init(root)
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._list_rewards.setItemComponent(BaseItem)

        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);

        this._img_qrCode = this.ResBase.getComponent("img_qrCode", GameSprite);

        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);


        if (SDKMgr.Ins.getPerformConfig(PerformType.GameName, "")) {
            let data = SDKMgr.Ins.getPerformConfig(PerformType.GameName, "")
            this._lb_title.string = `关注《${data}》官方抖音号`
        }

    }

    public updateView() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
        let configs: number[][][] = []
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


        let img = SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareDouyinImg, "")
        this._img_qrCode.source = `communityWelfare/ui/${img}`
    }
    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }

    protected addEvents(): void {
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
    }

    protected removeEvents(): void {
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
    }

    private _onBtnGoTap() {
        let url = SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareDouyinUrl, "")
        if (url) {
            SDKMgr.Ins.sdk.openURL(url)
        }
    }
}