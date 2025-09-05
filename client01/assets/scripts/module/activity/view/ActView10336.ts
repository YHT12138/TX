import { SLCHelperScale } from "../../../component/ui/list/helper/SLCHelperScale";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActView10336RewardItemComp, ActView10336RewardItemCompData } from "../component/ActView10336RewardItemComp";
import { ActView10336TaskComp } from "../component/ActView10336TaskComp";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView336, Act336TaskConfig, Act336TaskData } from "./336/ActView336";
import { ActView336RewardCompData } from "./336/ActView336RewardComp";
import { ActView336TaskCompData } from "./336/ActView336TaskComp";

export enum DayRewardState {
    /**可以领取 */
    canProxy = 1,
    /**已经领取 */
    hasGet = 2,
    /**未完成 */
    unComplete = 3,
}


@RefClass
export class ActView10336 extends ActivityBasePanel {
    private _ScrollListView_1: cc.ScrollView;

    /**任务 */
    private _list: ScrollerListComponent<ActView336TaskCompData>;
    /**奖励 */
    private _content_reward: ScrollerListComponent<ActView10336RewardItemCompData>;
    private _content_help: SLCHelperScale<any>;
    private _up: CommonButtonComponent;
    private _next: CommonButtonComponent;
    private _upStarRed_1: cc.Node;

    private _upStarRed_2: cc.Node;
    protected _lb_time: cc.Label;
    private _btn_help: CommonButtonComponent;

    /**存储全部任务数据的字典 */
    private _TaskDataDic = new Dictionary<number, Act336TaskData>()
    /**那天的奖励能不能领取呢 */
    private _taskCanProxy = new Dictionary<number, number>()
    /**存储全部任务配置的字典 */
    private _TaskConfigDic = new Dictionary<number, Dictionary<number, Act336TaskConfig>>()
    /**存储全部奖励字典 */
    private _TaskRewardConfigDic = new Dictionary<number, any>()

    /**真实天数 */
    private _curDay: number = 0

    private _chooseDay: number = 0
    public code = EActivityType_Activity_Enum.DoubleElevenSignIn

    private startScro_pos: cc.Vec2 = undefined
    private endScro_pos: cc.Vec2 = undefined

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/ActView10336'
        this.useDefaultAnimation = false
    }


    protected init(root: cc.Node): void {
        super.init(root)
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(ActView10336TaskComp)

        this._content_reward = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content_reward.setItemComponent(ActView10336RewardItemComp)
        this._ScrollListView_1 = this.ResBase.getComponent("ScrollListView_1", cc.ScrollView);
        this._content_help = this.ResBase.getComponent("content", SLCHelperScale);
        this._up = this.ResBase.getComponent("up", CommonButtonComponent);
        this._next = this.ResBase.getComponent("next", CommonButtonComponent);
        this._upStarRed_1 = this.ResBase.getNode("upStarRed_1");
        this._upStarRed_2 = this.ResBase.getNode("upStarRed_2");
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);

        this._content_help.maxScale = 1
        this._content_help.minScale = 0.65
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);

    }

    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.update_View, this)
        this._content_reward.addItemTouchEvent(this.touchItemCallback, this)
        this._ScrollListView_1.node.on("scroll-began", this._onScrollBegin, this);
        // this._ScrollListView_1.node.on("scrolling", this.onScrollerChange, this);

        this._ScrollListView_1.node.on("scroll-ended", this._onScrollEnd, this);
        this._up.addListener(BtnEventType.OnTouchTap, this.upBtnFunc, this)
        this._next.addListener(BtnEventType.OnTouchTap, this.nextBtnFunC, this)
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.LightBrown);
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)

    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.update_View, this)
        this._content_reward.removeItemTouchEvent(this.touchItemCallback, this)
        this._ScrollListView_1.node.off("scroll-began", this._onScrollBegin, this);
        // this._ScrollListView_1.node.off("scrolling", this.onScrollerChange, this);

        this._ScrollListView_1.node.off("scroll-ended", this._onScrollEnd, this);
        this._up.removeListener(BtnEventType.OnTouchTap, this.upBtnFunc, this)
        this._next.removeListener(BtnEventType.OnTouchTap, this.nextBtnFunC, this)
        this.startScro_pos = undefined
        this.endScro_pos = undefined
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)

    }

    _onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    _onScrollBegin() {
        this.startScro_pos = this._ScrollListView_1.getScrollOffset()
        this._upStarRed_1.active = false
        this._upStarRed_2.active = false
    }
    // //监听红点
    // onScrollerChange() {
    //     // console.log('结尾', this._content_reward.endShowIndex, '        ', '开始', this._content_reward.beginShowIndex)
    //     // let start = this._content_reward.beginShowIndex
    //     // let end = this._content_reward.endShowIndex
    //     // let def = end - start
    //     // if (def == 4) {
    //     //     this.updateArrBtnRed(start + 1, end - 1)
    //     // }
    //     // else if (def <= 3) {
    //     //     if (end == 7) {
    //     //         this.updateArrBtnRed(start + 1, end)
    //     //     }
    //     //     else if (start == 0) {
    //     //         this.updateArrBtnRed(start, end - 1)
    //     //     }
    //     // }
    //     this.endScro_pos = this._ScrollListView_1.getScrollOffset()
    //     if (this.startScro_pos) {
    //         //取中心点
    //         let x2 = Math.abs(this.endScro_pos.x) + 360
    //         let minX = 999999
    //         let day = undefined
    //         let parent = this._content_reward.node.children
    //         for (let i = 0; i < parent.length; i++) {
    //             let node = parent[i]
    //             let comp = node.getComponent(ActView10336RewardItemComp)
    //             let dex = Math.abs(node.x - x2)
    //             if (dex < minX) {
    //                 minX = dex
    //                 day = comp.data.day
    //             }
    //         }
    //         this.startScro_pos = undefined
    //         this.endScro_pos = undefined
    //         // this._content_reward.scrollToIndex(day - 1, 0.1)
    //         if (day == this._chooseDay) return
    //         this.setChooseState(this._chooseDay - 1, day - 1)
    //         this._chooseDay = day
    //         this.updateTask()
    //     }
    //     this.updateArrBtnRed(this._chooseDay - 1, this._chooseDay + 1)
    // }
    _onScrollEnd(event) {
        this.endScro_pos = this._ScrollListView_1.getScrollOffset()
        if (this.startScro_pos) {
            //取中心点
            let x2 = Math.abs(this.endScro_pos.x) + 360
            let minX = 999999
            let day = undefined
            let parent = this._content_reward.node.children
            for (let i = 0; i < parent.length; i++) {
                let node = parent[i]
                let comp = node.getComponent(ActView10336RewardItemComp)
                let dex = Math.abs(node.x - x2)
                if (dex < minX) {
                    minX = dex
                    day = comp.data.day
                }
            }
            this.startScro_pos = undefined
            this.endScro_pos = undefined
            this._content_reward.scrollToIndex(day - 1, 0.1)
            if (day == this._chooseDay) return
            this.setChooseState(this._chooseDay - 1, day - 1)
            this._chooseDay = day
            this.updateTask()
        }
        this.updateArrBtnRed(this._chooseDay - 1, this._chooseDay + 1)
    }

    //箭头红点
    updateArrBtnRed(leftNum: number, rightNum: number) {
        //这里更新一下红点箭头
        let findleft = false
        let findright = false
        this._taskCanProxy.foreach((key, value) => {
            if (key < leftNum) {
                if (value == DayRewardState.canProxy) {
                    findleft = true
                }
            }
            if (key > rightNum) {
                if (value == DayRewardState.canProxy) {
                    findright = true
                }
            }
        })
        this._upStarRed_1.active = findleft
        this._upStarRed_2.active = findright
        this.hideArrNode()
    }

    upBtnFunc() {
        let cur = this._chooseDay - 1
        if (cur >= 1) {
            this.setChooseState(this._chooseDay - 1, cur - 1)
            this._chooseDay = cur
            this._content_reward.scrollToIndex(cur - 1, 0.1)
            this.updateTask()
        }
        this.hideArrNode()
    }

    hideArrNode() {
        this._next.node.active = this._chooseDay >= this._content_reward.dataProvider.length ? false : true
        this._up.node.active = this._chooseDay <= 1 ? false : true
    }

    nextBtnFunC() {
        let cur = this._chooseDay + 1
        if (cur <= this._content_reward.dataProvider.length) {
            this.setChooseState(this._chooseDay - 1, cur - 1)
            this._chooseDay = cur
            this._content_reward.scrollToIndex(cur - 1, 0.1)
            this.updateTask()
        }
        this.hideArrNode()

    }

    /**传入index */
    setChooseState(preNum: number, curNum: number) {
        let dataProvider = this._content_reward.dataProvider
        let preData = dataProvider[preNum]
        preData.isChoose = false
        this._content_reward.updateItem(preNum, preData)
        let curData = dataProvider[curNum]
        curData.isChoose = true
        this._content_reward.updateItem(curNum, curData)
    }

    //点击选中
    touchItemCallback(index: number) {
        if (index == this._chooseDay - 1) return
        this.setChooseState(this._chooseDay - 1, index)
        this._content_reward.scrollToIndex(index, 0.1)
        this._chooseDay = index + 1
        this.updateTask()
    }

    public updateView(params?: any) {
        super.updateView(params)
        this._upStarRed_1.active = false
        this._upStarRed_2.active = false
        this.updateCurLb()
        this.initTaskConfig()
        this.updateTaskData();
        let minDay = 99
        this._taskCanProxy.foreach((key, value) => {
            if (value == DayRewardState.canProxy && key < minDay) {
                minDay = key
            }
        })
        if (minDay != 99 && minDay != this._chooseDay) {
            this._chooseDay = minDay
        }
        this.updateTask()
        this.updateReward()

        this._content_reward.scrollToIndex(this._chooseDay - 1)
        this.updateArrBtnRed(this._chooseDay - 1, this._chooseDay + 1)
        this.decorateTimer(this._lb_time)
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

    }
    /**更新任务数据（同时更新所有天能不能领取的字典） */
    updateTaskData() {
        this._TaskDataDic.clear()
        let data = this.data
        let targeted = data.tasks || []
        let targetLength = Object.keys(targeted).length
        if (targetLength == 0) {
            targeted = []
        }
        targeted.forEach((value: Act336TaskData) => {
            this._TaskDataDic.setValue(value.code, value)
        })
        this._taskCanProxy.clear();
        this._TaskConfigDic.getKeys().forEach((value) => {
            let canProxy = this.getDayRewardCanProxy(value)
            this._taskCanProxy.setValue(value, canProxy)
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

    /**获取任务的状态 */
    getTaskDataByCode(code: number) {
        let a = this._TaskDataDic.getValue(code)
        return a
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
        this._list.dataProvider = dataList
    }

    /**能不能那天的领取奖励 */
    getDayRewardCanProxy(day: number) {
        if (this._curDay < day) {
            return DayRewardState.unComplete
        }
        let dayInfo = this.data.dayInfo
        if (dayInfo && dayInfo[day - 1][1]) {
            //已经领取过了
            return DayRewardState.hasGet
        }

        let config = this.getTaskConfigByDay(day)
        let list = config.getValues()
        for (let i = 0; i < list.length; i++) {
            let a = list[i]
            let code = a.code
            let dataCode = this.getTaskDataByCode(code)
            if (!dataCode || dataCode.key < a.target) {
                return DayRewardState.unComplete
            }
        }

        return DayRewardState.canProxy
    }

    /**更新奖励 */
    updateReward() {
        let dataList: ActView10336RewardItemCompData[] = []
        this._TaskRewardConfigDic.foreach((key, value) => {
            let canProxy = this._taskCanProxy.getValue(key)
            let list = []
            {
                let dayConfig = value
                dayConfig.forEach((valuea) => {
                    let data: IEntityData = {
                        type: valuea[0],
                        code: valuea[1],
                        num: valuea[2],
                    }
                    let data1: ActView336RewardCompData = {
                        info: data,
                        day: key,
                        actCode: this.code,
                        dayState: canProxy
                    }
                    list.push(data1)
                })
            }

            let data: ActView10336RewardItemCompData = {
                actCode: this.code,
                day: key,
                listData: list,
                onSelect: this.touchItemCallback.bind(this),
                dayState: canProxy,
                isChoose: this._chooseDay == key
            }
            dataList.push(data);
        })
        this._content_reward.replaceAll(dataList)
    }



    /**数据更新，点击奖励之后 */
    update_View(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.updateTaskData();
            this.updateTask()
            this.updateReward()
            this.updateArrBtnRed(this._chooseDay - 1, this._chooseDay + 1)
        }
    }




    /**拿当天奖励 */
    getTaskRewardConfigByDay() {
        let day = this._chooseDay
        let dayInfo = this._TaskRewardConfigDic.getValue(day);
        return dayInfo

    }

}