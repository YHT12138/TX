import { ActivityTaskLO } from "../../../config/ActivityTaskLO";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView303 } from "../view/ActView303";


@RegisterActConfig(EActivityType_Activity_Enum.HonorOrderTask)
export class ActConfig303 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.HonorOrderTask
    view = ActView303

    moduleInfo = {
        noticeFunc(code: number) {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            let config = info.config
            let taskL: { key: number, isTarget: boolean, code: number }[] = data.taskL || []

            for (let index in config[0]) {
                let taskCode = config[0][index]
                let taskConfig = ActivityTaskLO.get(taskCode)
                let key = 0
                let isTarget = false
                let max = JSON.parse(taskConfig.target)[0]
                for (let i = 0; i < taskL.length; i++) {
                    if (taskL[i].code == taskCode) {
                        key = taskL[i].key
                        isTarget = !!taskL[i].isTarget
                    }
                }
                let status = REWARD_STATUS.UNAVAILABLE
                if (isTarget) {
                    status = REWARD_STATUS.RECEIVED
                } else if (key >= max) {
                    status = REWARD_STATUS.AVAILABLE
                }
                if (status == REWARD_STATUS.AVAILABLE) return true
            }
            return false
        }
    }
    setNoticeTree = () => {
        NoticeMgr.Ins.setChildType(NoticeType.Act_Honor_Entrance, NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.HonorOrderTask])
    }
}