
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { HANDUP_BTN_GROUP_CONFIG } from "../../hangup/HangUpToolsBtnConfig";
import { BTN_ID, BUTTON_TYPE, MainBtnConfig } from "../../main/MainBtnConfig";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView2044 } from "../view/ActView2044";

@RegisterActConfig(EActivityType_Activity_Enum.CommonTaskGift2)
export class ActConfig2044 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.CommonTaskGift2;
    typeCode = EActivityType_Activity_Enum.CommonTaskGift2;

    view = ActView2044;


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
                        if (!UIMgr.Ins.isOpen(ActView2044)) {
                            this._isNeedOpen = true;
                            // ActivityModule.Ins.openViewByCode(code);
                        }
                        break
                    }
                }
            }
            this.addConfig(code);


            return newData
        },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            if (this._isNeedOpen && !UIMgr.Ins.isOpen(ActView2044)) {
                this._isNeedOpen = false;
                ActivityModule.Ins.openViewByCode(code);
                HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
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
                // let code = item.code;
                if (item.times) continue;
                let endDt = item.st + item.dua;
                if (endDt > serverTime) {
                    this.addConfig(code);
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



    private addConfig(code: number) {
        //1.放置id位置
        //2.写入配置
        let btnId = BTN_ID.ActView2044 + code
        if (!MainBtnConfig.BTN_CONFIG[btnId]) {
            let newconfig = {
                name: "ActView2044",
                buttonType: BUTTON_TYPE.ICON_WITH_TIME,
                label: "活动礼包",
                icon: '',
                noticeType: NoticeType.ALL_ACTIVITY[code],
                isOpenFunc: (): boolean => {
                    return ActivityModule.Ins.isOpen(code)
                },
                clickFunc: (): void => {
                    ActivityModule.Ins.openViewByCode(code)
                },
                iconFunc() {
                    let config = ActivityConfig.Ins.getActivityImg(code);
                    if (config && config.img_icon) {
                        return "ext_ui/activity/entranceIcon/" + JSON.parse(config.img_icon)[0]
                    }
                    return 'hangup/ui/common_icon_sccz'
                },
                labelFunc() {
                    let string = '活动礼包'
                    let config = ActivityConfig.Ins.getActivityImg(code);
                    if (config && config.des_title) {
                        string = JSON.parse(config.des_title)[0]
                    }
                    return string
                },
                timerFunc: (): number => {


                    let data = ActivityModule.Ins.getData(code);
                    let giftsInfo: { code: number, dua: number, st: number, times: number }[] = data.giftL || [];
                    let endDt = Number.MAX_VALUE;
                    for (let index in giftsInfo) {
                        let item = giftsInfo[index]

                        if (!item.times && (item.st + item.dua) < endDt) {
                            endDt = item.st + item.dua;
                        }
                    }



                    // let endDt = ActivityModule.Ins.getActivityEndDt(code);
                    let serverTime = TimerManager.Ins.getServerTime();
                    return endDt - serverTime;
                },

            }
            MainBtnConfig.BTN_CONFIG[btnId] = newconfig
            HANDUP_BTN_GROUP_CONFIG["RIGHT_NEW"].push(btnId)
            HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
        }
    }

}