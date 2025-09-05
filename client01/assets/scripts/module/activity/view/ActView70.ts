/*
 * @Descripttion: 充值礼包
 * @version: 
 * @Author: yf
 * @Date: 2021-10-19 11:38:43
 * @LastEditors: yf
 * @LastEditTime: 2022-07-29 13:50:56
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";


@RefClass
export class ActView70 extends ActCommonListView {
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView85`
    }
    public getDataList() {
        if (!this.code) return
        let clientconfig = ActivityConfig.Ins.getConfig(this.code)
        if (!clientconfig) return

        let info = this.info
        let data = this.data
        if (!info || !data) return

        let targeted = data.targeted || []
        if (!targeted[0]) targeted = []

        let dataList = []

        let serverConfig = info.config

        let curCycle = TimerManager.Ins.caculateRound(info.startDt, serverConfig[0] * 86400)
        if (curCycle && clientconfig.moduleInfo && clientconfig.moduleInfo.cycle) {
            for (let index in serverConfig[1]) {
                let item = serverConfig[1][index]
                if (item[0] == curCycle) {
                    serverConfig = item[1]
                    break
                }
            }
        }
        let price2img = {
            6: "activity/ui/huodong_img_libaolb0.png",
            30: "activity/ui/huodong_img_libaolb1.png",
            68: "activity/ui/huodong_img_libaolb2.png",
            98: "activity/ui/huodong_img_libaolb3.png",
            128: "activity/ui/huodong_img_libaolb4.png",
            328: "activity/ui/huodong_img_libaolb5.png",
            648: "activity/ui/huodong_img_libaolb6.png",
        }
        serverConfig.forEach(item => {
            let id = item[0]
            let rewards = item[1]
            let canbuy = item[2]

            let GoodInfo = RechargeModule.Ins.getGoodInfo(id)

            let key = 0
            targeted.forEach((e) => {
                if (e.id == id)
                    key = e.num
            })

            let status = REWARD_STATUS.CANBUY
            if (key >= canbuy) {
                status = REWARD_STATUS.HASBUY
            }

            let dataItem: ActivityDataItem = {
                activityCode: this.code,
                bg: price2img[GoodInfo.price],
                id: id,
                title: "",
                tip: `${key}/${canbuy}`,
                status: status,
                rewards: rewards,
                btnFunc: this.btnFunc
            }
            dataList.push(dataItem)
        })

        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })

        return dataList
    }


    btnFunc(data: ActivityDataItem) {
        //没用的活动？
        let status = data.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                let goodInfo = RechargeModule.Ins.getGoodInfo(data.id)
                if (!goodInfo) {
                    PopMgr.Ins.show(i18n("找不到商品信息"))
                    return
                }
                RechargeMgr.Ins.purchase(goodInfo, 2, data.ext, JSON.stringify({ activityType: data.activityCode, code: data.id }),
                    { activityType: data.activityCode, code: data.id })
                break
            case REWARD_STATUS.HASBUY:
                PopMgr.Ins.show(i18n`已购买`)
                break
        }

    }

}