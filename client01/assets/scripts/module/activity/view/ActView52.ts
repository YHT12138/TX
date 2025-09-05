/*
 * @Descripttion: 累充
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2021-11-23 15:28:04
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";


@RefClass
export class ActView52 extends ActCommonListView {

    public getDataList() {
        let info = this.info
        let data = this.data

        if (!info || !data) return []
        let allConfig = info.config
        let curAmount = data.amount
        let targeted = JSON.parse(data.targeted)
        if (!targeted[0]) targeted = []
        let curCycle = data.curCycle || 1
        let config: any
        for (let index in allConfig[1]) {
            let item = allConfig[1][index]
            if (item[0] == curCycle) {
                config = item[1]
                break
            }
        }
        if (!config) return []
        let dataList: ActivityDataItem[] = []
        let curStage = 1
        for (let key in config) {
            let item = config[key]
            let targetAmount = item[1]
            let rewards = (item[2])
            let stage = item[3] || 1

            let status = REWARD_STATUS.AVAILABLE
            if (targeted.indexOf(item[0]) != -1) {
                status = REWARD_STATUS.RECEIVED
            } else if (curAmount < targetAmount) {
                status = REWARD_STATUS.GO_RECHARGE
            }
            let title = i18n`累计充值 ${item[1]}元可领取`
            let codeList = []
            if (codeList.indexOf(this.code) >= 0) {
                title = i18n`今日充值任意金额可领取`
            }
            let data: ActivityDataItem = {
                activityCode: this.code,
                id: item[0],
                title: item[1] ? title : i18n("免费领取"),
                key: item[1] ? curAmount : undefined,
                max: targetAmount,
                rewards: rewards,
                status: status,
                btnFunc: this.onBtnTap
            }
            if (stage > curStage) {
                //下一阶段
                let isAllGet = true
                dataList.forEach(e => {
                    if (e.status != REWARD_STATUS.RECEIVED) isAllGet = false
                })
                if (isAllGet) {
                    //全领了
                    if (config[parseInt(key) + 1]) {
                        //还有
                        curStage = stage
                        dataList.splice(0, dataList.length)
                        dataList.push(data)
                    } else {
                        //没了
                        dataList.push(data)
                        break;
                    }
                } else {
                    break
                }
            } else {
                dataList.push(data)
            }
        }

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
                    jsonArgs: JSON.stringify({ id: data.id })
                });
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.GO_RECHARGE:
                JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Recharge)
                break
        }
    }

}