/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-08-23 10:21:59
 * @LastEditors: yf
 * @LastEditTime: 2022-11-25 16:55:25
 */
import { TimerManager } from "../../../core/manager/TimerManager";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { List } from "../../../extension/basecore/List";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";
import { HANDUP_BTN_GROUP_CONFIG } from "../../hangup/HangUpToolsBtnConfig";
import { BTN_ID, BUTTON_TYPE, MainBtnConfig } from "../../main/MainBtnConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView16 } from "../view/ActView16";

@RegisterActConfig(EActivityType_Activity_Enum.NewRole)
export class ActConfig16 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.NewRole;
    view = ActView16;

    moduleInfo = {
        onDataUpdate: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => {

            return newData;
        },
        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            let newGiftCode = 0
            //登录的时候才弹 跨天不弹
            if (!ActivityModule.Ins.onNewDayGettingData && newData) {
                let targeted = newData.targeted || [];
                let giftsInfo: number[][] = newData.giftL || [];
                let serverTime = TimerManager.Ins.getServerTime()
                for (let index in giftsInfo) {
                    let item = giftsInfo[index]
                    let code = item[0]
                    if (targeted.indexOf(code) !== -1) continue;
                    let endDt = item[1]
                    if (endDt > serverTime) {
                        newGiftCode = code
                        break
                    }
                }

                if (newGiftCode) {
                    let cache: List<number> = UserCacheMgr.Ins.getData("Act16") || new List()
                    if (cache.indexOf(newGiftCode) < 0) {
                        ActivityModule.Ins.openViewByCode(code, { giftCode: newGiftCode })
                        cache.push(newGiftCode)
                        UserCacheMgr.Ins.saveData("Act16", cache)
                    }
                }
            }

            ActConfig16.updateMainBtnConfig(code)

            HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
        },
        isOpen: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            if (!data) return false
            let minDt = Number.MAX_VALUE;
            let targeted = data.targeted || [];
            let giftsInfo: number[][] = data.giftL || [];

            let serverTime = TimerManager.Ins.getServerTime()
            let find = false
            for (let index in giftsInfo) {
                let item = giftsInfo[index]
                let code = item[0]
                if (targeted.indexOf(code) >= 0) continue;
                let endDt = item[1]
                if (endDt > serverTime && endDt < minDt) {
                    minDt = endDt;
                    find = true
                }
            }
            return find
        },
        getEndDt: (code: number) => {
            let data = ActivityModule.Ins.getData(code);
            if (!data) return 0
            let minDt = Number.MAX_VALUE;
            let targeted = data.targeted || [];
            let giftsInfo: number[][] = data.giftL || [];

            let serverTime = TimerManager.Ins.getServerTime()
            let find = false
            for (let index in giftsInfo) {
                let item = giftsInfo[index]
                let code = item[0]
                if (targeted.indexOf(code) !== -1) continue;
                let endDt = item[1]
                if (endDt > serverTime && endDt < minDt) {
                    minDt = endDt;
                    find = true
                }
            }
            if (find)
                return minDt;
            return 0
        }
    }


    private static updateMainBtnConfig(ActivityCode: EActivityType_Activity_Enum) {
        let info = ActivityModule.Ins.getInfo(ActivityCode)
        if (!info) {
            return
        }
        let data = ActivityModule.Ins.getData(ActivityCode)
        if (!data) {
            return
        }
        // [[code, 商品id, 活动开始后第n天, 奖励, 礼包持续时间,活动背景图]]
        let config = info.config

        let addIndex = HANDUP_BTN_GROUP_CONFIG.RIGHT_NEW.indexOf(BTN_ID.Activity2)


        let addConfig = (config: {
            giftCode: number,
            endDt: number,
            config: any,
        }) => {
            let giftCode = config.giftCode
            let btnId = BTN_ID.Activity16 + config.giftCode
            MainBtnConfig.BTN_CONFIG[btnId] = {
                name: "Activity16_" + config.giftCode,
                label: config.config[6] || "",
                icon: ResPathUtils.getActivityEntranceIconPath("common_icon_flfd"),
                buttonType: BUTTON_TYPE.ICON_WITH_TIME,
                noticeType: 0,
                isOpenFunc: (): boolean => {
                    let data = ActivityModule.Ins.getData(ActivityCode)
                    if (!data) {
                        return false
                    }
                    let find = false
                    let giftsInfo: number[][] = data.giftL || [];
                    for (let index in giftsInfo) {
                        let item = giftsInfo[index]
                        if (giftCode == item[0]) {
                            find = true
                        }
                    }
                    if (!find) return false
                    let targeted = data.targeted || [];
                    if (targeted.indexOf(giftCode) >= 0)
                        return false
                    let serverTime = TimerManager.Ins.getServerTime();
                    return config.endDt > serverTime
                },
                clickFunc: (): void => {
                    ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.NewRole, { giftCode: giftCode });
                },
                timerFunc: (): number => {
                    let serverTime = TimerManager.Ins.getServerTime();
                    return config.endDt - serverTime;
                },
            }
            if (HANDUP_BTN_GROUP_CONFIG.RIGHT_NEW.indexOf(btnId) < 0) {
                let old: number[] = HANDUP_BTN_GROUP_CONFIG.RIGHT_NEW
                HANDUP_BTN_GROUP_CONFIG.RIGHT_NEW = old.slice(0, addIndex + 1).concat([btnId]).concat(old.slice(addIndex + 1))
            }
        }
        let removeConfig = (giftCode: number) => {
            // // 不能删 不然界面那边没法去除
            // let btnId = BTN_ID.Activity16 + giftCode
            // delete MainBtnConfig.BTN_CONFIG[btnId]

            // let index = HANDUP_BTN_GROUP_CONFIG.RIGHT.indexOf(btnId)
            // if (index >= 0) {
            //     let old: number[] = HANDUP_BTN_GROUP_CONFIG.RIGHT
            //     old.splice(index, 1)
            // }
        }

        let targeted = data.targeted || [];
        let giftsInfo: number[][] = data.giftL || [];

        let serverTime = TimerManager.Ins.getServerTime()
        let needAddCodes = []
        for (let index in giftsInfo) {
            let item = giftsInfo[index]
            let giftCode = item[0]
            if (targeted.indexOf(giftCode) >= 0) {
                removeConfig(giftCode)
                continue
            };
            let find = false
            let endDt = item[1]
            if (endDt > serverTime) {
                let c = undefined
                config.forEach(e => {
                    if (e[0] == giftCode)
                        c = e
                })
                if (c) {
                    needAddCodes.push({
                        giftCode: giftCode,
                        endDt: endDt,
                        config: c,
                    })
                    find = true
                    break
                }
            }
            if (!find) {
                removeConfig(giftCode)
            }
        }
        needAddCodes.sort((a, b) => {
            return b.giftCode - a.giftCode
        })
        needAddCodes.forEach(e => {
            addConfig(e)
        })

    }
}