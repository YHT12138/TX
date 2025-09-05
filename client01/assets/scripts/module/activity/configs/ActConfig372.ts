import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { TeamExpeditionModule } from "../../TeamExpeditionModule/TeamExpeditionModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView372 } from "../view/teamAct/372/ActView372";


@RegisterActConfig(EActivityType_Activity_Enum.TeamHangUp)
export class ActConfig372 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.TeamHangUp
    view = ActView372

    private _timer372: NodeJS.Timer = undefined

    moduleInfo = {

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.code = code
            if (!oldData) {
                this.stpoTimer()
                NoticeMgr.Ins.registerCB(NoticeType.ACT_TEAMHANGUP, this.act372Red, this)
                NoticeMgr.Ins.setChildType(NoticeType.makeActivityType(this.code), [NoticeType.TeamHangUp, NoticeType.ACT_TEAMHANGUP])
            }
            TeamExpeditionModule.Ins.getProxyData()

            return newData
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            this.stpoTimer()

            let info = ActivityModule.Ins.getInfo(this.code)
            let max = info.config[2]

            this._timer372 = setInterval(() => {
                let timeIs = TimerManager.Ins.getServerTime();
                let curTime = ActivityModule.Ins.getData(this.code) || 0
                let passTime = timeIs - curTime
                passTime++
                if (passTime > max) {
                    NoticeMgr.Ins.updateNotice(NoticeType.ACT_TEAMHANGUP)
                }
            }, 1000)
            
            NoticeMgr.Ins.updateNotice(NoticeType.ACT_TEAMHANGUP)
            return newData
        },

        onPassDay: (code: number) => {
            NoticeMgr.Ins.removeCB(NoticeType.ACT_TEAMHANGUP)
        },

    }

    private stpoTimer() {
        if (this._timer372) {
            clearInterval(this._timer372)
            this._timer372 = undefined
        }
    }


    private act372Red() {
        let info = ActivityModule.Ins.getInfo(this.code)
        let data = ActivityModule.Ins.getData(this.code)
        if (info && data) {
            let max = info.config[2]
            let timeIs = TimerManager.Ins.getServerTime();
            let passTime = timeIs - data
            if (passTime > max) {
                return true
            }
        }
        return false
    }


    cleaInfo() {
        this.stpoTimer()
        NoticeMgr.Ins.removeCB(NoticeType.ACT_TEAMHANGUP)
    }

}