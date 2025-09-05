/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2022-10-18 18:32:32
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent"
import { REWARD_STATUS } from "../../../core/constant/ClientEnum"
import { UIMgr } from "../../../core/manager/UIMgr"
import { PopMgr } from "../../../core/popMessage/PopMgr"
import { SDKMgr } from "../../../core/utils/SDKMgr"
import { BaseView } from "../../../core/view/compoment/BaseView"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType"
import { UIEventType } from "../../../extension/view/types/UIEventType"
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto"
import { TaskSubType_Task_Enum } from "../../../proxy/proto/TaskProto"
import { ActivityModule } from "../../activity/ActivityModule"
import { ActivityDataItem } from "../../activity/base/ActivityDataItem"
import { ActivityModuleEventType } from "../../activity/types/ActivityModuleEventType"
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent"
import { EntityDataParser } from "../../common/entites/EntityDataParser"
import { CommunityWelfareGameTaskItem } from "../component/CommunityWelfareGameTaskItem"

@RefClass
export class CommunityWelfareGameTask extends BaseView {
    private _list: ScrollerListComponent<ActivityDataItem>;
    private _btn_go: CommonButtonComponent;

    private _code = EActivityType_Activity_Enum.GameCommunityTask
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfareGameTask`
    }
    public init(root: cc.Node) {
        super.init(root)
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);

        this._list.setItemComponent(CommunityWelfareGameTaskItem)
    }

    initRunData() {
        SDKMgr.Ins.sdk.cmd({
            type: "GameClub",
            subType: "updateData"
        })
    }

    public updateView(params?) {
        let info = ActivityModule.Ins.getInfo(this._code)
        let data = ActivityModule.Ins.getData(this._code)

        if (!info || !data) return

        let arr: ActivityDataItem[] = []
        let tasks: {
            taskSubType: number,
            targeted: boolean,
            code: number,
            dt: boolean,
            key: number,
        }[] = data.tasks || []

        let config = info.config
        for (let index in config[1]) {
            let item = config[1][index]
            let subType = item[3]

            if (subType == TaskSubType_Task_Enum.ActivityGameCommunityPost
                || subType == TaskSubType_Task_Enum.ActivityGameCommunityLike
                || subType == TaskSubType_Task_Enum.ActivityGameCommunityComment) {
                let code = item[0]
                let condition = item[1]
                let rewards = item[2]
                let desc = item[4]

                let key = 0
                tasks.length && tasks.forEach(e => {
                    if (e.taskSubType == subType) {
                        key = e.key
                    }
                })

                let status = REWARD_STATUS.UNAVAILABLE
                if (key >= condition[0])
                    status = REWARD_STATUS.AVAILABLE
                if (tasks.length && tasks.findIndex(e => {
                    return e.taskSubType == subType && e.code == code && e.targeted
                }) >= 0) {
                    status = REWARD_STATUS.RECEIVED
                }
                arr.push({
                    activityCode: this._code,
                    id: code,
                    key: key,
                    max: condition[0],
                    title: desc,  //左上角的描述
                    status: status,
                    rewards: rewards,
                    btnFunc: this._onItemTap
                })
            }
        }

        this._list.dataProvider = arr
    }

    addEvents() {
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        cc.game.on(cc.game.EVENT_SHOW, this._onShow, this);
    }

    removeEvents() {
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        cc.game.off(cc.game.EVENT_SHOW, this._onShow, this);
    }




    private _onShow() {
        SDKMgr.Ins.sdk.cmd({
            type: "GameClub",
            subType: "updateData"
        })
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
                PopMgr.Ins.show(i18n`条件未满足`)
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
        SDKMgr.Ins.sdk.cmd({
            type: "GameClub",
            subType: "enter"
        })
    }

    show() {
        super.show()
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: true
        })

    }
    hide() {
        super.hide()
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }


    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: true
        })
    }
}