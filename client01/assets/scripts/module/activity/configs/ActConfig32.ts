import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { List } from "../../../extension/basecore/List";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { Act334DataType } from "../types/ActivityClientEnum";
import { ActView32 } from "../view/Actview32";
import { ActView334 } from "../view/ActView334";

@RegisterActConfig(EActivityType_Activity_Enum.NoRechargeGift)
export class ActConfig32 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NoRechargeGift
    view = ActView32;

    moduleInfo = {
        isOpen: (code: EActivityType_Activity_Enum) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            if (!data || Object.keys(data).length == 0 || !data.giftL) {

                return false
            }
            if (data?.targeted && data.targeted.length == data.giftL.length) {

                return false
            }

            let endDt = data.giftL[0].dt
            let serverTime = TimerManager.Ins.getServerTime()
            let leftTime = endDt - serverTime
            if (leftTime <= 0) {
                return false
            }

            return true
        },


        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            let orderCode: any = UserCacheMgr.Ins.getData("Act32") || 0
            let pass = false
            if (orderCode && orderCode.time) {
                let cur = TimerManager.Ins.getServerTime();
                let saveTime = orderCode.time
                let day = Math.floor((cur - saveTime) / (60 * 60 * 24))
                if (day >= 1) {
                    pass = true
                }
            }

            if (orderCode == 0 || pass) {
                if (!ActivityModule.Ins.isViewHasOpen(code)) {
                    let data = ActivityModule.Ins.getData(code)
                    if (this.moduleInfo.isOpen(this.code) && data && data.giftL && !data.targeted) {
                        ActivityModule.Ins.openViewByCode(this.code)
                        let cur = TimerManager.Ins.getServerTime(false);
                        let date = new Date(cur * 1000)
                        date.setHours(0, 0, 0)
                        let save = Math.floor(date.getTime() / 1000)
                        UserCacheMgr.Ins.saveData("Act32", { time: save })
                    }
                }
            }
        },


    }

}