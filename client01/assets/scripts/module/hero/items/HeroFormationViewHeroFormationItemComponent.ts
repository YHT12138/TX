/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-31 10:48:29
 * @LastEditors: yf
 * @LastEditTime: 2023-08-21 15:37:51
 */
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroDynamicModel } from "../HeroDynamicModel";
import { HeroStarComponent } from "../HeroStarComponent";
import { HeroUtils } from "../utils/HeroUtils";
import { IFormationHeroInfo } from "./HeroFormationChangePosItemComp";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { HeroTransformUtil } from "../../heroTransform/utils/HeroTransformUtil";
import { UIUtils } from "../../../core/utils/UIUtils";

const { ccclass, property } = cc._decorator;

export interface IHeroFormationViewHeroFormationItemComponentData {
    hero?: IFormationHeroInfo;
}

const QualityImg: { [color: number]: { bg: string } } = {
    [4]: {
        bg: 'hero/ui/formation/bz_img_jdtzi'
    },
    [5]: {
        bg: 'hero/ui/formation/bz_img_jdtcheng'
    },
    [6]: {
        bg: 'hero/ui/formation/bz_img_jdthong'
    },
}

@ccclass
export class HeroFormationViewHeroFormationItemComponent extends BaseComponent {
    @property(GameSprite)
    base: GameSprite = undefined;
    @property(cc.Node)
    infoGroup: cc.Node = undefined;
    @property(cc.Label)
    heroLevel: cc.Label = undefined;
    @property(GameSprite)
    heroProfession: GameSprite = undefined;
    @property(cc.Label)
    heroName: cc.Label = undefined;
    @property(cc.Node)
    heroStarNode: cc.Node = undefined;
    @property(cc.Node)
    heroNode: cc.Node = undefined;
    @property(GameSprite)
    starBg: GameSprite = undefined;
    @property(cc.Boolean)
    flipX: boolean = false;

    private _heroModel: HeroDynamicModel;
    private _heroStar: HeroStarComponent;

    private _data: IHeroFormationViewHeroFormationItemComponentData;

    get data(): IHeroFormationViewHeroFormationItemComponentData {
        return this._data;
    }

    /**英雄模型缩放比例 */
    private readonly _modelScale = 0.2;

    setData(data: IHeroFormationViewHeroFormationItemComponentData) {
        this._data = data;
        let heroInfo = this._data.hero;
        if (heroInfo) {
            // this.base.source = 'hero/ui/formation/bz_img_yuan';
            this.base.source = "";
            this.infoGroup.scaleX = 1;
            UIUtils.setGrey(this.heroNode, !!heroInfo.gray);

            let config = HeroLO.get(heroInfo.code);
            if (!this._heroModel) {
                this._heroModel = this.heroNode.getComponent(HeroDynamicModel);
                this._heroModel.qualityLevel = MODEL_QUALITY.LOW;
                this.heroNode.scaleX = this.heroNode.scaleY = this._modelScale;
            }
            this.heroNode.scaleX = this._modelScale * (this.flipX ? -1 : 1);
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroInfo.code) as HeroDataLoader;
            loader.showAvatar = heroInfo.dermaCode;
            this._heroModel.model = loader.model;
            this.heroLevel.string = "Lv." + heroInfo.level;

            let profession = config.profession
            if (heroInfo.profession) {
                profession = heroInfo.profession
            }

            this.heroProfession.source = PROFESSION_CONFIG[profession].smallIcon;
            this.heroName.string = loader.name + HeroUtils.getHeroNameSuffix(heroInfo.sectionLevel);
            if (!this._heroStar) {
                this._heroStar = this.heroStarNode.getComponent(HeroStarComponent);
                this._heroStar.setGap(-15);
            }
            let starImgs: string[] = [];
            let starEffects: string[] = [];
            let transformSection = HeroTransformUtil.getTransformSectionByLevel(heroInfo.transformLevel);
            for (let i = 0; i < transformSection; ++i) {
                starImgs.push(ResPathUtils.getCommonTexturePath('star/common_img_dxxlan'));
                starEffects.push('resources/spine/newui/ui_jueseshengxing_lan/ui_jueseshengxing_lan');
            }
            this._heroStar.data = {
                starLevel: config.initStar,
                customStarImg: starImgs,
                customStarEffect: starEffects
            };
            this.starBg.source = QualityImg[config.color]?.bg ?? QualityImg[4].bg;
        } else {
            this.base.source = 'hero/ui/formation/bz_img_tianjia';
            this.infoGroup.scaleX = 0;
        }
    }

    hideModel() {
        // 这里通过scaleX为0来代替active为false，因为改变active状态会导致touch事件丢失
        this.infoGroup.scaleX = 0;
    }

    hasHero() {
        return this._data.hero ? true : false;
    }

    setMatchState(match: boolean) {
        // this.base.source = `ui/hero_new/formationView/yingxiong_img_gezi${match ? 2 : 1}`;
    }

    returnToNormal() {
        this.setData(this._data);
    }
}