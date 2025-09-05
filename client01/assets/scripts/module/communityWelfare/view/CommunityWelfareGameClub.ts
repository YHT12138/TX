/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2023-03-03 12:02:15
 */
import { AgentConfig } from "../../../AgentConfig";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { BTN_COLOR, PerformType, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { TaskSubType_Task_Enum } from "../../../proxy/proto/TaskProto";
import { ActivityModule } from "../../activity/ActivityModule";
import { ActivityModuleEventType } from "../../activity/types/ActivityModuleEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataParser } from "../../common/entites/EntityDataParser";

@RefClass
export class CommunityWelfareGameClub extends BaseView {
    private _list_rewards: ScrollerListComponent<IEntityData>;
    private _btn_go: CommonButtonComponent;
    private _img_title: GameSprite;
    private _lb_title: GameLabel;
    private _lb_desc: GameLabel;

    private _statue = REWARD_STATUS.UNAVAILABLE
    private _taskCode = 0
    private _code = EActivityType_Activity_Enum.GameCommunityTask
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfareGameClub`
    }
    public init(root: cc.Node) {
        super.init(root)
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);

        this._img_title = this.ResBase.getComponent("img_title", GameSprite);
        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this._lb_desc = this.ResBase.getComponent("lb_desc", GameLabel);

        this._list_rewards.setItemComponent(BaseItem)

        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameTitleImg, "")) {
            let data = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameTitleImg, "")).split("|")
            let rootPath = data[0]
            let imgName = data[1]
            this._img_title.source = rootPath + "/" + imgName
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.GameName, "")) {
            let data = SDKMgr.Ins.getPerformConfig(PerformType.GameName, "")
            this._lb_title.string = `关注《${data}》官方游戏圈`
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameDescClub, "")) {
            let data: string[] = (SDKMgr.Ins.getPerformConfig(PerformType.WelfareGameDescClub, "")).split("|")
            data.shift()
            this._lb_desc.string = data.join("\n")
        }
    }

    public updateView() {
        let configs: number[][][] = [[[1, 1, 1]]]
        let agentCode = AgentConfig.Ins.AGENT_CODE
        let configStr = ConstLO.get("CommunityWelfare_" + agentCode)
        if (!configStr) {
            configStr = ConstLO.get("CommunityWelfare")
        }
        if (configStr) {
            configs = JSON.parse(configStr.constValue)
        }

        let arr = []
        configs[0].forEach(e => {
            arr.push({
                type: e[0],
                code: e[1],
                num: e[2],
            })
        })
        this._list_rewards.dataProvider = arr

        this.updateBtn()
    }


    updateBtn() {
        this._statue = REWARD_STATUS.UNAVAILABLE
        let info = ActivityModule.Ins.getInfo(this._code)
        let data = ActivityModule.Ins.getData(this._code)

        if (!info || !data) return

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
            if (subType == TaskSubType_Task_Enum.ActivityGameCommunitySubscribe) {
                let code = item[0]
                let condition = item[1]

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
                if (status == REWARD_STATUS.AVAILABLE) {
                    this._btn_go.node.active = true;
                    this._btn_go.color = BTN_COLOR.YELLOW
                    this._btn_go.label.string = i18n`领取`
                    SDKMgr.Ins.sdk.cmd({
                        type: "updateGameClubButton",
                        visible: false
                    })
                } else {
                    this._btn_go.node.active = false;
                    SDKMgr.Ins.sdk.cmd({
                        type: "updateGameClubButton",
                        visible: true
                    })
                    // this._btn_go.color = BTN_COLOR.BLUE
                    // this._btn_go.label.string = `进入游戏圈`
                }
                this._statue = status
                this._taskCode = code
                break
            }
        }

    }

    addEvents() {
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updateBtn, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
    }
    removeEvents() {
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updateBtn, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
    }

    private _onBtnGoTap() {
        if (this._statue == REWARD_STATUS.AVAILABLE) {
            ActivityModule.Ins.getCommonReward({
                code: EActivityType_Activity_Enum.GameCommunityTask,
                jsonArgs: JSON.stringify({
                    code: this._taskCode
                })
            })
        } else {
            SDKMgr.Ins.sdk.cmd({
                type: "GameClub",
                subType: "enter"
            })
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

    show() {
        super.show()
        this.updateBtn()
    }
    hide() {
        super.hide()
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }

}