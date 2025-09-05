import { ListView } from "../../../component/ui/list/ListView";
import { MagicalExtremeLO } from "../../../config/MagicalExtremeLO";
import { MagicalLO } from "../../../config/MagicalLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { Magical_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { MagicalModule } from "../MagicalModule";
import { MagicAwakeAttrItem, MagicAwakeAttrItemData } from "../items/MagicAwakeAttrItem";
import { MagicAwakeItem } from "../items/MagicAwakeItem";
import { MagicAwakeSkillItem, MagicAwakeSkillItemData } from "../items/MagicAwakeSkillItem";
import { MagicalBigItem } from "../items/MagicalBigItem";
import { MagicalModuleEventType, magicAwakeType } from "../types/MagicalModuleEventType";
import { MagicalAwakeChooseType, MagicalAwakeSelectView, MagicalAwakeSelectViewData } from "../views/MagicalAwakeSelectView";



@RefClass
export class MagicalAwakeSubView extends BaseView {
    private _rightMaxStarImg: cc.Node;
    private _skillUpNode: cc.Node;
    private _attrUpNode: ListView;


    private _leftSkill: MagicAwakeSkillItem;
    private _rightSkill: MagicAwakeSkillItem;

    private _upStarBtn: CommonButtonComponent;
    private _notMaxStarGroup: cc.Node;

    private _addMagicalIcon: GameSprite;
    private _attrGroup: cc.Node;
    private _costImg2: GameSprite;
    private _costNum2: GameLabel;
    private _randomAttrList: ListView;
    private _leftSkillLevel: GameLabel;
    private _rightSkillLevel: GameLabel;
    private _blockNode: cc.Node;

    private _magicalBigItem: MagicalBigItem;
    private _maxAttr: ListView;
    private _magicAwakeSkillItem: MagicAwakeSkillItem;
    private _skillDesc22: GameLabel;
    private _skillName22: GameLabel;
    private _selectMaigcalItem: GameButton;
    private _skillListShow: ListView;


    private _curMagical: Magical_GameDef_S2C = undefined;
    private _curChooseSkill: number = undefined;
    private _costMagicl: Magical_GameDef_S2C = undefined;

    /**0-5 */
    private _chooseIndex: number = -1;
    public constructor() {
        super();
        this.skinName = "magical/prefabs/subViews/magicalAwakeSubView";
    }
    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root);

        this._rightMaxStarImg = this.ResBase.getNode("rightMaxStarImg");
        this._skillUpNode = this.ResBase.getNode("skillUpNode");
        this._attrUpNode = this.ResBase.getComponent("attrUpNode", ListView);
        this._attrUpNode.setItemComponent(MagicAwakeAttrItem);

        this._rightSkill = this.ResBase.getComponent("rightSkill", MagicAwakeSkillItem);
        this._leftSkill = this.ResBase.getComponent("leftSkill", MagicAwakeSkillItem);
        this._upStarBtn = this.ResBase.getComponent("upStarBtn", CommonButtonComponent);
        this._notMaxStarGroup = this.ResBase.getNode("notMaxStarGroup");

        this._addMagicalIcon = this.ResBase.getComponent("addMagicalIcon", GameSprite);
        this._attrGroup = this.ResBase.getNode("attrGroup");
        this._costImg2 = this.ResBase.getComponent("costImg2", GameSprite);
        this._costNum2 = this.ResBase.getComponent("costNum2", GameLabel);
        this._blockNode = this.ResBase.getNode("blockNode");
        this._randomAttrList = this.ResBase.getComponent("randomAttrList", ListView);
        this._randomAttrList.setItemComponent(MagicAwakeAttrItem);
        this._rightSkillLevel = this.ResBase.getComponent("rightSkillLevel", GameLabel);
        this._leftSkillLevel = this.ResBase.getComponent("leftSkillLevel", GameLabel);

        this._magicalBigItem = this.ResBase.getComponent("magicalBigItem", MagicalBigItem);
        this._maxAttr = this.ResBase.getComponent("maxAttr", ListView);
        this._maxAttr.setItemComponent(MagicAwakeAttrItem)
        this._magicAwakeSkillItem = this.ResBase.getComponent("magicAwakeSkillItem", MagicAwakeSkillItem);
        this._skillDesc22 = this.ResBase.getComponent("skillDesc22", GameLabel);
        this._skillName22 = this.ResBase.getComponent("skillName22", GameLabel);
        this._selectMaigcalItem = this.ResBase.getComponent("selectMaigcalItem", GameButton);
        this._skillListShow = this.ResBase.getComponent("skillListShow", ListView);
        this._skillListShow.setItemComponent(MagicAwakeSkillItem)

    }

    protected addEvents(): void {

        this._upStarBtn.addListener(BtnEventType.OnTouchEnd, this._upProxy, this);
        this._selectMaigcalItem.addListener(BtnEventType.OnTouchEnd, this._openCostSelectView, this);
        this._blockNode.on(cc.Node.EventType.TOUCH_END, this._hideBlockNode, this);
        MagicalModule.Ins.addListener(MagicalModuleEventType.magicalAwakeLevel, this._proxyUpdate, this);
        MagicalModule.Ins.addListener(MagicalModuleEventType.magicalAwakeSkill, this._myUpdate, this);



    }

    protected removeEvents(): void {

        this._upStarBtn.removeListener(BtnEventType.OnTouchEnd, this._upProxy, this);
        this._selectMaigcalItem.removeListener(BtnEventType.OnTouchEnd, this._openCostSelectView, this);
        this._blockNode.off(cc.Node.EventType.TOUCH_END, this._hideBlockNode, this);
        MagicalModule.Ins.removeListener(MagicalModuleEventType.magicalAwakeLevel, this._proxyUpdate, this);
        MagicalModule.Ins.removeListener(MagicalModuleEventType.magicalAwakeSkill, this._myUpdate, this);



    }



    private _hideBlockNode() {
        this._blockNode.active = false;
        this._randomAttrList.node.parent.active = false;
    }

    private _clear() {
        this._curMagical = undefined;
        this._curChooseSkill = undefined;
        this._costMagicl = undefined;
        this._hideBlockNode();
        this._chooseIndex = -1;
    }

    public updateView(args: Magical_GameDef_S2C): void {
        this._clear();
        this._curMagical = args;

        this._myUpdate();
    }

    private _proxyUpdate() {
        this._curChooseSkill = undefined;
        this._costMagicl = undefined;
        this._myUpdate();
    }

    private _myUpdate() {
        this._curMagical = MagicalModule.Ins.getMagical(this._curMagical.uuid);
        this._updateUpPartByType();
        this._updateCostNode();
        this._updateLevelNode();
    }

    private _updateLevelNode() {
        this._attrGroup.children.forEach((value, index) => {
            let comp = value.getComponent(MagicAwakeItem);
            let level = index + 1;
            let info = MagicalModule.Ins.getMagicAwakeInfo(this._curMagical.code, level);
            comp.data = {
                curLevel: this._curMagical.extremeLevel,
                config: info,
                click: this._levelNodeClick.bind(this),
                isChoose: false
            }
        })

        this._magicalBigItem.data = {
            forbidClick: true,
            magicalInfo: this._curMagical
        }


    }

    //展示技能或者等级    
    private _levelNodeClick(info: MagicalExtremeLO) {

        this._blockNode.active = true;
        this._randomAttrList.node.parent.active = true;

        this._randomAttrList.dataProvider = MagicalModule.Ins.getMagicaAwakeAttrUpInfo(info.id, this._curMagical.code, true);
        let preData = MagicalModule.Ins.getMagicAwakeInfo(this._curMagical.code, info.id - 1);
        let skillList: MagicAwakeSkillItemData[] = [];
        let curSkill: number[] = JSON.parse(info.exSkill);
        let endUseSkillCodes: number[] = [];
        if (curSkill && curSkill.length > 0) {
            endUseSkillCodes = curSkill;
            if (preData) {
                let preSkills: number[] = JSON.parse(preData.exSkill);
                if (preSkills && preSkills.length > 0) {
                    if (preSkills[0] == curSkill[0]) {
                        endUseSkillCodes = [];
                    }
                }
            }
        }
        endUseSkillCodes.forEach((value) => {
            let data: MagicAwakeSkillItemData = {
                needClick: true,
                skillCode: value
            }
            skillList.push(data);
        })
        this._skillListShow.dataProvider = skillList;
        this._skillListShow.node.active = skillList.length > 0;

        //更新
        let pre = this._attrGroup.children[this._chooseIndex];
        if (pre) {
            let comp = pre.getComponent(MagicAwakeItem);
            let data = comp.data;
            data.isChoose = false;
            comp.data = data;
        }
        this._chooseIndex = info.id - 1;
        let cur = this._attrGroup.children[this._chooseIndex];
        if (cur) {
            let comp = cur.getComponent(MagicAwakeItem);
            let data = comp.data;
            data.isChoose = true;
            comp.data = data;
        }
    }

    private _openCostSelectView() {
        let data: MagicalAwakeSelectViewData = {
            click: (info: Magical_GameDef_S2C) => {
                this._costMagicl = info;
                this._updateCostNode();
            },
            chooseType: MagicalAwakeChooseType.magicCostSelect,
            curMagica: this._curMagical
        }
        UIMgr.Ins.open(MagicalAwakeSelectView, UILayerType.View, data);
    }

    private _upProxy() {
        //判断消耗
        if (!this._costMagicl) {
            PopMgr.Ins.show('请选择消耗的武器');
            return;
        }
        let type = this._getUpType();

        if (type == magicAwakeType.skillUp || type == magicAwakeType.skillUPAndAttUp) {
            let skills = this._getSKillUpCode();
            this._curChooseSkill = skills[1];
        }


        let costList = new List<UuidCostInfo_GameDef_S2C>();
        costList.push({
            num: 1,
            uuid: this._costMagicl.uuid
        });
        MagicalProxy.Ins.UpExtremeMagicalRequest({ uuid: this._curMagical.uuid, skillId: this._curChooseSkill, uuidInfo: costList });
    }


    private _getUpType(levelUse?: number): magicAwakeType {
        let level = this._curMagical.extremeLevel;
        if (levelUse != undefined) {
            level = levelUse;
        }
        return MagicalModule.Ins.getMagicAwakeType(level, this._curMagical.code);
    }

    private _updateUpPartByType() {
        let type = this._getUpType();
        if (type == magicAwakeType.max) {
            this._rightMaxStarImg.active = true;
            this._attrUpNode.node.active = false;
            this._skillUpNode.active = false;

            this._notMaxStarGroup.active = false;
            this._updateMax();
        }
        else if (type == magicAwakeType.attrUp) {
            this._rightMaxStarImg.active = false;
            this._attrUpNode.node.active = true;
            this._skillUpNode.active = false;

            this._notMaxStarGroup.active = true;

            this._updateAttrList();
        }

        else if (type == magicAwakeType.skillUp) {
            this._rightMaxStarImg.active = false;
            this._attrUpNode.node.active = false;
            this._skillUpNode.active = true;

            this._notMaxStarGroup.active = true;

            this._udpateSKillUpNode();
        }
        else if (type == magicAwakeType.skillUPAndAttUp) {
            this._rightMaxStarImg.active = false;
            this._attrUpNode.node.active = true;
            this._skillUpNode.active = false;

            this._notMaxStarGroup.active = true;
            this._updateSkillUpAndAttrUp();
        }
    }

    private _updateSkillUpAndAttrUp() {
        let level = this._curMagical.extremeLevel;
        let att1 = MagicalModule.Ins.getMagicaAwakeAttrUpInfo(level + 1, this._curMagical.code);
        let skillcodeS = this._getSKillUpCode();
        let curCode = skillcodeS[0];
        let nextCode = skillcodeS[1];
        let preSkillConfig = SkillBaseLO.get(curCode);
        let nextSkillConfig = SkillBaseLO.get(nextCode);
        att1.push({
            forceName: '觉醒技能',
            forceLeftDes: `Lv.${preSkillConfig.level}`,
            forceRightDes: `Lv.${nextSkillConfig.level}`,
        })

        this._attrUpNode.dataProvider = att1;
    }

    private _updateMax() {
        let info = MagicalModule.Ins.getMagicAwakeInfo(this._curMagical.code, this._curMagical.extremeLevel);
        let attrs: number[][] = JSON.parse(info.attr);
        let list: MagicAwakeAttrItemData[] = [];
        attrs.forEach((value) => {
            let type = value[0];
            let num = value[1];
            if (num) {
                list.push({
                    type: type,
                    rightNum: num
                })
            }
        })

        this._maxAttr.dataProvider = list;
        this._updateCurWearSkill();
    }

    private _updateCurWearSkill() {
        this._curMagical = MagicalModule.Ins.getMagical(this._curMagical.uuid);
        this._magicAwakeSkillItem.data = {
            skillCode: this._curMagical.extremeSkill,
        }
        let skillConfig = SkillBaseLO.get(this._curMagical.extremeSkill);

        this._skillDesc22.string = skillConfig.desc;

        this._skillName22.string = skillConfig.name;

    }

    private _updateAttrList() {
        let level = this._curMagical.extremeLevel;
        this._attrUpNode.dataProvider = MagicalModule.Ins.getMagicaAwakeAttrUpInfo(level + 1, this._curMagical.code);
    }



    private _getSKillUpCode(): number[] {
        let level = this._curMagical.extremeLevel;
        let curSkill = this._curMagical.extremeSkill;
        let preInfo = MagicalModule.Ins.getMagicAwakeInfo(this._curMagical.code, level);
        let nextInfo = MagicalModule.Ins.getMagicAwakeInfo(this._curMagical.code, level + 1);
        let preSkills: number[] = JSON.parse(preInfo.exSkill);
        let index = 0;
        for (let i = 0; i < preSkills.length; i++) {
            if (preSkills[i] == curSkill) {
                index = i;
                break;
            }
        }
        let nextkills: number[] = JSON.parse(nextInfo.exSkill);
        let nextCode = nextkills[index];

        return [curSkill, nextCode];
    }

    private _udpateSKillUpNode() {
        let skills = this._getSKillUpCode();
        let curSkill = skills[0];
        let nextCode = skills[1];


        let preSkillConfig = SkillBaseLO.get(curSkill);
        let nextSkillConfig = SkillBaseLO.get(nextCode);



        this._leftSkillLevel.string = `${preSkillConfig.name}Lv.${preSkillConfig.level}`;
        this._rightSkillLevel.string = `${nextSkillConfig.name}Lv.${nextSkillConfig.level}`;


        this._leftSkill.data = { skillCode: curSkill, needClick: true };
        this._rightSkill.data = { skillCode: nextCode, needClick: true };
    }


    private _updateCostNode() {
        let type = this._getUpType();
        if (type == magicAwakeType.max) {
            return;
        }

        if (this._costMagicl) {
            this._addMagicalIcon.node.active = true;
            let config = MagicalLO.get(this._costMagicl.code);
            this._addMagicalIcon.source = ResPathUtils.getShuzhiPath(config.icon);
        }
        else {
            this._addMagicalIcon.node.active = false;
        }
        let info = MagicalModule.Ins.getMagicAwakeInfo(this._curMagical.code, this._curMagical.extremeLevel + 1);
        let cost = JSON.parse(info.costs);
        let data: IEntityData = {
            type: cost[0][0],
            code: cost[0][1],
            num: cost[0][2],
        }


        let itemLoader = EntityDataLoader.Ins.getDataLoader(data)
        this._costImg2.source = itemLoader.icon;
        this._costNum2.string = `${itemLoader.hasNum}/${data.num}`;
        if (itemLoader.hasNum >= data.num) {
            this._costNum2.node.color = new cc.Color().fromHEX("#00FF00");

        }
        else {
            this._costNum2.node.color = new cc.Color().fromHEX("#FF6062");

        }



    }


}