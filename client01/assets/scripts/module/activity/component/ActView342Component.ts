/*
 * @Author: yg
 * @Date: 2022/10/31
 * @Description: 超值团购item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";

const { ccclass, property } = cc._decorator;

export interface IActView342ComponentData {
    giftTitle: string;
    rewards: number[][];
    curBuyNum: number;
    maxBuyNum: number;
    costs?: number[][];

    actCode: number;
    giftCode: number;
    goodId: number;
}

@ccclass
export class ActView342Component extends BaseComponent implements IListItem {
    @property(cc.Label)
    public giftTitle: cc.Label = undefined;
    @property(ListView)
    public rewardList: ListView = undefined;
    @property(cc.Label)
    public limitTxt: cc.Label = undefined;
    @property(CommonButtonComponent)
    public buyBtn: CommonButtonComponent = undefined;
    @property(GameSprite)
    public costIcon: GameSprite = undefined;


    public index: number;
    private _data: IActView342ComponentData;

    public get data(): IActView342ComponentData {
        return this._data;
    }

    public set data(data: IActView342ComponentData) {
        this.setData(data);
    }

    public setData(data: IActView342ComponentData): void {
        if (!data) return;
        this._data = data;

        this.giftTitle.string = data.giftTitle;
        this.limitTxt.string = i18n`限购：${data.curBuyNum}/${data.maxBuyNum}`;
        if (data.curBuyNum < data.maxBuyNum) {
            this.buyBtn.color = BTN_COLOR.YELLOW;
            let goodId = data.goodId;
            if (goodId) {
                this.costIcon.node.active = false;
                let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
                if (goodInfo) {
                    this.buyBtn.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
                } else {
                    this.buyBtn.string = i18n('购买');
                }
            } else {
                this.costIcon.node.active = true;
                let cost = data.costs[0];
                this.buyBtn.string = cost[2].toString();
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0], cost[1]);
                this.costIcon.source = loader.icon;
            }
        } else {
            this.costIcon.node.active = false;
            this.buyBtn.string = i18n('已购买');
            this.buyBtn.color = BTN_COLOR.GRAY;
        }
        this.rewardList.setItemComponent(BaseItem);
        this.rewardList.dataProvider = GeneralConfig.convertRewardList(data.rewards);
    }

    public onEnable(): void {
        this.buyBtn.addListener(BtnEventType.OnTouchTap, this._onBuyBtnClick, this);
    }

    public onDisable(): void {
        this.buyBtn.removeListener(BtnEventType.OnTouchTap, this._onBuyBtnClick, this);
    }

    private _onBuyBtnClick(): void {
        if (this.data.curBuyNum < this.data.maxBuyNum) {
            let goodId = this.data.goodId;
            let actCode = this.data.actCode;
            let giftCode: number = this.data.giftCode;
            if (goodId) {
                let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
                if (!goodInfo) {
                    PopMgr.Ins.show(i18n("找不到商品信息"));
                    return;
                }

                let info = ActivityModule.Ins.getInfo(actCode);
                let ext = {
                    activityType: actCode,
                    code: giftCode,
                    productName: info.productName,
                    reward: this.data.rewards,
                }
                RechargeMgr.Ins.purchase(goodInfo, 2, giftCode.toString(), JSON.stringify(ext), ext);
            } else {
                ActivityModule.Ins.doCommonOperation({
                    code: actCode,
                    jsonArgs: JSON.stringify({
                        oper: 2,
                        code: giftCode
                    })
                })
            }
        } else {
            PopMgr.Ins.show(i18n('已购买'));
        }
    }
}