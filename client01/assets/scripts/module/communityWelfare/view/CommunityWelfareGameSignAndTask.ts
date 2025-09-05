/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2023-08-18 16:04:03
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { PerformType, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { TaskSubType_Task_Enum } from "../../../proxy/proto/TaskProto";
import { ActivityModule } from "../../activity/ActivityModule";
import { ActivityDataItem } from "../../activity/base/ActivityDataItem";
import { ActView8Component, IActView8ComponentData } from "../../activity/component/ActView8Component";
import { ActivityModuleEventType } from "../../activity/types/ActivityModuleEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { CommunityWelfareGameTaskItem } from "../component/CommunityWelfareGameTaskItem";

@RefClass
export class CommunityWelfareGameSignAndTask extends BaseView {
    private _signList: ScrollerListComponent<IActView8ComponentData>;
    private _btn_go: CommonButtonComponent;
    private _lb_signCount: cc.Label;
    private _lb_desc: GameLabel;
    private _list: ScrollerListComponent<ActivityDataItem>;
    private _gp_sign: cc.Node;
    private _gp_task: cc.Node;


    private _btn_sign: CommonButtonComponent;
    private _btn_task: CommonButtonComponent;


    private _code = EActivityType_Activity_Enum.GameCommunityTask
    private _curIndex = 0
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfareGameSignAndTask`
    }

    initRunData() {
        SDKMgr.Ins.sdk.cmd({
            type: "GameClub",
            subType: "updateData"
        })
    }


    public init(root: cc.Node) {
        super.init(root)
        this._signList = this.ResBase.getComponent("signList", ScrollerListComponent);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
        this._lb_signCount = this.ResBase.getComponent("lb_signCount", cc.Label);
        this._lb_desc = this.ResBase.getComponent("lb_desc", GameLabel);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);

        this._signList.setItemComponent(ActView8Component)
        this._list.setItemComponent(CommunityWelfareGameTaskItem)

        this._btn_sign = this.ResBase.getComponent("btn_sign", CommonButtonComponent);
        this._btn_task = this.ResBase.getComponent("btn_task", CommonButtonComponent);

        this._gp_sign = this.ResBase.getNode("gp_sign");
        this._gp_task = this.ResBase.getNode("gp_task");

    }

    public updateView(args?: any): void {
        this._gp_sign.active = this._curIndex == 0
        this._gp_task.active = this._curIndex == 1
        if (this._curIndex == 0) {
            this.updateSign()
        } else {
            this.updateTask()
        }
        this._updateTabbarBtn()
    }

    private _updateTabbarBtn() {
        if (this._curIndex == 0) {
            this._btn_sign.icon.source = "communityWelfare/ui/caohua/auto/ch_btn_anniu1.png"
            this._btn_task.icon.source = "communityWelfare/ui/caohua/auto/ch_btn_anniu2.png"
            this._btn_sign.label.node.color = ColorUtils.hexToCCColor(0xfeec87)
            this._btn_task.label.node.color = ColorUtils.hexToCCColor(0xf7a86f)
        } else {
            this._btn_sign.icon.source = "communityWelfare/ui/caohua/auto/ch_btn_anniu2.png"
            this._btn_task.icon.source = "communityWelfare/ui/caohua/auto/ch_btn_anniu1.png"
            this._btn_sign.label.node.color = ColorUtils.hexToCCColor(0xf7a86f)
            this._btn_task.label.node.color = ColorUtils.hexToCCColor(0xfeec87)
        }
    }


    public updateSign(params?) {
        let info = ActivityModule.Ins.getInfo(this._code)
        let data = ActivityModule.Ins.getData(this._code)

        if (!info || !data) return

        let arr: IActView8ComponentData[] = []
        let tasks: {
            taskSubType: number,
            targeted: boolean,
            code: number,
            dt: boolean,
            key: number,
        }[] = data.tasks || []

        let config = info.config
        let signCount = 0
        tasks.length && tasks.forEach(e => {
            if (e.taskSubType == TaskSubType_Task_Enum.ActivityGameCommunitySignIn) {
                signCount = e.key
            }
        })
        this._lb_signCount.string = i18n`当前累计签到${signCount}天`

        for (let index in config[1]) {
            let item = config[1][index]
            let subType = item[3]
            if (subType == TaskSubType_Task_Enum.ActivityGameCommunitySignIn) {
                let code = item[0]
                let condition = item[1]
                let rewards = item[2]
                let desc = item[4]

                let status = REWARD_STATUS.UNAVAILABLE
                if (signCount >= condition[0])
                    status = REWARD_STATUS.AVAILABLE
                if (tasks.length && tasks.findIndex(e => {
                    return e.taskSubType == subType && e.code == code && e.targeted
                }) >= 0) {
                    status = REWARD_STATUS.RECEIVED
                }
                arr.push({
                    code: code,
                    day: condition[0],
                    rewardData: {
                        type: rewards[0][0],
                        code: rewards[0][1],
                        num: rewards[0][2],
                    },
                    status: status
                })
            }

        }
        this._signList.dataProvider = arr
    }

    public updateTask(params?) {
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
            if (subType != TaskSubType_Task_Enum.ActivityGameCommunitySignIn && subType != TaskSubType_Task_Enum.ActivityGameCommunitySubscribe && subType != TaskSubType_Task_Enum.ActivityGameCommunityAddProcedure) {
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
                    btnFunc: this._onTaskItemTap
                })
            }
        }

        this._list.dataProvider = arr
    }

    addEvents() {
        this._btn_task.addListener(BtnEventType.OnTouchTap, this._onBtnTaskTap, this)
        this._btn_sign.addListener(BtnEventType.OnTouchTap, this._onBtnSignTap, this)
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        this._signList.addItemTouchEvent(this._onSignItemTap, this)
        cc.game.on(cc.game.EVENT_SHOW, this._onShow, this);
    }
    removeEvents() {
        this._btn_task.removeListener(BtnEventType.OnTouchTap, this._onBtnTaskTap, this)
        this._btn_sign.removeListener(BtnEventType.OnTouchTap, this._onBtnSignTap, this)
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        this._signList.removeItemTouchEvent(this._onSignItemTap, this)
        cc.game.off(cc.game.EVENT_SHOW, this._onShow, this);
    }

    private _onDataChange(source: ActivityModule, args: any[]) {
        let code = args && args[0]
        if (code == this._code) {
            this.updateView()
        }
    }

    private _onSignItemTap(args: any, index: number, data: any) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: this._code,
                    jsonArgs: JSON.stringify({
                        code: data.code
                    })
                })
                break
            case REWARD_STATUS.UNAVAILABLE:
            case REWARD_STATUS.RECEIVED:
                let itemNode = this._signList.getItemByIndex(index);
                let loader = EntityDataLoader.Ins.getDataLoader(data.rewardData);
                let worldPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position);
                loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, itemNode.width, itemNode.height));
                break
        }
    }


    private _onTaskItemTap(data: ActivityDataItem) {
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


    public commonOperationHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this._code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        // let data = JSON.parse(s2c.info)
        // ActivityModule.Ins.setData(code, data)
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }

    private _onBtnGoTap() {
        SDKMgr.Ins.sdk.cmd({
            type: "GameClub",
            subType: "enter"
        })
    }

    private _onShow() {
        SDKMgr.Ins.sdk.cmd({
            type: "GameClub",
            subType: "updateData"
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

    private _onBtnSignTap() {
        if (this._curIndex != 0) {
            this._curIndex = 0
            this.updateView()
        }
    }

    private _onBtnTaskTap() {
        if (this._curIndex != 1) {
            this._curIndex = 1
            this.updateView()
        }
    }
}