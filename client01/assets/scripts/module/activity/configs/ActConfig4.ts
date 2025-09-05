import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView4 } from "../view/ActView4";


@RegisterActConfig(EActivityType_Activity_Enum.LevelReward)
export class ActConfig4 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.LevelReward
    view = ActView4

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            let currentLevel = PlayerModule.Ins.playerInfo.level

            let targeted = data.targeted || [];
            let config = info.config

            for (let i = 0; i < config.length; i++) {
                let item = config[i];
                let targetLevel = item[0]

                let status = REWARD_STATUS.AVAILABLE
                if (currentLevel < targetLevel) {
                    status = REWARD_STATUS.UNAVAILABLE
                } else if (targeted.some(t => { return t.id == targetLevel && t.num > 0 })) {
                    status = REWARD_STATUS.RECEIVED
                }

                if (status == REWARD_STATUS.AVAILABLE)
                    return true
            }
            return false
        }
    }
}