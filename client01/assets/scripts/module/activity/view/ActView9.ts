/*
 * @Descripttion: 月卡
 * @version: 
 * @Author: yf
 * @Date: 2021-10-19 11:38:43
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:34:49
 */
import { ListView } from "../../../component/ui/list/ListView";
import { VipUpgradeLO } from "../../../config/VipUpgradeLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { PlayerModule } from "../../player/PlayerModule";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView9 extends ActivityBaseView {
    private _lb_time: cc.Label;
    private _gp_rewards9: ListView;
    private _btn_ope9: CommonButtonComponent;
    private _gp_rewards92: ListView;
    private _btn_ope92: CommonButtonComponent;
    private _lb_eDayGet9: cc.Label;
    private _lb_eDayGet92: cc.Label;
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView9`
    }

    init(root: cc.Node) {
        super.init(root)
        this._gp_rewards9 = this.ResBase.getComponent("gp_rewards9", ListView);
        this._btn_ope9 = this.ResBase.getComponent("btn_ope9", CommonButtonComponent);
        this._gp_rewards92 = this.ResBase.getComponent("gp_rewards92", ListView);
        this._btn_ope92 = this.ResBase.getComponent("btn_ope92", CommonButtonComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._lb_eDayGet9 = this.ResBase.getComponent("lb_eDayGet9", cc.Label);
        this._lb_eDayGet92 = this.ResBase.getComponent("lb_eDayGet92", cc.Label);
    }

    public updateView(params?: any) {
        super.updateView(params)

        this.update9()
        this.update92()
    }

    update9() {
        let code = EActivityType_Activity_Enum.MonthCard
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)

        if (!info || !data) {
            console.error("没有活动数据，code:", code)
        }
        let config = info.config
        let buyDt = data.buyDt
        let received = !!data.giftDt

        let serverTime = TimerManager.Ins.getServerTime()
        let remainingDay = 0
        if (buyDt + config[1] * 86400 - serverTime > 0)
            remainingDay = Math.floor((buyDt + config[1] * 86400 - serverTime) / 86400)

        this._lb_eDayGet9.string = config[3][0][2] + ""

        let needImg = false
        if (!buyDt || remainingDay <= 0) {
            //未激活
            let cardInfo = RechargeModule.Ins.getGoodInfo(config[0])
            this._btn_ope9.string = LanguageUtils.getInstance().getPriceTextByLan(cardInfo.price);

            this._btn_ope9.node.active = true
            this._lb_time.node.parent.active = false
        } else {
            //激活
            if (!received) {
                //未领取
                this._btn_ope9.string = i18n("领取")
                this._btn_ope9.node.active = true
                this._lb_time.node.parent.active = false
            } else {
                //已领取
                needImg = true
                this._lb_time.string = i18n`${remainingDay}天`
                this._lb_time.node.parent.active = true
                this._btn_ope9.node.active = false
            }
        }

        let arr = []
        let rewards = GeneralConfig.convertRewardList(config[2])
        rewards.forEach(e => {
            arr.push({
                vo: e,
                iconSource: needImg ? "ui/gacha/yxzh_txt_yihuode.png" : ""
            })
        })
        this._gp_rewards9.dataProvider = arr
    }

    update92() {
        let code = EActivityType_Activity_Enum.WholeLifeCard
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)

        if (!info || !data) {
            console.error("没有活动数据，code:", code)
        }

        let curVipLevel = PlayerModule.Ins.playerVip.vipLevel || 1
        let vipConfig = VipUpgradeLO.get(curVipLevel)
        this._lb_eDayGet92.string = vipConfig.wholeLifeCardEmailRewards.entites[0].num + ""


        let config = info.config

        let needImg = false
        if (info && data && data.buyDt) {
            //已领取
            this._btn_ope92.string = i18n("已购买")
            this._btn_ope92.color = BTN_COLOR.GRAY
            needImg = true
        } else {
            let cardInfo = RechargeModule.Ins.getGoodInfo(config[0])
            this._btn_ope92.string = LanguageUtils.getInstance().getPriceTextByLan(cardInfo.price);
            this._btn_ope92.color = BTN_COLOR.YELLOW
        }
        let arr = []
        let rewards = GeneralConfig.convertRewardList(config[1])
        rewards.forEach(e => {
            arr.push({
                vo: e,
                iconSource: needImg ? "ui/gacha/yxzh_txt_yihuode.png" : ""
            })
        })
        this._gp_rewards92.dataProvider = arr
    }

    public onOpeDoneHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code) return
        if (code == EActivityType_Activity_Enum.MonthCard || code == EActivityType_Activity_Enum.WholeLifeCard) {
            let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
            let data = JSON.parse(s2c.info)
            ActivityModule.Ins.setData(code, data)
            if (s2c.clientReward)
                EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
            if (code == EActivityType_Activity_Enum.MonthCard) {
                this.update9()
            } else {
                this.update92()
            }
        } else {
            return
        }
    }


    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == EActivityType_Activity_Enum.MonthCard) {
            this.update9()
        } else {
            this.update92()
        }
    }

    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        this._btn_ope9.addListener(BtnEventType.OnTouchTap, this.btnFunc9, this)
        this._btn_ope92.addListener(BtnEventType.OnTouchTap, this.btnFunc92, this)
    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.onOpeDoneHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._btn_ope9.removeListener(BtnEventType.OnTouchTap, this.btnFunc9, this)
        this._btn_ope92.removeListener(BtnEventType.OnTouchTap, this.btnFunc92, this)
    }


    btnFunc9() {
        let code = EActivityType_Activity_Enum.MonthCard
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)

        if (!info || !data) {
            console.error("没有活动数据，code:", code)
        }
        let config = info.config
        let buyDt = data.buyDt
        let received = !!data.giftDt

        let serverTime = TimerManager.Ins.getServerTime()
        let remainingDay = 0
        if (buyDt + config[1] * 86400 - serverTime > 0)
            remainingDay = Math.floor((buyDt + config[1] * 86400 - serverTime) / 86400)

        if (remainingDay <= 0) {
            //未激活
            this.purchaseMonthCard(EActivityType_Activity_Enum.MonthCard, info.config[0])
        } else {
            //激活
            if (!received) {
                //未领取
                ActivityModule.Ins.getCommonReward({ code: EActivityType_Activity_Enum.MonthCard });
            } else {
                //已领取
                PopMgr.Ins.show(i18n("已领取"))
            }
        }

    }
    btnFunc92() {
        let code = EActivityType_Activity_Enum.WholeLifeCard
        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)
        let buyDt = data.buyDt;

        if (buyDt) {
            PopMgr.Ins.show(i18n("已购买"))
        } else {
            this.purchaseMonthCard(EActivityType_Activity_Enum.WholeLifeCard, info.config[0])
        }
    }

    public purchaseMonthCard(code: number, goodId: number) {
        let info = ActivityModule.Ins.getInfo(code)
        let monthCard = RechargeModule.Ins.getGoodInfo(goodId)
        if (monthCard) {
            RechargeMgr.Ins.purchase(monthCard, 2, String(code), JSON.stringify({ activityType: String(code), code: code }), { activityType: String(code) })
        } else {
            PopMgr.Ins.show(i18n("尚未获取月卡信息，请稍后再试"))
        }
    }

}