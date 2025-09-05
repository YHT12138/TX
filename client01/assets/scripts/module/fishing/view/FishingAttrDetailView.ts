/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-08 22:21:01 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-22 10:57:46
 */


import { ListView } from "../../../component/ui/list/ListView";
import { FishingAttrDescLO } from "../../../config/FishingAttrDescLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../common/CommonRulerHelperView";
import { FishAttrItemComponent } from "../component/FishAttrItemComponent";
import { FishingModule } from "../FishingModule";

@RefClass
export class FishingAttrDetailView extends BasePanel {
    private attrList: ListView;
    private _btn_info: GameButton;
    private btn_help: GameButton;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingAttrDetailView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this.attrList = this.ResBase.getComponent("attrList", ListView);
        this.btn_help = this.ResBase.getComponent("btn_help", GameButton);
    }


    protected addEvents(): void {
        super.addEvents();
        this.btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelp, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this.btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelp, this);
    }

    public initRunData() {
        super.initRunData();

        let dataList: any[] = [];

        let showAttr = new Dictionary<number, number>()

        FishingModule.Ins.fishEquipInfoList.forEach((equipInfo) => {
            let equipLevelCfg = FishingModule.Ins.fishEquipUpgradeMap.getValue(equipInfo.code).getValue(equipInfo.levelId);
            equipLevelCfg.attr.forEach(attrArr => {
                let type = attrArr[0]
                let value = attrArr[1]
                let attrConfig = FishingAttrDescLO.get(type);
                if(!attrConfig || !attrConfig.isUnique){
                    value = (showAttr[type] || 0) + value
                }
                showAttr.setValue(type, value)
            });

            equipInfo.currentAttr?.forEach(attrInfo => {
                let value = attrInfo.value
                let attrConfig = FishingAttrDescLO.get(attrInfo.type);
                if(!attrConfig || !attrConfig.isUnique){
                    value = value + (showAttr.getValue(attrInfo.type) || 0)
                }
                showAttr.setValue(attrInfo.type, value)
            });
        });

        showAttr.foreach((key, attrValue) => {
            let type = Number(key);
            let value = Number(attrValue);
            dataList.push({ type: type, value: value, appendTxt: '', toFixed: 2 });
        })

        this.attrList.setItemComponent(FishAttrItemComponent);
        this.attrList.dataProvider = dataList;
    }

    public updateView(arg?: { info: Fish_GameDef_S2C }): void {
        super.updateView(arg);
    }


	private _onBtnHelp() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.FishingAttr,
			worldPos: this.btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.PopTip, vo);
	}
}