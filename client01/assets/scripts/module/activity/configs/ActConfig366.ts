/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-07-14 14:24:39
 * @LastEditors: yf
 * @LastEditTime: 2023-07-14 17:54:12
 */
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView366 } from "../view/ActView366";

@RegisterActConfig(EActivityType_Activity_Enum.DaySpecial)
export class ActConfig366 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.DaySpecial;
    view = ActView366;

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            let config = info.config

            let giftMap = data.giftMap || [];
            if (!giftMap.length) giftMap = []

            let t_gifts = config.t_gifts;
            for (let index in t_gifts) {
                let item = t_gifts[index]
                let id = item.g_id
                let goodId = item.s_id
                if (goodId) {
                    //不是免费的
                    continue
                }
                let hasBuy = giftMap.indexOf(id) >= 0 ? 1 : 0
                if (hasBuy <= 0) {
                    return true
                }
            }
            return false
        }
    }
}