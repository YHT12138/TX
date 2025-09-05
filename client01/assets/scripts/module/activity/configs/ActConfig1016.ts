/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-08-23 10:21:59
 * @LastEditors: yf
 * @LastEditTime: 2022-08-24 22:29:33
 */
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView1016 } from "../view/midAutumn/ActView1016";

@RegisterActConfig(EActivityType_Activity_Enum.NewRole1016)
export class ActConfig1016 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NewRole1016;
    view = ActView1016;

    moduleInfo = {
        isOpen: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            if (!data) return false
            let minDt = Number.MAX_VALUE;
            let targeted = data.targeted || [];
            let giftsInfo: number[][] = data.giftL || [];

            let serverTime = TimerManager.Ins.getServerTime()
            let find = false
            for (let index in giftsInfo) {
                let item = giftsInfo[index]
                let code = item[0]
                if (targeted.indexOf(code) >= 0) continue;
                let endDt = item[1]
                if (endDt > serverTime && endDt < minDt) {
                    minDt = endDt;
                    find = true
                }
            }
            return find
        },
        getEndDt: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            if (!data) return 0
            let minDt = Number.MAX_VALUE;
            let targeted = data.targeted || [];
            let giftsInfo: number[][] = data.giftL || [];

            let serverTime = TimerManager.Ins.getServerTime()
            let find = false
            for (let index in giftsInfo) {
                let item = giftsInfo[index]
                let code = item[0]
                if (targeted.indexOf(code) !== -1) continue;
                let endDt = item[1]
                if (endDt > serverTime && endDt < minDt) {
                    minDt = endDt;
                    find = true
                }
            }
            if (find)
                return minDt;
            return 0
        }
    }

}