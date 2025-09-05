import { ListView } from "../../component/ui/list/ListView";
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { HeroArtifactSectionLO } from "../../config/HeroArtifactSectionLO";
import { MagicalReformStarLO } from "../../config/MagicalReformStarLO";
import { MagicalSectionLO } from "../../config/MagicalSectionLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { BaseItemType } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C, Magical_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { SkillItemComponent } from "../common/component/SkillItemComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroArtifactDataLoader } from "../common/entites/loader/HeroArtifactDataLoader";
import { MagicalDataLoader } from "../common/entites/loader/MagicalDataLoader";
import { HeroStarComponent } from "../hero/HeroStarComponent";
import { MagicalUtil } from "../magical/utils/MagicalUtil";
import { IToyTransformBreakViewAttrItemData, ToyTransformBreakViewAttrItem } from "./items/ToyTransformBreakViewAttrItem";
import { IToyTransformViewAttrItemData, ToyTransformViewAttrItem } from "./items/ToyTransformViewAttrItem";

export interface IToyTransformBreakViewData {
    transformInfo: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C,
    configSection: HeroArtifactSectionLO | MagicalSectionLO,
    configUpSection: HeroArtifactSectionLO | MagicalSectionLO,
    preLabel: string,
    nextLabel: string,
    closeCb?(): void,

    curLevel?: string,
    nextLevel?: string,

    configStar?: MagicalReformStarLO;
    configUpStar?: MagicalReformStarLO;
}

@RefClass
export class ToyTransformBreakView extends BasePanel {

    private _listView:     ListView;
    private _listViewAttr: ListView;

    private _spineBreakLabel: GameSpine;
    private _spineStarFly:    GameSpine;
    private _spriteToy:   GameSprite;
    private _lbPre:  GameLabel;
    private _lbNext: GameLabel;
    private _spriteArrow: GameSprite;
    private _nodeTopShow: cc.Node;

    private _nodeGap1: cc.Node;
    private _nodeGap2: cc.Node;

    private _skillNode: cc.Node;
    private _skillItem: SkillItemComponent;
    private _skillNames: cc.Label;
    private _skillIntroduce: cc.Label;

    private _toyStarItem: HeroStarComponent;

    private _bigBreakSkillGp: cc.Node;
    private _leftSkill: SkillItemComponent;
    private _leftSkillLevel: GameLabel;
    private _rightSkill: SkillItemComponent;
    private _rightSkillLevel: GameLabel;
    private _listViewBigBreak: ListView;

    private _data: IToyTransformBreakViewData;
    public set data(data: IToyTransformBreakViewData) {
        this._data = data;
    }
    public get data(): IToyTransformBreakViewData {
        return this._data;
    }

	public constructor() {
		super();
		this.skinName = "toyTransform/prefabs/toyTransformBreakView";
	}

	public init(root: cc.Node): void {
		super.init(root);

        this._listView = this.ResBase.getComponent("listView", ListView);
        this._listView.setItemComponent(ToyTransformViewAttrItem);

        this._listViewAttr = this.ResBase.getComponent("listViewAttr", ListView);
        this._listViewAttr.setItemComponent(ToyTransformBreakViewAttrItem);
        
        this._spineBreakLabel = this.ResBase.getComponent("spineBreakLabel", GameSpine);
        this._spineStarFly    = this.ResBase.getComponent("spineStarFly",    GameSpine);
        this._spriteToy = this.ResBase.getComponent("spriteToy", GameSprite);
        this._lbPre  = this.ResBase.getComponent("labelPre",  GameLabel);
        this._lbNext = this.ResBase.getComponent("labelNext", GameLabel);
        this._spriteArrow = this.ResBase.getComponent("spriteArrow", GameSprite);
        this._nodeTopShow = this.ResBase.getNode("nodeTopShow");

        this._nodeGap1 = this.ResBase.getNode("spriteGap1");
        this._nodeGap2 = this.ResBase.getNode("spriteGap2");

        this._skillNode = this.ResBase.getNode("skillNode");
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._skillNames = this.ResBase.getComponent("skillNames", cc.Label);
        this._skillIntroduce = this.ResBase.getComponent("skillIntroduce", cc.Label);

        this._toyStarItem = this.ResBase.getComponent("toyStarItem", HeroStarComponent);

        this._bigBreakSkillGp = this.ResBase.getNode("bigBreakSkillGp");
        this._leftSkill = this.ResBase.getComponent("leftSkill", SkillItemComponent);
        this._leftSkillLevel = this.ResBase.getComponent("leftSkillLevel", GameLabel);
        this._rightSkill = this.ResBase.getComponent("rightSkill", SkillItemComponent);
        this._rightSkillLevel = this.ResBase.getComponent("rightSkillLevel", GameLabel);
        this._listViewBigBreak = this.ResBase.getComponent("listViewBigBreak", ListView);
        this._listViewBigBreak.setItemComponent(ToyTransformViewAttrItem);
	}

	public initRunData(): void {
		super.initRunData();
	}

	protected addEvents(): void {
		super.addEvents();
	}

	protected removeEvents(): void {
		super.removeEvents();
	}

	public updateView(arg?: IToyTransformBreakViewData): void {
		super.updateView(arg);
        if (arg) this.data = arg;
        this._updateView();
	}

    private _updateView() {
        let transformInfo = this.data.transformInfo;
        let data: IEntityData = {
            type: transformInfo instanceof HeroArtifact_GameDef_S2C ? EEntityType_Common_Enum.EEntityTypeHeroArtifact : EEntityType_Common_Enum.EEntityTypeMagical,
            code: transformInfo.code,
            uuid: transformInfo.uuid
        }
        let loader = EntityDataLoader.Ins.getDataLoader(data) as MagicalDataLoader | HeroArtifactDataLoader;

        // 更新特效
        this._spineBreakLabel.source = `toyTransform/ui/breakView/spine/ui_tupochenggong_1_01/ui_tupochenggong_1_01`;
        this._spineBreakLabel.setLoadCompletedHandle(() => {
            let bone = this._spineBreakLabel.findBone(`biaoti2`);
            if (bone) {
                bone.active = false;
                bone.scaleX = 0;
            }
        });
        this._spineBreakLabel.play(`ui_tupochenggong_1_01`, false, true);
        this._spineStarFly.source = `toyTransform/ui/breakView/spine/ui_tupochenggong_1_02/ui_tupochenggong_1_02`;
        this._spineStarFly.play(`ui_tupochenggong_1_02`, true, true);

        // 设置图标
        this._spriteToy.source = loader.icon2;
        this._spriteToy.scale = 2;

        // 设置顶部文字
        this._lbPre.string = this.data.preLabel;
        this._lbNext.string = this.data.nextLabel;
        if (this.data.preLabel || this.data.nextLabel) {
            this._nodeTopShow.active = true;
            this._spriteArrow.node.active = !!(this.data.preLabel && this.data.nextLabel);
            this._lbPre.node.active = !!this.data.preLabel;
            this._lbNext.node.active = !!this.data.nextLabel;
        } else {
            this._nodeTopShow.active = false;
        }

        // 显示属性
        let dataList: IToyTransformViewAttrItemData[] = [];
        if (this.data.configSection && this.data.configUpSection) {
            let configAttr = JSON.parse(this.data.configSection.attr);
            let configNextAttr = JSON.parse(this.data.configUpSection.attr);

            // 显示限制等级结算
            if (this.data.curLevel && this.data.nextLevel) {
                let data: IToyTransformViewAttrItemData = {
                    attrName: i18n`等级限制`,
                    curNum: this.data.curLevel.toString(),
                    nextNum: this.data.nextLevel.toString()
                }
                dataList.push(data);
            }

            for (let i = 0; i < configAttr.length; i++) {
                let value = configAttr[i];
                let type = value[0];
                let name = GeneralConfig.getAttrName(type);
                let curNum = GeneralConfig.getAttrValueStr(type, value[1], 0);
                let nextNum = GeneralConfig.getAttrValueStr(type, configNextAttr[i][1], 0);

                if (value[1] != configNextAttr[i][1]) {
                    dataList.push({
                        attrName: name,
                        curNum: curNum,
                        nextNum: nextNum
                    });
                }
            }

            // 显示技能
            let configExSkill = JSON.parse(this.data.configUpSection.exSkill);
            let skillCode = configExSkill[0];
            if (skillCode) {
                this._nodeGap2.active = true;
                this._skillNode.active = true;

                let skill = SkillBaseLO.get(skillCode)
                if (!skill) {
                    console.warn(i18n`技能表中无${skillCode}`)
                    this._skillNode.active = false
                }
                else {
                    this._skillNames.string = skill.name;
                    this._skillIntroduce.string = skill.desc;
                    this._skillItem.data = { code: skillCode, showSkillType: false };
                }
            }
            else {
                this._nodeGap2.active = false;
                this._skillNode.active = false;
            }
        } else {
            this._nodeGap2.active = false;
            this._skillNode.active = false;
        }

        // 显示中间星级
        this._toyStarItem.node.active = true;
        let renderLoader = loader.getItemRenderData(BaseItemType.Normal);
        let starInfo = renderLoader.starInfo;
        this._toyStarItem.setData(starInfo.starLevel, starInfo.customStarImg, starInfo.customStarEffect);

        this._bigBreakSkillGp.active = false;
        let bigBreakDataList: IToyTransformViewAttrItemData[] = [];
        if (this.data.configStar && this.data.configUpStar) {
            dataList = [];
            bigBreakDataList.push({
                attrName: i18n`武器全属性提升`,
                curNum: `${Math.floor(this.data.configStar.attr)}%`,
                nextNum: `${this.data.configUpStar.attr}%`
            });
            
            let magicalInfo = transformInfo as Magical_GameDef_S2C;
            for (let i = 0; i < magicalInfo.entry?.length; ++i) {
                let info = magicalInfo.entry.getValueByIndex(i);
                let rightSkillCode = MagicalUtil.getMagicalTransformSkillCfg(info.id, this.data.configUpStar.id);
                if (rightSkillCode) {
                    this._bigBreakSkillGp.active = true;
                    let leftSkillCode = MagicalUtil.getMagicalTransformSkillCfg(info.id, this.data.configStar.id);
                    if (!leftSkillCode) {
                        leftSkillCode = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level).skill;
                    }
                    this._leftSkill.data = { code: leftSkillCode };
                    let leftSkillCfg = SkillBaseLO.get(leftSkillCode);
                    this._leftSkillLevel.string = `Lv.${leftSkillCfg.level}`;
    
                    this._rightSkill.data = { code: rightSkillCode };
                    let rightSkillCfg = SkillBaseLO.get(rightSkillCode);
                    this._rightSkillLevel.string = `Lv.${rightSkillCfg.level}`;
                    break;
                }
            }
        }

        this._listView.dataProvider = dataList;
        this._listView.node.active = dataList.length > 0;

        this._listViewBigBreak.dataProvider = bigBreakDataList;
        this._listViewBigBreak.node.active = bigBreakDataList.length > 0;
    }

    public close() {
        super.close();
        if (this.data.closeCb) {
            this.data.closeCb();
        }
    }
}
