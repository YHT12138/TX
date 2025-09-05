
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView45 } from "../view/ActView45";

@RegisterActConfig(EActivityType_Activity_Enum.ChristmasWeekCard)
export class ActConfig45 implements ActivityConfigInterface {

    code = EActivityType_Activity_Enum.ChristmasWeekCard;
    view = ActView45;

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            let data = ActivityModule.Ins.getData(code);
            if (!info || !data) return false;
            if (!data.isBuy) {
                return false
            }
            let startTime = info.startDt
            let cur = TimerManager.Ins.getServerTime()
            let curDay = Math.floor((cur - startTime) / (60 * 60 * 24)) + 1

            let targeted = data.targeted;
            let targetLength = Object.keys(targeted).length;
            if (targetLength == 0) {
                targeted = [];
            }
            let reward_list = info.config[1]
            for (let i = 0; i < reward_list.length; i++) {
                let a = reward_list[i]
                let day = a[0]
                if (curDay >= day && !targeted.includes(day)) {
                    return true
                }
            }
            return false
        },
    }
}