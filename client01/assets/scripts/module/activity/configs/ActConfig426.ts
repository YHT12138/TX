import { ActivityElementLO } from "../../../config/ActivityElementLO"
import { CanyonLO } from "../../../config/CanyonLO"
import { REWARD_STATUS } from "../../../core/constant/ClientEnum"
import { TimerManager } from "../../../core/manager/TimerManager"
import { UIMgr } from "../../../core/manager/UIMgr"
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr"
import { UILayerType } from "../../../extension/view/types/UILayerType"
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto"
import { CanyonModule } from "../../canyon/CanyonModule"
import { ActivityModule } from "../ActivityModule"
import { RegisterActConfig } from "../RegisterActConfig"
import { ActivityConfigInterface } from "../base/ActivityConfigInterface"
import { ActView426 } from "../view/426/ActView426"
import { ActView426RewView } from "../view/426/ActView426RewView"



@RegisterActConfig(EActivityType_Activity_Enum.CanyonWarOrder)
export class ActConfig426 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.CanyonWarOrder

    view = ActView426

    private isFirstOpen = false;

    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            if (Object.keys(data).length == 0) {
                return false;
            }

            // 没有购买显示红点
            if (!data.isPurchase) {
                return true;
            }

            let isPurchase = data.isPurchase
            let targeted: {
                code: number,
                isFreeTarget: boolean,
                isBuyTarget: boolean,
            }[] = data.targeted || []

            let allConfig = info.config
            let orderCode = data.orderCode || 1
            let config = allConfig.find((e) => {
                return e[0] == orderCode;
            });



            let curId = CanyonModule.Ins?.stageInfo?.hStageId ?? 0;
        
            if (!config) return false

            let rewardConfigs = config[4];
            let notice = false

            for (let i = 0; i < rewardConfigs.length; i++) {
                let a = rewardConfigs[i];
                let needHangUpId = a[0]

                let status_buy = REWARD_STATUS.UNAVAILABLE
                if (curId >= needHangUpId) {
                    status_buy = REWARD_STATUS.AVAILABLE
                }

                let record = targeted.find(e => {
                    return e.code == needHangUpId
                })
                if (record && record.isBuyTarget) {
                    status_buy = REWARD_STATUS.RECEIVED
                }
                if (!isPurchase) {
                    status_buy = REWARD_STATUS.GO_RECHARGE
                }
                if (status_buy == REWARD_STATUS.AVAILABLE) {
                    notice = true
                    break;
                }

            }

            return notice
        },

        isOpen: (code: EActivityType_Activity_Enum) => {
            let info = ActivityModule.Ins.getInfo(code)
            let data = ActivityModule.Ins.getData(code)
            if (!info || !data) return false
            if (Object.keys(data).length == 0) {
                return false
            }

            let orderCode = data.orderCode || 1
            let config = info.config.find((e) => {
                return e[0] == orderCode;
            })
            if (!config) return false
            if (data.isPurchase) {
                let curId = CanyonModule.Ins?.stageInfo?.hStageId ?? 0;


                let rewardConfigs = config[4];
                let hasOne = false
                let targeted: {
                    code: number,
                    isFreeTarget: boolean,
                    isBuyTarget: boolean,
                }[] = data.targeted || []
                rewardConfigs.forEach((a: any) => {
                    let needLevel = a[0]

                    let status = REWARD_STATUS.UNAVAILABLE
                    if (curId >= needLevel) {
                        status = REWARD_STATUS.AVAILABLE
                    }

                    let record = targeted.find(e => {
                        return e.code == needLevel
                    })
                    if (record && record.isFreeTarget && record.isBuyTarget) {
                        status = REWARD_STATUS.RECEIVED
                    }
                    if (status != REWARD_STATUS.RECEIVED) {
                        hasOne = true
                    }
                })
                return hasOne
            }
            return true;
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {

            if (!ActivityModule.Ins.isViewHasOpen(code)) {
                let data = ActivityModule.Ins.getData(code)
                if (this.moduleInfo.isOpen(this.code) && !data.isPurchase) {

                    let orderCode: any = UserCacheMgr.Ins.getData("Act426") || 0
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
                        if (this.isFirstOpen == true) {
                            this.showView();
                        }

                    }

                }
            }
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this.isFirstOpen = !oldData;

            return newData;
        },
    };

    private showView() {
        let elInfo = ActivityElementLO.get(this.code);
        if (elInfo) {
            UIMgr.Ins.open(ActView426RewView, UILayerType.View, i18n('前往'))
            let cur = TimerManager.Ins.getServerTime(false);
            let date = new Date(cur * 1000)
            date.setHours(0, 0, 0)
            let save = Math.floor(date.getTime() / 1000)
            UserCacheMgr.Ins.saveData("Act426", { time: save })
            this.isFirstOpen = false;
        }

    }

}
