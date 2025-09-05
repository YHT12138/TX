import { ListView } from "../../component/ui/list/ListView";
import { HeroAwakeLO } from "../../config/HeroAwakeLO";
import { HeroLO } from "../../config/HeroLO";
import { HeroSectionLO } from "../../config/HeroSectionLO";
import { HeroUpgradeCostsLO } from "../../config/HeroUpgradeCostsLO";
import { ATTR_CONFIG, PerformType, PROFESSION_CONFIG, SKILL_CODE } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";

import { HeroDynamicModel } from "../hero/HeroDynamicModel";
import { HeroModule } from "../hero/HeroModule";
import { HeroSkillAwakeComp, IHeroAwakeSkillItemData } from "../hero/HeroSkillAwakeComp";
import { HeroStarComponent } from "../hero/HeroStarComponent";
import { HeroColorItem } from "../hero/items/HeroColorItem";
import { HeroUtils } from "../hero/utils/HeroUtils";
import { IHeroTransformSkillPanelData, HeroTransformSkillPanel } from "../heroTransform/HeroTransformSkillPanel";
import { HeroTransformUtil } from "../heroTransform/utils/HeroTransformUtil";


export interface HandBookHeroDetailViewData {
    code: number,
    /**1代表一级，2代表最大级 */
    type: number,
    mutilData?: {
        code: number,
        type: number,
    }[]
}


@RefClass
export class HandBookHeroDetailView extends BasePanel {


    private _heroQualityItem: HeroColorItem;

    private _heroModel: HeroDynamicModel;

    private _heroStarBig: HeroStarComponent;

    private _professionIcon: GameSprite;
    private _heroName: cc.Label;
    private _heroLevel: cc.Label;
    private _heroAttrs: ListView;
    private _heroSkills: ListView;
    private _heroFight: cc.Label;
    private _code: number = null
    private _type: number = null
    private _heroProfessionTxt: cc.Label;

    private _btn_next: CommonButtonComponent;
    private _btn_last: CommonButtonComponent;
    private _skillBtn: GameButton;

    //这个英雄40级的英雄code
    private _40code: number = undefined


    private _data: {
        code: number,
        type: number,
    }[]
    private _curIndex = 0
    public constructor() {
        super();
        this.skinName = 'handBook/prefabs/view/handBookHeroDetailView'
    }

    /**
     * @description: 初始化
     * @param root
    */
    public init(root: cc.Node) {
        super.init(root);
        this._heroQualityItem = this.ResBase.getComponent("heroQualityItem", HeroColorItem);
        this._heroModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._heroModel.node.scale = 0.6;

        this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
        this._professionIcon = this.ResBase.getComponent("professionIcon", GameSprite);

        this._heroName = this.ResBase.getComponent("heroName", cc.Label);
        this._heroLevel = this.ResBase.getComponent("heroLevel", cc.Label);

        this._heroAttrs = this.ResBase.getComponent("heroAttrs", ListView);
        this._heroAttrs.setItemComponent(HeroAttrItemComponent);
        this._heroSkills = this.ResBase.getComponent("heroSkills", ListView);
        this._heroSkills.setItemComponent(HeroSkillAwakeComp);
        this._heroFight = this.ResBase.getComponent("heroFight", cc.Label);
        this._heroProfessionTxt = this.ResBase.getComponent("heroProfessionTxt", cc.Label);

        this._btn_next = this.ResBase.getComponent("btn_next", CommonButtonComponent);
        this._btn_last = this.ResBase.getComponent("btn_last", CommonButtonComponent);
        this._skillBtn = this.ResBase.getComponent("skillBtn", GameButton);

    }

    public initRunData(args?: any): void {
        this._curIndex = 0
        if (args) {
            if (args.mutilData) {
                this._data = args.mutilData
            } else {
                this._data = [{
                    code: args.code,
                    type: args.type || 2
                }]
            }
        }
    }

    private _updateSkinBtn(): boolean {
        if (this._40code) {
            return !!HeroTransformUtil.getHeroTransformCurCfg(this._40code, 1);
        }
        return false;

    }

    private _onClickSkillBtn() {
        let ccc = new Hero_GameDef_S2C();
        //传入这个英雄40星的code
        ccc.code = this._40code;
        let data: IHeroTransformSkillPanelData = {
            heroInfo: ccc,
            showSkill: true
        };
        UIMgr.Ins.open(HeroTransformSkillPanel, UILayerType.View, data);

    }

    private _getHero40Code() {
        let str = String(this._code);
        let arr = str.split("");
        arr[2] = "4";
        arr[3] = "0";
        str = arr.join("");
        this._40code = JSON.parse(str);
    }

    public updateView(args?: HandBookHeroDetailViewData) {
        super.updateView(args);

        this._code = this._data[this._curIndex].code
        this._type = this._data[this._curIndex].type ?? 2

        this._getHero40Code();

        //审核服配置 奥义
        if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
			this._skillBtn.node.active = false;
		} else {
            this._skillBtn.node.active = this._updateSkinBtn();
        }

        this.updateUpPart()
        this.updateDownPart()

        this._btn_last.node.active = this._curIndex > 0
        this._btn_next.node.active = this._curIndex < this._data.length - 1

    }


    updateUpPart() {
        let config = HeroLO.get(this._code)
        this._heroQualityItem.quality = config.quality
        this._heroModel.code = config.code
        this._heroModel.playVoice();

        let transformLevel = HeroModule.Ins.getHeroTransformMaxGotLevel(config.subType)
        if (transformLevel > 0) {
            let starImgs: string[] = [];
            let starEffects: string[] = [];
            let transformSection = HeroTransformUtil.getTransformSectionByLevel(transformLevel);
            for (let i = 0; i < transformSection; ++i) {
                starImgs.push(ResPathUtils.getCommonTexturePath('star/common_img_dxxlan'));
                starEffects.push('resources/spine/newui/ui_jueseshengxing_lan/ui_jueseshengxing_lan');
            }
            this._heroStarBig.data = {
                starLevel: config.initStar,
                customStarImg: starImgs,
                customStarEffect: starEffects
            };
        } else {
            this._heroStarBig.data = { starLevel: config.initStar }
        }


        this._heroName.string = HeroModule.Ins.getHeroNameFromLo(config);
        this._heroName.node.color = HeroUtils.getHeroNameColor(this._code);
        this._professionIcon.source = PROFESSION_CONFIG[config.profession].icon
        this._heroProfessionTxt.string = PROFESSION_CONFIG[config.profession].name;
        // 技能
        let skillUnlock = JSON.parse(config.skillUnlock);
        let skillListData: IHeroAwakeSkillItemData[] = [];
        let awakeLevel = this.isAwakeHero(config.subType) ? 4 : 0
        for (let i = 1; i <= 4; i++) {
            let name = SKILL_CODE[i];
            let code = config[name];
            if (code) {
                let unlock = true// this._curHero?.skillList?.some(skillInfo => skillInfo.code === code) ?? false;
                let unlockTips = "";
                if (!unlock) {
                    unlockTips = i18n`升至第${skillUnlock[i]}阶可解锁该技能`;
                }
                skillListData.push({
                    code: code,
                    unlock: unlock,
                    unlockTips: unlockTips,
                    isHandBook: true,
                    skillAwakeLevel: i,
                    heroCurAwakedLevel: awakeLevel,
                    heroSubType: config.subType
                });
            }
        }
        this._heroSkills.dataProvider = skillListData;
        if (this._type == 1) {
            this._heroLevel.string = "LV." + (1)
            return
        }

        let maxLevel = HeroUpgradeCostsLO.store[(HeroUpgradeCostsLO.store.length)]
        this._heroLevel.string = "LV." + (maxLevel.level)
    }

    isAwakeHero(subType: number) {
        let store = HeroAwakeLO.store
        for (let i = 0; i < store.length; i++) {
            let info = store[i]
            if (info.subType == subType) {
                return true
            }
        }
        return false
    }

    updateDownPart() {

        let config = HeroLO.get(this._code)
        if (config) {
            let baseAttr = JSON.parse(config.baseAttr);
            let attrListData: IHeroAttrItemComponentData[] = [];
            let maxLevel = 1

            if (this._type == 2) {
                maxLevel = HeroUpgradeCostsLO.store[(HeroUpgradeCostsLO.store.length)].level

            }
            //升级属性
            let upAttr = JSON.parse(config.upAttr);
            let upAttrObject: {} = {}
            upAttr.forEach((value, index) => {
                let type = value[0];
                let upNum = value[1]
                upAttrObject[type] = upNum
            })


            baseAttr.forEach((value, index) => {
                let type = value[0];
                let baseNum = value[1]

                //这个属性每升一级的成长
                let upNum = upAttrObject[type];
                let maxNum = this.getMaxNum(type, baseNum, maxLevel, upNum)
                let showBackgroung = ((index + 1) % 2) == 0;
                attrListData.push({ type: type, value: maxNum, showBackgroung: showBackgroung });
            })

            let fightCap = 0
            attrListData.forEach((value) => {
                let as = ATTR_CONFIG[value.type];
                let vadd = GeneralConfig.getAttrValueStr(Number(value.type), Number(value.value), 0);
                if (i18n(as.name) == i18n('攻击')) {
                    fightCap += Number(vadd);
                }
                else if (i18n(as.name) == i18n('生命')) {
                    fightCap += Number(vadd) * 0.21;
                }
                else if (i18n(as.name) == i18n('防御')) {
                    fightCap += Number(vadd) * 0.76;
                }
            })
            this._heroFight.string = String(Math.floor(fightCap))
            this._heroAttrs.dataProvider = attrListData
        }
    }

    /**
     *
     * @param type 属性类型
     * @param baseNum 基础数值
     * @param maxLevel 最大等级
     * @param upNum 这个属性每升一级的成长值
     * @returns
     */
    getMaxNum(type: number, baseNum: number, maxLevel: number, upNum: number) {

        // 总属性=（基础属性+升级属性*（等级最大值-1））*（1+1阶属性）*（1+2阶属性）......*（1+最大阶属性）

        let a = baseNum
        let b = upNum * (maxLevel - 1);
        if (maxLevel == 1) {
            return a
        }
        let c = a + b;

        let baseConfig = ATTR_CONFIG[type]
        let multiple = 1
        HeroSectionLO.store.foreach((key, HeroSectionConfig) => {
            //阶数据
            let sectionAttr = JSON.parse(HeroSectionConfig.attr)
            sectionAttr.forEach((att) => {
                let type = att[0];
                let baseNum = att[1]
                let aa = ATTR_CONFIG[type]
                if (aa.name == baseConfig.name) {
                    let v = baseNum / 10000;
                    let num = 1 + v
                    multiple = multiple * num
                }
            })
        })

        return (multiple * c)



    }

    protected addEvents(): void {
        this._btn_last.addListener(BtnEventType.OnTouchTap, this._onBtnLastTap, this)
        this._btn_next.addListener(BtnEventType.OnTouchTap, this._onBtnNextTap, this)
        this._skillBtn.addListener(BtnEventType.OnTouchTap, this._onClickSkillBtn, this);

    }

    protected removeEvents(): void {
        this._btn_last.removeListener(BtnEventType.OnTouchTap, this._onBtnLastTap, this)
        this._btn_next.removeListener(BtnEventType.OnTouchTap, this._onBtnNextTap, this)
        this._skillBtn.removeListener(BtnEventType.OnTouchTap, this._onClickSkillBtn, this);


    }


    private _onBtnNextTap() {
        if (this._curIndex < this._data.length - 1) {
            this._curIndex++

            this.updateView()
        }
    }

    private _onBtnLastTap() {
        if (this._curIndex > 0) {
            this._curIndex--

            this.updateView()
        }
    }
}