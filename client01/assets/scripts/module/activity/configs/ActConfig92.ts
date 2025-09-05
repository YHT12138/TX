import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { TriggerGiftsTriggerType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView90 } from "../view/ActView90";
import { ActView92 } from "../view/ActView92";
import { ActView92_new } from "../view/ActView92_new";


@RegisterActConfig(EActivityType_Activity_Enum.WholeLifeCard)
export class ActConfig92 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.WholeLifeCard
    // view = ActView92
    view = ActView92_new


    moduleInfo = {
        noticeFunc: (code: number) => {
            //拿到数据（四卡有一个可以领取就提醒）
            // let info = ActivityModule.Ins.getInfo(this.code)
            // let data = ActivityModule.Ins.getData(this.code)

            // if (!info || !data) return false

            // if (data.isBuy && !data.isGift) return true


            let arrCode = [EActivityType_Activity_Enum.MonthCard,
            EActivityType_Activity_Enum.WholeLifeCard,
            EActivityType_Activity_Enum.MonthCard1009,
            EActivityType_Activity_Enum.WholeLifeCard1092
            ]
            let find = false
            arrCode.forEach((value) => {
                if (find) return
                let info = ActivityModule.Ins.getInfo(value)
                let data = ActivityModule.Ins.getData(value)
                if (!info || !data) return false
                if (value == EActivityType_Activity_Enum.WholeLifeCard) {
                    if (data.isBuy && !data.isGift) find = true
                }
                else if (value == EActivityType_Activity_Enum.WholeLifeCard1092) {
                    if (!data.isGift) find = true
                }
                else if (value == EActivityType_Activity_Enum.MonthCard || value == EActivityType_Activity_Enum.MonthCard1009) {
                    let dayNum = value == EActivityType_Activity_Enum.MonthCard ? 30 : 7

                    if (data.buyDt && !data.giftDt && this.checkCardHasPass(dayNum, data.buyDt)) find = true
                }
            })


            return find
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {


            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.WholeLifeCard])


        }
    }


    /**检查活动是否过期(过期返回false) */  //dayNum;卡的总时间  buyDt:购买成功的时间戳
    checkCardHasPass(dayNum: number, buyDt: number) {
        let time = dayNum
        //当前时间
        let serverTime = TimerManager.Ins.getServerTime()
        //买的时间
        let reallyTime = this.getReallyTime(GameMgr.Ins.changeLocalTime(buyDt));


        //已经过去的时间
        let passDay = Math.floor((serverTime - reallyTime) / (24 * 60 * 60))

        return time > passDay
    }


    /**获取购买的时间（取整数天） */
    getReallyTime(buyDt: number) {
        let date = new Date(buyDt * 1000)
        date.setHours(0, 0, 0)
        return Math.floor(date.getTime() / 1000)
    }
    // moduleInfo = {
    //     onDataUpdate: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => {
    //         if (oldData) {
    //             let oldGifts = JSON.parse(oldData.gifts)
    //             let newGifts = JSON.parse(newData.gifts)
    //             let newUuidsHero = []
    //             let newUuidsPlayer = []
    //             newGifts.forEach((newGift: any) => {
    //                 let find = false
    //                 oldGifts.forEach((oldGift: any) => {
    //                     if (oldGift.uuid == newGift.uuid)
    //                         find = true
    //                 });
    //                 if (!find) {
    //                     if (newGift.triggerType == TriggerGiftsTriggerType_Common_Enum.TeamLevelUp) {
    //                         newUuidsPlayer.push(newGift.uuid)
    //                     } else {
    //                         newUuidsHero.push(newGift.uuid)
    //                     }
    //                 }
    //             })
    //             if (newUuidsHero.length > 0) {
    //                 ActivityModule.Ins.addTriggerGiftsHero(newUuidsHero)
    //             }
    //             if (newUuidsPlayer.length > 0) {
    //                 ActivityModule.Ins.addTriggerGiftsPlayerlevel(newUuidsPlayer)
    //             }
    //         }
    //         return newData
    //     },
    //     afterDataUpdate: () => {
    //         HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.UpdateBtns)
    //     },
    //     getEndDt: (code: number) => {
    //         let info = ActivityModule.Ins.getInfo(code)
    //         let data = ActivityModule.Ins.getData(code)
    //         let gifts = JSON.parse(data.gifts) || []
    //         let config = info.config
    //         let minDt = Number.MAX_VALUE
    //         for (let index in gifts) {
    //             let item = gifts[index]
    //             let triggerDt = item.triggerDt
    //             let totalTime = 0
    //             for (let index2 in config[0]) {
    //                 let c = config[0][index2]
    //                 if (c[0] == item.code) {
    //                     totalTime = c[0][3]
    //                 }
    //             }
    //             let endDt = triggerDt + totalTime
    //             if (endDt < minDt) {
    //                 minDt = endDt
    //             }
    //         }
    //         return minDt
    //     }
    // }
}