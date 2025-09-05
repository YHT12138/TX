import { ActivityImgLO } from "../../../config/ActivityImgLO"
import { TimerManager } from "../../../core/manager/TimerManager"
import { BasePanel } from "../../../core/view/compoment/BasePanel"
import { GameSprite } from "../../../extension/game/GameSprite"
import { EActivityType_Activity_Enum, DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto"
import { EntityDataParser } from "../../common/entites/EntityDataParser"
import { ActivityConfig } from "../ActivityConfig"
import { ActivityModule } from "../ActivityModule"
import { IActivityView } from "./IActivityView"

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-09-16 10:53:37
 * @LastEditors: yf
 * @LastEditTime: 2022-09-02 15:30:26
 */
export class ActivityBasePanel extends BasePanel implements IActivityView {
    public code: EActivityType_Activity_Enum

    protected timer
    get info() {
        return ActivityModule.Ins.getInfo(this.code)
    }
    get data() {
        return ActivityModule.Ins.getData(this.code)
    }

    public updateView(params?: any) {
        if (params && params.activityCode) {
            this.code = params.activityCode
        }
    }

    public onDataUpdate(source: any, args: any[]) {
        let code = args && args[0]
        if (code == this.code) {
            this.updateView()
        }
    }

    public commonOperationHandle(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        // let data = JSON.parse(s2c.info)
        // ActivityModule.Ins.setData(code, data)
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }

    protected stopTimer() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = 0
        }
    }

    protected decorateTimer(lb_time: cc.Label) {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = 0
        }

        let endDt = ActivityModule.Ins.getActivityEndDt(this.code)
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
        this.timer = setInterval(() => {
            leftTime--
            lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
        }, 1000)
    }


    protected decorateTitle(label: cc.Label) {
        let config = ActivityConfig.Ins.getActivityImg(this.code)
        if (config)
            label.string = i18n(JSON.parse(config.des_title)[0]) || ""
    }

    protected decorateTitleImg(imgNode: GameSprite) {
        let config = ActivityConfig.Ins.getActivityImg(this.code)
        if (config) {
            let source = JSON.parse(config.img_title)[0]
            imgNode.source = "ext_ui/activity/title/" + source
        }
    }



    addEvents() {
    }

    removeEvents() {
        this.stopTimer()
    }
}