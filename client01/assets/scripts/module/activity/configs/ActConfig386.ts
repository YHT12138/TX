import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView386RewView } from "../view/386/ActView386RewView";
import { ActView386 } from "../view/386/ActView386View";

@RegisterActConfig(EActivityType_Activity_Enum.TaskWarOrder)
export class ActConfig386 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.TaskWarOrder;
    view = ActView386;

    moduleInfo = {
        noticeFunc: (code: number) => {
            if (this._notice123(code)) return true;
            if (this._notice40(code)) return true;
            return false;
        },


        getEndDt: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            if (!data) return 0
            let startTime = data?.triggerDt
            if (startTime) {
                let info = ActivityModule.Ins.getInfo(code);
                let hasTime = Number(info.config[0][0][2])
                let endTIme = hasTime + startTime
                if (endTIme > info.endDt) {
                    endTIme = info.endDt
                }
                return endTIme
            }
            return 0
        },


        isOpen: (code: EActivityType_Activity_Enum) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            if (Object.keys(data).length == 0) {
                return false
            }
            let startDt = PlayerModule.Ins.playerInfo?.createDt;
            if (!startDt) {
                return false
            }

            let startTime = data?.triggerDt
            if (startTime) {

                let hasTime = Number(info.config[0][0][2])
                let endTIme = hasTime + startTime

                let serverTime = TimerManager.Ins.getServerTime()
                let leftTime = endTIme - serverTime
                if (leftTime <= 0) {
                    return false
                }
            }


            let date = new Date(GameMgr.Ins.changeLocalTime(startDt) * 1000)
            date.setHours(0, 0, 0)
            startDt = Math.floor(date.getTime() / 1000)


            let allConfig = info.config[0];
            let orderCode = data.orderCode || 1
            let config = allConfig[orderCode - 1]
            let curTime = TimerManager.Ins.getServerTime();
            let day = Math.floor((curTime - startDt) / (60 * 60 * 24))
            if (day < config[3]) {
                return false
            }
            return true
        },


        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            let elInfo = ActivityElementLO.get(this.code);
            if (elInfo) {
                let orderCode: any = UserCacheMgr.Ins.getData(`Act${code}`) || 0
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
                        if (this.moduleInfo.isOpen(this.code) && !data.isPurchase) {
                            UIMgr.Ins.open(ActView386RewView, UILayerType.View, { activityCode: this.code, isGo: true })
                            let cur = TimerManager.Ins.getServerTime(false);
                            let date = new Date(cur * 1000)
                            date.setHours(0, 0, 0)
                            let save = Math.floor(date.getTime() / 1000)
                            UserCacheMgr.Ins.saveData(`Act${code}`, { time: save })
                        }
                    }
                }
            }
            return newData



        },


    }


    private _notice40(code: number): boolean {

        let info = ActivityModule.Ins.getInfo(code);
        let data = ActivityModule.Ins.getData(code);
        if (!info || !data) return false;

        let targeted = data.tasks || {};
        let targetLength = Object.keys(targeted).length;
        if (targetLength == 0) {
            targeted = [];
        }

        let findInfoByCode: {} = {};
        for (let j = 0; j < targeted.length; j++) {
            let temp = targeted[j];
            findInfoByCode[temp.code] = temp;
        }

        let config = info.config[1][1];

        let find = false;
        for (let i = 0; i < config.length; i++) {
            let configItem = config[i];
            let dataItem = findInfoByCode[configItem[0]] ? findInfoByCode[configItem[0]] : null;

            let targetNum = configItem[1][0];
            if (dataItem && (dataItem.key >= targetNum && !dataItem.targeted)) {
                find = true;
                break;
            }
        }

        return find;

    }


    public _notice123(code: number): boolean {

        let info = ActivityModule.Ins.getInfo(code)
        let data = ActivityModule.Ins.getData(code)
        if (!info || !data) return false

        let isPurchase = data.isPurchase
        let targeted: {
            level: number,
            isFreeTarget: boolean,
            isBuyTarget: boolean,
        }[] = data.targeted || []

        let allConfig = info.config[0];
        let orderCode = data.orderCode || 1
        let config = allConfig[orderCode - 1]
        let curId = data.level

        if (!config) return false

        let canBuyTime = config[2]
        let triggerDt = data.triggerDt
        let curTime = TimerManager.Ins.getServerTime()

        if (!(curTime < triggerDt + canBuyTime)) {
            return false
        }

        let rewardConfigs = config[4]
        let notice = false

        rewardConfigs.forEach((a: any) => {
            if (notice) return
            if (curId >= a[0]) {
                let record = targeted.find(e => {
                    return e.level == a[0]
                })
                if (!record) {
                    notice = true
                }
                else {
                    if (isPurchase && !record.isBuyTarget) {
                        notice = true
                    }
                }
            }
        })

        return notice
    }

}