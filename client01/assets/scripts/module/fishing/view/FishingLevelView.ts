/*
 * @Author: jinkyle.li
 * @Date: 2022-11-08 22:21:01
 * @Last Modified by:   jinkyle.li
 * @Last Modified time: 2022-11-08 22:21:01
 */


import { ListView } from "../../../component/ui/list/ListView";
import { FishingAttrDescLO } from "../../../config/FishingAttrDescLO";
import { FishingExpLO } from "../../../config/FishingExpLO";
import { FishingGroundLO } from "../../../config/FishingGroundLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { TaskType_Task_Enum } from "../../../proxy/proto/TaskProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { TaskModule } from "../../task/TaskModule";
import { FishBreakThroughTaskItem } from "../component/FishBreakThroughTaskItem";
import { FishingModule } from "../FishingModule";

@RefClass
export class FishingLevelView extends BasePanel {

    private lb_empty: GameLabel;
    private _title_lb: cc.Label;
    private _list_task: ListView;
    private _btn_upgrade: CommonButtonComponent;
    private _lb_toast: GameLabel;
    private item1: cc.Node;
    private item2: cc.Node;
    private item3: cc.Node;


    private _isAllTaskDone: boolean = false

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingLevelView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this.lb_empty = this.ResBase.getComponent("lb_empty", GameLabel);
        this._title_lb = this.ResBase.getComponent("title_lb", cc.Label);
        this._list_task = this.ResBase.getComponent("list_task", ListView);
        this._btn_upgrade = this.ResBase.getComponent("btn_upgrade", CommonButtonComponent);
        this._list_task.setItemComponent(FishBreakThroughTaskItem);
        this._lb_toast = this.ResBase.getComponent("lb_toast", GameLabel);
        this.item1 = this.ResBase.getNode("item1")
        this.item2 = this.ResBase.getNode("item2")
        this.item3 = this.ResBase.getNode("item3")
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_upgrade.addListener(BtnEventType.OnTouchEnd, this._doUpgrade, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_upgrade.removeListener(BtnEventType.OnTouchEnd, this._doUpgrade, this)
    }

    public initRunData(args: any) {
        super.initRunData();
    }

    private _doUpgrade() {
        if (!this._isAllTaskDone) {
            PopMgr.Ins.addMidMsg(i18n('请先完成所有突破任务'))
            return
        }
        FishingProxy.Ins.UpgradeFishingLevelRequest([() => {
            PopMgr.Ins.addMidMsg(i18n('突破成功'))
            this.updateView()
        }])
    }


    private updateLevelInfo(node: cc.Node, title: string, value: string, value2: string, toImg: boolean){

        node.getChildByName("lb_name").getComponent(GameLabel).string = title;
        node.getChildByName("lb_cur_level_attr").getComponent(GameLabel).string = value;
        node.getChildByName("lb_next_level_attr").getComponent(GameLabel).string = value2;
        node.getChildByName("img_to").active = toImg;
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._isAllTaskDone = false;
        let fishLevel = FishingModule.Ins.fishingInfo.fishingLevel
        this._title_lb.string = i18n`画师等级Lv.${fishLevel}`
        let curCfg = FishingExpLO.get(fishLevel)
        let nextCfg = FishingExpLO.get(fishLevel + 1)
        let type = curCfg.attr[0][0]
        let curValue = curCfg.attr[0][1]
        if(!nextCfg){
            //满级
            this.updateLevelInfo(this.item1, i18n("当前等级"), `${fishLevel}`, "", false);
            this.updateLevelInfo(this.item2, FishingAttrDescLO.get(type).name, `${GeneralConfig.getAttrValueStr(type, curValue)}`, "", false);
            this.updateLevelInfo(this.item3, "", "", "", false);
            this.lb_empty.string = i18n("已满级")

            this._lb_toast.node.active = false
            this._btn_upgrade.node.active = false

        }else{
            let nextValue = nextCfg.attr[0][1]
            this.updateLevelInfo(this.item1, i18n("当前等级"), `${fishLevel}`,`${fishLevel+1}`, true);
            this.updateLevelInfo(this.item2,  FishingAttrDescLO.get(type).name, `${GeneralConfig.getAttrValueStr(type, curValue)}`,`${ GeneralConfig.getAttrValueStr(type, nextValue)}`, true);
            let nextUnlock = undefined;
            for (let i = 0; i < FishingGroundLO.store.length; i++) {
                let s = FishingGroundLO.store.getValueByIndex(i);
                if(s.unlockLevel == fishLevel + 1){
                    nextUnlock = s;
                }
            }
            this.lb_empty.string = i18n("尚未到达等级上限，无法进行突破")
            if(nextUnlock){
                this.updateLevelInfo(this.item3, i18n("解锁新绘册"), "", nextUnlock.name, false);
            }else{
                this.updateLevelInfo(this.item3, "", "", "", false);
            }
        }

        let taskList = undefined
        let expCfgList = FishingExpLO.store.getValues()
        for (let index = fishLevel - 1; index < expCfgList.length; index++) {
            const element = expCfgList[index];
            if (element.taskList && element.taskList.length > 0 && (!FishingModule.Ins.fishingInfo.fishingLevelUpRecord || FishingModule.Ins.fishingInfo.fishingLevelUpRecord.indexOf(element.level) == -1)) {
                taskList = JSON.parse(element.taskList)
                if (element.level == fishLevel) {
                    this._lb_toast.node.active = false
                    this._btn_upgrade.node.active = true
                } else {
                    this._lb_toast.node.active = true
                    this._lb_toast.string = i18n`任务完成且画师等级达到${element.level}级可突破`
                    this._btn_upgrade.node.active = false
                }
                break
            }
        }
        let dataList = []
        if (taskList && taskList.length > 0) {
            this._isAllTaskDone = true
        }

        if(taskList){
            taskList.forEach(taskCode => {
                let taskVo = TaskModule.Ins.taskAllInfo.getValue(TaskType_Task_Enum.FisherBreakthrough).getValue(taskCode);
                dataList.push({
                    name: `${taskVo.config.desc}:`,
                    value: `${taskVo.key}/${taskVo.target}`,
                    done: taskVo.isDone,
                    index: dataList.length + 1,
                })
                if (!taskVo.isDone) {
                    this._isAllTaskDone = false
                }
            });
        }

        this._btn_upgrade.node.getChildByName('red_dot').active = this._isAllTaskDone
        this._list_task.dataProvider = dataList
    }
}