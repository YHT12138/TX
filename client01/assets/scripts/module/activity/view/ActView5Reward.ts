/*
 * @Descripttion: 主线关卡战令活动
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-08-29 11:52:58
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityBasePanel } from "../base/ActivityBasePanel";


@RefClass
export class ActView5Reward extends ActivityBasePanel {
    private _gp_top: cc.Node;
    private _gp_allRewards: ScrollerListComponent<IEntityData>;
    private _gp_bottom: cc.Node;
    private _gp_rewards: ScrollerListComponent<IEntityData>;
    private _btn_buy: CommonButtonComponent;
    private _img_light: GameSprite;
    private _img_bg: GameSprite;
    //private _lb_title: cc.Label;
    private _lb_time: cc.Label;
    private _btn_close: CommonButtonComponent;
    private _heroDynamicModel: HeroDynamicModel;

    public code = EActivityType_Activity_Enum.HangUpSystemWarOrder
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView5Reward`
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._gp_top = this.ResBase.getNode("gp_top");
        this._gp_allRewards = this.ResBase.getComponent("gp_allRewards", ScrollerListComponent);
        this._gp_bottom = this.ResBase.getNode("gp_bottom");
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);

        this._img_light = this.ResBase.getComponent("img_light", GameSprite);
        this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
        //this._lb_title = this.ResBase.getComponent("lb_title", cc.Label);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);

        this._gp_allRewards.setItemComponent(BaseItem)
        this._gp_rewards.setItemComponent(BaseItem)

        this._heroDynamicModel.code = 41000206
    }


    public updateView(params?: any): void {

        let info = this.info
        let data = this.data
        if (!info || !data) return

        let orderCode = data.orderCode || 1

        let rewardsCanGet = []
        let rewardsWaitGet = []

        let allConfig = info.config
        let curConfig = allConfig[orderCode - 1]

        let aCode = curConfig[0]
        let goodId = data.rechargeLevel
        let canBuyTime = curConfig[2]
        let unlockHangUpId = curConfig[3]
        let rewardConfigs = data.rewardsConfs

        let curId = HangUpModule.Ins.challengeInfo.sectionId

        rewardConfigs.forEach((c) => {
            let condition = c[0]
            let rewards = c[2]
            if (condition <= curId) {
                rewardsCanGet = GeneralConfig.rewardsAdd(rewardsCanGet, rewards)
            } else {
                rewardsWaitGet = GeneralConfig.rewardsAdd(rewardsWaitGet, rewards)
            }
        })

        // if (rewardsCanGet.length == 0) {
        //     //0级
        //     this._gp_bottom.active = false
        //     this._gp_top.active = true
        //     this._gp_top.y = 32 - 90
        //     this._btn_buy.node.y = -188 - 90

        //     this._lb_time.node.parent.y = -108 - 90
        //     this._img_light.node.y = 192 - 90
        //     this._img_bg.source = `activity/ui/5/tgzl_img_zhanlingdi1.png`
        //     //this._lb_title.node.y = 222 - 90
        //     this._heroDynamicModel.node.y = 50
        // } else if (rewardsWaitGet.length == 0) {
        //     //满级了
        //     this._gp_top.active = false
        //     this._gp_bottom.active = true
        //     this._gp_bottom.y = 32 - 90
        //     this._btn_buy.node.y = -188 + 15 - 90

        //     this._lb_time.node.parent.y = -108 + 15 - 90
        //     this._img_light.node.y = 192 - 90
        //     this._img_bg.source = `activity/ui/5/tgzl_img_zhanlingdi1.png`
        //     //this._lb_title.node.y = 222 - 90
        //     this._heroDynamicModel.node.y = 50
        // } else {
        //     this._gp_top.active = true
        //     this._gp_bottom.active = true
        //     this._gp_top.y = -151
        //     this._gp_bottom.y = 18
        //     this._btn_buy.node.y = -340

        //     this._lb_time.node.parent.y = -270
        //     this._img_light.node.y = 187
        //     this._img_bg.source = `activity/ui/5/tgzl_img_zhanlingdi2.png`
        //     //this._lb_title.node.y = 193
        //     this._heroDynamicModel.node.y = 110
        // }

        this._gp_allRewards.dataProvider = GeneralConfig.convertRewardList(rewardsWaitGet)
        this._gp_rewards.dataProvider = GeneralConfig.convertRewardList(rewardsCanGet)

        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo)
            this._btn_buy.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
        else this._btn_buy.string = i18n`商品Id错误`

        this.decorateTimer(this._lb_time)

    }

    private buy() {
        let info = this.info
        let orderCode = this.data.orderCode || 1
        let allConfig = info.config

        let goodId = this.data.rechargeLevel

        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            let ext = {
                activityType: this.code,
                code: orderCode,
                productName: this.info.productName,
            }
            RechargeMgr.Ins.purchase(goodInfo, 2, orderCode + "", JSON.stringify(ext), ext)
            this.close()
        }
        else PopMgr.Ins.show(i18n`找不到商品信息`);
    }

    addEvents(): void {
        super.addEvents()
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.buy, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.buy, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
    }
}