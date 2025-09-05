/*
 * @Descripttion: 主线关卡战令活动
 * @version:
 * @Author: yf
 * @Date: 2022-07-01 10:18:31
 * @LastEditors: yf
 * @LastEditTime: 2022-11-24 14:48:29
 */
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView123 } from "../view/ActVIew123";
import { ActView123RewardView } from "../view/ActView123RewardView";
import { ActView123UpLevelView } from "../view/ActView123UpLevelView";


@RegisterActConfig(EActivityType_Activity_Enum.ExperienceWarOrder)
export class ActConfig123 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ExperienceWarOrder
    view = ActView123

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            let isPurchase = data.isPurchase
            let targeted: {
                level: number,
                isFreeTarget: boolean,
                isBuyTarget: boolean,
            }[] = data.targeted || []

            let allConfig = info.config
            let orderCode = data.orderCode || 1
            let config = allConfig[orderCode - 1]
            let curId = data.level

            if (!config) return false

            let canBuyTime = config[2]
            let triggerDt = data.triggerDt
            let curTime = TimerManager.Ins.getServerTime()

            if (!(curTime < triggerDt + canBuyTime)) {
                return false
            }

            let rewardConfigs = config[4]
            let notice = false

            rewardConfigs.forEach((a: any) => {
                if (notice) return
                if (curId >= a[0]) {
                    let record = targeted.find(e => {
                        return e.level == a[0]
                    })
                    if (!record) {
                        notice = true
                    }
                    else {
                        if (isPurchase && !record.isBuyTarget) {
                            notice = true
                        }
                    }
                }
            })

            return notice
        },


        getEndDt: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            if (!data) return 0
            let startTime = data?.triggerDt
            if (startTime) {
                let info = ActivityModule.Ins.getInfo(code);
                let hasTime = Number(info.config[0][2])
                let endTIme = hasTime + startTime
                if (endTIme > info.endDt) {
                    endTIme = info.endDt
                }
                return endTIme
            }
            return 0
        },


        isOpen: (code: EActivityType_Activity_Enum) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            if (Object.keys(data).length == 0) {
                return false
            }
            let startDt = PlayerModule.Ins.playerInfo?.createDt;
            if (!startDt) {
                return false
            }

            let startTime = data?.triggerDt
            if (startTime) {
                let info = ActivityModule.Ins.getInfo(code);
                let hasTime = Number(info.config[0][2])
                let endTIme = hasTime + startTime

                let serverTime = TimerManager.Ins.getServerTime()
                let leftTime = endTIme - serverTime
                if (leftTime <= 0) {
                    return false
                }
            }


            let date = new Date(GameMgr.Ins.changeLocalTime(startDt) * 1000)
            date.setHours(0, 0, 0)
            startDt = Math.floor(date.getTime() / 1000)


            let allConfig = info.config
            let orderCode = data.orderCode || 1
            let config = allConfig[orderCode - 1]
            let curTime = TimerManager.Ins.getServerTime();
            let day = Math.floor((curTime - startDt) / (60 * 60 * 24))
            if (day < config[3]) {
                return false
            }
            return true
        },


        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {

            let orderCode: any = UserCacheMgr.Ins.getData(`Act${code}`) || 0
            let pass = false
            if (orderCode && orderCode.time) {
                let cur = TimerManager.Ins.getServerTime();
                let saveTime = orderCode.time
                let day = Math.floor((cur - saveTime) / (60 * 60 * 24))
                if (day >= 1) {
                    pass = true
                }
            }

            if (orderCode == 0 || pass) {
                if (!ActivityModule.Ins.isViewHasOpen(code)) {
                    let data = ActivityModule.Ins.getData(code)
                    if (ActivityModule.Ins.isOpen(this.code) && !data.isPurchase) {
                        UIMgr.Ins.open(ActView123RewardView, UILayerType.View, { activityCode: this.code, isGo: true })
                        let cur = TimerManager.Ins.getServerTime(false);
                        let date = new Date(cur * 1000)
                        date.setHours(0, 0, 0)
                        let save = Math.floor(date.getTime() / 1000)
                        UserCacheMgr.Ins.saveData(`Act${code}`, { time: save })
                    }
                }
            }
        },


        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (oldData && newData) {
                let cur = newData.level
                let old = oldData.level
                if (cur > old) {
                    //UIMgr.Ins.open(ActView123UpLevelView, UILayerType.PopTip, [cur, old, code])
                }
            }

            return newData
        },

    }

}