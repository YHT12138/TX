import { ActivityImgLO } from "../../../config/ActivityImgLO"
import { TimerManager } from "../../../core/manager/TimerManager"
import { UIMgr } from "../../../core/manager/UIMgr"
import { BaseView } from "../../../core/view/compoment/BaseView"
import { GameSprite } from "../../../extension/game/GameSprite"
import { UILayerType } from "../../../extension/view/types/UILayerType"
import { EActivityType_Activity_Enum, DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto"
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView"
import { EntityDataParser } from "../../common/entites/EntityDataParser"
import { ActEntranceBgColor } from "../ActEntranceView"
import { ActivityConfig } from "../ActivityConfig"
import { ActivityModule } from "../ActivityModule"
import { ActivityModuleEventType } from "../types/ActivityModuleEventType"
import { IActivityView } from "./IActivityView"

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-09-16 10:53:37
 * @LastEditors: yf
 * @LastEditTime: 2021-11-08 11:15:40
 */
export class ActivityBaseView extends BaseView implements IActivityView {
    public code: EActivityType_Activity_Enum

    private timer

    get info() {
        return ActivityModule.Ins.getInfo(this.code)
    }
    get data() {
        return ActivityModule.Ins.getData(this.code)
    }

    init(root: cc.Node) {
        super.init(root, false);
    }


    public updateView(params?: any) {
        super.updateView(params)
        if (params && params.activityCode) {
            this.code = params.activityCode
        }
    }

    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.updateView()
        }
    }

    public commonOperationHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        // let data = JSON.parse(s2c.info)
        // ActivityModule.Ins.setData(code, data)
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }

    protected onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: undefined
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, vo)
    }

    protected decorateTitleImg(imgNode: GameSprite) {
        let config = ActivityConfig.Ins.getActivityImg(this.code)
        let source = config && JSON.parse(config.img_title)[0] || ""
        console.log("title img source", source)
        imgNode.source = "ext_ui/activity/title/" + source
    }


    protected decorateTimer(lb_time: cc.Label, prefix: string = '', suffix: string = '') {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = 0
        }


        let endDt = ActivityModule.Ins.getActivityEndDt(this.code)
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        lb_time.string = `${prefix}${TimerManager.Ins.getFormatBySecond3(leftTime)}${suffix}`
        this.timer = setInterval(() => {
            leftTime--
            lb_time.string = `${prefix}${TimerManager.Ins.getFormatBySecond3(leftTime)}${suffix}`
        }, 1000)


    }

    protected stopTimer() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = 0
        }
    }

    protected addEvents() {
        super.addEvents()
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.LightBrown)
    }

    protected removeEvents() {
        super.removeEvents()
        this.stopTimer()
    }
}