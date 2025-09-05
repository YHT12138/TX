/*
 * @Author: yg
 * @Date: 2023/08/08
 * @Description: 角斗场英雄详情界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { AbattoirHeroLO } from "../../../config/AbattoirHeroLO";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG, SKILL_CODE } from "../../../core/constant/ClientEnum";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { AbattoirHero_Abattoir_S2C } from "../../../proxy/proto/AbattoirProto";
import { AbattoirProxy } from "../../../proxy/proxy/AbattoirProxy";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroModule } from "../../hero/HeroModule";
import { HeroSkillAwakeComp, IHeroAwakeSkillItemData } from "../../hero/HeroSkillAwakeComp";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { HeroColorItem } from "../../hero/items/HeroColorItem";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { AbattoirModule } from "../AbattoirModule";
import { AbattoirModuleEventType } from "../types/AbattoirModuleEventType";

export interface IAbattoirHeroDetailViewData {
    code?: number;
    heroInfo?: AbattoirHero_Abattoir_S2C;
}

@RefClass
export class AbattoirHeroDetailView extends BasePanel {
    private _heroQualityItem: HeroColorItem;
    private _heroModel: HeroDynamicModel;
    private _heroStarBig: HeroStarComponent;
    private _professionIcon: GameSprite;
    private _heroName: cc.Label;
    private _heroLevel: cc.Label;
    private _heroAttrs: ListView;
    private _heroSkills: ListView;
    private _heroFight: cc.Label;
    private _heroProfessionTxt: cc.Label;

    private _data: IAbattoirHeroDetailViewData;

    public constructor() {
        super();
        this.skinName = "abattoir/prefabs/abattoirHeroDetailView";
    }

    public init(root: cc.Node): void {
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
    }

    protected addEvents(): void {
        super.addEvents();
        AbattoirModule.Ins.addListener(AbattoirModuleEventType.GetHeroDetailRResponse, this._onGetHeroDetailRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        AbattoirModule.Ins.removeListener(AbattoirModuleEventType.GetHeroDetailRResponse, this._onGetHeroDetailRResponse, this);
    }

    public updateView(arg?: IAbattoirHeroDetailViewData): void {
        super.updateView(arg);
        this._data = arg;

        this._updateFixInfo(arg?.heroInfo?.code ?? arg?.code);
        this._updateDynamicInfo(arg?.heroInfo);

        if (!arg?.heroInfo && arg?.code) {
            AbattoirProxy.Ins.GetHeroDetailRequest({ code: AbattoirModule.Ins.AbattoirActCode, heroCode: arg.code });
        }
    }

    private _updateFixInfo(heroCode: number): void {
        if (!heroCode) return;

        let config = HeroLO.get(heroCode);
        this._heroQualityItem.quality = config.quality;
        this._heroModel.code = heroCode;
        this._heroModel.playVoice();
        this._heroStarBig.data = { starLevel: config.initStar };
        this._heroName.string = HeroModule.Ins.getHeroNameFromLo(config);
        this._heroName.node.color = HeroUtils.getHeroNameColor(heroCode);
        this._professionIcon.source = PROFESSION_CONFIG[config.profession].icon
        this._heroProfessionTxt.string = PROFESSION_CONFIG[config.profession].name;
        this._heroLevel.string = "LV." + (AbattoirHeroLO.get(heroCode)?.level ?? 0);
    }

    private _updateDynamicInfo(heroInfo?: AbattoirHero_Abattoir_S2C): void {
        let heroCode = heroInfo?.code ?? this._data?.code;
        if (!heroCode) return;

        // 战力
        this._heroFight.string = (heroInfo?.fightCap ?? 0).toString();
        // 属性
        let attrListData: IHeroAttrItemComponentData[] = [];
        let attr: { [type: number]: number } = JSON.parse(heroInfo?.attr ?? '{}');
        for (let i = 1; i <= 4; i++) {
			attrListData.push({ type: i, value: attr[i] ?? 0 });
		}
        this._heroAttrs.dataProvider = attrListData;
        // 技能
        let config = HeroLO.get(heroCode);
        let skillUnlock = JSON.parse(config.skillUnlock);
        let skillListData: IHeroAwakeSkillItemData[] = [];
        let awakeLevel = 0;
        for (let i = 1; i <= 4; i++) {
            let name = SKILL_CODE[i];
            let code = config[name];
            if (code) {
                let unlock = heroInfo?.skillList?.some(skillInfo => skillInfo.code === code) ?? false;
                let unlockTips = "";
                if (!unlock) {
                    unlockTips = i18n`升至第${skillUnlock[i]}阶可解锁该技能`;
                }
                skillListData.push({
                    code: code,
                    unlock: unlock,
                    unlockTips: unlockTips,
                    skillAwakeLevel: i,
                    heroCurAwakedLevel: awakeLevel,
                });
            }
        }
        this._heroSkills.dataProvider = skillListData;
    }

    private _onGetHeroDetailRResponse(target: AbattoirModule, args: any[]): void {
        let hero: AbattoirHero_Abattoir_S2C = args[0];
        if (!hero) return;

        this._updateDynamicInfo(hero);
    }
}