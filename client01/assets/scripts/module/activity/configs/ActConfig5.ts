/*
 * @Descripttion: 主线关卡战令活动
 * @version: 
 * @Author: yf
 * @Date: 2022-07-01 10:18:31
 * @LastEditors: yf
 * @LastEditTime: 2022-08-29 11:51:51
 */
import { PerformType, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView5 } from "../view/ActView5";
import { ActView5Jump } from "../view/ActView5Jump";


@RegisterActConfig(EActivityType_Activity_Enum.HangUpSystemWarOrder)
export class ActConfig5 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.HangUpSystemWarOrder
    view = ActView5

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            let isPurchase = data.isPurchase
            let targeted: {
                hangUpCode: number,
                isFreeTarget: boolean,
                isBuyTarget: boolean,
            }[] = data.targeted || []

            let allConfig = info.config
            let orderCode = data.orderCode || 1
            let config = allConfig[orderCode - 1]
            let curId = HangUpModule.Ins.challengeInfo.sectionId

            if (!config) return false

            let canBuyTime = config[2]
            let triggerDt = data.triggerDt
            let curTime = TimerManager.Ins.getServerTime()

            if (!(curTime < triggerDt + canBuyTime)) {
                return false
            }

            let rewardConfigs = data.rewardsConfs
            let notice = false

            rewardConfigs.forEach((a: any) => {
                if (notice) return
                let needHangUpId = a[0]

                let status_free = REWARD_STATUS.UNAVAILABLE
                let status_buy = REWARD_STATUS.UNAVAILABLE
                if (curId >= needHangUpId) {
                    status_free = REWARD_STATUS.AVAILABLE
                    status_buy = REWARD_STATUS.AVAILABLE
                }

                let record = targeted.find(e => {
                    return e.hangUpCode == needHangUpId
                })
                if (record && record.isFreeTarget) {
                    status_free = REWARD_STATUS.RECEIVED
                }
                if (record && record.isBuyTarget) {
                    status_buy = REWARD_STATUS.RECEIVED
                }
                if (!isPurchase) {
                    status_buy = REWARD_STATUS.GO_RECHARGE
                }
                if (status_free == REWARD_STATUS.AVAILABLE || status_buy == REWARD_STATUS.AVAILABLE) {
                    notice = true
                }
            })

            return notice
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            let orderCode = UserCacheMgr.Ins.getBaseTypeData("Act5") || 0
            if ((newData.orderCode || 0) > orderCode) {
                UserCacheMgr.Ins.saveBaseTypeData("Act5", newData.orderCode)
                if (!ActivityModule.Ins.isViewHasOpen(code)) {

                    //审核服配置 通关战令弹窗
                    if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
                        return
                    }

                    UIMgr.Ins.open(ActView5Jump, UILayerType.View)
                    HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn)
                }
            }
            if (!ActivityModule.Ins.isOpen(code)) {
                //马上关会收不到事件导致不弹奖励
                setTimeout(() => {
                    ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.UPDATE_ENTR_VIEW)
                    HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn)
                }, 0);
            }
        },
        getEndDt: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return 0

            let orderCode = data.orderCode || 1
            let config = info.config[orderCode - 1]
            if (!config) return 0

            if (data.isPurchase) return 0

            let canBuyTime = config[2]
            let triggerDt = data.triggerDt
            return triggerDt + canBuyTime
        },
        isOpen: (code: EActivityType_Activity_Enum) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            let orderCode = data.orderCode || 1
            let config = info.config[orderCode - 1]
            if (!config) return false
            if (data.isPurchase) {
                let curId = HangUpModule.Ins.challengeInfo.sectionId

                let rewardConfigs = data.rewardsConfs
                let hasOne = false
                let targeted: {
                    hangUpCode: number,
                    isFreeTarget: boolean,
                    isBuyTarget: boolean,
                }[] = data.targeted || []
                rewardConfigs.forEach((a: any) => {
                    let needHangUpId = a[0]

                    let status = REWARD_STATUS.UNAVAILABLE
                    if (curId >= needHangUpId) {
                        status = REWARD_STATUS.AVAILABLE
                    }

                    let record = targeted.find(e => {
                        return e.hangUpCode == needHangUpId
                    })
                    if (record && record.isFreeTarget && record.isBuyTarget) {
                        status = REWARD_STATUS.RECEIVED
                    }
                    if (status != REWARD_STATUS.RECEIVED) {
                        hasOne = true
                    }
                })
                return hasOne
            } else {
                //没买的 过期就没了
                let canBuyTime = config[2]
                let triggerDt = data.triggerDt
                let curTime = TimerManager.Ins.getServerTime()

                return curTime < triggerDt + canBuyTime
            }
        },
    };

    setNoticeTree = (code: EActivityType_Activity_Enum) => {
        NoticeMgr.Ins.setChildType(NoticeType.Act5_Entrance, NoticeType.ALL_ACTIVITY[code])
    }; //设置红点父子关系
}