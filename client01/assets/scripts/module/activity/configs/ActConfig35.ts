import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act35ConfigType, Act35DataType } from "../types/ActivityClientEnum";
import { ActView35 } from "../view/ActView35";

@RegisterActConfig(EActivityType_Activity_Enum.FootballQuiz)
export class ActConfig35 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.FootballQuiz;
    view = ActView35;

    moduleInfo = {
        isOpen: (code: EActivityType_Activity_Enum) => {
            let data = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) return false;

            let serverTime = TimerManager.Ins.getServerTime();
            let endDt = info.endDt;
            let leftTime = endDt - serverTime;
            if (leftTime <= 0) {
                return false;
            }
            return true;
        },
        noticeFunc: (code: EActivityType_Activity_Enum) => {
            let data = ActivityModule.Ins.getData(code) as Act35DataType;
            let info = ActivityModule.Ins.getInfo(code);
            if (!data || !info) return false;

            let ret: boolean = false;
            let config = info.config as Act35ConfigType;
            let serverTime = TimerManager.Ins.getServerTime();
            let leftTime = (info.startDt + config[2]) - serverTime;
            if (leftTime > 0) {
                ret = !data.vote
            }
            return ret;
        }
    }
}