/*
 * @Descripttion: 7日登陆
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-09-06 16:26:26
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListPanel } from "./ActCommonListPanel";


@RefClass
export class ActView68 extends ActCommonListPanel {

    public getDataList() {
        let info = this.info
        let data = this.data
        if (!info || !data) return []
        let config = info.config

        let dataList = []
        let loginday = data.curDay
        let targeted = data.targeted || []

        config.forEach((item: any) => {
            let id = item[0]
            let targetDay = item[1]
            let rewards = item[2] || []

            let status = REWARD_STATUS.UNAVAILABLE
            if (targeted.indexOf(id) >= 0) {
                status = REWARD_STATUS.RECEIVED
            } else if (loginday >= item[1]) {
                status = REWARD_STATUS.AVAILABLE
            }

            let info: ActivityDataItem = {
                activityCode: this.code,
                id: targetDay,
                title: i18n`第${targetDay}天可领`,
                ext: {},
                status: status,
                rewards: rewards,
                btnFunc: this.onBtnTap,
                max: config.length,
                key: loginday
            }
            dataList.push(info)
        })


        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })
        return dataList
    }


    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ code: data.id })
                });
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`未满足条件`)
                break
        }
    }

}