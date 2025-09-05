/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-08 22:21:01 
 * @Last Modified by:   jinkyle.li 
 * @Last Modified time: 2022-11-08 22:21:01 
 */


import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { Task_Task_S2C } from "../../../proxy/proto/TaskProto";
import { BagModule } from "../../bag/BagModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { TimerComponent } from "../../common/component/TimerComponent";
import { TaskModule } from "../../task/TaskModule";
import { TaskModuleEventType } from "../../task/types/TaskModuleEventType";
import { FishingDailyTaskRenderComponent } from "../component/FishingDailyTaskRenderComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UIMgr } from "../../../core/manager/UIMgr";
import { TowerEntranceView } from "../../profTower/views/TowerEntranceView";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { GameButton } from "../../../extension/game/GameButton";

@RefClass
export class FishingDailyTaskView extends BasePanel {

    private _content: ScrollerListComponent<any>;
    private _lb_countDown: TimerComponent;
    private _resourceBar: ResourceBarComponent;
	private _btn_close: GameButton;

    private _costValue: any[];
    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingDailyView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(FishingDailyTaskRenderComponent)
        this._lb_countDown = this.ResBase.getComponent("lb_countDown", TimerComponent);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._costValue = JSON.parse(ConstLO.get('FishingRefreshDailyTaskCost').constValue);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
    }

    protected addEvents(): void {
        super.addEvents();
        TaskModule.Ins.addListener(TaskModuleEventType.FishingDailyTaskInfoUpdate, this._taskUpdate, this)
        BagModule.Ins.addItemListen(this._costValue[0][1], this._updateMoney, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        TaskModule.Ins.removeListener(TaskModuleEventType.FishingDailyTaskInfoUpdate, this._taskUpdate, this)
        BagModule.Ins.removeItemListen(this._costValue[0][1], this._updateMoney, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    private _updateMoney() {
        this._resourceBar.setData({
            data: [
                [this._costValue[0][0], this._costValue[0][1], true],
            ],
        });
    }

    public initRunData(args: any) {
        super.initRunData();
        this._lb_countDown.setLeftTime(TimerManager.Ins.getLeftTime([23, 59, 59]))
        this._updateMoney()
    }

    private _taskUpdate(taskModule, args: [List<Task_Task_S2C>]) {
        this.updateView()
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        let dataList = []
        let taskkList = TaskModule.Ins.getFishingDailyTask()
        let taskList = taskkList.getValues()
        for (let index = 0; index < taskList.length; index++) {
            const taskInfo = taskList[index];
            dataList.push(taskInfo)
        }
        dataList.sort((a, b) => {
            return a.index - b.index
        })
        this._content.dataProvider = dataList
    }
}