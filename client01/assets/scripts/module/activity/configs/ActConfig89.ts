import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView89 } from "../view/ActView89";


@RegisterActConfig(EActivityType_Activity_Enum.ItemGifts)
export class ActConfig89 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ItemGifts
    view = ActView89

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            let targeted = data.targeted;
            let content = info.config

            let curCycle = TimerManager.Ins.caculateRound(info.startDt, content[0] * 86400)
            let config
            for (let index in content[1]) {
                let item = content[1][index]
                if (item[0] == curCycle) {
                    config = item[1]
                    break
                }
            }
            if (!config) return false
            for (let i = 0; i < config.length; i++) {
                let item = config[i];
                let id = item[0]
                let costs = item[2]
                let buyTimes = item[3]

                let status = REWARD_STATUS.UNAVAILABLE
                let hasBuy = 0
                for (let index in targeted) {
                    let item = targeted[index]
                    if (item.id == id) {
                        hasBuy = item.num
                        break;
                    }
                }

                if (hasBuy >= buyTimes) {
                    status = REWARD_STATUS.RECEIVED
                } else if (EntityDataLoader.Ins.checkEnough(costs, false)) {
                    status = REWARD_STATUS.AVAILABLE
                }
                if (status == REWARD_STATUS.AVAILABLE) return true
            }
            return false
        }
    }
}