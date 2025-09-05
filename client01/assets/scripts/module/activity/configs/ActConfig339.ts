/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-10-26 15:24:51
 * @LastEditors: yf
 * @LastEditTime: 2022-10-26 15:29:04
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";

@RegisterActConfig(EActivityType_Activity_Enum.LiveTask)
export class ActConfig339 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LiveTask;
    view = undefined;

    moduleInfo = {
        // 红点检测逻辑，每次活动数据更新时调用							
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)

            if (!info || !data) return false

            let config = []
            let tasks = data.tasks
            let serverTime = TimerManager.Ins.getServerTime()
            info.config[0].forEach(e => {
                let beginTime = e[4][0] || Number.MIN_VALUE
                let endTime = e[4][1] || Number.MAX_VALUE

                if (serverTime >= beginTime && serverTime <= endTime) {
                    config.push(e)
                }
            })


            let getKeyAndTargeted = (code: number, type: number) => {
                let key = 0
                let targeted = false
                for (let index in tasks) {
                    let e = tasks[index]
                    if (e.code == code && e.taskSubType == type) {
                        key = e.key
                        targeted = e.targeted
                    }
                }
                return { key: key, targeted: targeted }
            }

            let notice = false
            config.forEach(e => {
                let code = e[0]
                let type = e[1]
                let target = e[2]

                let keyAndTargeted = getKeyAndTargeted(code, type)

                let status = REWARD_STATUS.UNAVAILABLE
                if (keyAndTargeted.key >= target[0])
                    status = REWARD_STATUS.AVAILABLE
                if (keyAndTargeted.targeted)
                    status = REWARD_STATUS.RECEIVED

                if (status == REWARD_STATUS.AVAILABLE)
                    notice = true
            })
            return notice
        },

    }

    //设置红点父子关系
    setNoticeTree = (code: EActivityType_Activity_Enum) => {
        NoticeMgr.Ins.setChildType(NoticeType.LIVE_STEAM_ENTRANCE, NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LiveTask])
    }

}