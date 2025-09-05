import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { TriggerGiftsTriggerType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView90 } from "../view/ActView90";


@RegisterActConfig(EActivityType_Activity_Enum.TriggerGifts)
export class ActConfig89 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.TriggerGifts
    view = ActView90

    moduleInfo = {
        onDataUpdate: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => {
            if (oldData) {
                let oldGifts = JSON.parse(oldData.gifts)
                let newGifts = JSON.parse(newData.gifts)
                let newUuidsHero = []
                let newUuidsPlayer = []
                newGifts.forEach((newGift: any) => {
                    let find = false
                    oldGifts.forEach((oldGift: any) => {
                        if (oldGift.uuid == newGift.uuid)
                            find = true
                    });
                    if (!find) {
                        if (newGift.triggerType == TriggerGiftsTriggerType_Common_Enum.TeamLevelUp) {
                            newUuidsPlayer.push(newGift.uuid)
                        } else {
                            newUuidsHero.push(newGift.uuid)
                        }
                    }
                })
                if (newUuidsHero.length > 0) {
                    ActivityModule.Ins.addTriggerGiftsHero(newUuidsHero)
                }
                if (newUuidsPlayer.length > 0) {
                    ActivityModule.Ins.addTriggerGiftsPlayerlevel(newUuidsPlayer)
                }
            }
            return newData
        },
        afterDataUpdate: () => {
            HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn)
        },
        getEndDt: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            let gifts = JSON.parse(data.gifts) || []
            let config = info.config
            let minDt = Number.MAX_VALUE
            for (let index in gifts) {
                let item = gifts[index]
                let triggerDt = item.triggerDt
                let totalTime = 0
                for (let index2 in config[0]) {
                    let c = config[0][index2]
                    if (c[0] == item.code) {
                        totalTime = c[0][3]
                    }
                }
                let endDt = triggerDt + totalTime
                if (endDt < minDt) {
                    minDt = endDt
                }
            }
            return minDt
        }
    }
}