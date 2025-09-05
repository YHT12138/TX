
import { TimerManager } from "../../../core/manager/TimerManager";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HANDUP_BTN_GROUP_CONFIG } from "../../hangup/HangUpToolsBtnConfig";
import { BTN_ID, BUTTON_TYPE, MainBtnConfig } from "../../main/MainBtnConfig";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView381 } from "../view/ActView381";

@RegisterActConfig(EActivityType_Activity_Enum.EjectGift381)
export class ActConfig381 implements ActivityConfigInterface {
    typeCode: EActivityType_Activity_Enum.EjectGift381;
    code = EActivityType_Activity_Enum.EjectGift381;
    view = ActView381;

    moduleInfo = {
        isOpen: (code: number) => {




            let data = ActivityModule.Ins.getData(code);
            let info = ActivityModule.Ins.getInfo(code)
            if (!data || !info) return false
            let targeted: any[] = data.targeted || [];
            let find = info.config.length > targeted.length
            if (find) {
                this.addConfig(code)
            }
            return find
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
        // },

        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {

            //判断弹出逻辑
            if (ActivityModule.Ins.isOpen(code) && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Activity, false).allow) {
                let time = UserCacheMgr.Ins.getTodayData(`act${code}`);
                if (!time) {
                    //弹出
                    let object = {
                        time: TimerManager.Ins.getServerTime()
                    }
                    UserCacheMgr.Ins.saveTodayData(`act${code}`, object)
                    ActivityModule.Ins.openViewByCode(code)
                }
            }
            return newData
        }
    }

    private addConfig(code: number) {
        //1.放置id位置
        //2.写入配置
        let btnId = BTN_ID.ActView381 + code
        if (!MainBtnConfig.BTN_CONFIG[btnId]) {
            let newconfig = {
                name: "ActView381",
                buttonType: BUTTON_TYPE.ICON_WITH_TIME,
                label: "活动礼包",
                icon: '',
                noticeType: NoticeType.ALL_ACTIVITY[code],
                isOpenFunc: (): boolean => {

                    if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Activity, false).allow) {
                        return false;
                    }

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
                    let endDt = ActivityModule.Ins.getActivityEndDt(code);
                    let serverTime = TimerManager.Ins.getServerTime();
                    return endDt - serverTime;
                },

            }
            MainBtnConfig.BTN_CONFIG[btnId] = newconfig
            HANDUP_BTN_GROUP_CONFIG["RIGHT_NEW"].push(btnId)
        }
    }


}