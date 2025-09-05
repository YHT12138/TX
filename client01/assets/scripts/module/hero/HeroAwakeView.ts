import { AttributeDescLO } from "../../config/AttributeDescLO";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum, ESkillActionType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ListView } from "../../component/ui/list/ListView";
import { ATTR_CONFIG, SKILL_CODE } from "../../core/constant/ClientEnum";
import { BaseView } from "../../core/view/compoment/BaseView";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { UIMgr } from "../../core/manager/UIMgr";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { PopMsgView } from "../popMessage/PopMsgView";
import { HeroAwakeLO } from "../../config/HeroAwakeLO";
import { HeroLO } from "../../config/HeroLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { SkillItemComponent } from "../common/component/SkillItemComponent";
import { GameSprite } from "../../extension/game/GameSprite";
import { HeroHandbookLO } from "../../config/HeroHandbookLO";
import { HeroStarComponent } from "./HeroStarComponent";
import { ConstLO } from "../../config/ConstLO";


@RefClass
export class HeroAwakeView extends BaseView {

    private _touchNode: cc.Node;
    private _bigBgImg: GameSprite;
    private _skillItem: SkillItemComponent;
    private _skillName: cc.Label;
    private _skillType: cc.Label;
    private _skillDesc: cc.Label;
    private _descInfo_show: cc.Node;
    private _skillDesc_show: cc.Label;
    private _curHero: Hero_GameDef_S2C;
    // private _starsCurrent: HeroStarComponent;
    private _starsAfter: HeroStarComponent;

    private _showCode: number = undefined
    private _normalCode: number = undefined
    public constructor() {
        super()
        this.skinName = 'hero/prefabs/heroAwakeView'
    }



    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._touchNode = this.ResBase.getNode("touchNode");
        this._bigBgImg = this.ResBase.getComponent("bigBgImg", GameSprite);
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._skillItem.blockTouch = true;
        this._skillName = this.ResBase.getComponent("skillName1", cc.Label);
        this._skillType = this.ResBase.getComponent("skillType", cc.Label);
        this._skillDesc = this.ResBase.getComponent("skillDesc", cc.Label);
        this._descInfo_show = this.ResBase.getNode("descInfo_show");
        this._skillDesc_show = this.ResBase.getComponent("skillDesc_show", cc.Label);
        // this._starsCurrent = this.ResBase.getComponent("starsCurrent", HeroStarComponent);
        this._starsAfter = this.ResBase.getComponent("starsAfter", HeroStarComponent);

    }

    updateView(arg: Hero_GameDef_S2C) {
        super.updateView(arg);
        this._curHero = arg
        this.updateSkillCode()

        let code = this._normalCode
        let config = SkillBaseLO.get(code);
        if (config) {
            // 更新技能基础信息
            this._updateBaseInfo(config);
            // 更新技能描述信息
            this._updateSkillDescInfo(config);
        } else {
            this.log("技能详情界面找不到对应技能配置，code：", code);
        }
        this._skillDesc_show.string = SkillBaseLO.get(this._showCode).desc



    }

    private _updateBaseInfo(config: SkillBaseLO): void {
        this._skillItem.setData({ code: this._normalCode, showSkillType: false });
        this._skillName.string = config.name;
        this._skillType.string = config.action == ESkillActionType_Battle_Enum.Action ? i18n('主动') : i18n('被动');
    }

    private _updateSkillDescInfo(config: SkillBaseLO): void {
        let desc = config.desc;
        // 技能描述
        this._skillDesc.string = desc;
    }


    updateSkillCode() {
        let starLevel = this._curHero.starLevel;
        let code = this._curHero.code
        let config = HeroLO.get(code)
        let subType = config.subType
        let maxConfig = this.getHeroMaxStarLevelInfo(subType)
        let level = -1

        //觉醒下一级东西
        let awakeLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel : 0
        let skillUnlock = JSON.parse(ConstLO.get('HeroAwakenStars').constValue);
        for (let i = 0; i < skillUnlock.length; i++) {
            if ((i + 1) > awakeLevel) {
                level = i
                break
            }
        }
        if (level < 0) {
            level = skillUnlock.length - 1
        }
        let name = SKILL_CODE[level + 1]

        //觉醒技能
        this._showCode = maxConfig[name];
        //基础技能拿图鉴的原始数据
        let initCode = HeroHandbookLO.get(subType).code
        this._normalCode = HeroLO.get(initCode)[name]

        // this._starsCurrent.setData(skillUnlock[level] - 1)
        // this._starsCurrent.setGap(-15)
        this._starsAfter.setData(skillUnlock[level])
        this._starsAfter.setGap(-15)
    }


    getHeroMaxStarLevelInfo(subType: number) {
        let store = HeroAwakeLO.store
        let awakeLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel + 1 : 1;
        for (let i = 0; i < store.length; i++) {
            let info = store[i]
            if (info.subType == subType && info.awakeLevel == awakeLevel) {
                return info
            }
        }

    }



    addEvents() {
        super.addEvents();
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
    }

    removeEvents() {
        super.removeEvents();
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
    }

}