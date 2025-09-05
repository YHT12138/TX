import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../config/AvatarLO";
import { HeroDermaLO } from "../../config/HeroDermaLO";
import { HeroLO } from "../../config/HeroLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { COLOR_CONFIG } from "../../core/constant/ClientEnum";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { HeroDynamicModel } from "../hero/HeroDynamicModel";
import { HeroSkillAwakeComp, IHeroAwakeSkillItemData } from "../hero/HeroSkillAwakeComp";
import { HeroSkinPanelItem, IHeroSkinPanelItemData } from "../hero_derma/items/HeroSkinPanelItem";
import { HeroDermaUtil } from "../hero_derma/utils/HeroDermaUtil";
import { IHeroSkinPanelData } from "../hero_derma/views/HeroSkinPanel";


export interface HandBookSkinDetailViewData {
    skinCode: number;
}



@RefClass
export class HandBookSkinDetailView extends BasePanel {
    private _heroDynamicModel: HeroDynamicModel;
    private _attrList: ListView;
    private _skinList: ScrollerListComponent<IHeroSkinPanelItemData>;

    private _attrBg: GameSprite;
    private _qualityBg: GameSprite;
    private _qualityName: cc.Label;

    private _curSelectIndex: number;
    private _heroSkillAwakeItem: HeroSkillAwakeComp;
    private _skill_icon: GameSprite;
    private _label: GameLabel;

    private skinCode: number = undefined

    public constructor() {
        super();
        this.skinName = 'handBook/prefabs/view/handBookSkinDetailView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HeroAttrItemComponent);
        this._skinList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._skinList.setItemComponent(HeroSkinPanelItem);
        this._attrBg = this.ResBase.getComponent("attrBg", GameSprite);
        this._qualityBg = this.ResBase.getComponent("qualityBg", GameSprite);
        this._qualityName = this.ResBase.getComponent("qualityName", cc.Label);
        this._heroSkillAwakeItem = this.ResBase.getComponent("heroSkillAwakeItem", HeroSkillAwakeComp);
        this._skill_icon = this.ResBase.getComponent("skill_icon", GameSprite);
        this._label = this.ResBase.getComponent("label", GameLabel);
    }

    protected addEvents(): void {
        super.addEvents();


    }

    protected removeEvents(): void {
        super.removeEvents();

    }

    public updateView(arg?: HandBookSkinDetailViewData): void {
        super.updateView(arg);
        this.skinCode = arg.skinCode
        let skinConfig = HeroDermaLO.get(this.skinCode);
        let heroSubType = skinConfig.subType
        let heroConfig: HeroLO = null
        let heroStore = HeroLO.store.getValues();
        for (let i = 0; i < heroStore.length; i++) {
            let info = heroStore[i]
            if (info.subType == heroSubType) {
                heroConfig = info;
                break
            }
        }

        let cfgs = HeroDermaUtil.getHeroSkinCfgsBySubType(heroSubType);
        let listData: IHeroSkinPanelItemData[] = [];
        let avatarCfg = AvatarLO.get(HeroLO.get(heroConfig.code).avatarCode);
        listData.push({
            avaCfg: avatarCfg,
            isDefault: true,
            dressed: false,
            selected: false,
            actived: true,
            canActive: false,
            index: 0,
            onSelect: this._onSkinItemClick.bind(this)
        })


        cfgs.forEach((cfg, index) => {
            let trueIndex = index + 1;
            let avaCfg = AvatarLO.get(cfg.code);
            let itemData: IHeroSkinPanelItemData = {
                avaCfg: avaCfg,
                isDefault: false,
                dressed: false,
                selected: this.skinCode == cfg.code,
                actived: true,
                canActive: false,
                index: trueIndex,
                onSelect: this._onSkinItemClick.bind(this)
            }
            if (this.skinCode == cfg.code) {
                this._curSelectIndex = trueIndex

            }

            listData.push(itemData);
        })

        this._skinList.replaceAll(listData);
        this._updateCurSelectSkin();
        this._updateSkinSkill();
    }


    private _updateSkinSkill(): void {
        let selectskin = this._skinList.dataProvider[this._curSelectIndex];
        let skincode = selectskin.avaCfg.code;
        let skinskill = HeroDermaLO.get(skincode) ?? undefined
        if (skinskill) {
            let skillid = skinskill.skill
            let skillbase = SkillBaseLO.get(skillid);

            if (skillid) {
                this._heroSkillAwakeItem.node.active = true;

                let skillData: IHeroAwakeSkillItemData = {
                    code: skillid,
                    showSkillType: false,
                };
                this._heroSkillAwakeItem.data = skillData;
                this._heroSkillAwakeItem.skillName.string = "";
                this._heroSkillAwakeItem.background.source = "resources/ui/skill/common_img_pifuk";
                this._heroSkillAwakeItem.background.scale = 0.8;
                this._skill_icon.source = "ext-res/shuzhi/" + skillbase.iconName;
                this._label.string = skillbase.name

            }
            else {
                this._heroSkillAwakeItem.node.active = false;
            }
        }
        else {
            this._heroSkillAwakeItem.node.active = false;
        }

    }


    private _onSkinItemClick(index: number): void {
        if (this._curSelectIndex != index) {
            let oldItemData = this._skinList.dataProvider[this._curSelectIndex];
            oldItemData.selected = false;
            this._skinList.updateItem(this._curSelectIndex, oldItemData);
            this._curSelectIndex = index;
            let newItemData = this._skinList.dataProvider[this._curSelectIndex];
            newItemData.selected = true;
            this._skinList.updateItem(this._curSelectIndex, newItemData);
            this._updateCurSelectSkin();
            this._updateSkinSkill();

        }
    }


    private _updateCurSelectSkin(): void {
        let itemData = this._skinList.dataProvider[this._curSelectIndex]
        // 更新模型
        let avatarCfg = itemData.avaCfg;
        let model = avatarCfg.model;
        let color = avatarCfg.dermaColor;
        this._heroDynamicModel.model = ResPathUtils.getModelPath(`${model}/${model}`);
        this._qualityBg.node.active = !itemData.isDefault;
        this._qualityName.string = itemData.isDefault ? i18n('经典') : COLOR_CONFIG[color].qualityName;

        let dermaCfg = HeroDermaLO.get(avatarCfg.code);
        // 更新属性列表
        let listData: IHeroAttrItemComponentData[] = [];
        (JSON.parse(dermaCfg?.attr) as number[][]).forEach((attr) => {
            listData.push({ type: attr[0], value: attr[1] });
        })
        this._attrList.dataProvider = listData;
        this._attrBg.node.active = listData.length > 0;

    }



}