/*
 * @Author: yg
 * @Date: 2022/04/26
 * @Description: 主公进阶界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { SummonerUpSectionLO } from "../../../config/SummonerUpSectionLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SummonerProxy } from "../../../proxy/proxy/SummonerProxy";
import { CommonModule } from "../../common/CommonModule";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityGetWayType } from "../../common/entites/types/EntityGetWayType";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "../../hero/items/HeroUpgradeAttrItem";
import { SummonerModule } from "../SummonerModule";
import { SummonerUtils } from "../utils/SummonerUtils";
import { SummonerUpSectionSuccessView } from "./SummonerUpSectionSuccessView";

export interface ISummonerUpSectionPanelData {

}

@RefClass
export class SummonerUpSectionPanel extends BasePanel {
    private _title: cc.Label;
    private _upSectionButton: ColorCostBtnComponent;
    private _skillItem: SkillItemComponent;
    private _attr: ListView;

    private _curCost: number[][];

    public constructor() {
        super();
        this.skinName = "hero/prefabs/heroUpSectionView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._title = this.ResBase.getComponent("title", cc.Label);
        this._upSectionButton = this.ResBase.getComponent("upSectionButton", ColorCostBtnComponent);
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._attr = this.ResBase.getComponent("attrs", ListView);
        this._attr.setItemComponent(HeroUpgradeAttrItem);

        this._title.string = i18n('主公升阶');
    }

    protected addEvents(): void {
        super.addEvents();
        this._upSectionButton.addListener(BtnEventType.OnTouchTap, this._onClickUpSecBtn, this);
        CommonModule.Ins.addListener(CommonModuleEventType.ItemAccessJump, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._upSectionButton.removeListener(BtnEventType.OnTouchTap, this._onClickUpSecBtn, this);
        CommonModule.Ins.removeListener(CommonModuleEventType.ItemAccessJump, this.close, this);
    }

    public updateView(arg?: ISummonerUpSectionPanelData): void {
        super.updateView(arg);

        if (!SummonerUtils.isUpSectionLevel()) return;

        let summonerInfo = SummonerModule.Ins.info;
        let section = summonerInfo.sectionLevel ?? 0;
        let targetSection = section + 1;

        // 属性
        let dataList: IHeroUpgradeAttrItemData[] = [];
        dataList.push({ name: i18n("阶级："), leftAttr: section, rightAttr: targetSection, showBackground: false });
        dataList.push({ name: i18n("等级上限："), leftAttr: SummonerUtils.getSectionMaxLevel(section), rightAttr: SummonerUtils.getSectionMaxLevel(targetSection), showBackground: true });
        let curSecCfg = SummonerUpSectionLO.get(section);
        let nextSecCfg = SummonerUpSectionLO.get(targetSection);
        let curAttrs: number[][] = JSON.parse(curSecCfg.attr);
        let nextAttrs: number[][] = JSON.parse(nextSecCfg.attr);
        for (let i = 0; i < nextAttrs.length; i++) {
            let type = nextAttrs[i][0];
            dataList.push({
                name: `${GeneralConfig.getAttrName(type)}：`,
                leftAttr: GeneralConfig.getAttrValue(type, curAttrs[i] ? curAttrs[i][1] : 0, 0),
                leftAttrSuffix: GeneralConfig.getAttrSuffix(type),
                rightAttr: GeneralConfig.getAttrValue(type, nextAttrs[i][1], 0),
                rightAttrSuffix: GeneralConfig.getAttrSuffix(type),
                showBackground: i % 2 == 1,
                formatValue: true
            });
        }
        this._attr.dataProvider = dataList;

        // 技能
        this._skillItem.node.parent.active = false;

        // 消耗
        this._curCost = SummonerUtils.getSummonerUpSectionCost(section);
        this._upSectionButton.cost = { type: this._curCost[0][0], code: this._curCost[0][1], num: this._curCost[0][2] };
        let enough = EntityDataLoader.Ins.checkEnough(this._curCost, false);
        this._upSectionButton.color = enough ? BTN_COLOR.PURPLE : BTN_COLOR.GRAY;
    }

    private _onClickUpSecBtn(): void {
        if (EntityDataLoader.Ins.checkEnough(this._curCost, true, EntityGetWayType.Panel)) {
            SummonerProxy.Ins.UpSectionSummonerRequest([() => {
                this.close();
                UIMgr.Ins.open(SummonerUpSectionSuccessView, UILayerType.View);
            }])
        }
    }
}