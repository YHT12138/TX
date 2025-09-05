/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-10 11:22:53
 * @LastEditors: yf
 * @LastEditTime: 2023-01-10 14:13:28
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView350 } from "../view/newYear/ActView350";


@RegisterActConfig(EActivityType_Activity_Enum.SpringFestivalRedpacket)
export class ActConfig350 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.SpringFestivalRedpacket
    view = ActView350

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
}