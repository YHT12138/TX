import { ListView } from "../../../component/ui/list/ListView";
import { MagicalLO } from "../../../config/MagicalLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { BaseItemType } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { MagicalModule } from "../MagicalModule";
import { MagicAwakeAttrItem } from "../items/MagicAwakeAttrItem";
import { MagicAwakeSkillItem } from "../items/MagicAwakeSkillItem";
import { magicAwakeType } from "../types/MagicalModuleEventType";
import { MagicAwakeSuccess1ViewData } from "./MagicAwakeSuccess1View";


/**武器觉醒1到满级弹窗界面 */
@RefClass
export class MagicAwakeSuccess2View extends BasePanel {
    private _listView: ListView;
    private _skillNode: cc.Node;
    private _bigBreakSkillGp: cc.Node;
    private _skillIntroduce: GameLabel;
    private _leftSkill: MagicAwakeSkillItem;
    private _rightSkill: MagicAwakeSkillItem;
    private _leftSkillLevel: GameLabel;
    private _rightSkillLevel: GameLabel;
    private _skillNames: GameLabel;
    private _skillItem: SkillItemComponent;

    // private _spineBreakLabel: GameSpine;
    // private _spineStarFly: GameSpine;
    private _spriteToy: GameSprite;
    private _toyStarItem: HeroStarComponent;


    private _viewData: MagicAwakeSuccess1ViewData = undefined;

    public constructor() {
        super();
        this.skinName = 'magical/prefabs/magicAwakeSuccess2View'
    }

    protected init(root: cc.Node): void {
        super.init(root);
        this._bigBreakSkillGp = this.ResBase.getNode("bigBreakSkillGp");
        this._skillNode = this.ResBase.getNode("skillNode");
        this._listView = this.ResBase.getComponent("listView", ListView);
        this._listView.setItemComponent(MagicAwakeAttrItem);
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._skillIntroduce = this.ResBase.getComponent("skillIntroduce", GameLabel);
        this._leftSkill = this.ResBase.getComponent("leftSkill", MagicAwakeSkillItem);
        this._rightSkillLevel = this.ResBase.getComponent("rightSkillLevel", GameLabel);
        this._leftSkillLevel = this.ResBase.getComponent("leftSkillLevel", GameLabel);

        this._skillNames = this.ResBase.getComponent("skillNames", GameLabel);
        this._rightSkill = this.ResBase.getComponent("rightSkill", MagicAwakeSkillItem);
        this._spriteToy = this.ResBase.getComponent("spriteToy", GameSprite);
        this._toyStarItem = this.ResBase.getComponent("toyStarItem", HeroStarComponent);

        // this._spineBreakLabel = this.ResBase.getComponent("spineBreakLabel", GameSpine);
        // this._spineStarFly = this.ResBase.getComponent("spineStarFly", GameSpine);
    }

    public updateView(args: MagicAwakeSuccess1ViewData): void {
        this._viewData = args;
        let config = MagicalLO.get(this._viewData.magical.code);
        this._spriteToy.source = ResPathUtils.getShuzhiPath(config.icon2);
        this._updateViewByType();

        let data: IEntityData = {
            type: EEntityType_Common_Enum.EEntityTypeMagical,
            code: args.magical.code,
            uuid: args.magical.uuid
        }
        let loader = EntityDataLoader.Ins.getDataLoader(data);
        // 显示中间星级
        this._toyStarItem.node.active = true;
        let renderLoader = loader.getItemRenderData(BaseItemType.Normal);
        let starInfo = renderLoader.starInfo;
        this._toyStarItem.setData(starInfo.starLevel, starInfo.customStarImg, starInfo.customStarEffect);

        // // 更新特效
        // this._spineBreakLabel.source = `toyTransform/ui/breakView/spine/ui_tupochenggong_1_01/ui_tupochenggong_1_01`;
        // this._spineBreakLabel.setLoadCompletedHandle(() => {
        //     let bone = this._spineBreakLabel.findBone(`biaoti2`);
        //     if (bone) {
        //         bone.active = false;
        //         bone.scaleX = 0;
        //     }
        // });
        // this._spineBreakLabel.play(`ui_tupochenggong_1_01`, false, true);
        // this._spineStarFly.source = `toyTransform/ui/breakView/spine/ui_tupochenggong_1_02/ui_tupochenggong_1_02`;
        // this._spineStarFly.play(`ui_tupochenggong_1_02`, true, true);
    }

    private _updateViewByType() {
        let type = MagicalModule.Ins.getMagicAwakeType(this._viewData.magical.extremeLevel - 1, this._viewData.magical.code);

        if (type == magicAwakeType.attrUp) {
            this._listView.node.active = true;
            this._skillNode.active = false;
            this._bigBreakSkillGp.active = false;
            this._updateAttrUp();
        }
        else if (type == magicAwakeType.skillUp) {
            this._listView.node.active = false;
            this._skillNode.active = false;
            this._bigBreakSkillGp.active = true;
            this._updateSkillUp();
        }
        else if (type == magicAwakeType.skillChoose) {
            this._listView.node.active = false;
            this._skillNode.active = true;
            this._bigBreakSkillGp.active = false;
            this._updateGetSkill();
        }
        else if (type == magicAwakeType.skillUPAndAttUp) {
            this._listView.node.active = true;
            this._skillNode.active = false;
            this._bigBreakSkillGp.active = true;
            this._updateSkillUp();
            this._updateAttrUp();

        }

    }

    private _updateGetSkill() {
        let code = this._viewData.magical.extremeSkill;
        let skill = SkillBaseLO.get(code);
        this._skillIntroduce.string = skill.desc;
        this._skillNames.string = skill.name;
        this._skillItem.data = { code: code };
    }

    private _updateSkillUp() {
        let level = this._viewData.magical.extremeLevel;
        let curSkill = this._viewData.magical.extremeSkill;

        let curInfo = MagicalModule.Ins.getMagicAwakeInfo(this._viewData.magical.code, level);
        let preInfo = MagicalModule.Ins.getMagicAwakeInfo(this._viewData.magical.code, level - 1);
        let curSkills: number[] = JSON.parse(curInfo.exSkill);
        let index = 0;

        for (let i = 0; i < curSkills.length; i++) {
            if (curSkills[i] == curSkill) {
                index = i;
                break;
            }
        }
        let preSkills: number[] = JSON.parse(preInfo.exSkill);
        let preCode = preSkills[index];

        let preLevel = SkillBaseLO.get(preCode).level;
        let curLevel = SkillBaseLO.get(curSkill).level;


        this._leftSkillLevel.string = `Lv.${preLevel}`;
        this._rightSkillLevel.string = `Lv.${curLevel}`;


        this._leftSkill.data = { skillCode: preCode, needClick: true };
        this._rightSkill.data = { skillCode: curSkill, needClick: true };

    }

    private _updateAttrUp() {
        this._listView.dataProvider = MagicalModule.Ins.getMagicaAwakeAttrUpInfo(this._viewData.magical.extremeLevel, this._viewData.magical.code);
    }
}