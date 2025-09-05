import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView88 } from "../view/ActView88";


@RegisterActConfig(EActivityType_Activity_Enum.DiamondGifts)
export class ActConfig85 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.DiamondGifts
    view = ActView88

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!data || !data.targeted) {
                return false
            }

            let targeted = data.targeted;
            let content = info.config
            let config = content

            let find = false

            for (let i = 0; i < config.length; i++) {
                if (find) break
                let item = config[i];
                let id = item[0]
                let costs = item[2]
                let buyTimes = item[3]

                if (costs[0][2] == 0) {
                    find = true
                    let hasBuy = 0
                    for (let index in targeted) {
                        let item = targeted[index]
                        if (item.code == id) {
                            hasBuy = item.times
                            break;
                        }
                    }
                    if (hasBuy >= buyTimes) {
                        find = false
                    }
                }
            }

            return find
        }
    }
}