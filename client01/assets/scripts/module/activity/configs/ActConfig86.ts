import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView85 } from "../view/ActView85";


@RegisterActConfig(EActivityType_Activity_Enum.MonthGift)
export class ActConfig86 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.MonthGift
    view = ActView85

    moduleInfo = {
        getEndDt: (code: number) => {
            let data = ActivityModule.Ins.getData(code)
            if (data) {
                let serverTime = TimerManager.Ins.getServerTime(false)
                let date = new Date(serverTime * 1000)
                let month = date.getMonth()
                if (month == 11) {
                    date.setFullYear(date.getFullYear() + 1, 0, 1)
                } else {
                    date.setMonth(month + 1, 1)
                }
                date.setHours(0, 0, 0)
                let endDt = date.getTime() / 1000
                return endDt
            } else {
                return 0
            }
        }
    }
}