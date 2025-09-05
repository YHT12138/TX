/*
 * @Descripttion: 钻石礼包
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2021-11-23 17:35:15
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";


@RefClass
export class ActView130 extends ActCommonListView {

    public getDataList() {
        let info = this.info
        let data = this.data
        if (!info || !data) return

        let config = info.config
        let dataList = []
        //    [礼包配置, 累冲配置]

        //     礼包配置: [[code, 商品id, 奖励, 可购买次数]]
        let giftTargeted = data.giftTargeted || []
        if (!giftTargeted[0]) giftTargeted = []
        config[0].forEach(item => {
            let id = item[0]
            let goodId = item[1]
            let rewards = item[2]
            let buyTimes = item[3]
            let hasBuy = 0
            giftTargeted && giftTargeted.forEach(t => {
                if (t[0] == id) hasBuy = t[1]
            })
            let status = REWARD_STATUS.CANBUY
            if (hasBuy >= buyTimes) {
                status = REWARD_STATUS.HASBUY
            }
            let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)

            let info: ActivityDataItem = {
                activityCode: this.code,
                id: id,
                title: goodInfo ? i18n`${goodInfo.price}元礼包` : i18n`找不到商品信息`,
                key: hasBuy,
                max: buyTimes,
                status: status,
                rewards: rewards,
                ext: { index: 1, goodId: goodId },
                btnFunc: this.onGoodBuy
            }
            dataList.push(info)
        })
        //     累冲配置: [[累冲金额, 奖励]]

        let amount = data.amount || 0
        let rechargeTargeted = data.rechargeTargeted || []
        if (!rechargeTargeted[0]) rechargeTargeted = []
        config[1].forEach(item => {
            let needRechargeAmount = item[0]
            let rewards = item[1]
            let status = REWARD_STATUS.UNAVAILABLE
            if (rechargeTargeted.indexOf(needRechargeAmount) >= 0) {
                status = REWARD_STATUS.RECEIVED
            } else if (amount >= needRechargeAmount) {
                status = REWARD_STATUS.AVAILABLE
            }
            let info: ActivityDataItem = {
                activityCode: this.code,
                id: needRechargeAmount,
                title: i18n`累充${LanguageUtils.getInstance().getPriceTextByLan(needRechargeAmount)}`,
                key: amount,
                max: needRechargeAmount,
                status: status,
                rewards: rewards,
                ext: { index: 2 },
                btnFunc: this.onRechargeTarget
            }
            dataList.push(info)
        })

        dataList.sort((a, b) => {
            if (a.ext.index != b.ext.index)
                return a.ext.index - b.ext.index
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })
        return dataList
    }

    onGoodBuy(data: ActivityDataItem) {
        let status = data.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                let goodInfo = RechargeModule.Ins.getGoodInfo(data.ext.goodId)
                RechargeMgr.Ins.purchase(goodInfo, 2, data.id + "", JSON.stringify({ activityType: data.activityCode }),
                    { activityType: data.activityCode })
                break
            case REWARD_STATUS.HASBUY:
                PopMgr.Ins.show(i18n`已购买`)
                break
        }
    }

    onRechargeTarget(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ id: data.id })
                });
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已购买`)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`累充金额不足`)
                break
        }
    }

}