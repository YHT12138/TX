/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-08 22:20:48 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-21 21:49:38
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { ATTR_TYPE } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { EFishEquipType_Fishing_Enum, EFishingEquipRefreshUseType_Fishing_Enum, FishEquipInfo_Fishing_S2C, FishingEquipRefreshAttr_Fishing_C2S, FishingEquipSaveAttr_Fishing_C2S, FishingEquipUpGradeR_Fishing_S2C, FishingEquipUpGrade_Fishing_C2S } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BagModule } from "../../bag/BagModule";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SimpleAttrComponent } from "../../common/component/itemRender/SimpleAttrComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { FishingModule } from "../FishingModule";
const { ccclass, property } = cc._decorator;

@RefClass
export class FishingLevelUpgradeView extends BasePanel {

    private _node_upgrade_panel: cc.Node;
    private _btn_up: ColorCostBtnComponent;
    private _attrList: ListView;
    // private _resourceBar: ResourceBarComponent;

    private _btn_save_attr: CommonButtonComponent;
    private _btn_refresh_attr: ColorCostBtnComponent;
    private _toggle_cost: cc.Toggle;
    private _lb_new_empty: GameLabel;
    private _lb_current_empty: GameLabel;

    private _lastActivePanel: cc.Node;
    private _gemCode: number = 0;
    private _type: EFishEquipType_Fishing_Enum;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingLevelUpgradeView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._node_upgrade_panel = this.ResBase.getNode("node_upgrade_panel");
        this._attrList = this.ResBase.getComponent("attrList", ListView);
    
        this._btn_up = this.ResBase.getComponent("btn_up", ColorCostBtnComponent);
        this._btn_save_attr = this.ResBase.getComponent("btn_save_attr", CommonButtonComponent);
        this._btn_refresh_attr = this.ResBase.getComponent("btn_refresh_attr", ColorCostBtnComponent);
        this._toggle_cost = this.ResBase.getComponent("toggle_cost", cc.Toggle);
        // this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._lb_new_empty = this.ResBase.getComponent("lb_new_empty", GameLabel);
        this._lb_current_empty = this.ResBase.getComponent("lb_current_empty", GameLabel);

    }

    private _updateMoney() {
        // let costValue = JSON.parse(ConstLO.get('FishingEquipRefreshCostItem').constValue);
        // this._resourceBar.setData({
        //     data: [
        //         [costValue[0][0], costValue[0][1], true],
        //         [EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeFishGold, true],
        //     ],
        // });
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_up.addListener(BtnEventType.OnTouchTap, this._updateEquip, this);
        this._btn_refresh_attr.addListener(BtnEventType.OnTouchTap, this._refreshEquip, this);
        this._btn_save_attr.addListener(BtnEventType.OnTouchTap, this._saveEquipAttr, this);
        BagModule.Ins.addItemListen(this._gemCode, this._updateMoney, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_up.removeListener(BtnEventType.OnTouchTap, this._updateEquip, this);
        this._btn_refresh_attr.removeListener(BtnEventType.OnTouchTap, this._refreshEquip, this);
        this._btn_save_attr.removeListener(BtnEventType.OnTouchTap, this._saveEquipAttr, this);
        BagModule.Ins.removeItemListen(this._gemCode, this._updateMoney, this)
    }

    public initRunData(args: { type: EFishEquipType_Fishing_Enum }) {
        super.initRunData();
        this._type = args.type
        let cost = JSON.parse(ConstLO.get('FishingEquipRefreshCostMoney').constValue)
        this._btn_refresh_attr.cost = { type: cost[0][0], code: cost[0][1], num: cost[0][2] }
    }

    public updateView(arg?: { info: Fish_GameDef_S2C }): void {
        super.updateView(arg);
        this._updateUpgradePanel();
        this._updateMoney();
    }

    private _updateEquip() {

     
    }

    private _onUpdateEquip(s2c: FishingEquipUpGradeR_Fishing_S2C) {
        PopMgr.Ins.addMidMsg(i18n('升级成功'))
        this._updateUpgradePanel()
    }

    private _refreshEquip() {

        let cost = JSON.parse(ConstLO.get('FishingEquipRefreshCostMoney').constValue)
        if (!EntityDataLoader.Ins.checkEnough(cost)) {
            return;
        }

    }

    private _onRefreshEquip(s2c: FishingEquipUpGradeR_Fishing_S2C) {
        PopMgr.Ins.addMidMsg(i18n('洗炼成功'))
    
    }

    private _saveEquipAttr() {

    }

    private _onSaveEquipAttr(s2c: FishingEquipUpGradeR_Fishing_S2C) {
        PopMgr.Ins.addMidMsg(i18n('替换成功'))
        // this._fishEquipInfo = s2c.fishEquip
    }


    private _updateUpgradePanel() {
        let levelCfg = FishingModule.Ins.fishEquipUpgradeMap.getValue(this._fishEquipInfo.code)

        this._equipItem.data = this._fishEquipInfo.code
        let currentEquipCfg = levelCfg.getValue(this._fishEquipInfo.levelId);
        let nextEquipCfg = levelCfg.getValue(this._fishEquipInfo.levelId + 1);

        this._btn_up.cost = { type: currentEquipCfg.costs[0][0], code: currentEquipCfg.costs[0][1], num: currentEquipCfg.costs[0][2] }

        let currentAttrHub = {}
        currentEquipCfg.attr.forEach(element => {
            currentAttrHub[element[0]] = element[1]
        });

        let nextAttrHub = {}
        nextEquipCfg.attr.forEach(element => {
            nextAttrHub[element[0]] = element[1]
        });

        let dataList: any[] = [];
        let index = 0;
        for (const key in currentAttrHub) {
            let type = Number(key);
            let value = Number(currentAttrHub[key]);
            dataList.push({ type: type, value: value, toFixed: 2, appendTxt: ':', attrType: ATTR_TYPE.Fishing, nextValue: nextAttrHub[type], spriteSource: index % 2 == 0 ? 'fishing/ui/dy_img_ditiao' : 0 });
            index++
        }
        this._attrList.setItemComponent(SimpleAttrComponent);
        this._attrList.dataProvider = dataList;

        this._updateAllAttr()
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
    }
}