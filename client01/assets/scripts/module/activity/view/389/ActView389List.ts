/*
 * @Author: ym
 * @Date: 2024/08/06
 * @Description: 
 */

import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameRichText } from "../../../../extension/game/GameRichText";
import { DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActivityModule } from "../../ActivityModule";
import { ActView389Item } from "./ActView389Item";
import { IActView389ListData, listIDPrefix } from "./ActView389RewardLists";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView389List extends BaseComponent {
    @property(GameRichText)
    public progress: GameRichText = undefined;
    @property(BaseItem)
    topRewardItem: BaseItem = undefined;
    @property(CommonButtonComponent)
    topReceiveBtn: CommonButtonComponent = undefined;
    @property(cc.Node)
    receivedFlag: cc.Node = undefined;  // √
    @property(cc.Node)
    availableFlag: cc.Node = undefined; // 红点
    @property(cc.Node)
    listContentNode: cc.Node = undefined;
    @property(GameLabel)
    condition: GameLabel = undefined;
    @property(ActView389Item)
    itemNode: ActView389Item = undefined;

    public index: number;
    private _data: IActView389ListData;

    public get data(): IActView389ListData {
        return this._data;
    }

    public set data(data: IActView389ListData) {
        if (!data) return;
        this._data = data;
        this.updateView();
    }

    public onEnable(): void {
        this.itemNode.node.active = false;
        this.addEvents();
    }

    public onDisable(): void {
        this.removeEvents();
    }

    private addEvents(): void {
        this.topReceiveBtn?.addListener(BtnEventType.OnTouchTap, this.onReceiveBtnTouch, this)
    }

    private removeEvents(): void {
        this.topReceiveBtn?.removeListener(BtnEventType.OnTouchTap, this.onReceiveBtnTouch, this)
    }

    private updateView() {
        this.topRewardItem.data = { code: this.data.topRewardID, num: this.data.topRewardNum, type: this.data.topRewardType };

        let received_num = 0;
        // 清除已生成多余节点
        this.clearContentChildren();
        this.data.taskList.forEach((item, index) => {
            let node = cc.instantiate(this.itemNode.node);
            node.active = true;
            node.parent = this.listContentNode;
            node.getComponent(ActView389Item).setData(item);
            if (item.rewardStatu == REWARD_STATUS.RECEIVED) {
                received_num++;
            }
        });

        this.progress.string = `<color=#1f8d8d>${received_num}</c><color=#2a2a36>/${this.data.taskList.length}</color>`;

        // 判斷`集齐大奖`领取状态
        if (this.data.activityData && this.data.activityData.targeted && this.data.activityData.targeted.includes(this.data.listID + listIDPrefix)) {
            this._data.topRewardStatu = REWARD_STATUS.RECEIVED;
        } else {
            if (received_num >= this.data.taskList.length) {
                // 可领取
                this._data.topRewardStatu = REWARD_STATUS.AVAILABLE;
            } else {
                this._data.topRewardStatu = REWARD_STATUS.UNAVAILABLE;
            }
        }

        switch (this.data.topRewardStatu) {
            case REWARD_STATUS.RECEIVED:
                // 已领取
                this.receivedFlag.active = true;
                this.availableFlag.active = false;
                this.topReceiveBtn.node.active = false;
                break;
            case REWARD_STATUS.AVAILABLE:
                // 可领取
                this.receivedFlag.active = false;
                this.availableFlag.active = true;
                this.topReceiveBtn.node.active = true;
                break;
            case REWARD_STATUS.UNAVAILABLE:
                // 未达成
                this.receivedFlag.active = false;
                this.availableFlag.active = false;
                this.topReceiveBtn.node.active = false;
                break;
        }

        if (this.data.listID >= 11 && this.data.listID <= 14 ) {
            this.condition.string = i18n`角色${this.data.listID - 5}星达成`
        }else if (this.data.listID >= 21 && this.data.listID <= 24 ) {
            this.condition.string = i18n`角色${this.data.listID - 15}星达成`
        }
        else{
            this.condition.string = i18n("角色解锁达成")
        }

    }

    private clearContentChildren() {
        this.listContentNode.children.forEach((child, index) => {
            if (index > 0) {
                child.destroy();
            }
        });
    }

    private onReceiveBtnTouch() {
        if (this.data.topRewardStatu != REWARD_STATUS.AVAILABLE) {
            // console.log(this.name, "rewardStatu is not REWARD_STATUS.AVAILABLE");
            return;
        }
        // 发放奖励
        let actData: DoCommonOperation_Activity_C2S = { code: this.data.code, jsonArgs: JSON.stringify({ type: "collectAllReward", id: this.data.listID }) };
        ActivityModule.Ins.doCommonOperation(actData);
    }
}