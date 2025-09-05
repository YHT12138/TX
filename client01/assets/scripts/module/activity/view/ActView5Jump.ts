/*
 * @Descripttion: 主线关卡战令活动
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-08-29 11:52:12
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";


@RefClass
export class ActView5Jump extends ActivityBasePanel {
    private _gp_rewards: ScrollerListComponent<IEntityData>;
    private _btn_go: CommonButtonComponent;
    private _lb_layerId: cc.Label;
    private _lb_time: cc.Label;
    private _heroDynamicModel: HeroDynamicModel;

    public code = EActivityType_Activity_Enum.HangUpSystemWarOrder
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView5Jump`
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ScrollerListComponent);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
        this._lb_layerId = this.ResBase.getComponent("lb_layerId", cc.Label);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);

        this._heroDynamicModel.code = 41000301
        this._heroDynamicModel.isSpecial = true
        this._gp_rewards.setItemComponent(BaseItem)
    }


    public updateView(params?: any): void {
        let info = this.info
        let data = this.data
        if (!info || !data) return

        let orderCode = data.orderCode || 1

        let allRewards = []

        let allConfig = info.config
        let curConfig = allConfig[orderCode - 1]

        let unlockHangUpId = curConfig[3]
        let rewardConfigs = data.rewardsConfs

        this._lb_layerId.string = unlockHangUpId + ""

        rewardConfigs.forEach((c) => {
            allRewards = GeneralConfig.rewardsAdd(allRewards, c[1])
            allRewards = GeneralConfig.rewardsAdd(allRewards, c[2])
        })

        this._gp_rewards.dataProvider = GeneralConfig.convertRewardList(allRewards)

        this.decorateTimer(this._lb_time)
    }

    addEvents(): void {
        super.addEvents()
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
    }


    private _onBtnGoTap() {
        this.close(true)
        ActivityModule.Ins.openViewByCode(this.code)
    }

}