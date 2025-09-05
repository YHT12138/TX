/*
 * @Author: yg
 * @Date: 2022/06/14
 * @Description: 绑定手机成功
 */

import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";

@RefClass
export class BindPhonePanelResult extends BasePanel {
    private _rewardList: ListView;
    private _buyBtn: CommonButtonComponent;
    private _tipsTxt2_QQ: GameLabel;

    public constructor() {
        super();
        this.skinName = "player/prefabs/bindPhoneView1";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._tipsTxt2_QQ = this.ResBase.getComponent("tipsTxt2_QQ", GameLabel);
        this._rewardList.item.getComponent(BaseItem).touchEnable = true;
        this._rewardList.setItemComponent(BaseItem);
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);

    }

    public addEvents(): void {
        super.addEvents();
        this._buyBtn.addListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        let rewardCs = JSON.parse(ConstLO.get("BindingGiftShow").constValue)
        this._rewardList.dataProvider = GeneralConfig.convertRewardList(rewardCs);
        this._tipsTxt2_QQ.string = `客服QQ：${SDKMgr.Ins.getPerformConfig(PerformType.BindPhoneKefu, "")}`
    }


    private _onCliclBuyBtn(): void {
        this.close();
    }
}