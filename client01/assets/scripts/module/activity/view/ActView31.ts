import { Stats } from "original-fs";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { STalkBtNodeParser } from "../../story/behavior_extends/parsers/action/STalkBtNodeParser";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";


@RefClass
export class ActView31 extends ActCommonListView {

    public getDataList() {
        if (!this.code) return [];
        let info = this.info;
        let data = this.data;
        if (!info || !data) return [];
        this._buyNode.active = true
        let dataList: ActivityDataItem[] = [];
        let isBuy = data.isBuy
        this._funBuy = this.buyFunc.bind(this)
        let goodId = info.config[2]
        let monthCard = RechargeModule.Ins.getGoodInfo(goodId)
        if (monthCard && !isBuy) {
            this._ColorBtn_buy.string = LanguageUtils.getInstance().getPriceTextByLan(monthCard.price)
            this._tip_buy.node.parent.active = true
            this._tip_buy.string = i18n('Ps:购买后可领取之前的所有奖励')
            this._ColorBtn_buy.color = BTN_COLOR.YELLOW
        }
        else {
            this._ColorBtn_buy.string = i18n('已购买')
            this._tip_buy.node.parent.active = false
            this._ColorBtn_buy.color = BTN_COLOR.GRAY
        }
        this._ColorBtn_buy.node.scale = 0.8
        let hasGet = []
        let target = data.targeted
        if (Object.keys(target).length > 0) {
            hasGet = target
        }

        let startTime = info.startDt
        let cur = TimerManager.Ins.getServerTime()
        let curDay = Math.floor((cur - startTime) / (60 * 60 * 24)) + 1

        let rewardConfig = info.config[1]
        rewardConfig.forEach((value) => {
            let day = value[0]
            let btnLb = i18n('未购买')
            let status = REWARD_STATUS.UNAVAILABLE
            if (day > curDay) {
                btnLb = i18n('未开启')
            }

            if (isBuy) {
                if (!hasGet.includes(day)) {
                    if (day <= curDay) {
                        status = REWARD_STATUS.AVAILABLE
                        btnLb = i18n('领取')
                    }
                    else {
                        status = REWARD_STATUS.UNAVAILABLE
                        btnLb = i18n('未开启')
                    }

                }
                else {
                    status = REWARD_STATUS.RECEIVED
                    btnLb = i18n('已领取')
                }
            }
            let data: ActivityDataItem = {
                activityCode: this.code,
                id: day,
                title: i18n`第${day}天奖励`,
                status: status,
                rewards: value[1],
                btnFunc: this.onBtnTap,
                btnLabel: btnLb
            }
            dataList.push(data)
        })
        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })

        return dataList;
    }


    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ day: data.id })
                })
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`未满足条件`)
                break
        }




    }

    //买东西
    buyFunc() {
        let isBuy = this.data.isBuy
        if (isBuy) {
            PopMgr.Ins.show(i18n('已购买'))
        }
        else {
            let code = this.code
            let goodId = this.info.config[2]
            let monthCard = RechargeModule.Ins.getGoodInfo(goodId)
            let ext = {
                activityType: String(code),
                code: code,
                productName: this.info.productName,

            }
            RechargeMgr.Ins.purchase(monthCard, 2, String(code), JSON.stringify(ext), ext)
        }

    }
}

