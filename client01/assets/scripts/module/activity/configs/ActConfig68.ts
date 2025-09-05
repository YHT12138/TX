import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView68 } from "../view/ActView68";


@RegisterActConfig(EActivityType_Activity_Enum.DailyLogin)
export class ActConfig68 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.DailyLogin
    view = ActView68

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            let config = info.config

            let loginday = data.curDay
            let targeted = data.targeted || []

            for (let index in config) {
                let item = config[index]
                let id = item[0]

                let status = REWARD_STATUS.UNAVAILABLE
                if (targeted.indexOf(id) >= 0) {
                    status = REWARD_STATUS.RECEIVED
                } else if (loginday >= item[1]) {
                    status = REWARD_STATUS.AVAILABLE
                }
                if (status == REWARD_STATUS.AVAILABLE) {
                    return true
                }
            }
            return false
        }
    }


    setNoticeTree = (code: number) => {
		//端午节的
        if (code == 2068) {
            NoticeMgr.Ins.setChildType(NoticeType.DRAGONFESTIVAL, NoticeType.ALL_ACTIVITY[code])
        }
    }
}