import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView33 } from "../view/ActView33";
import { ActView33RewardView } from "../view/ActView33RewardView";


@RegisterActConfig(EActivityType_Activity_Enum.ModuleWarOrder)
export class ActConfig33 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ModuleWarOrder
    view = ActView33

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
            let config = allConfig.find((e) => {
                return e[0] == orderCode;
            });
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

            return true
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            let elInfo = ActivityElementLO.get(code);
            if (elInfo) {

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
                        if (this.moduleInfo.isOpen(code) && !data.isPurchase) {
                            UIMgr.Ins.open(ActView33RewardView, UILayerType.View, { tip: i18n('前往'), activityCode: code });
                            let cur = TimerManager.Ins.getServerTime(false);
                            let date = new Date(cur * 1000)
                            date.setHours(0, 0, 0)
                            let save = Math.floor(date.getTime() / 1000)
                            UserCacheMgr.Ins.saveData(`Act${code}`, { time: save })
                        }
                    }
                }
            }



            return newData;
        },
    }

    setNoticeTree = (code: EActivityType_Activity_Enum) => {
        NoticeMgr.Ins.setChildType(NoticeType.ArenaMain, NoticeType.ALL_ACTIVITY[code])
    };
}