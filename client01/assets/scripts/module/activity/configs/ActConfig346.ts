/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-12-14 14:18:04
 * @LastEditors: yf
 * @LastEditTime: 2022-12-19 11:36:47
 */

import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView346 } from "../view/346/ActView346";


@RegisterActConfig(EActivityType_Activity_Enum.SdBlessing)
export class ActConfig346 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.SdBlessing
    view = ActView346


    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(this.code);
            let data = ActivityModule.Ins.getData(this.code);
            if (!info || !data) return false

            let config = info.config

            let tasksData = data.tasks || []

            let tasksConfig = config[0]
            let taskArr = []
            let notice = false
            tasksConfig.forEach((e: any, index: number) => {
                let code = e[0]
                let target = e[1][0]
                let key = 0
                let status = REWARD_STATUS.UNAVAILABLE

                for (let index in tasksData) {
                    let item = tasksData[index]
                    if (item.code == code) {
                        key = item.key
                        if (key >= target) {
                            status = REWARD_STATUS.AVAILABLE
                        }
                        if (item.gReward) {
                            status = REWARD_STATUS.RECEIVED
                        }
                    }
                }
                if (status == REWARD_STATUS.AVAILABLE)
                    notice = true
                taskArr.push({
                    code: code,
                    status: status,
                })
            })

            if (notice) return true

            let gRewards = data.gRewards || {}

            let boxsConfig = config[1]
            let boxArr = []

            boxsConfig.forEach((e: any, index: number) => {
                let code = e[0]
                let conditions: number[] = e[2]

                let status = REWARD_STATUS.UNAVAILABLE

                let allDone = true
                conditions.forEach(condition => {
                    taskArr.forEach(e => {
                        if (e.code == condition && e.status == REWARD_STATUS.UNAVAILABLE) {
                            allDone = false
                        }
                    })
                })
                if (allDone) status = REWARD_STATUS.AVAILABLE

                if (gRewards[code - 1]) {
                    status = REWARD_STATUS.RECEIVED
                }
                boxArr.push({
                    code: code,
                    status: status
                })

                if (status == REWARD_STATUS.AVAILABLE)
                    notice = true
            })
            if (notice) return true

            let allDone = true
            boxArr.forEach(e => {
                if (e.status == REWARD_STATUS.UNAVAILABLE)
                    allDone = false
            })

            if (allDone && !data.bigReward)
                return true
            return false
        },

    }
}