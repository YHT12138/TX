/*
 * @Author: ym
 * @Date: 2024/08/06
 * @Description: 
 */

import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";

import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { HeroModule } from "../../../hero/HeroModule";
import { ActivityModule } from "../../ActivityModule";
import { IActView389ItemData } from "./ActView389RewardLists";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView389Item extends BaseComponent {
    @property(BaseItem)
    targetItem: BaseItem = undefined;
    @property(BaseItem)
    rewardItem: BaseItem = undefined;
    @property(CommonButtonComponent)
    receiveBtn: CommonButtonComponent = undefined;

    @property(cc.Node)
    availableFlag: cc.Node = undefined; // 可领取提示：红点
    @property(cc.Node)
    receivedFlag: cc.Node = undefined;  // 已领取提示：√

    private _data: IActView389ItemData;

    public get data(): IActView389ItemData {
        return this._data;
    }

    public set data(data: IActView389ItemData) {
        this.setData(data);
    }

    public setData(data: IActView389ItemData): void {
        if (!data)
            return;
        if (this._data == data)
            return;
        this._data = data;
        this.updateData();
        this.updateView();
    }

    protected onEnable() {
        // console.log(this.name, "onEnable start");
        this.addEvents();
    }

    protected onDisable(): void {
        // console.log(this.name, "onDisable start");
        this.removeEvents();
    }

    private addEvents(): void {
        this.receiveBtn?.addListener(BtnEventType.OnTouchTap, this.onReceiveBtnTouch, this);
    }

    private removeEvents(): void {
        this.receiveBtn?.removeListener(BtnEventType.OnTouchTap, this.onReceiveBtnTouch, this);
    }

    private updateData() {
        this.rewardItem.data = { code: this.data.rewardID, num: this.data.rewardNum, type: this.data.rewardType };
        this.targetItem.data = { code: this.data.heroID, type: EEntityType_Common_Enum.EEntityTypeHero };

        if (HeroModule.Ins.containsHeroInHistroy(this.data.heroID)) {
            this._data.rewardStatu = REWARD_STATUS.AVAILABLE;
        }

        // 根据后端数据是否已领取初始化 status 状态
        if (this.data.activityData && this.data.activityData.targeted && this.data.activityData.targeted.includes(this.data.taskID)) {
            this._data.rewardStatu = REWARD_STATUS.RECEIVED;
        }
    }

    private updateView() {
        switch (this.data.rewardStatu) {
            case REWARD_STATUS.UNAVAILABLE:
                // 未达成
                UIUtils.setGrey(this.targetItem.node, true);
                this.availableFlag.active = false;
                this.receivedFlag.active = false;
                this.receiveBtn.node.active = false;
                break;
            case REWARD_STATUS.AVAILABLE:
                // 已达成
                UIUtils.setGrey(this.targetItem.node, false);
                this.availableFlag.active = true;
                this.receivedFlag.active = false;
                this.receiveBtn.node.active = true;
                break;
            case REWARD_STATUS.RECEIVED:
                // 已领取
                UIUtils.setGrey(this.targetItem.node, false);
                this.receivedFlag.active = true;
                this.availableFlag.active = false;
                this.receiveBtn.node.active = false;
                break;
        }
    }

    private onReceiveBtnTouch() {
        if (this.data.rewardStatu != REWARD_STATUS.AVAILABLE) {
            // console.log(this.name, "rewardStatu is not REWARD_STATUS.AVAILABLE");
            return;
        }
        // 发放奖励
        let actData: DoCommonOperation_Activity_C2S = { code: this.data.code, jsonArgs: JSON.stringify({ type: "collectReward", id: this.data.taskID }) };
        ActivityModule.Ins.doCommonOperation(actData);
    }
}