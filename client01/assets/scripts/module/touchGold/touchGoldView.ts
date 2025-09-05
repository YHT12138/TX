import { BaseItem } from "../../component/ui/item/BaseItem";
import { ConstLO } from "../../config/ConstLO";
import { HangUpLO } from "../../config/HangUpLO";
import { VipLO } from "../../config/VipLO";
import { ConfigMgr } from "../../core/manager/ConfigMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { TouchGoldHandInfo_TouchGoldHand_S2C } from "../../proxy/proto/TouchGoldHandProto";
import { TouchGoldHandProxy } from "../../proxy/proxy/TouchGoldHandProxy";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HangUpModule } from "../hangup/HangUpModule";
import { PlayerModule } from "../player/PlayerModule";
import { touchGoldModule } from "./touchModule";
import { touchGoldEventType } from "./types/touchGoldEventTypes";

@RefClass
export class TouchGoldView extends BasePanel {
    private _numTimes: cc.Label;
    private _base_item: BaseItem;
    private _itemNum: cc.Label;
    private _freeBtn: CommonButtonComponent;
    private _oneBtn: ColorCostBtnComponent;
    private _tenBtn: ColorCostBtnComponent;
    private _touchIcon: GameSprite;
    private _tenBtnBuyNum: number;

    protected init(root: cc.Node): void {
        super.init(root)
        this._base_item = this.ResBase.getComponent("base_item", BaseItem);
        this._itemNum = this.ResBase.getComponent("itemNum", cc.Label);
        this._freeBtn = this.ResBase.getComponent("freeBtn", CommonButtonComponent);
        this._oneBtn = this.ResBase.getComponent("oneBtn", ColorCostBtnComponent);
        this._tenBtn = this.ResBase.getComponent("tenBtn", ColorCostBtnComponent);

        this._numTimes = this.ResBase.getComponent("numTimes", cc.Label);
        this._touchIcon = this.ResBase.getComponent("touchIcon", GameSprite);
    }

    public constructor() {
        super();
        this.skinName = `touchGold/prefabs/view/touchGoldView`



    }

    public updateView(args: any): void {
        this._updateTouchGoldView();
    }

    private _updateTouchGoldView(): void {
        let touchGoldiInfo: TouchGoldHandInfo_TouchGoldHand_S2C = touchGoldModule.Ins.info;
        let free = !!touchGoldiInfo.freeTimes;
        this._freeBtn.node.active = free;
        this._oneBtn.node.active = !free;
        this._tenBtn.node.active = !free;

        let maxBuyTimes = this._getMaxBuyTimes();
        let maxFreeTimes = +ConstLO.get('TouchGoldHandFreeTimes').constValue;
        let maxTimes = maxFreeTimes + maxBuyTimes;
        let hasBuyTimes = touchGoldiInfo.hBuyTimes;
        let usedTimes = maxFreeTimes - touchGoldiInfo.freeTimes + hasBuyTimes;
        this._numTimes.string = `${maxTimes - usedTimes}/${maxTimes}`;

        let num = HangUpLO.get(HangUpModule.Ins.challengeInfo.sectionId).baseGold;
        //this._base_item.data = { type: 1, code: 2, num: Math.floor(num) }
        this._itemNum.string = num.toString();

        let itemLoader = EntityDataLoader.Ins.getDataLoader({ type: EPropertyType_Property_Enum.EPropertyTypeDiamond, code: 2 })
        this._touchIcon.source = (itemLoader.icon)



        // 更新兑换按钮消耗
        if (!free) {
            let oneCostEntity = ConfigMgr.publicBuyCostConfig(MODULE_Common_Enum.TouchGoldHand, hasBuyTimes).costs.entites.get(0).entity;
            this._oneBtn.cost = oneCostEntity;

            this._tenBtnBuyNum = Math.max(maxBuyTimes - hasBuyTimes, 1);
            this._tenBtnBuyNum = Math.min(this._tenBtnBuyNum, 10);
            let total = oneCostEntity.num;
            for (let i = 1; i < this._tenBtnBuyNum; ++i) {
                total += ConfigMgr.publicBuyCostConfig(MODULE_Common_Enum.TouchGoldHand, hasBuyTimes + i).costs.entites.get(0).entity.num;
            }
            this._tenBtn.cost = { type: oneCostEntity.type, code: oneCostEntity.code, num: total };
            this._tenBtn.string = i18n`兑换${this._tenBtnBuyNum}次`;
        }
    }

    private _getMaxBuyTimes(): number {
        let playerInfo = PlayerModule.Ins.playerVip;
        let vipData = VipLO.get(playerInfo.vipLevel);
        return vipData.touchGoldBuyTimes;
    }

    /**点金回调 */
    private _touchGoldCallBack(): void {
        this._updateTouchGoldView();
    }

    //按钮
    private _onFreeBtnTap(): void {
        let freetimes = touchGoldModule.Ins.info.freeTimes;

        if (freetimes > 0) {
            TouchGoldHandProxy.Ins.TouchGoldRequest({ times: 1 }, []);
        } else {
            PopMgr.Ins.show(i18n('免费次数不足'));
        }
    }

    private _onOneBtnTap(): void {
        let maxBuyTimes = this._getMaxBuyTimes();
        let hasBuyTimes = touchGoldModule.Ins.info.hBuyTimes;
        if (hasBuyTimes >= maxBuyTimes) {
            PopMgr.Ins.show(i18n('今日次数已用完'));
            return;
        }
        let cost = this._oneBtn.cost;
        if (EntityDataLoader.Ins.checkEnough([[cost.type, cost.code, cost.num]], true)) {
            TouchGoldHandProxy.Ins.TouchGoldRequest({ times: 1 }, []);
        }
    }

    private _onTenBtnTap(): void {
        let maxBuyTimes = this._getMaxBuyTimes();
        let hasBuyTimes = touchGoldModule.Ins.info.hBuyTimes;
        if (hasBuyTimes >= maxBuyTimes) {
            PopMgr.Ins.show(i18n('今日次数已用完'));
            return;
        }
        let cost = this._tenBtn.cost;
        if (EntityDataLoader.Ins.checkEnough([[cost.type, cost.code, cost.num]], true)) {
            TouchGoldHandProxy.Ins.TouchGoldRequest({ times: this._tenBtnBuyNum }, []);
        }
    }

    protected addEvents(): void {
        touchGoldModule.Ins.addListener(touchGoldEventType.touchGold, this._touchGoldCallBack, this)

        this._freeBtn.addListener(BtnEventType.OnTouchTap, this._onFreeBtnTap, this);
        this._oneBtn.addListener(BtnEventType.OnTouchTap, this._onOneBtnTap, this);
        this._tenBtn.addListener(BtnEventType.OnTouchTap, this._onTenBtnTap, this);
    }

    protected removeEvents(): void {
        touchGoldModule.Ins.removeListener(touchGoldEventType.touchGold, this._touchGoldCallBack, this)

        this._freeBtn.removeListener(BtnEventType.OnTouchTap, this._onFreeBtnTap, this);
        this._oneBtn.removeListener(BtnEventType.OnTouchTap, this._onOneBtnTap, this);
        this._tenBtn.removeListener(BtnEventType.OnTouchTap, this._onTenBtnTap, this);
    }
}