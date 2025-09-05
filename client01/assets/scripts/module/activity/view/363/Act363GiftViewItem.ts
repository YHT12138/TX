/*
 * @Author: yg
 * @Date: 2023/04/19
 * @Description: 
 */

import { IListItem, ListView } from "../../../../component/ui/list/ListView";
import { BTN_COLOR, REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { LanguageUtils } from "../../../../core/utils/LanguageUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { RechargeModule } from "../../../recharge/RechargeMoudle";

const { ccclass, property } = cc._decorator;

export interface IAct363GiftViewItemData {
    id: number;
    goodId: number;
    state: REWARD_STATUS;
    titleTxt: string;
    limitTxt: string;
    unlcokTxt: string;
    rewards: number[][];
    onClick: (id: number) => any;
}

@ccclass
export class Act363GiftViewItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public giftTitle: cc.Label = undefined;
    @property(cc.Label)
    public limitTxt: cc.Label = undefined;
    @property(cc.Label)
    public unlockTxt: cc.Label = undefined;
    @property(ListView)
    public rewardsList: ListView = undefined;
    @property(CommonButtonComponent)
    public buyBtn: CommonButtonComponent = undefined;


    public index: number;
    private _data: IAct363GiftViewItemData;

    public get data(): IAct363GiftViewItemData {
        return this._data;
    }

    public set data(data: IAct363GiftViewItemData) {
        this.setData(data);
    }

    public setData(data: IAct363GiftViewItemData): void {
        if (!data) return;
        this._data = data;

        this.giftTitle.string = data.titleTxt;
        this.limitTxt.string = data.limitTxt;
        this.unlockTxt.string = data.unlcokTxt;
        this.rewardsList.dataProvider = GeneralConfig.convertRewardList(data.rewards);
        if (data.state == REWARD_STATUS.AVAILABLE) {
            this.buyBtn.node.active = true;
            this.unlockTxt.node.active = false;
            this.buyBtn.color = BTN_COLOR.YELLOW;
            let goodInfo = RechargeModule.Ins.getGoodInfo(data.goodId);
            this.buyBtn.string = `${LanguageUtils.getInstance().getPriceTextByLan(goodInfo?.price)}`;
        } else if (data.state == REWARD_STATUS.RECEIVED) {
            this.buyBtn.node.active = true;
            this.unlockTxt.node.active = false;
            this.buyBtn.color = BTN_COLOR.GRAY;
            this.buyBtn.string = '已购买';
        } else {
            this.buyBtn.node.active = false;
            this.unlockTxt.node.active = true;
        }
    }

    public onEnable(): void {
        this.buyBtn.addListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    public onDisable(): void {
        this.buyBtn.removeListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    private _onClick(): void {
        let data = this.data;
        data?.onClick?.(data?.id);
    }
}