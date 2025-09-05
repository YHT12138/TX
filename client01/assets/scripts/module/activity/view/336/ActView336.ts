import { ListView } from "../../../../component/ui/list/ListView";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView"
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView336ItemComp, ActView336ItemCompData, ActView336ItemCompEvent } from "./ActView336ItemComp";
import { ActView336RewardComp, ActView336RewardCompData } from "./ActView336RewardComp";
import { ActView336TaskComp, ActView336TaskCompData } from "./ActView336TaskComp";


export interface Act336TaskData {
    taskSubType: number
    code: number
    key: number
}

export interface Act336TaskConfig {
    day: number
    code: number
    target: number
    taskSubType: number
    desc: string
    jumpId: number
}

@RefClass
export class ActView336 extends ActivityBaseView {
    private _cur_dayLb: cc.Label;
    private _btn_help: CommonButtonComponent;
    private _reward_list: ListView;
    private _taskNode: ListView;
    private _pumpkin_1: ActView336ItemComp;
    private _pumpkin_2: ActView336ItemComp;
    private _pumpkin_3: ActView336ItemComp;
    private _pumpkin_4: ActView336ItemComp;
    private _pumpkin_5: ActView336ItemComp;
    private _pumpkin_6: ActView336ItemComp;
    private _pumpkin_7: ActView336ItemComp;
    private _lb_desc: cc.Label;

    /**节点组件字典 */
    private _CompDic = new Dictionary<number, ActView336ItemComp>();
    /**存储全部任务数据的字典 */
    private _TaskDataDic = new Dictionary<number, Act336TaskData>()

    /**存储全部任务配置的字典 */
    private _TaskConfigDic = new Dictionary<number, Dictionary<number, Act336TaskConfig>>()

    /**存储全部奖励字典 */
    private _TaskRewardConfigDic = new Dictionary<number, any>()

    /**真实天数 */
    private _curDay: number = 0
    private _chooseDay: number = 0
    public code = EActivityType_Activity_Enum.HalloweenSignIn
    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/ActView336'
    }

    public init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._cur_dayLb = this.ResBase.getComponent("cur_dayLb", cc.Label);
        this._reward_list = this.ResBase.getComponent("reward_list", ListView);
        this._reward_list.setItemComponent(ActView336RewardComp)
        this._taskNode = this.ResBase.getComponent("taskNode", ListView);
        this._CompDic.clear()
        this._taskNode.setItemComponent(ActView336TaskComp)
        for (let i = 1; i < 8; i++) {
            this[`_pumpkin_${i}`] = this.ResBase.getComponent(`pumpkin_${i}`, ActView336ItemComp);
            this._CompDic.setValue(i, this[`_pumpkin_${i}`])
        }
        this._lb_desc = this.ResBase.getComponent("lb_desc", cc.Label);

    }

    addEvents() {
        super.addEvents()
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        for (let i = 1; i < 8; i++) {
            let comp: ActView336ItemComp = this[`_pumpkin_${i}`]
            comp.addListener(ActView336ItemCompEvent.clickEvent, this.clickFunc, this)
        }
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.update_View, this)


    }

    removeEvents() {
        super.removeEvents()
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        for (let i = 1; i < 8; i++) {
            let comp: ActView336ItemComp = this[`_pumpkin_${i}`]
            comp.removeListener(ActView336ItemCompEvent.clickEvent, this.clickFunc, this)
        }
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.update_View, this)

    }

    /**数据更新，点击奖励之后 */
    update_View(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.updateTaskData();
            this.updateAllItem()
            this.updateInfoByChoose()
        }
    }

    public updateView(params?: any) {
        super.updateView(params)
        let data = this.data
        let info = this.info
        this.updateCurLb()
        this.updateTaskData();
        this.initTaskConfig()
        this.updateInfoByChoose()
        this.updateAllItem()
    }

    /**点击回调 */
    clickFunc(args, args1) {
        if (!args1) return
        let clickIndex = args1[0]
        if (clickIndex == this._chooseDay) return
        {
            let pre = this._CompDic.getValue(this._chooseDay);
            let data = pre.data
            data.choose = false
            pre.data = data
        }
        this._chooseDay = clickIndex
        {
            let cur = this._CompDic.getValue(this._chooseDay);
            let data = cur.data
            data.choose = true
            cur.data = data
        }
        this.updateInfoByChoose()
    }

    /**当前是第几天 */
    updateCurLb() {
        let info = this.info
        let startTime = info.startDt;
        let curTime = TimerManager.Ins.getServerTime();
        let a = Math.floor((curTime - startTime) / (60 * 60 * 24))
        let num = a + 1
        this._curDay = num > 7 ? 7 : num
        this._chooseDay = this._curDay
        this._cur_dayLb.string = String(this._curDay)
    }

    /**更新任务数据 */
    updateTaskData() {
        this._TaskDataDic.clear()
        let data = this.data
        let targeted = data.tasks
        let targetLength = Object.keys(targeted).length
        if (targetLength == 0) {
            targeted = []
        }
        targeted.forEach((value: Act336TaskData) => {
            this._TaskDataDic.setValue(value.code, value)
        })
    }

    /**主动处理配置数据 */
    initTaskConfig() {
        this._TaskConfigDic.clear()
        this._TaskRewardConfigDic.clear()
        let config = this.info.config
        config.forEach((value) => {
            let day = value[0]
            let dic = new Dictionary<number, Act336TaskConfig>()
            let arr1 = value[1]
            arr1.forEach((arrValue) => {
                let target = arrValue[1][0]
                let code = arrValue[0]
                let taskSubType = arrValue[2]
                let desc = arrValue[3]
                let config: Act336TaskConfig = {
                    day: day,
                    code: code,
                    target: target,
                    taskSubType: taskSubType,
                    desc: desc,
                    jumpId: arrValue[4]
                }
                dic.setValue(code, config);
            })
            let rewards: [][] = value[2]
            this._TaskConfigDic.setValue(day, dic)
            this._TaskRewardConfigDic.setValue(day, rewards)
        })
    }

    /**获取选中天的任务配置 */
    getTaskConfigByDay(dayy?: number) {
        let day = dayy ?? this._chooseDay
        let dayInfo = this._TaskConfigDic.getValue(day);
        return dayInfo
    }

    /**拿当天奖励 */
    getTaskRewardConfigByDay() {
        let day = this._chooseDay
        let dayInfo = this._TaskRewardConfigDic.getValue(day);
        return dayInfo

    }

    /**获取任务的状态 */
    getTaskDataByCode(code: number) {
        let a = this._TaskDataDic.getValue(code)
        return a
    }

    /**更新界面信息 */
    updateInfoByChoose() {
        this.updateTask()
        this.updateReward()
    }

    /**更新任务 */
    updateTask() {
        let dataList = []
        let dayConfig = this.getTaskConfigByDay()
        dayConfig.foreach((key, value) => {
            let code = value.code
            let cur = 0
            let codeData = this.getTaskDataByCode(code)
            if (codeData && codeData.key != undefined) {
                cur = codeData.key
            }
            let data: ActView336TaskCompData = {
                actCode: this.code,
                desc: value.desc,
                max: value.target,
                cur: cur,
                config: value
            }
            dataList.push(data)
        })
        this._taskNode.dataProvider = dataList
        let comp = this._taskNode.getComponent(cc.Widget);
        comp && comp.updateAlignment()
    }

    /**更新奖励 */
    updateReward() {
        let dataList = []
        let dayConfig = this.getTaskRewardConfigByDay()
        let canProxy = this.getDayRewardCanProxy()
        dayConfig.forEach((value) => {
            let data: IEntityData = {
                type: value[0],
                code: value[1],
                num: value[2],
            }
            let data1: ActView336RewardCompData = {
                info: data,
                day: this._chooseDay,
                canProxy: canProxy
            }
            dataList.push(data1)
        })

        this._reward_list.dataProvider = dataList

        let dayInfo = this.data.dayInfo
        if (dayInfo && dayInfo[this._chooseDay - 1][1]) {
            this._lb_desc.string = i18n('已领取')
            this._lb_desc.node.color = (new cc.Color()).fromHEX('#5ae9cc')
            return
        }
        if (canProxy) {
            this._lb_desc.string = i18n('点击领取奖励')
            this._lb_desc.node.color = (new cc.Color()).fromHEX('#f05b27')
        }
        else {
            this._lb_desc.string = i18n`第${this._chooseDay}天奖励`;
            this._lb_desc.node.color = (new cc.Color()).fromHEX('#FFD739')

        }

    }

    /**能不能那天的领取奖励 */
    getDayRewardCanProxy(): boolean {
        if (this._curDay < this._chooseDay) {
            return false
        }
        let dayInfo = this.data.dayInfo
        if (dayInfo && dayInfo[this._chooseDay - 1][1]) {
            //已经领取过了
            return false
        }

        let config = this.getTaskConfigByDay()
        let list = config.getValues()
        for (let i = 0; i < list.length; i++) {
            let a = list[i]
            let code = a.code
            let dataCode = this.getTaskDataByCode(code)
            if (!dataCode || dataCode.key < a.target) {
                return false
            }
        }

        return true
    }

    /**更新全部南瓜状态 */
    updateAllItem() {
        this._TaskConfigDic.foreach((key, value) => {
            let day = key
            let taskConfig = value.getValues()
            let isComplete = true
            for (let i = 0; i < taskConfig.length; i++) {
                let a = taskConfig[i]
                let code = a.code
                let codeData = this.getTaskDataByCode(code);
                if (!codeData || codeData.key < a.target) {
                    isComplete = false
                    break
                }
            }
            let dayInfo = this.data.dayInfo
            let itemData: ActView336ItemCompData = {
                day: day,
                choose: day == this._chooseDay,
                complete: isComplete,
                isReceive: dayInfo && dayInfo[day - 1][1]
            }
            let comp: ActView336ItemComp = this[`_pumpkin_${day}`]
            comp.data = itemData
        })
    }

    // /**更新当前南瓜 */
    // updateItemByIndex() {
    //     this._TaskConfigDic.foreach((key, value) => {
    //         if (key != this._chooseDay) {
    //             return
    //         }
    //         let day = key
    //         let taskConfig = value.getValues()
    //         let isComplete = true
    //         for (let i = 0; i < taskConfig.length; i++) {
    //             let a = taskConfig[i]
    //             let code = a.code
    //             let codeData = this.getTaskDataByCode(code);
    //             if (!codeData || codeData.key < a.target) {
    //                 isComplete = false
    //                 break
    //             }
    //         }
    //         let dayInfo = this.data.dayInfo
    //         let itemData: ActView336ItemCompData = {
    //             day: day,
    //             choose: day == this._chooseDay,
    //             complete: isComplete,
    //             isReceive: dayInfo && dayInfo[day - 1][1]
    //         }
    //         let comp: ActView336ItemComp = this[`_pumpkin_${day}`]
    //         comp.data = itemData
    //     })
    // }

    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

}