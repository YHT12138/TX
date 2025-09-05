/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2022-10-31 15:29:42
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent"
import { REWARD_STATUS } from "../../../core/constant/ClientEnum"
import { TimerManager } from "../../../core/manager/TimerManager"
import { PopMgr } from "../../../core/popMessage/PopMgr"
import { BaseView } from "../../../core/view/compoment/BaseView"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType"
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto"
import { ActivityModule } from "../../activity/ActivityModule"
import { ActivityDataItem } from "../../activity/base/ActivityDataItem"
import { ActivityModuleEventType } from "../../activity/types/ActivityModuleEventType"
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent"
import { EntityDataParser } from "../../common/entites/EntityDataParser"
import { CommunityWelfareModule } from "../CommunityWelfareModule"
import { CommunityWelfareGameTaskItem } from "../component/CommunityWelfareGameTaskItem"

@RefClass
export class LiveSteamGameTask extends BaseView {
    private _list: ScrollerListComponent<ActivityDataItem>;
    private _btn_go: CommonButtonComponent;

    private _code = EActivityType_Activity_Enum.LiveTask
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/LiveSteamTask`
    }
    public init(root: cc.Node) {
        super.init(root)
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);

        this._list.setItemComponent(CommunityWelfareGameTaskItem)
    }

    initRunData() {

    }

    public updateView(params?) {
        let info = ActivityModule.Ins.getInfo(this._code)
        let data = ActivityModule.Ins.getData(this._code)

        if (!info || !data) return


        let config = []
        let tasks = data.tasks
        let serverTime = TimerManager.Ins.getServerTime()
        info.config[0].forEach(e => {
            let beginTime = e[4][0] || Number.MIN_VALUE
            let endTime = e[4][1] || Number.MAX_VALUE

            if (serverTime >= beginTime && serverTime <= endTime) {
                config.push(e)
            }
        })


        let getKeyAndTargeted = (code: number, type: number) => {
            let key = 0
            let targeted = false
            for (let index in tasks) {
                let e = tasks[index]
                if (e.code == code && e.taskSubType == type) {
                    key = e.key
                    targeted = e.targeted
                }
            }

            return { key: key, targeted: targeted }
        }

        let arr: ActivityDataItem[] = []
        config.forEach(e => {
            let code = e[0]
            let type = e[1]
            let target = e[2]
            let rewards = e[3]
            let jumpCode = e[6]
            let desc = e[7] || i18n("未找到任务描述")

            let keyAndTargeted = getKeyAndTargeted(code, type)

            let status = REWARD_STATUS.UNAVAILABLE
            if (keyAndTargeted.key >= target[0])
                status = REWARD_STATUS.AVAILABLE
            if (keyAndTargeted.targeted)
                status = REWARD_STATUS.RECEIVED

            arr.push({
                activityCode: this._code,
                id: code,
                key: keyAndTargeted.key,
                max: target[0],
                title: desc,  //左上角的描述
                status: status,
                rewards: rewards,
                btnFunc: this._onItemTap
            })

        })

        arr.sort((a, b) => {
            return a.status - b.status
        })

        this._list.dataProvider = arr
    }

    addEvents() {
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

    }

    removeEvents() {
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

    }


    private _onItemTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({
                        code: data.id
                    })
                })
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`未完成任务`)
                return
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
        }
    }


    private _onDataChange(source: ActivityModule, args: any[]) {
        let code = args && args[0]
        if (code == this._code) {
            this.updateView()
        }
    }

    public commonOperationHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this._code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }



    private _onBtnGoTap() {
        CommunityWelfareModule.Ins.startGameLive()

    }
}