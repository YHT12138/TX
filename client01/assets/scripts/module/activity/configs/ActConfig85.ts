import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView85 } from "../view/ActView85";


@RegisterActConfig(EActivityType_Activity_Enum.WeekGift)
export class ActConfig85 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.WeekGift
    view = ActView85

    moduleInfo = {
        getEndDt: (code: number) => {
            let data = ActivityModule.Ins.getData(code)
            if (data) {
                let serverTime = TimerManager.Ins.getServerTime(false)
                let date = new Date(serverTime * 1000)
                let day = date.getDay()
                if (day == 0) day = 7
                let targetDate = new Date((serverTime + (7 - day) * 24 * 3600) * 1000)
                targetDate.setHours(23, 59, 59)
                let endDt = targetDate.getTime() / 1000
                return endDt
            } else {
                return 0
            }
        }
    }
}