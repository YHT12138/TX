/*
 * @Author: yg
 * @Date: 2023/04/19
 * @Description: 
 */

import { IListItem, ListView } from "../../../../component/ui/list/ListView";
import { BTN_COLOR, REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";

const { ccclass, property } = cc._decorator;

export interface IAct363GrowViewItemData {
    id: number;
    state: REWARD_STATUS;
    titleTxt: string;
    limitTxt: string;
    rewards: number[][];
    onClick: (id: number) => any;
}

@ccclass
export class Act363GrowViewItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public giftTitle: cc.Label = undefined;
    @property(cc.Label)
    public limitTxt: cc.Label = undefined;
    @property(ListView)
    public rewardsList: ListView = undefined;
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(CommonButtonComponent)
    public buyBtn: CommonButtonComponent = undefined;


    public index: number;
    private _data: IAct363GrowViewItemData;

    public get data(): IAct363GrowViewItemData {
        return this._data;
    }

    public set data(data: IAct363GrowViewItemData) {
        this.setData(data);
    }

    public setData(data: IAct363GrowViewItemData): void {
        if (!data) return;
        this._data = data;

        this.giftTitle.string = data.titleTxt;
        this.limitTxt.string = data.limitTxt;
        this.rewardsList.dataProvider = GeneralConfig.convertRewardList(data.rewards);
        if (data.state == REWARD_STATUS.AVAILABLE) {
            this.buyBtn.color = BTN_COLOR.YELLOW;
            this.itemBg.source = "resources/ui/common/common/phb_img_mcdi1.png"
            this.buyBtn.string = '领 取';
        } else if (data.state == REWARD_STATUS.RECEIVED) {
            this.buyBtn.color = BTN_COLOR.GRAY;
            this.itemBg.source = "resources/ui/common/common/common_img_touxiangditu.png"
            this.buyBtn.string = '已领取';
        } else {
            this.buyBtn.color = BTN_COLOR.GRAY;
            this.itemBg.source = "resources/ui/common/common/common_img_touxiangditu.png"
            this.buyBtn.string = '未达成';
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