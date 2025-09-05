/*
 * @Descripttion: 钻石礼包
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:37:45
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { HonorOrderLevelLO } from "../../../config/HonorOrderLevelLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto"
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityBasePanel } from "../base/ActivityBasePanel";



@RefClass
export class ActView303Reward extends ActivityBasePanel {
    private _gp_top: cc.Node;
    private _gp_allRewards: ScrollerListComponent<IEntityData>;
    private _gp_bottom: cc.Node;
    private _gp_rewards: ScrollerListComponent<IEntityData>;
    private _btn_buy: CommonButtonComponent;

    public code = EActivityType_Activity_Enum.HonorOrder
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView303Reward`
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._gp_top = this.ResBase.getNode("gp_top");
        this._gp_allRewards = this.ResBase.getComponent("gp_allRewards", ScrollerListComponent);
        this._gp_bottom = this.ResBase.getNode("gp_bottom");
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);

        this._gp_allRewards.setItemComponent(BaseItem)
        this._gp_rewards.setItemComponent(BaseItem)
    }


    public updateView(params?: any): void {

        let info = this.info
        let data = this.data
        if (!info || !data) return

        let level = data.level

        let rewardsCanGet = []
        let rewardsWaitGet = []

        let config = HonorOrderLevelLO.store
        config.foreach((key, c) => {
            let rewards = JSON.parse(c.payRewards)
            if (c.level <= level) {
                rewardsCanGet = GeneralConfig.rewardsAdd(rewardsCanGet, rewards)
            } else {
                rewardsWaitGet = GeneralConfig.rewardsAdd(rewardsWaitGet, rewards)
            }
        })

        if (rewardsCanGet.length == 0) {
            //0级
            this._gp_bottom.active = false
            this._gp_top.active = true
            this._gp_top.y = -34
            this._btn_buy.node.y = -196
        } else if (rewardsWaitGet.length == 0) {
            //满级了
            this._gp_top.active = false
            this._gp_bottom.active = true
            this._gp_bottom.y = -34
            this._btn_buy.node.y = -196
        } else {
            this._gp_top.active = true
            this._gp_bottom.active = true
            this._gp_top.y = 18
            this._gp_bottom.y = -148
            this._btn_buy.node.y = -284
        }

        this._gp_allRewards.dataProvider = GeneralConfig.convertRewardList(rewardsWaitGet)
        this._gp_rewards.dataProvider = GeneralConfig.convertRewardList(rewardsCanGet)

        let goodId = info.config[1]
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo)
            this._btn_buy.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
        else this._btn_buy.string = i18n`商品Id错误`

    }

    private buy() {
        let info = this.info
        let goodId = info.config[1]
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            RechargeMgr.Ins.purchase(goodInfo, 2, this.code + "", JSON.stringify({ activityType: this.code, code: this.code }),
                { activityType: this.code, code: this.code })
            this.close()
        }
        else PopMgr.Ins.show(i18n`找不到商品信息`);
    }

    addEvents(): void {
        super.addEvents()
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.buy, this)
    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.buy, this)

    }

}