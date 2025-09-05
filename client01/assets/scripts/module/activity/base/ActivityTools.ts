import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum"
import { UIUtils } from "../../../core/utils/UIUtils"
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent"

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-10-19 14:42:09
 * @LastEditors: yf
 * @LastEditTime: 2021-12-22 14:52:13
 */
export class ActivityTools {


    static updateBtn(btn_operate: CommonButtonComponent, status: number) {
        if (!btn_operate) return
        // UIUtils.setGrey(btn_operate.node, status == REWARD_STATUS.UNAVAILABLE
        //     || status == REWARD_STATUS.UNAVAILABLE_BUY)
        switch (status) {
            case REWARD_STATUS.UNAVAILABLE: {
                btn_operate.string = i18n("领取")
                btn_operate.color = BTN_COLOR.GRAY
                break
            }
            case REWARD_STATUS.RECEIVED: {
                btn_operate.string = i18n("已领取")
                btn_operate.color = BTN_COLOR.GRAY
                break
            }
            case REWARD_STATUS.CANBUY: {
                btn_operate.string = i18n("购买")
                btn_operate.color = BTN_COLOR.YELLOW
                break
            }
            case REWARD_STATUS.HASBUY: {
                btn_operate.string = i18n("已购买")
                btn_operate.color = BTN_COLOR.GRAY
                break
            }
            case REWARD_STATUS.GO_RECHARGE: {
                btn_operate.string = i18n("充值")
                btn_operate.color = BTN_COLOR.YELLOW
                break
            }
            case REWARD_STATUS.UNAVAILABLE_BUY: {
                btn_operate.string = i18n("购买")
                btn_operate.color = BTN_COLOR.YELLOW
                break
            }
            case REWARD_STATUS.NEXT_REWARD: {
                btn_operate.node.active = false
                break
            }
            default: {
                btn_operate.string = i18n("领取")
                btn_operate.color = BTN_COLOR.YELLOW
                break
            }
        }
        return undefined
    }

    static indexOf(data: any[], target: any) {
        let ret = -1
        for (let index in data) {
            if (data[index] == target) {
                ret = parseInt(index)
            }
        }
        return ret
    }
}