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
import { ActView2009 } from "../view/Actview2009";



@RegisterActConfig(2009)
export class ActConfig2009 implements ActivityConfigInterface {
    code = 2009
    view = ActView2009


    moduleInfo = {
        noticeFunc: (code: number) => {

            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false

            let infoContent = JSON.parse(info.content)
            let day = infoContent[1]

            if (data.buyDt && this.checkCardHasPass(day, data.buyDt)) {
                return !data.giftDt
            }
            return false
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {


            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code], code)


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


}