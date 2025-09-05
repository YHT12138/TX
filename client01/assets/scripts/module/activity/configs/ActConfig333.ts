import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView333 } from "../view/ActView333";


@RegisterActConfig(EActivityType_Activity_Enum.NewSignIn)
export class ActConfig333 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NewSignIn
    view = ActView333

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            let count = data.count || 0;        //今日已领取次数        
            let dayIndex = data.dayIndex || 0;  //已领取的天数
            let config = info.config

            let serverTime = TimerManager.Ins.getServerTime(false)
            let date = new Date(serverTime * 1000)
            let month = date.getMonth() + 1 //从0开始
            let day = date.getDate()

            for (let i = 0; i < config[0].length; i++) {
                let item = config[0][i];
                if (item[0] != month) continue
                for (let j = 0; j < item[1].length; j++) {
                    let status = REWARD_STATUS.UNAVAILABLE
                    if (j > dayIndex) {
                        status = REWARD_STATUS.UNAVAILABLE
                    } else if (j < dayIndex) {
                        status = REWARD_STATUS.RECEIVED
                    } else if (count >= 1) {
                        if (j < day) {
                            status = REWARD_STATUS.CANBUY
                        } else {
                            status = REWARD_STATUS.UNAVAILABLE
                        }
                    } else {
                        status = REWARD_STATUS.AVAILABLE
                    }
                    if (status == REWARD_STATUS.AVAILABLE) return true
                }

            }
            return false

        }
    }
}