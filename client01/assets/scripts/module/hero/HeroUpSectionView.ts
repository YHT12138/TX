import { HeroLO } from "../../config/HeroLO";
import { HeroSectionLO } from "../../config/HeroSectionLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { HeroProxy } from "../../proxy/proxy/HeroProxy";
import { SkillItemComponent } from "../common/component/SkillItemComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroModule } from "./HeroModule";
import { HeroUpSectionSuccessView, IHeroUpSectionSuccessViewData } from "./HeroUpSectionSuccessView";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroUpSection_Hero_C2S } from "../../proxy/proto/HeroProto";
import { EntityGetWayType } from "../common/entites/types/EntityGetWayType";
import { ListView } from "../../component/ui/list/ListView";
import { HeroUtils } from "./utils/HeroUtils";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "./items/HeroUpgradeAttrItem";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";

export interface IHeroUpSectionViewData {
    heroPB: Hero_GameDef_S2C
}

@RefClass
export class HeroUpSectionView extends BasePanel {
    private _upSectionButton: ColorCostBtnComponent;
    private _skillItem: SkillItemComponent;
    private _attr: ListView;

    private _data: IHeroUpSectionViewData;

    private _curCost: number[][];

    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroUpSectionView`;
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node): void {
        super.init(root);
        this._upSectionButton = this.ResBase.getComponent("upSectionButton", ColorCostBtnComponent);
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._attr = this.ResBase.getComponent("attrs", ListView);
        this._attr.setItemComponent(HeroUpgradeAttrItem);
    }

    public updateView(args: any[]): void {
        super.updateView(args);
        if (args && args.length) {
            let data: IHeroUpSectionViewData = args[0];
            this._data = data;
        }
        let sectionLevel = this._data.heroPB.sectionLevel;
        let targetSecLevel = sectionLevel + 1;
        let code = this._data.heroPB.code;

        HeroModule.Ins.addUpSectionViewShowedHero(HeroLO.get(code).subType);

        let dataList: IHeroUpgradeAttrItemData[] = [];
        dataList.push({ name: i18n("品阶："), leftAttr: sectionLevel, rightAttr: targetSecLevel, showBackground: true });
        dataList.push({ name: i18n("等级上限："), leftAttr: HeroUtils.getHeroMaxLevel(code, sectionLevel), rightAttr: HeroUtils.getHeroMaxLevel(code, targetSecLevel), showBackground: false });
        let attrs: number[][] = JSON.parse(HeroSectionLO.get(targetSecLevel)?.attr);
        let heroAttr = this._data.heroPB.attr;
        for (let i = 1; i <= 4; i++) {
            let before = GeneralConfig.getAttrValue(i, heroAttr.getValue(i));
            // 属性计算：英雄当前属性 * （进阶表下一阶百分比属性 + 1）
            let add = 1;
            for (let attr of attrs) {
                // 加600是特殊逻辑，前端当成+500处理就ok
                if (attr[0] == i + 600) {
                    add += attr[1] / GeneralConfig.denominator;
                    break;
                }
            }
            let after = Math.floor(before * add);
            dataList.push({
                name: `${GeneralConfig.getAttrName(i)}：`,
                leftAttr: Math.floor(before),
                leftAttrSuffix: GeneralConfig.getAttrSuffix(i),
                rightAttr: after,
                rightAttrSuffix: GeneralConfig.getAttrSuffix(i),
                showBackground: i % 2 == 1,
                formatValue: true
            });
        };
        this._attr.dataProvider = dataList;

        let activeSkillCode = HeroUtils.getHeroActiveSkillBySecLevel(code, targetSecLevel);
        this._skillItem.node.parent.active = !!activeSkillCode;
        if (activeSkillCode) {
            this._skillItem.setData({ code: activeSkillCode, unlock: true });
        } else {
            this._skillItem.reset();
        }

        this._curCost = HeroUtils.getHeroUpSectionCost(sectionLevel);
        this._upSectionButton.cost = { type: this._curCost[0][0], code: this._curCost[0][1], num: this._curCost[0][2] };
        let enough = EntityDataLoader.Ins.checkEnough(this._curCost, false);
        this._upSectionButton.color = enough ? BTN_COLOR.PURPLE : BTN_COLOR.GRAY;
    }

    private _onUpSectionBtnClick(): void {
        
        if (HeroModule.Ins.isHeroInResetState(this._data.heroPB.uuid)) {
            return;
        }


        if (HeroUtils.checkCanUpSectionWithMaster(this._data.heroPB)) {
            if (EntityDataLoader.Ins.checkEnough(this._curCost, true, EntityGetWayType.Panel)) {
                let c2s: HeroUpSection_Hero_C2S = new HeroUpSection_Hero_C2S();
                c2s.uuid = this._data.heroPB.uuid;
                let oldHero = this._data.heroPB;
                HeroProxy.Ins.HeroUpSectionRequest(c2s, [() => {
                    this.close();
                    let param: IHeroUpSectionSuccessViewData = {
                        oldHero: oldHero,
                        newHero: HeroModule.Ins.getHero(oldHero.uuid)
                    }
                    UIMgr.Ins.open(HeroUpSectionSuccessView, UILayerType.View, param);
                }]);
            }
        } else {
            PopMgr.Ins.show(i18n('队士阶数不能高于主公阶数'));
        }
    }

    protected addEvents(): void {
        this._upSectionButton.addListener(BtnEventType.OnTouchTap, this._onUpSectionBtnClick, this);
        CommonModule.Ins.addListener(CommonModuleEventType.ItemAccessJump, this.close, this);
    }

    protected removeEvents(): void {
        this._upSectionButton.removeListener(BtnEventType.OnTouchTap, this._onUpSectionBtnClick, this);
        CommonModule.Ins.removeListener(CommonModuleEventType.ItemAccessJump, this.close, this);
    }
}