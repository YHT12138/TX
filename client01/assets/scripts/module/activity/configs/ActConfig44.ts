
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView44 } from "../view/ActView44";


@RegisterActConfig(EActivityType_Activity_Enum.CommonTaskGift)
export class ActConfig44 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.CommonTaskGift;
    view = ActView44;


    private _isNeedOpen: boolean = false

    moduleInfo = {

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            this._isNeedOpen = false;
            if (oldData && newData) {
                let giftsInfoOld: { code: number, dua: number, st: number }[] = oldData.giftL || [];
                let giftsInfoNew: { code: number, dua: number, st: number }[] = newData.giftL || [];
                let oldObj = {

                }
                if (giftsInfoOld.length > 0) {
                    giftsInfoOld.forEach((value) => {
                        oldObj[value.code] = 1;
                    })
                }
                //新数据里面存在老数据不存在的code就弹出；
                for (let i = 0; i < giftsInfoNew.length; i++) {
                    let newItem = giftsInfoNew[i];
                    let newCode = newItem.code;
                    if (!oldObj[newCode]) {
                        if (!UIMgr.Ins.isOpen(ActView44)) {
                            this._isNeedOpen = true;
                            // ActivityModule.Ins.openViewByCode(code);
                        }
                        break
                    }
                }
            }

            return newData
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            if (this._isNeedOpen && !UIMgr.Ins.isOpen(ActView44)) {
                this._isNeedOpen = false;
                ActivityModule.Ins.openViewByCode(code);
            }
            return newData
        },

        isOpen: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            if (!data) return false
            // let minDt = Number.MAX_VALUE;

            // let targeted: number[] = []
            // if (data.tasks && (typeof data.tasks != 'object')) {
            //     targeted = data.tasks
            // }
            let giftsInfo: { code: number, dua: number, st: number, times: number }[] = data.giftL || [];
            let serverTime = TimerManager.Ins.getServerTime();
            for (let index in giftsInfo) {
                let item = giftsInfo[index]
                let code = item.code;
                if (item.times) continue;
                let endDt = item.st + item.dua;
                if (endDt > serverTime) {
                    return true;
                }
            }
            return false;
        },
        // getEndDt: (code: number) => {
        //     let data = ActivityModule.Ins.getData(code);
        //     if (!data) return 0
        //     let minDt = Number.MAX_VALUE;
        //     let targeted = data.targeted || [];
        //     let giftsInfo: number[][] = data.giftL || [];

        //     let serverTime = TimerManager.Ins.getServerTime()
        //     let find = false
        //     for (let index in giftsInfo) {
        //         let item = giftsInfo[index]
        //         let code = item[0]
        //         if (targeted.indexOf(code) !== -1) continue;
        //         let endDt = item[1]
        //         if (endDt > serverTime && endDt < minDt) {
        //             minDt = endDt;
        //             find = true
        //         }
        //     }
        //     if (find)
        //         return minDt;
        //     return 0
        // }
    }

}