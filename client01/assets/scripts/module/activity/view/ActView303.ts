/*
 * @Descripttion: 钻石礼包
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:37:29
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ActivityTaskLO } from "../../../config/ActivityTaskLO";
import { HonorOrderLevelLO } from "../../../config/HonorOrderLevelLO";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { NoticeType } from "../../notice/NoticeType";
import { TaskView } from "../../task/TaskView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataComponent } from "../base/ActivityDataComponent";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActView303Component } from "../component/ActView303Component";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView303Reward } from "./ActView303Reward";


@RefClass
export class ActView303 extends ActivityBaseView {

    private _gp_rewards: cc.Node;
    private _list_rewards: ScrollerListComponent<ActivityDataItem>;
    private _btn_activate: CommonButtonComponent;
    private _btn_oneKey: CommonButtonComponent;
    private _gp_tasks: cc.Node;
    private _list_tasks: ScrollerListComponent<ActivityDataItem>;
    private _heroDynamicModel: HeroDynamicModel;
    private _gp_superBox: GameButton;
    // private _lb_super: cc.Label;
    private _pb_exp: cc.ProgressBar;
    private _lb_level: cc.Label;
    private _lb_exp: cc.Label;
    private _lb_maxExp: cc.Label;
    private _lb_getExp: GameButton;
    private _lb_time: cc.Label;
    private _list_bottom: ScrollerListComponent<any>;
    private _btn_close: CommonButtonComponent;

    private curActCode = EActivityType_Activity_Enum.HonorOrder
    private dataProvider = []
    private rareLevel = 0
    private hasOneToGet = false

    public code = EActivityType_Activity_Enum.HonorOrder
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView303`
        this.isOpaque = true
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root, true)
        this._gp_rewards = this.ResBase.getNode("gp_rewards");
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._btn_activate = this.ResBase.getComponent("btn_activate", CommonButtonComponent);
        this._btn_oneKey = this.ResBase.getComponent("btn_oneKey", CommonButtonComponent);
        this._gp_tasks = this.ResBase.getNode("gp_tasks");
        this._list_tasks = this.ResBase.getComponent("list_tasks", ScrollerListComponent);
        this._gp_superBox = this.ResBase.getComponent("gp_superBox", GameButton);
        // this._lb_super = this.ResBase.getComponent("lb_super", cc.Label);
        this._pb_exp = this.ResBase.getComponent("pb_exp", cc.ProgressBar);
        this._lb_level = this.ResBase.getComponent("lb_level", cc.Label);
        this._lb_exp = this.ResBase.getComponent("lb_exp", cc.Label);
        this._lb_maxExp = this.ResBase.getComponent("lb_maxExp", cc.Label);
        this._lb_getExp = this.ResBase.getComponent("lb_getExp", GameButton);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list_bottom = this.ResBase.getComponent("list_bottom", ScrollerListComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);

        this._list_rewards.setItemComponent(ActView303Component)
        this._list_tasks.setItemComponent(ActivityDataComponent)
        this._list_rewards.delayFrame = 3
    }

    public initRunData(args?: any): void {
        this.curActCode = args && args.activityCode || EActivityType_Activity_Enum.HonorOrder
    }

    public updateView(params?: any): void {
        this.updateTopModel()
        this.updateWhenIndexChange()
    }
    updateWhenIndexChange() {
        if (this.curActCode == EActivityType_Activity_Enum.HonorOrder) {
            this._gp_rewards.active = true
            this._gp_tasks.active = false
            this.updateRewards()
        } else if (this.curActCode == EActivityType_Activity_Enum.HonorOrderTask) {
            this._gp_rewards.active = false
            this._gp_tasks.active = true
            this.updateTasks()
        }
    }

    updateTopModel() {
        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.HonorOrder)
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.HonorOrder)
        let all_exp = data.exp
        let level = data.level
        this._lb_level.string = level + "";
        let wasBought = data.wasBought

        let config = HonorOrderLevelLO.store
        let minRareLevel = Number.MAX_VALUE
        let maxRareLevel = 0
        let needExp = 0
        let curExp = 0
        let curLevelExp0 = 0
        config.foreach((key, c) => {
            if (c.activityType == EActivityType_Activity_Enum.HonorOrder) {
                if (c.isRareRewards) {
                    maxRareLevel = Math.max(maxRareLevel, c.level)
                    minRareLevel = Math.min(minRareLevel, c.level)
                }
                if (c.level == level) {
                    curExp = all_exp - c.exp
                    curLevelExp0 = c.exp
                }
                if (c.level == level + 1) {
                    needExp = c.exp - curLevelExp0
                }
            }
        })
        let rareLevel = 0
        if (level < minRareLevel) {
            rareLevel = minRareLevel
        } else if (level > maxRareLevel) {
            level = maxRareLevel
        }
        let heroCode = 0
        if (!rareLevel) {
            config.foreach((key, c) => {
                if (c.activityType == EActivityType_Activity_Enum.HonorOrder && c.isRareRewards) {
                    if (level < c.level && !rareLevel) {
                        rareLevel = c.level
                        heroCode = c.heroCode
                    }
                }
            })
        }
        // this._lb_super.string = `${rareLevel}级高级奖励`
        if (wasBought) {
            this._btn_activate.color = BTN_COLOR.GRAY
            this._btn_activate.string = i18n`已激活`
        } else {
            this._btn_activate.color = BTN_COLOR.BLUE_SMALL
            this._btn_activate.string = i18n`激 活`
        }
        this.rareLevel = rareLevel
        if (heroCode) {
            this._heroDynamicModel.code = heroCode
        }
        if (needExp > 0) {
            this._lb_exp.string = curExp + ""
            this._lb_maxExp.string = "/" + needExp
            this._pb_exp.progress = curExp / needExp
        } else {
            this._lb_exp.string = ""
            this._lb_maxExp.string = i18n("已满级")
            this._pb_exp.progress = 1
        }

        this.decorateTimer(this._lb_time)
    }

    updateRewards() {
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.HonorOrder)
        let level = data.level
        this._lb_level.string = level + "";
        let wasBought = data.wasBought
        let normalRecord = data.normalRecord || []
        let honorRecord = data.honorRecord || []
        this.hasOneToGet = false
        let dataList = []
        let config = HonorOrderLevelLO.store
        config.foreach((key, c) => {
            if (c.activityType == this.curActCode) {
                let data: ActivityDataItem = {
                    activityCode: this.curActCode,
                    id: c.code,
                    title: "",
                    status: REWARD_STATUS.UNAVAILABLE,
                    rewards: JSON.parse(c.payRewards),
                    ext: {
                        status: REWARD_STATUS.UNAVAILABLE,
                        reward: JSON.parse(c.freeRewards)[0],
                    },
                    btnFunc: this.onRewardBtnTap
                }
                if (level >= c.level) {
                    data.status = REWARD_STATUS.AVAILABLE
                    data.ext.status = REWARD_STATUS.AVAILABLE
                }

                if (normalRecord.indexOf(c.code) >= 0) {
                    data.ext.status = REWARD_STATUS.RECEIVED
                }
                if (honorRecord.indexOf(c.code) >= 0) {
                    data.status = REWARD_STATUS.RECEIVED
                }
                if (!wasBought) {
                    data.status = REWARD_STATUS.GO_RECHARGE
                }
                if (data.status == REWARD_STATUS.AVAILABLE || data.ext.status == REWARD_STATUS.AVAILABLE) {
                    this.hasOneToGet = true
                }
                dataList.push(data)
            }
        })
        dataList.sort((a, b) => {
            // if (a.status != b.status)
            //     return a.status - b.status
            return a.id - b.id
        })
        this._list_rewards.dataProvider = dataList

        let targetIndex = -1
        for (let i = 0; i < dataList.length; i++) {
            let d = dataList[i]
            if (d.status == REWARD_STATUS.AVAILABLE || d.ext.status == REWARD_STATUS.AVAILABLE) {
                targetIndex = i
                break
            }
        }
        if (targetIndex < 0) {
            //没有可以领的
            for (let i = 0; i < dataList.length; i++) {
                let d = dataList[i]
                if (d.status != REWARD_STATUS.RECEIVED || d.ext.status != REWARD_STATUS.RECEIVED) {
                    targetIndex = i
                    break
                }
            }
        }
        if (targetIndex >= 0) {
            this._list_rewards.scrollToIndex(targetIndex)
        }

        // if (wasBought) {
        //     this._btn_activate.node.active = false
        //     this._btn_oneKey.node.x = 0
        // } else {
        //     this._btn_activate.node.active = true
        //     this._btn_oneKey.node.x = 150
        // }
        UIUtils.setGrey(this._btn_oneKey.node, !this.hasOneToGet)
    }

    updateTasks() {
        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.HonorOrderTask)
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.HonorOrderTask)
        if (!info || !data) return

        let config = info.config
        let taskL: { key: number, isTarget: boolean, code: number }[] = data.taskL || []

        let dataList = []
        for (let index in config[0]) {
            let taskCode = config[0][index]
            let taskConfig = ActivityTaskLO.get(taskCode)
            let key = 0
            let isTarget = false
            let max = JSON.parse(taskConfig.target)[0]
            for (let i = 0; i < taskL.length; i++) {
                if (taskL[i].code == taskCode) {
                    key = taskL[i].key
                    isTarget = !!taskL[i].isTarget
                }
            }
            let activityDataItem: ActivityDataItem = {
                activityCode: EActivityType_Activity_Enum.HonorOrderTask,
                id: taskCode,
                title: taskConfig.desc,
                key: key,
                max: max,
                rewards: JSON.parse(taskConfig.rewards),
                status: REWARD_STATUS.UNAVAILABLE,
                btnFunc: this.onTaskBtnTap
            }
            if (isTarget) {
                activityDataItem.status = REWARD_STATUS.RECEIVED
            } else if (key >= max) {
                activityDataItem.status = REWARD_STATUS.AVAILABLE
            }
            dataList.push(activityDataItem)
        }

        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })
        this._list_tasks.dataProvider = dataList
    }

    initBottomList() {
        let arr = []
        arr.push({
            icon: "activity/ui/303/xsml_icon_jiangli.png",
            text: i18n("奖励"),
            index: EActivityType_Activity_Enum.HonorOrder,
            isSelected: this.curActCode == EActivityType_Activity_Enum.HonorOrder,
            backgroundSelected: "ui/recharge/ui/chongzhi_btn_yeqian1.png",
            background: "ui/recharge/ui/chongzhi_btn_yeqian0.png",
            vo: {
                id: EActivityType_Activity_Enum.HonorOrder
            },
            notice: NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.HonorOrder]
        })
        arr.push({
            icon: "activity/ui/303/xsml_icon_tiaozhan.png",
            text: i18n("挑战"),
            index: EActivityType_Activity_Enum.HonorOrderTask,
            isSelected: this.curActCode == EActivityType_Activity_Enum.HonorOrderTask,
            backgroundSelected: "ui/recharge/ui/chongzhi_btn_yeqian1.png",
            background: "ui/recharge/ui/chongzhi_btn_yeqian0.png",
            vo: {
                id: EActivityType_Activity_Enum.HonorOrderTask
            },
            notice: NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.HonorOrderTask]
        })
        this._list_bottom.dataProvider = arr
        this.dataProvider = arr
    }



    private onGetExpTap() {
        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.HonorOrder)
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.HonorOrder)
        if (!info || !data) return

        let all_exp = data.exp
        let level = data.level

        let config = HonorOrderLevelLO.store
        let needExp = 0

        config.foreach((key, c) => {
            if (c.level == level + 1)
                needExp = c.exp - all_exp
        })


        if (needExp > 0) {
            // this.onItemTap(0, 0, { index: EActivityType_Activity_Enum.HonorOrderTask })
            UIMgr.Ins.open(TaskView, UILayerType.View);
            // PopUpManager.addPopUp({
            //     obj: new Activity303BuyExpPanel()
            // })
        } else {
            PopMgr.Ins.show(i18n`已满级`);
        }
    }

    private onBtnActivateTap() {
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.HonorOrder)
        let wasBought = data.wasBought
        if (wasBought) {
            PopMgr.Ins.show(i18n("高级密令已激活"))
        } else {
            UIMgr.Ins.open(ActView303Reward, UILayerType.View)
        }
    }


    private oneKeyGet() {
        if (this.hasOneToGet) {
            ActivityModule.Ins.getCommonReward({
                code: EActivityType_Activity_Enum.HonorOrder,
                jsonArgs: JSON.stringify({ operT: 3, level: 0 })
            });
        } else {
            PopMgr.Ins.show(i18n`当前无可领取的奖励`);
        }
    }

    onRewardBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.GO_RECHARGE:
                switch (data.ext.status) {
                    case REWARD_STATUS.UNAVAILABLE:
                        PopMgr.Ins.show(i18n`荣耀令等级不足`);
                        break
                    case REWARD_STATUS.AVAILABLE:
                        ActivityModule.Ins.getCommonReward({
                            code: EActivityType_Activity_Enum.HonorOrder,
                            jsonArgs: JSON.stringify({ operT: 1, level: data.id })
                        });
                        break
                    case REWARD_STATUS.RECEIVED:
                        UIMgr.Ins.open(ActView303Reward, UILayerType.View)
                        break
                }
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`荣耀令等级不足`);
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: EActivityType_Activity_Enum.HonorOrder,
                    jsonArgs: JSON.stringify({ operT: 2, level: data.id })
                });
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`);
                break
        }
    }

    onTaskBtnTap(data: ActivityDataItem) {
        let status = data.status
        switch (status) {
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`已购买`)
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ code: data.id })
                });
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
        }
    }

    onItemTap(args: any, index: number, data: any) {
        if (this.curActCode == data.index) return
        let curIndex = 0
        this.dataProvider.forEach((e, index) => {
            if (e.index == this.curActCode)
                curIndex = index
        })
        let curData = this.dataProvider[curIndex]
        if (curData) {
            curData.isSelected = false
        }
        this._list_bottom.updateItem(curIndex, curData)
        this.curActCode = data.index

        this.dataProvider.forEach((e, index) => {
            if (e.index == this.curActCode)
                curIndex = index
        })
        curData = this.dataProvider[curIndex]
        if (curData) {
            curData.isSelected = true
        }
        this._list_bottom.updateItem(curIndex, curData)
        this.updateWhenIndexChange()
    }

    // onGpNormalTap() {
    //     let config = HonorOrderLevelLO.store
    //     let rewards = []
    //     config.foreach((key, c) => {
    //         if (c.level == this.rareLevel) {
    //             rewards = JSON.parse(c.freeRewards)
    //         }
    //     })
    //     if (rewards.length > 0) {
    //         let list: List<IEntityData> = new List()
    //         rewards.forEach(reward => {
    //             list.push({
    //                 type: reward[0],
    //                 code: reward[1],
    //                 num: reward[2],
    //             })
    //         })
    //         let rewardList = EntityDataLoader.Ins.getRewardList(list);
    //         UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, { entityList: rewardList })
    //     } else {
    //         PopMgr.Ins.show("找不到奖励")
    //     }
    // }
    // private onGpSuperTap() {
    // let config = HonorOrderLevelLO.store
    // let rewards = []
    // config.foreach((key, c) => {
    //     if (c.level == this.rareLevel) {
    //         rewards = JSON.parse(c.payRewards)
    //     }
    // })
    // if (rewards.length > 0) {
    //     let list: List<IEntityData> = new List()
    //     rewards.forEach(reward => {
    //         list.push({
    //             type: reward[0],
    //             code: reward[1],
    //             num: reward[2],
    //         })
    //     })
    //     let rewardList = EntityDataLoader.Ins.getRewardList(list);
    //     UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, { entityList: rewardList })
    // } else {
    //     PopMgr.Ins.show("找不到奖励")
    // }
    // }

    addEvents(): void {
        super.addEvents()
        this.initBottomList()
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._list_bottom.addItemTouchEvent(this.onItemTap, this)
        this._lb_getExp.addListener(BtnEventType.OnTouchTap, this.onGetExpTap, this)
        this._gp_superBox.addListener(BtnEventType.OnTouchTap, this.onBtnActivateTap, this)

        this._btn_activate.addListener(BtnEventType.OnTouchTap, this.onBtnActivateTap, this)
        this._btn_oneKey.addListener(BtnEventType.OnTouchTap, this.oneKeyGet, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._list_bottom.removeItemTouchEvent(this.onItemTap, this)
        this._lb_getExp.removeListener(BtnEventType.OnTouchTap, this.onGetExpTap, this)

        this._gp_superBox.removeListener(BtnEventType.OnTouchTap, this.onBtnActivateTap, this)

        this._btn_activate.removeListener(BtnEventType.OnTouchTap, this.onBtnActivateTap, this)
        this._btn_oneKey.removeListener(BtnEventType.OnTouchTap, this.oneKeyGet, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }


    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == EActivityType_Activity_Enum.HonorOrder) {
            this.updateTopModel()
            if (this.curActCode == EActivityType_Activity_Enum.HonorOrder)
                this.updateRewards()
        }
        if (code == EActivityType_Activity_Enum.HonorOrderTask
            && this.curActCode == EActivityType_Activity_Enum.HonorOrderTask)
            this.updateTasks()
    }

    public commonOperationHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code) return
        if (code == EActivityType_Activity_Enum.HonorOrderTask || code == EActivityType_Activity_Enum.HonorOrder) {
            let s2c = args[1]
            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
        }
    }
}