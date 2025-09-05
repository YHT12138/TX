/*
 * @Author: jinkyle.li
 * @Date: 2022-11-08 22:20:48
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 17:42:38
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ConstLO } from "../../../config/ConstLO";
import { FishingAttrDescLO } from "../../../config/FishingAttrDescLO";
import { FishingAttrPoolLO } from "../../../config/FishingAttrPoolLO";
import { ATTR_TYPE, BTN_COLOR, COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { MsgUtils } from "../../../core/utils/MsgUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EFishEquipType_Fishing_Enum, EFishingEquipRefreshUseType_Fishing_Enum, FishEquipInfo_Fishing_S2C, FishingEquipRefreshAttr_Fishing_C2S, FishingEquipSaveAttr_Fishing_C2S, FishingEquipUpGrade_Fishing_C2S, FishingEquipUpGradeR_Fishing_S2C } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { TaskType_Task_Enum } from "../../../proxy/proto/TaskProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { BagModule } from "../../bag/BagModule";
import { CommonModule } from "../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SimpleAttrComponent } from "../../common/component/itemRender/SimpleAttrComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { TaskModule } from "../../task/TaskModule";
import { FishingEquipComponent } from "../component/FishingEquipComponent";
import { FishingEquipUpgradeViewLevelAttrItem, IFishingEquipUpgradeViewLevelAttrItemData } from "../component/FishingEquipUpgradeViewLevelAttrItem";
import { FishingModule } from "../FishingModule";

@RefClass
export class FishingEquipUpgradeView extends BasePanel {

    private _tabbar: TabBarComponent;
    private _node_upgrade_panel: cc.Node;
    private _node_refresh_panel: cc.Node;
    private _btn_up: ColorCostBtnComponent;
    private _attrList: ListView;
    private _currentAttrList: ListView;
    private _newAttrList: ListView;
    private _resourceBar: ResourceBarComponent;
    private _listBaseAttr: ListView;
    private _equipItem: FishingEquipComponent;
    private _btn_done: CommonButtonComponent;
    private _equipLevel: cc.Label;
    private _btn_save_attr: CommonButtonComponent;
    private _btn_refresh_attr: ColorCostBtnComponent;
    private _toggle_cost: cc.Toggle;
    private _lb_new_empty: GameLabel;
    private _lb_current_empty: GameLabel;
    private _lb_task_not_done: GameLabel;
    private _lb_task_desc: GameLabel;
    private _lb_task_desc2: GameLabel;
    private _img_done: cc.Node;
    private _lb_empty: GameLabel;
    private _baseAttrItemBg2: GameSprite;
    private _newAttrItemBg: GameSprite;
    private _newAttrItemBg2: GameSprite;

    private _fishEquipInfo: FishEquipInfo_Fishing_S2C;
    private _selectIndex = -1;
    private _lastActivePanel: cc.Node;
    private _gemCode: number = 0;
    private _type: EFishEquipType_Fishing_Enum;
    private _btn_close: GameButton;
    private btn_help: GameButton;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingEquipUpgradeView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this.initTabbar()
        this._node_upgrade_panel = this.ResBase.getNode("node_upgrade_panel");
        this._node_refresh_panel = this.ResBase.getNode("node_refresh_panel");
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._currentAttrList = this.ResBase.getComponent("currentAttrList", ListView);
        this._newAttrList = this.ResBase.getComponent("newAttrList", ListView);
        this._btn_up = this.ResBase.getComponent("btn_up", ColorCostBtnComponent);
        this._btn_save_attr = this.ResBase.getComponent("btn_save_attr", CommonButtonComponent);
        this._btn_refresh_attr = this.ResBase.getComponent("btn_refresh_attr", ColorCostBtnComponent);
        this._toggle_cost = this.ResBase.getComponent("toggle_cost", cc.Toggle);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._listBaseAttr = this.ResBase.getComponent("listBaseAttr", ListView);
        this._equipItem = this.ResBase.getComponent("equipItem", FishingEquipComponent);
        this._lb_new_empty = this.ResBase.getComponent("lb_new_empty", GameLabel);
        this._lb_current_empty = this.ResBase.getComponent("lb_current_empty", GameLabel);
        this._lb_task_desc = this.ResBase.getComponent("lb_task_desc", GameLabel);
        this._lb_task_desc2 = this.ResBase.getComponent("lb_task_desc2", GameLabel);
        this._img_done = this.ResBase.getNode("img_done");
        this._lb_empty = this.ResBase.getComponent("lb_empty", GameLabel);
        this._btn_done = this.ResBase.getComponent("btn_done", CommonButtonComponent);
        this._equipLevel = this.ResBase.getComponent("equipLevel", cc.Label);
        this._lb_task_not_done = this.ResBase.getComponent("lb_task_not_done", GameLabel);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._baseAttrItemBg2 = this.ResBase.getComponent("baseAttrItemBg2", GameSprite);
        this._newAttrItemBg = this.ResBase.getComponent("newAttrItemBg", GameSprite);
        this._newAttrItemBg2 = this.ResBase.getComponent("newAttrItemBg2", GameSprite);
        this.btn_help = this.ResBase.getComponent("btn_help", GameButton);
        this._gemCode = 30000020
    }

    private _updateMoney() {
        let costValue = JSON.parse(ConstLO.get('FishingEquipRefreshCostItem').constValue);
        let levelCfg = FishingModule.Ins.fishEquipUpgradeMap.getValue(this._fishEquipInfo.code)
        let currentEquipCfg = levelCfg.getValue(this._fishEquipInfo.levelId);
        let normalCost = [3, 30000020, true]
        if (currentEquipCfg.costs) {
            normalCost = [currentEquipCfg.costs[0][0], currentEquipCfg.costs[0][1], true]
        }
        this._resourceBar.setData({
            data: [
                [costValue[0][0], costValue[0][1], true],
                normalCost
            ],
        });
    }

    private initTabbar() {
        let tabbarData: ITabBarItemData[] = [];
        let tabStr = ['强化', '洗练']
        tabStr.forEach((text, index) => {
            tabbarData.push({
                index: index,
                text: text
            });
        });
        this._tabbar.setData(tabbarData);
        this._tabbar.onItemSelectCallback = this._onTabarSelected.bind(this);
    }

    private _onTabarSelected(index: number) {
        if (this._selectIndex == index) {
            return
        }
        this._selectIndex = index;
        this._lastActivePanel && (this._lastActivePanel.active = false);
        switch (this._selectIndex) {
            case 0:
                this._node_upgrade_panel.active = true
                this._lastActivePanel = this._node_upgrade_panel;
                break;
            case 1:
                this._node_refresh_panel.active = true
                this._lastActivePanel = this._node_refresh_panel;
                break;
        }
        this._updateRefreshPanel()
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_up.addListener(BtnEventType.OnTouchTap, this._updateEquip, this);
        this._btn_refresh_attr.addListener(BtnEventType.OnTouchTap, this._refreshEquip, this);
        this._btn_save_attr.addListener(BtnEventType.OnTouchTap, this._saveEquipAttr, this);
        this._btn_done.addListener(BtnEventType.OnTouchTap, this._updateEquip, this);
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
        this.btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelp, this);
        BagModule.Ins.addItemListen(this._gemCode, this._updateMoney, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_done.removeListener(BtnEventType.OnTouchTap, this._updateEquip, this);
        this._btn_up.removeListener(BtnEventType.OnTouchTap, this._updateEquip, this);
        this._btn_refresh_attr.removeListener(BtnEventType.OnTouchTap, this._refreshEquip, this);
        this._btn_save_attr.removeListener(BtnEventType.OnTouchTap, this._saveEquipAttr, this);
        BagModule.Ins.removeItemListen(this._gemCode, this._updateMoney, this)
        this.btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelp, this);
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public initRunData(args: { type: EFishEquipType_Fishing_Enum }) {
        super.initRunData();
        this._type = args.type
        this._fishEquipInfo = FishingModule.Ins.getFishEquipInfoByType(this._type)
        let cost = JSON.parse(ConstLO.get('FishingEquipRefreshCostMoney').constValue)
        this._btn_refresh_attr.cost = { type: cost[0][0], code: cost[0][1], num: cost[0][2] }
        this._tabbar.setIndex(0, true)
    }

    public updateView(arg?: { info: Fish_GameDef_S2C }): void {
        super.updateView(arg);
        this._updateUpgradePanel();
        this._updateRefreshPanel();
        this._updateMoney();
    }

    private _updateEquip() {
        let levelCfg = FishingModule.Ins.fishEquipUpgradeMap.getValue(this._fishEquipInfo.code)
        let currentEquipCfg = levelCfg.getValue(this._fishEquipInfo.levelId);
        if (currentEquipCfg.unlockTask && currentEquipCfg.unlockTask > 0) {
            let taskHub = TaskModule.Ins.taskAllInfo.getValue(TaskType_Task_Enum.FishingGearBreakthrough)
            let taskVO = taskHub.getValue(currentEquipCfg.unlockTask)
            if (!taskVO.isDone) {
                PopMgr.Ins.addMidMsg(i18n('请先完成突破任务'))
                return
            }
        }
        let s2c = new FishingEquipUpGrade_Fishing_C2S();
        s2c.code = this._fishEquipInfo.code
        FishingProxy.Ins.FishingEquipUpGradeRequest(s2c, [this._onUpdateEquip.bind(this)]);
    }

    private _onUpdateEquip(s2c: FishingEquipUpGradeR_Fishing_S2C) {
        this._fishEquipInfo = s2c.fishEquip
        this._updateUpgradePanel()
        let levelCfg = FishingModule.Ins.fishEquipUpgradeMap.getValue(this._fishEquipInfo.code)
        let currentEquipCfg = levelCfg.getValue(this._fishEquipInfo.levelId - 1);
        if (currentEquipCfg && currentEquipCfg.unlockTask && currentEquipCfg.unlockTask > 0) {
            PopMgr.Ins.addMidMsg(i18n('突破成功'))
        } else {
            PopMgr.Ins.addMidMsg(i18n('强化成功'))
        }
    }

    private _refreshEquip() {

        let newTips : boolean = false;
        let newTips2 : boolean = false;

        let cocnf = ()=>{
            let s2c = new FishingEquipRefreshAttr_Fishing_C2S()
            s2c.code = this._fishEquipInfo.code
            s2c.useType = this._toggle_cost.isChecked ? EFishingEquipRefreshUseType_Fishing_Enum.Money : EFishingEquipRefreshUseType_Fishing_Enum.Item
            FishingProxy.Ins.FishingEquipRefreshAttrRequest(s2c, [this._onRefreshEquip.bind(this)]);
        }

        if(this._fishEquipInfo.refreshAttr){
            for (let i = 0; i < this._fishEquipInfo.refreshAttr.length; i++) {
                const attrInfo = this._fishEquipInfo.refreshAttr[i];
                let cfg = FishingAttrPoolLO.get(attrInfo.code);
                let cfg2 = FishingAttrDescLO.get(attrInfo.type);
                if(cfg2.isUnique){
                    newTips2 = true;
                }
                if(cfg.color >= EColorType_Common_Enum.EColorTypeOrange){
                    newTips = true
                }
            }
        }

        if(newTips2){

            let params: ICommonTipsDialogData = {
                commonTips: [{ text: i18n`当前洗练属性包含<color=#f55908>唯一</color>属性，是否继续洗练`, style: { size: 28, textColor: "615436" } }],
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        cocnf();
                    }
                }
            }
            CommonModule.Ins.showCommonTip(params)

        }else if(newTips){
            let params: ICommonTipsDialogData = {
                commonTips: [{ text: i18n`当前洗练属性包含<color=#f55908>橙色及以上</color>属性，是否继续洗练`, style: { size: 28, textColor: "615436" } }],
                source : "FishingEquipUpgradeView",
                cb: true,
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        cocnf();
                    }
                }
            }
            CommonModule.Ins.showCommonTip(params)
        }else{
            cocnf();
        }
    }

    private _onRefreshEquip(s2c: FishingEquipUpGradeR_Fishing_S2C) {
        PopMgr.Ins.addMidMsg(i18n('洗炼成功'))
        this._fishEquipInfo = s2c.fishEquip
        this._updateRefreshPanel()
    }

    private _saveEquipAttr() {
        if(this._newAttrList.dataProvider.length <= 0){
            MsgUtils.Ins.addMidMsg(i18n("暂无新属性"))
            return
        }

        let cocnf = ()=>{
            let s2c = new FishingEquipSaveAttr_Fishing_C2S()
            s2c.code = this._fishEquipInfo.code
            FishingProxy.Ins.FishingEquipSaveAttrRequest(s2c, [this._onSaveEquipAttr.bind(this)]);
        }

        let needTips = false;
        if(this._fishEquipInfo.currentAttr){
            for (let i = 0; i < this._fishEquipInfo.currentAttr.length; i++) {
                const attrInfo = this._fishEquipInfo.currentAttr[i];
                let cfg = FishingAttrPoolLO.get(attrInfo.code);
                if(cfg.color >= EColorType_Common_Enum.EColorTypeRed){
                    needTips = true
                }
            }
        }

        if(needTips){
            let params: ICommonTipsDialogData = {
                commonTips: [{ text: i18n`当前属性包含<color=#f55908>红色及以上</color>属性，是否继续替换`, style: { size: 28, textColor: "615436" } }],
                source : "FishingEquipUpgradeView2",
                cb: true,
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        cocnf();
                    }
                }
            }
            CommonModule.Ins.showCommonTip(params)
        }else{
            cocnf();
        }


    }

    private _onSaveEquipAttr(s2c: FishingEquipUpGradeR_Fishing_S2C) {
        PopMgr.Ins.addMidMsg(i18n('替换成功'))
        this._fishEquipInfo = s2c.fishEquip
        this._updateRefreshPanel()
    }


	private _onBtnHelp() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.FishingAttr,
			worldPos: this.btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.PopTip, vo);
	}

    private _updateUpgradePanel() {
        let levelCfg = FishingModule.Ins.fishEquipUpgradeMap.getValue(this._fishEquipInfo.code)

        this._equipItem.data = this._fishEquipInfo.code

        let currentEquipCfg = levelCfg.getValue(this._fishEquipInfo.levelId);
        let nextEquipCfg = levelCfg.getValue(this._fishEquipInfo.levelId + 1);
        this._equipLevel.string = `[${currentEquipCfg.name}]`
        if (currentEquipCfg.costs) {
            this._btn_up.cost = { type: currentEquipCfg.costs[0][0], code: currentEquipCfg.costs[0][1], num: currentEquipCfg.costs[0][2] }
        }

        let currentAttrHub = {}
        currentEquipCfg.attr.forEach(element => {
            currentAttrHub[element[0]] = element[1]
        });

        let nextAttrHub = {}
        nextEquipCfg?.attr.forEach(element => {
            nextAttrHub[element[0]] = element[1]
        });

        let dataList: IFishingEquipUpgradeViewLevelAttrItemData[] = [];
        let index = 0;
        for (const key in currentAttrHub) {
            let type = Number(key);
            let value = Number(currentAttrHub[key]);
            dataList.push({ showItemBg: index % 2 == 1, showArrow: !!nextEquipCfg, showMaxLevelTips: !nextEquipCfg, attrType: type, attrCurValue: value, attrNextValue: nextAttrHub[type] });
            index++
        }
        this._attrList.setItemComponent(FishingEquipUpgradeViewLevelAttrItem);
        this._attrList.dataProvider = dataList;

        this._updateAllAttr()
        this._lb_empty.node.active = !currentEquipCfg.unlockTask || currentEquipCfg.unlockTask == 0
        this._lb_empty.string = nextEquipCfg ? i18n('未达到当前等级上限\n无法进行突破') : i18n('突破已达上限')




        // currentEquipCfg.unlockTask
        this._btn_up.node.active = (!currentEquipCfg.unlockTask || currentEquipCfg.unlockTask == 0) && !!nextEquipCfg
        this._btn_done.node.active = (currentEquipCfg.unlockTask && currentEquipCfg.unlockTask > 0) && !!nextEquipCfg
        if (currentEquipCfg.unlockTask && currentEquipCfg.unlockTask > 0) {
            let taskHub = TaskModule.Ins.taskAllInfo.getValue(TaskType_Task_Enum.FishingGearBreakthrough)
            let taskVO = taskHub.getValue(currentEquipCfg.unlockTask)
            this._lb_task_desc.node.active = true
            this._lb_task_desc.string = taskVO.config.desc + ':'

            if(taskVO.isDone){
                this._img_done.active = true;
                this._lb_task_desc2.string = ""
            }else{
                this._img_done.active = false;
                this._lb_task_desc2.string =  taskVO.key + '/' + taskVO.target
            }

            this._lb_task_desc.string
            this._btn_done.node.active = this._btn_done.node.getChildByName('redDot').active = taskVO.isDone && !taskVO.isTarget
            this._lb_task_not_done.node.active = !taskVO.isDone
        } else {
            this._lb_task_desc.node.active = false
            this._img_done.active = false;
            this._lb_task_desc2.string = ""
            this._btn_done.node.getChildByName('redDot').active = false
            this._lb_task_not_done.node.active = false
        }
    }

    private _updateAllAttr() {
        let baseDataList: any[] = [];
        let equipInfo = FishingModule.Ins.getFishEquipInfoByType(this._type);
        let equipLevelCfg = FishingModule.Ins.fishEquipUpgradeMap.getValue(equipInfo.code).getValue(equipInfo.levelId);
        let showAttr = new Dictionary<number, number>()
        equipLevelCfg.attr.forEach(attrArr => {
            let type = attrArr[0]
            let value = attrArr[1]
            let addValue = (showAttr[type] || 0) + value
            showAttr.setValue(type, addValue)
        });
        equipInfo.currentAttr?.forEach(attrInfo => {
            let addValue = attrInfo.value + (showAttr.getValue(attrInfo.type) || 0)
            showAttr.setValue(attrInfo.type, addValue)
        });
        let index = 0;
        showAttr.foreach((type, value) => {
            baseDataList.push({ type: type, value: value, appendTxt: ':', toFixed: 2, attrType: ATTR_TYPE.Fishing, spriteSource: index % 2 == 0 ? 'fishing/ui/dy_img_ditiao' : 0 });
            index++
        });

        this._listBaseAttr.setItemComponent(SimpleAttrComponent);
        this._listBaseAttr.dataProvider = baseDataList;
        this._baseAttrItemBg2.node.active = baseDataList.length > 2;
    }

    private _refreshToast() {
        this._lb_current_empty.node.active = !this._fishEquipInfo.currentAttr && this._node_refresh_panel.active
        this._lb_new_empty.node.active = !this._fishEquipInfo.refreshAttr && this._node_refresh_panel.active
    }

    private _updateRefreshPanel() {

        this._refreshToast()

        let currentDataList: any[] = [];
        this._fishEquipInfo.currentAttr?.forEach((attrInfo) => {
            let type = attrInfo.type;
            let value = attrInfo.value;
            let color = cc.color().fromHEX(COLOR_2_FONT_COLOR[FishingAttrPoolLO.get(attrInfo.code).poolId])
            currentDataList.push({ type: type, value: value, appendTxt: ':', toFixed: 2, attrType: ATTR_TYPE.Fishing, valueTxtColor: color });
        })
        this._currentAttrList.setItemComponent(SimpleAttrComponent);
        this._currentAttrList.dataProvider = currentDataList;

        let refreshDataList: any[] = [];
        this._fishEquipInfo.refreshAttr?.forEach((attrInfo) => {
            let type = attrInfo.type;
            let value = attrInfo.value;
            let color = cc.color().fromHEX(COLOR_2_FONT_COLOR[FishingAttrPoolLO.get(attrInfo.code).poolId])
            refreshDataList.push({ type: type, value: value, appendTxt: ':', toFixed: 2, attrType: ATTR_TYPE.Fishing, valueTxtColor: color });
        })
        this._newAttrList.setItemComponent(SimpleAttrComponent);
        this._newAttrList.dataProvider = refreshDataList;
        this._newAttrItemBg.node.active = refreshDataList.length > 0;
        this._newAttrItemBg2.node.active = refreshDataList.length > 2;

        if(refreshDataList.length > 0){
            this._btn_save_attr.btnColor = BTN_COLOR.GREEN;
        }else{
            this._btn_save_attr.btnColor = BTN_COLOR.GRAY;
        }

        this._updateAllAttr()
    }
}