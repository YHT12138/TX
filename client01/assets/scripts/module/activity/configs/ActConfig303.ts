import { HonorOrderLevelLO } from "../../../config/HonorOrderLevelLO";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView303 } from "../view/ActView303";


@RegisterActConfig(EActivityType_Activity_Enum.HonorOrder)
export class ActConfig303 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.HonorOrder
    view = ActView303

    moduleInfo = {

        noticeFunc(code: number) {
            let data = ActivityModule.Ins.getData(code)
            let level = data.level
            let wasBought = data.wasBought
            let normalRecord = data.normalRecord || []
            let honorRecord = data.honorRecord || []
            let config = HonorOrderLevelLO.store
            let notice = false
            config.foreach((key, c) => {
                if (notice) return
                if (c.activityType == code) {
                    let status_free = REWARD_STATUS.UNAVAILABLE
                    let status_pay = REWARD_STATUS.UNAVAILABLE

                    if (level >= c.level) {
                        status_free = REWARD_STATUS.AVAILABLE
                        status_pay = REWARD_STATUS.AVAILABLE
                    }

                    if (normalRecord.indexOf(c.code) >= 0) {
                        status_free = REWARD_STATUS.RECEIVED
                    }
                    if (honorRecord.indexOf(c.code) >= 0) {
                        status_pay = REWARD_STATUS.RECEIVED
                    }
                    if (!wasBought) {
                        status_pay = REWARD_STATUS.GO_RECHARGE
                    }
                    if (status_free == REWARD_STATUS.AVAILABLE || status_pay == REWARD_STATUS.AVAILABLE) {
                        notice = true
                    }
                }
            })
            return notice
        }
    }
    setNoticeTree = () => {
        NoticeMgr.Ins.setChildType(NoticeType.Act_Honor_Entrance, NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.HonorOrder])
    }
}