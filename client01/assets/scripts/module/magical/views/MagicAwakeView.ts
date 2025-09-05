import { ListView } from "../../../component/ui/list/ListView";
import { MagicalLO } from "../../../config/MagicalLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { MagicalModule } from "../MagicalModule";
import { MagicAwakeAttrItem, MagicAwakeAttrItemData } from "../items/MagicAwakeAttrItem";
import { MagicAwakeSkillItem } from "../items/MagicAwakeSkillItem";
import { MagicalBigItem } from "../items/MagicalBigItem";
import { MagicalModuleEventType } from "../types/MagicalModuleEventType";
import { MagicAwakeSkillSelectView, MagicAwakeSkillSelectViewData } from "./MagicAwakeSkillSelectView";
import { MagicalAwakeChooseType, MagicalAwakeSelectView, MagicalAwakeSelectViewData } from "./MagicalAwakeSelectView";

@RefClass
export class MagicAwakeView extends BasePanel {

    private _skillSelectBtn: GameButton;
    private _magicAwakeSkillItem: MagicAwakeSkillItem;

    private _chooseMagicBtn: CommonButtonComponent;
    private _skillDesc: GameLabel;
    private _btn_preview: ColorCostBtnComponent;
    private _attrList: ListView;
    private _btn_add_Left: CommonButtonComponent;

    private _closeBtn: GameButton;
    private _skillName: GameLabel;
    private _magicalBigItemLeft: MagicalBigItem;
    private _leftmagicName: GameLabel;
    private _magicalBigItemRight: MagicalBigItem;
    private _rightMagicName: GameLabel;
    private _ButtonHelp: GameButton;
    private _upSpine: GameSpine;

    private _emptyView: cc.Node;


    private _curMagic: Magical_GameDef_S2C = undefined;
    private _curSkill: number = undefined;


    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicalAwakeView";
    }
    protected init(root: cc.Node): void {
        super.init(root);
        this._rightMagicName = this.ResBase.getComponent("rightMagicName", GameLabel);
        this._magicalBigItemRight = this.ResBase.getComponent("magicalBigItemRight", MagicalBigItem);
        this._leftmagicName = this.ResBase.getComponent("leftmagicName", GameLabel);
        this._skillSelectBtn = this.ResBase.getComponent("skillSelectBtn", GameButton);

        this._chooseMagicBtn = this.ResBase.getComponent("chooseMagicBtn", CommonButtonComponent);
        this._skillDesc = this.ResBase.getComponent("skillDesc", GameLabel);
        this._btn_preview = this.ResBase.getComponent("btn_preview", ColorCostBtnComponent)
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(MagicAwakeAttrItem);
        this._btn_add_Left = this.ResBase.getComponent("btn_add_Left", CommonButtonComponent);
        this._magicAwakeSkillItem = this.ResBase.getComponent("magicAwakeSkillItem", MagicAwakeSkillItem);

        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._skillName = this.ResBase.getComponent("skillName", GameLabel);
        this._magicalBigItemLeft = this.ResBase.getComponent("magicalBigItemLeft", MagicalBigItem);
        this._ButtonHelp = this.ResBase.getComponent("ButtonHelp", GameButton);
        this._upSpine = this.ResBase.getComponent("upSpine", GameSpine);
        this._emptyView = this.ResBase.getNode("emptyView");

    }
    private _openHelpView() {

        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.MagicalExtreme

        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, vo)
    }

    protected addEvents(): void {
        this._skillSelectBtn.addListener(BtnEventType.OnTouchEnd, this._openSkillSelectView, this);
        this._chooseMagicBtn.addListener(BtnEventType.OnTouchEnd, this._openMagicSelectView, this);
        this._btn_add_Left.addListener(BtnEventType.OnTouchEnd, this._openMagicSelectView, this);
        this._closeBtn.addListener(BtnEventType.OnTouchEnd, this.close, this);
        this._btn_preview.addListener(BtnEventType.OnTouchEnd, this._proxyFun, this);
        this._ButtonHelp.addListener(BtnEventType.OnTouchEnd, this._openHelpView, this);


        MagicalModule.Ins.addListener(MagicalModuleEventType.magicalAwakeLevel, this.close, this);



    }
    protected removeEvents(): void {
        this._clear();
        this._skillSelectBtn.removeListener(BtnEventType.OnTouchEnd, this._openSkillSelectView, this);
        this._chooseMagicBtn.removeListener(BtnEventType.OnTouchEnd, this._openMagicSelectView, this);
        this._btn_add_Left.removeListener(BtnEventType.OnTouchEnd, this._openMagicSelectView, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchEnd, this.close, this);
        this._btn_preview.removeListener(BtnEventType.OnTouchEnd, this._proxyFun, this);
        this._ButtonHelp.removeListener(BtnEventType.OnTouchEnd, this._openHelpView, this);

        MagicalModule.Ins.removeListener(MagicalModuleEventType.magicalAwakeLevel, this.close, this);

    }

    private _proxyFun() {


        let loader = EntityDataLoader.Ins.getDataLoader(this._btn_preview.cost);
        if (loader.hasNum < this._btn_preview.cost.num) {
            PopMgr.Ins.show('道具不足')
            return;
        }
        this._upSpine.node.active = true;
        this._upSpine.setCompleteListener(() => {
            this._upSpine.node.active = false;
            this._upSpine.setCompleteListener(null);
            MagicalProxy.Ins.UpExtremeMagicalRequest({ uuid: this._curMagic.uuid, uuidInfo: undefined, skillId: this._curSkill });
        })

        this._upSpine.play('ui_sqjx_bg', false, true);


    }

    private _clear() {
        this._curMagic = undefined;
        this._curSkill = undefined;
        this._upSpine.node.active = false;
        this._upSpine.setCompleteListener(null);
    }

    public updateView(args: any): void {
        this._clear();
        this._myUpdate();
    }

    private _openMagicSelectView() {
        let data: MagicalAwakeSelectViewData = {
            click: (info: Magical_GameDef_S2C) => {
                this._curMagic = info;
                this._curSkill = undefined;
                this._myUpdate();
            },
            chooseType: MagicalAwakeChooseType.magicAwake
        }
        UIMgr.Ins.open(MagicalAwakeSelectView, UILayerType.View, data);
    }

    //打开技能选择
    private _openSkillSelectView() {
        let data: MagicAwakeSkillSelectViewData = {
            magicInfo: this._curMagic,
            click: (code: number) => {
                this._curSkill = code;
                this._updateSkill();
            },
            level: 1,
            chooseSkill: this._curSkill
        }
        UIMgr.Ins.open(MagicAwakeSkillSelectView, UILayerType.View, data);
    }


    private _myUpdate() {
        this._updateAttrList();
        this._updateSkill();
        this._updateCostBtn();
        this._updateSelectBtn();
    }

    private _updateSelectBtn() {
        if (this._curMagic) {
            this._chooseMagicBtn.node.active = true;
            this._btn_add_Left.node.active = false;
            this._magicalBigItemLeft.node.parent.active = true;
            this._magicalBigItemRight.node.parent.active = true;
            let config = MagicalLO.get(this._curMagic.code);
            this._leftmagicName.string = config.name;
            this._rightMagicName.string = config.name2;

            this._magicalBigItemLeft.data = {
                magicalInfo: this._curMagic,
                forbidClick: true
            }
            let rightMagical = this._curMagic;
            rightMagical.extremeLevel = 1;
            this._magicalBigItemRight.data = {
                magicalInfo: rightMagical,
                forbidClick: true
            };
            this._curMagic.extremeLevel = 0;
            this._emptyView.active = false;
        }
        else {
            this._chooseMagicBtn.node.active = false;
            this._btn_add_Left.node.active = true;

            this._magicalBigItemLeft.node.parent.active = false;
            this._magicalBigItemRight.node.parent.active = false;
            this._emptyView.active = true;
        }

    }

    private _updateAttrList() {
        let attrList: MagicAwakeAttrItemData[] = [];
        if (this._curMagic) {
            let info = MagicalModule.Ins.getMagicAwakeInfo(this._curMagic.code, 1);
            let attr: number[][] = JSON.parse(info.attr);
            attr.forEach((value) => {
                let type = value[0];
                let num = value[1];
                if (!num) return;
                let data: MagicAwakeAttrItemData = {
                    type: type,
                    leftNum: 0,
                    rightNum: num
                }
                attrList.push(data);
            })
        }
        this._attrList.dataProvider = attrList;

    }

    private _updateSkill() {
        let skill2: number[] = [];
        if (this._curMagic) {
            let info = MagicalModule.Ins.getMagicAwakeInfo(this._curMagic.code, 1);
            skill2 = JSON.parse(info.exSkill);
        }
        if (skill2 && skill2.length > 0) {
            this._skillSelectBtn.node.parent.active = true;
            if (!this._curSkill) {
                this._curSkill = skill2[0];
            }


            this._magicAwakeSkillItem.data = { skillCode: this._curSkill };

            let info = SkillBaseLO.get(this._curSkill);
            this._skillDesc.string = info.desc;
            this._skillName.string = info.name;

        }
        else {
            this._skillSelectBtn.node.parent.active = false;
        }
    }

    private _updateCostBtn() {
        if (this._curMagic) {
            this._btn_preview.node.active = true;
            let info = MagicalModule.Ins.getMagicAwakeInfo(this._curMagic.code, 1);
            let cost = JSON.parse(info.costs);
            this._btn_preview.cost = {
                type: cost[0][0],
                code: cost[0][1],
                num: cost[0][2],
            }
            this._btn_preview.string = '觉醒';
        }
        else {
            this._btn_preview.node.active = false;
        }
    }




}