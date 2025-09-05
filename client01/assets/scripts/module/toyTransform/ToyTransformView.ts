import { ListView } from "../../component/ui/list/ListView";
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { HeroArtifactSectionLO } from "../../config/HeroArtifactSectionLO";
import { HeroArtifactUpgradeLO } from "../../config/HeroArtifactUpgradeLO";
import { MagicalArtifactUpgradeLO } from "../../config/MagicalArtifactUpgradeLO";
import { MagicalReformStarLO } from "../../config/MagicalReformStarLO";
import { MagicalSectionLO } from "../../config/MagicalSectionLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { ATTR_CONFIG, BaseItemType, BTN_COLOR } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BaseView } from "../../core/view/compoment/BaseView";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { UpGradeHeroArtifactR_HeroArtifact_S2C, UpSectionHeroArtifactR_HeroArtifact_S2C } from "../../proxy/proto/HeroArtifactProto";
import { UpGradeReformMagicalR_Magical_S2C, UpSectionReformMagicalR_Magical_S2C, UpstarReformMagicalR_Magical_S2C } from "../../proxy/proto/MagicalProto";
import { HeroArtifactProxy } from "../../proxy/proxy/HeroArtifactProxy";
import { MagicalProxy } from "../../proxy/proxy/MagicalProxy";
import { BagModule } from "../bag/BagModule";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { SkillItemComponent } from "../common/component/SkillItemComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { RewardList } from "../common/entites/base/RewardList";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { HeroArtifactDataLoader } from "../common/entites/loader/HeroArtifactDataLoader";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { MagicalDataLoader } from "../common/entites/loader/MagicalDataLoader";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../common/entites/view/ICommonRewardData";
import { ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { HeroStarComponent } from "../hero/HeroStarComponent";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { HeroArtifactEventType } from "../hero_artifact/types/HeroArtifactEventType";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalModuleEventType } from "../magical/types/MagicalModuleEventType";
import { MagicalUtil } from "../magical/utils/MagicalUtil";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { IToyTransformViewAttrItemData, ToyTransformViewAttrItem } from "./items/ToyTransformViewAttrItem";
import { MagicTranSelectView } from "./MagicTranSelectView";
import { IToyTransformBreakViewData, ToyTransformBreakView } from "./ToyTransformBreakView";
import { IToyTransformFinishViewData, ToyTransformFinishView } from "./ToyTransformFinishView";
import { ToyTransformResetView } from "./ToyTransformResetView";
import { IToyTransformSelectViewData, ToyTransformSelectView, ToyTransformSelectViewSubViewType } from "./ToyTransformSelectView";
import { ToyTransformUtil } from "./utils/ToyTransformUtil";

const sectionName: string[] = [
    `阶段[一]`,
    `阶段[二]`,
    `阶段[三]`,
    `阶段[四]`,
    `阶段[五]`,
    `祭炼完成`
]

const NUM: string[] = [
    "Ⅰ",
    "Ⅱ",
    "Ⅲ",
    "Ⅳ",
    "Ⅴ"
]

export interface IToyTransformViewData { }

enum ViewType {
    /**风物志 */
    Toy,
    /**武器 */
    Magical,
}

@RefClass
export class ToyTransformView extends BaseView {

    private _listViewTransform: ListView;
    private _listViewBreak: ListView;

    private _btnTransform: ColorCostBtnComponent;   // 升级（改造）按钮
    private _btnBreak: CommonButtonComponent;      // 升阶（突破）按钮
    private _btnSelect: GameButton;                 // 选择风物志按钮
    private _btnClose: GameButton;                 // 关闭界面的按钮
    private _btnAdd: GameButton;                 // 突破时添加消耗风物志的按钮
    private _btnHelp: GameButton;                 // 帮助按钮

    private _spriteAdd: GameSprite;
    private _spriteAddToy: GameSprite;
    private _spriteToy: GameSprite;
    private _spriteChooseAddToy: GameSprite;
    private _spriteSelect: GameSprite;
    private _spriteSelectAdd: GameSprite;

    private _spineArm: GameSpine;
    private _spineBgCan: GameSpine;
    private _spineBreak: GameSpine;
    private _spineTransformLabel: GameSpine;
    private _spineBreakLabel: GameSpine;

    private _numAddToy: cc.Label;
    private _lbShow: GameLabel;

    private _nodeTransform: cc.Node;
    private _nodeBreak: cc.Node;
    private _nodeClickStoper: cc.Node;

    private _progressBar: cc.ProgressBar[] = [];
    private _labelSection: GameLabel[] = [];
    private _spriteBg: GameSprite[] = [];

    private _toyStarItem: HeroStarComponent;
    private _costToyStarItem: HeroStarComponent;
    private _resourseBar: ResourceBarComponent;

    private _resetBtn: GameButton;

    private _magicalRed: cc.Node;

    private _nodeBigBreak: cc.Node;
    private _btnBigBreak: ColorCostBtnComponent;
    private _listViewBigBreak: ListView;
    private _bigBreakSkillGp: cc.Node;
    private _leftSkill: SkillItemComponent;
    private _leftSkillLevel: GameLabel;
    private _rightSkill: SkillItemComponent;
    private _rightSkillLevel: GameLabel;


    /* ---------- ---------- 一些自用变量 part ---------- ---------- */
    private _transform: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C;
    private _waitToCosts: string[] = [];

    private _configGrade: HeroArtifactUpgradeLO | MagicalArtifactUpgradeLO;
    private _configUpGrade: HeroArtifactUpgradeLO | MagicalArtifactUpgradeLO;
    private _configSection: HeroArtifactSectionLO | MagicalSectionLO;
    private _configUpSection: HeroArtifactSectionLO | MagicalSectionLO;
    private _configStar?: MagicalReformStarLO;
    private _configUpStar?: MagicalReformStarLO;

    private _effectTimer = undefined;

    private _curLevel = undefined;
    private _nextLevel = undefined;

    private _toySpritePos = undefined;

    private _data: IToyTransformViewData;
    public set data(data: IToyTransformViewData) {
        this._data = data;
    }
    public get data(): IToyTransformViewData {
        return this._data;
    }

    private _curType: ViewType;

    private _waitShowReward: RewardList;

    public constructor() {
        super();
        this.skinName = "toyTransform/prefabs/toyTransformView";
    }

    public init(root: cc.Node): void {
        super.init(root, false);

        this._listViewTransform = this.ResBase.getComponent("listViewTransform", ListView);
        this._listViewTransform.setItemComponent(ToyTransformViewAttrItem);

        this._listViewBreak = this.ResBase.getComponent("listViewBreak", ListView);
        this._listViewBreak.setItemComponent(ToyTransformViewAttrItem);

        this._btnTransform = this.ResBase.getComponent("btnTransform", ColorCostBtnComponent);
        this._btnBreak = this.ResBase.getComponent("btnBreak", CommonButtonComponent);
        this._btnSelect = this.ResBase.getComponent("btnSelect", GameButton);
        this._btnClose = this.ResBase.getComponent("btnClose", GameButton);
        this._btnAdd = this.ResBase.getComponent("btnAdd", GameButton);
        this._btnHelp = this.ResBase.getComponent("btnHelp", GameButton);

        this._spriteAdd = this.ResBase.getComponent("spriteAdd", GameSprite);
        this._spriteAddToy = this.ResBase.getComponent("spriteAddToy", GameSprite);
        this._spriteToy = this.ResBase.getComponent("spriteToy", GameSprite);
        this._spriteChooseAddToy = this.ResBase.getComponent("spriteChooseAddToy", GameSprite);
        this._spriteSelect = this.ResBase.getComponent("spriteSelect", GameSprite);
        this._spriteSelectAdd = this.ResBase.getComponent("spriteSelectAdd", GameSprite);


        this._spineArm = this.ResBase.getComponent("spineArm", GameSpine);
        this._spineBgCan = this.ResBase.getComponent("spineBgCan", GameSpine);
        this._spineBreak = this.ResBase.getComponent("spineBreak", GameSpine);
        this._spineTransformLabel = this.ResBase.getComponent("spineTransformLabel", GameSpine);
        this._spineBreakLabel = this.ResBase.getComponent("spineBreakLabel", GameSpine);

        this._numAddToy = this.ResBase.getComponent("numAddToy", cc.Label);
        this._lbShow = this.ResBase.getComponent("lbTitle", GameLabel);

        this._nodeTransform = this.ResBase.getNode("nodeTransform");
        this._nodeBreak = this.ResBase.getNode("nodeBreak");
        this._nodeClickStoper = this.ResBase.getNode("nodeClickStoper");
        this._resetBtn = this.ResBase.getComponent("resetBtn", GameButton);

        for (let i = 0; i < 5; i++) {
            this._progressBar.push(this.ResBase.getComponent(`progressBar${i + 1}`, cc.ProgressBar));
            this._labelSection.push(this.ResBase.getComponent(`lbSection${i + 1}`, GameLabel));
            this._spriteBg.push(this.ResBase.getComponent(`spriteBg${i + 1}`, GameSprite));
        }

        this._toyStarItem = this.ResBase.getComponent("toyStarItem", HeroStarComponent);
        this._costToyStarItem = this.ResBase.getComponent("costToyStarItem", HeroStarComponent);
        this._resourseBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);

        this._magicalRed = this.ResBase.getNode("magicalRed");

        this._nodeBigBreak = this.ResBase.getNode("nodeBigBreak");
        this._btnBigBreak = this.ResBase.getComponent("btnBigBreak", ColorCostBtnComponent);
        this._listViewBigBreak = this.ResBase.getComponent("listViewBigBreak", ListView);
        this._listViewBigBreak.setItemComponent(ToyTransformViewAttrItem);
        this._bigBreakSkillGp = this.ResBase.getNode("bigBreakSkillGp");
        this._leftSkill = this.ResBase.getComponent("leftSkill", SkillItemComponent);
        this._leftSkillLevel = this.ResBase.getComponent("leftSkillLevel", GameLabel);
        this._rightSkill = this.ResBase.getComponent("rightSkill", SkillItemComponent);
        this._rightSkillLevel = this.ResBase.getComponent("rightSkillLevel", GameLabel);
    }

    public initRunData(): void {
        super.initRunData();
        this._resourseBar.node.active = false;

        this._toySpritePos = this._spriteToy.node.position;
        let pos = this._toySpritePos;
        let posTarget = cc.v3(pos.x, pos.y + 20);
        cc.tween(this._spriteToy.node)
            .to(1, { position: posTarget })
            .to(1, { position: pos })
            .union()
            .repeatForever()
            .start();

        for (let i = 0; i < this._labelSection.length; i++) {
            this._labelSection[i].string = i18n(sectionName[i]);
        }
    }

    protected addEvents(): void {
        super.addEvents();

        this._btnTransform.addListener(BtnEventType.OnTouchTap, this._onClickTransformBtn, this);
        this._btnBreak.addListener(BtnEventType.OnTouchTap, this._onClickBreakBtn, this);
        this._btnSelect.addListener(BtnEventType.OnTouchTap, this._onClickSelectBtn, this);
        this._btnClose.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._btnAdd.addListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this._btnHelp.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this)
        this._resetBtn.addListener(BtnEventType.OnTouchEnd, this._openResetView, this)
        this._btnBigBreak.addListener(BtnEventType.OnTouchEnd, this._onClickBigBreakBtn, this)

        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyUpGrade, this._onUpGrade, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyUpSection, this._onUpSection, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyResetSuccsee, this.updateView, this);

        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalTransformUpLevel, this._onUpGrade, this);
        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalTransformUpSection, this._onUpSection, this);
        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalTransformUpBigSection, this._onUpBigSection, this);
        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalTransformReset, this.updateView, this);

        NoticeMgr.Ins.addNoticeListener(NoticeType.MagicalTransformMainViewArrow, this._magicalRed, { scale: 0.6 });

        // let costs = MagicalUtil.getTransformCost().concat(MagicalUtil.getTransformUpStarCost());
        // costs.forEach((cost) => {
        //     if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
        //         BagModule.Ins.addItemListen(cost[1], this._onCostItemUpdate, this);
        //     }
        // })
    }

    protected removeEvents(): void {
        super.removeEvents();

        this._btnTransform.removeListener(BtnEventType.OnTouchTap, this._onClickTransformBtn, this);
        this._btnBreak.removeListener(BtnEventType.OnTouchTap, this._onClickBreakBtn, this);
        this._btnSelect.removeListener(BtnEventType.OnTouchTap, this._onClickSelectBtn, this);
        this._btnClose.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._btnAdd.removeListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this._btnHelp.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this)
        this._resetBtn.removeListener(BtnEventType.OnTouchEnd, this._openResetView, this)
        this._btnBigBreak.removeListener(BtnEventType.OnTouchEnd, this._onClickBigBreakBtn, this)

        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyUpGrade, this._onUpGrade, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyUpSection, this._onUpSection, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyResetSuccsee, this.updateView, this);

        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalTransformUpLevel, this._onUpGrade, this);
        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalTransformUpSection, this._onUpSection, this);
        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalTransformUpBigSection, this._onUpBigSection, this);
        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalTransformReset, this.updateView, this);

        NoticeMgr.Ins.removeNoticeListener(NoticeType.MagicalTransformMainViewArrow);

        this._myClear();

        // let costs = MagicalUtil.getTransformCost().concat(MagicalUtil.getTransformUpStarCost());;
        // costs.forEach((cost) => {
        //     if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
        //         BagModule.Ins.removeItemListen(cost[1], this._onCostItemUpdate, this);
        //     }
        // })

        this._showReward();
    }

    public updateView(arg?: IToyTransformViewData): void {
        super.updateView(arg);
        if (arg) this.data = arg;

        this._transform = HeroArtifactModule.Ins.getArtifact(HeroArtifactModule.Ins.curTransformToyUuid);
        if (!this._transform) {
            this._transform = MagicalModule.Ins.getMagical(MagicalModule.Ins.curTransformMagicalUuid);
            if (this._transform) {
                this._curType = ViewType.Magical;
            } else {
                this._curType = ViewType.Toy;
            }
        } else {
            this._curType = ViewType.Toy;
            if (MagicalModule.Ins.curTransformMagicalUuid) {
                this.logWarning('逻辑错误，同时存在两个待祭炼的uuid', HeroArtifactModule.Ins.curTransformToyUuid, MagicalModule.Ins.curTransformMagicalUuid);
                MagicalModule.Ins.curTransformMagicalUuid = '';
            }
        }

        // 如果没有选择的风物志就弹出选择界面
        if (!this._transform) {
            TimeMgr.Ins.callFew(() => {
                this._onClickSelectBtn();
            });
        }

        this._updateView();
    }

    // private _updateResourceBar(costs?: number[][]): void {
    //     return
    //     if (!costs) {
    //         costs = this._curType == ViewType.Toy ? ToyTransformUtil.getTransformCost() : MagicalUtil.getTransformCost();
    //     }
    //     let costDatas = [];
    //     costs.forEach((cost) => {
    //         costDatas.push([cost[0], cost[1], false]);
    //     })
    //     this._resourseBar.setData({ data: costDatas });
    // }

    private _updateToyTransform(info: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C): void {
        this._transform = info;
        let uuid = this._transform?.uuid ?? '';
        if (this._curType == ViewType.Toy) {
            HeroArtifactModule.Ins.curTransformToyUuid = uuid;
            MagicalModule.Ins.curTransformMagicalUuid = '';
        } else {
            HeroArtifactModule.Ins.curTransformToyUuid = '';
            MagicalModule.Ins.curTransformMagicalUuid = uuid;
        }
    }

    private _openResetView() {
        UIMgr.Ins.open(ToyTransformResetView, UILayerType.View)
    }

    private _updateView() {
        // 这时候应该不会拦截点击
        this._nodeClickStoper.active = false;

        this._configGrade = this._configUpGrade = undefined;
        this._configSection = this._configUpSection = undefined;

        // 初始化一些东西，读到风物志就会改
        this._lbShow.string = `请选择物品`;
        this._updateShowView();
        this._nodeBreak.active = false;
        this._nodeTransform.active = false;
        this._nodeBigBreak.active = false;

        // this._updateResourceBar();

        if (this._transform) {
            let level = 0;
            let section = 0;
            let star = 0;
            let showUpStarView = false;
            if (this._curType == ViewType.Toy) {
                let info = this._transform as HeroArtifact_GameDef_S2C;
                level = info.level ?? 0;
                section = info.sectionLevel ?? 0;
                this._configGrade = ToyTransformUtil._getUpGradeConfig(info, false);         // 读取当前等级配置
                this._configUpGrade = ToyTransformUtil._getUpGradeConfig(info, true);         // 读取升级到下一级的配置
                this._configSection = ToyTransformUtil._getUpSectionConfig(info, false);     // 读取当前阶段配置
                this._configUpSection = ToyTransformUtil._getUpSectionConfig(info, true);     // 读取升阶到下一段的配置
            } else {
                let info = this._transform as Magical_GameDef_S2C;
                level = info.reformLevel ?? 0;
                section = info.reformSection ?? 0;
                star = info.reformStar ?? 0;
                this._configGrade = MagicalUtil.getMagicalTransformLevelCfg(info.code, level);         // 读取当前等级配置
                this._configUpGrade = MagicalUtil.getMagicalTransformLevelCfg(info.code, level + 1);         // 读取升级到下一级的配置
                this._configSection = MagicalUtil.getMagicalTransformSectionCfg(info.code, section);     // 读取当前阶段配置
                this._configUpSection = MagicalUtil.getMagicalTransformSectionCfg(info.code, section + 1);     // 读取升阶到下一段的配置
                this._configStar = MagicalUtil.getMagicalTransformStarCfg(info.code, star);     // 读取当前星配置
                this._configUpStar = MagicalUtil.getMagicalTransformStarCfg(info.code, star + 1);     // 读取升阶到下一星的配置

                if (level > 0 && this._configSection.level == level && this._configUpStar?.section == section) {
                    showUpStarView = true;
                }
            }

            if (showUpStarView) {
                this._lbShow.string = i18n`阶段${NUM[star]}突破`;
                this._updateShowView();
                this._nodeBigBreak.active = true;
                this._updateBigBreakView();
                this._updateBigBreakAttr();

                // this._updateResourceBar(MagicalUtil.getTransformUpStarCost());
            }
            else if (this._configUpSection == undefined) {   // 已满破

                this._updateToyTransform(undefined);
                this._updateView();
                return;

                this._lbShow.string = i18n`祭炼完成`
                this._updateShowView();
            }
            else if (this._configUpSection.level == level) {   // 达到突破的等级
                this._lbShow.string = i18n`阶段突破`;
                this._updateShowView();
                this._nodeBreak.active = true;
                this._updateBreakView();
                this._updateBreakAttr();
            }
            else {
                this._lbShow.string = this._curType == ViewType.Toy ? i18n`风物志祭炼` : i18n`武器祭炼`;
                this._updateShowView();
                this._nodeTransform.active = true;
                this._updateTransformView();
                this._updateTransformAttr();
            }
        }
    }

    /** 更新一些表现 */
    private _updateShowView() {

        // 中间加号
        this._spriteSelect.node.active = false;

        this._spriteSelectAdd.node.active = true;
        this._spriteSelectAdd.node.opacity = 255;

        cc.Tween.stopAllByTarget(this._spriteAdd.node);
        let showAddAnim = this._curType == ViewType.Toy ? ToyTransformUtil.checkHaveToyCanTransform() : MagicalModule.Ins.checkHaveMagicalCanTransform();
        if (showAddAnim) {
            cc.tween(this._spriteSelectAdd.node)
                .to(1, { opacity: 0 })
                .to(1, { opacity: 255 })
                .union()
                .repeatForever()
                .start();
        }

        // 初始化一些东西
        this._toyStarItem.node.active = false;
        //this._spineBgCan.play(`jingzhi1`, false, true);
        this._spriteToy.source = ``;
        for (let i = 0; i < 5; i++) {
            this._progressBar[i].node.active = false;
            this._spriteBg[i].source = `toyTransform/ui/mainView/auto/gaizao_img_den`;
        }

        if (this._transform) {
            // 中间加号隐藏
            this._spriteSelect.node.active = true;
            this._spriteSelectAdd.node.active = false;

            // 中间显示图片
            let data: IEntityData = {
                type: this._curType == ViewType.Toy ? EEntityType_Common_Enum.EEntityTypeHeroArtifact : EEntityType_Common_Enum.EEntityTypeMagical,
                code: this._transform.code,
                uuid: this._transform.uuid
            }
            let loader = EntityDataLoader.Ins.getDataLoader(data) as MagicalDataLoader | HeroArtifactDataLoader;
            this._spriteToy.source = loader.icon2;
            this._spriteToy.scale = 1.3;

            // 显示进度条
            let curLevel = 0;
            let curSection = 0;
            if (this._curType == ViewType.Toy) {
                let info = this._transform as HeroArtifact_GameDef_S2C;
                curLevel = info.level ?? 0;
                curSection = info.sectionLevel ?? 0;
            } else {
                let info = this._transform as Magical_GameDef_S2C;
                curLevel = info.reformLevel ?? 0;
                curSection = (info.reformSection ?? 0) % 5;
            }

            if (this._configUpSection) {
                let lastLevel = this._configSection.level != 0 ? this._configSection.level : 1;
                let targetLevel = this._configUpSection.level;
                let totalLevel = targetLevel - lastLevel;
                let targetProgress = (curLevel - lastLevel) / totalLevel;

                let progressBar = this._progressBar[curSection];
                progressBar.node.active = true;

                cc.Tween.stopAllByTarget(progressBar);
                cc.tween(progressBar).to(0.2, { progress: targetProgress }).start();
            }

            // 显示罐子开启状态
            if (curSection < 5) {
                //this._spineBgCan.play(`jingzhi${curSection + 1}`, false, true);
                this._spriteBg[curSection].source = `toyTransform/ui/mainView/auto/gaizao_img_den1`
                //this._spineCan[curSection].play(`ui_chongwugaizao_liuguag_1`, true, false);
            }
            else {
                //this._spineBgCan.play(`jingzhi5`, false, true);
            }
            for (let i = 0; i < curSection; i++) {
                this._spriteBg[i].source = `toyTransform/ui/mainView/auto/gaizao_img_den2`
                //this._spineCan[i].play(`ui_chongwugaizao_liuguag_2`, true, false);
            }

            // 显示中间星级
            this._toyStarItem.node.active = true;
            let renderLoader = loader.getItemRenderData(BaseItemType.Normal);
            let starInfo = renderLoader.starInfo;
            this._toyStarItem.setData(starInfo.starLevel, starInfo.customStarImg, starInfo.customStarEffect);
        }
    }


    /* ---------- ---------- 属性界面更新 part begin ---------- ---------- */

    /** 更新升级（改造）风物志属性变更 */
    private _updateTransformAttr() {
        if (this._configGrade == undefined || this._configUpGrade == undefined) {
            this._listViewTransform.dataProvider = [];
            return console.log(i18n`风物志祭炼属性配置错误`);
        }

        let dataList: IToyTransformViewAttrItemData[] = [];

        let level = 0;
        if (this._curType == ViewType.Toy) {
            let info = this._transform as HeroArtifact_GameDef_S2C;
            level = info.level ?? 0;
        } else {
            let info = this._transform as Magical_GameDef_S2C;
            level = info.reformLevel ?? 0;
        }

        // 显示等级显示
        dataList.push({
            attrName: `等级`,
            curNum: `${level}`,
            nextNum: `${level + 1}`
        });

        let curConfigAttr = JSON.parse(this._configGrade.attr);
        let nextConfigAttr = JSON.parse(this._configUpGrade.attr);

        for (let i = 0; i < curConfigAttr.length; i++) {
            let value = curConfigAttr[i];

            let type = value[0];
            let name = i18n(ATTR_CONFIG[type]?.name) ?? `无配置`;
            let curNum = GeneralConfig.getAttrValueStr(type, value[1], 0);
            let nextNum = GeneralConfig.getAttrValueStr(type, nextConfigAttr[i][1], 0);

            if (value[1] != nextConfigAttr[i][1]) {
                let data: IToyTransformViewAttrItemData = {
                    attrName: name,
                    curNum: curNum,
                    nextNum: nextNum
                };
                dataList.push(data);
            }
        }

        this._listViewTransform.dataProvider = dataList;
    }

    /** 更新升阶（突破）风物志属性变更 */
    private _updateBreakAttr() {
        if (this._configSection == undefined || this._configUpSection == undefined) {
            this._listViewBreak.dataProvider = [];
            return console.log(i18n`风物志突破属性配置错误`);
        }

        let dataList: IToyTransformViewAttrItemData[] = [];

        let curConfigAttr = JSON.parse(this._configSection.attr);
        let nextConfigAttr = JSON.parse(this._configUpSection.attr);

        let nextCode = this._configUpSection.code;
        let nextSecLevel = this._configUpSection.id;
        let next2Cfg: HeroArtifactSectionLO | MagicalSectionLO;
        if (this._curType == ViewType.Toy) {
            next2Cfg = ToyTransformUtil.getToySecCfg(nextCode, nextSecLevel);
        } else {
            next2Cfg = MagicalUtil.getMagicalTransformSectionCfg(nextCode, nextSecLevel + 1);
        }

        if (next2Cfg) {
            let curLevel = this._configUpSection.level;
            let nextLevel = next2Cfg.level;

            this._curLevel = curLevel;
            this._nextLevel = nextLevel;

            let data: IToyTransformViewAttrItemData = {
                attrName: `等级上限`,
                curNum: curLevel.toString(),
                nextNum: nextLevel.toString(),
            };
            dataList.push(data);
        } else {
            this._curLevel = undefined;
            this._nextLevel = undefined;
        }

        for (let i = 0; i < curConfigAttr.length; i++) {
            let value = curConfigAttr[i];

            let type = value[0];
            let name = i18n(ATTR_CONFIG[type]?.name) ?? `无配置`;
            let curNum = GeneralConfig.getAttrValueStr(type, value[1], 0);
            let nextNum = GeneralConfig.getAttrValueStr(type, nextConfigAttr[i][1], 0);

            if (value[1] != nextConfigAttr[i][1]) {
                let data: IToyTransformViewAttrItemData = {
                    attrName: name,
                    curNum: curNum,
                    nextNum: nextNum
                };
                dataList.push(data);
            }
        }

        let skillCfgs = JSON.parse(this._configUpSection.exSkill);
        for (let i = 0; i < skillCfgs.length; i++) {
            let skillCode = skillCfgs[i];
            let data: IToyTransformViewAttrItemData = {
                skillCode: skillCode
            };
            dataList.push(data);
        }

        this._listViewBreak.dataProvider = dataList;
    }

    /** 更新升阶（大突破）风物志属性变更 */
    private _updateBigBreakAttr() {
        if (this._configStar == undefined || this._configUpStar == undefined) {
            this._listViewBigBreak.dataProvider = [];
            return console.log(`升星祭炼属性配置错误`);
        }

        let dataList: IToyTransformViewAttrItemData[] = [];

        dataList.push({
            attrName: i18n`武器全属性提升`,
            curNum: `${Math.floor(this._configStar.attr)}%`,
            nextNum: `${this._configUpStar.attr}%`
        });

        this._bigBreakSkillGp.active = false;
        let magicalInfo = this._transform as Magical_GameDef_S2C;
        for (let i = 0; i < magicalInfo.entry?.length; ++i) {
            let info = magicalInfo.entry.getValueByIndex(i);
            let rightSkillCode = MagicalUtil.getMagicalTransformSkillCfg(info.id, this._configUpStar.id);
            if (rightSkillCode) {
                this._bigBreakSkillGp.active = true;
                let leftSkillCode = MagicalUtil.getMagicalTransformSkillCfg(info.id, this._configStar.id);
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

        this._listViewBigBreak.dataProvider = dataList;

        this._curLevel = undefined;
        this._nextLevel = undefined;
    }


    /* ---------- ---------- 按钮界面更新 part begin ---------- ---------- */

    /** 更新升级（改造）相关的视图 */
    private _updateTransformView() {
        if (this._configUpGrade == undefined) return console.error(`无法读取升级配置`);
        let cost = JSON.parse(this._configUpGrade.costs);
        this._btnTransform.cost = { type: cost[0][0], code: cost[0][1], num: cost[0][2] };
        let enough = EntityDataLoader.Ins.checkEnough(cost);
        this._btnTransform.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;



        this._resourseBar.setData({
            data: [
                [cost[0][0], cost[0][1], false],
            ],
            gap: 35
        });
        this._resourseBar.node.active = true;

        return;
    }

    /** 更新升阶（突破）相关的视图 */
    private _updateBreakView() {
        let curSecLevel = 0;
        let costCfg: HeroArtifactSectionLO | MagicalSectionLO;
        if (this._curType == ViewType.Toy) {
            let info = this._transform as HeroArtifact_GameDef_S2C;
            curSecLevel = info.sectionLevel ?? 0;
            costCfg = ToyTransformUtil.getToySecCfg(info.code, curSecLevel);
        } else {
            let info = this._transform as Magical_GameDef_S2C;
            curSecLevel = info.reformSection ?? 0;
            costCfg = MagicalUtil.getMagicalTransformSectionCfg(info.code, curSecLevel + 1);
        }

        let costCondition = JSON.parse(costCfg.costs)[0];
        let needNum = costCondition[2];
        this._numAddToy.string = `${this._waitToCosts.length}/${needNum}`;
        this._numAddToy.node.color = new cc.Color().fromHEX(this._waitToCosts.length >= needNum ? "#00FF00" : "#FF6062");
        this._spriteChooseAddToy.node.active = false;

        if (this._waitToCosts.length <= 0) {
            this._spriteAdd.node.active = true;
            this._spriteAdd.node.opacity = 255;

            cc.Tween.stopAllByTarget(this._spriteAdd.node);

            let showAnim = false;
            if (this._curType == ViewType.Toy) {
                let info = this._transform as HeroArtifact_GameDef_S2C;
                showAnim = ToyTransformUtil.checkHaveBreakCostToy(info);
            } else {
                let info = this._transform as Magical_GameDef_S2C;
                showAnim = MagicalUtil.isMagicalCanUpTransformSection(info);
            }
            if (showAnim) {
                cc.tween(this._spriteAdd.node)
                    .to(1, { opacity: 0 })
                    .to(1, { opacity: 255 })
                    .union()
                    .repeatForever()
                    .start();
            }

            this._spriteAddToy.node.active = false;
        } else {
            this._spriteAddToy.node.active = true;
            this._spriteAdd.node.active = false;

            let loader: IEntityDataLoader;
            if (this._curType == ViewType.Toy) {
                let firstToy = HeroArtifactModule.Ins.getArtifact(this._waitToCosts[0].split('#')[0]);
                if (firstToy) {
                    loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHeroArtifact, firstToy.code);
                }
            } else {
                let firstMagical = MagicalModule.Ins.getMagical(this._waitToCosts[0].split('#')[0]);
                if (firstMagical) {
                    loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeMagical, firstMagical.code);
                }
            }
            this._spriteAddToy.source = loader?.icon ?? '';

            let star = costCondition[1];
            this._costToyStarItem.setData(star);

            this._spriteChooseAddToy.node.active = true;
        }
        return;
    }

    /** 更新升阶（大突破）相关的视图 */
    private _updateBigBreakView() {
        if (this._configUpStar == undefined) return console.error(`无法读取升星配置`);
        let cost = JSON.parse(this._configUpStar.costs);
        this._btnBigBreak.cost = { type: cost[0][0], code: cost[0][1], num: cost[0][2] };
        let enough = EntityDataLoader.Ins.checkEnough(cost);
        this._btnBigBreak.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;


        this._resourseBar.setData({
            data: [
                [cost[0][0], cost[0][1], false],
            ],
            gap: 35
        });
        this._resourseBar.node.active = true;

    }

    /* ---------- ---------- 播放动画 part begin ---------- ---------- */

    /** 播放改造动画 */
    private _startTransformAnim() {
        // 机械臂
        this._spineArm.play(`tupo`, false, true);
        this._spineArm.setCompleteListener(() => {
            this._spineArm.play(`daiji`, true, true);
            this._spineArm.setCompleteListener(undefined);
        });

        // 中间突破特效
        this._clearEffectTimer();
        this._effectTimer = TimeMgr.Ins.callLater(0.6, () => {
            this._spineBreak.node.active = true;
            this._spineBreak.source = `toyTransform/ui/mainView/spine/ui_wanjugaizao/ui_wanjugaizao`;
            this._spineBreak.play(`ui_wanjugaizao`, false, true);
        })

        // 飘字
        this._spineTransformLabel.node.active = true;
        this._spineTransformLabel.source = `toyTransform/ui/mainView/spine/ui_piaozi/ui_piaozi`;
        this._spineTransformLabel.setLoadCompletedHandle(() => {
            let bone = this._spineTransformLabel.findBone(`tupochenggong`);
            if (bone) bone.active = false;
        });

        this._spineTransformLabel.play(`ui_piaozi`, false, true);
        this._spineTransformLabel.setCompleteListener(() => {
            this._spineTransformLabel.node.active = false;
            this._spineTransformLabel.setCompleteListener(undefined);
        })
    }

    /** 播放突破动画 */
    private _startBreakAnim(isBigBreak = false) {
        // 拦截点击
        this._nodeClickStoper.active = true;

        let max = 5;
        let section = 0;
        let preLabel: string = '';
        let nextLabel: string = '';
        let configStar: MagicalReformStarLO;
        let configUpStar: MagicalReformStarLO;
        if (this._curType == ViewType.Toy) {
            let info = this._transform as HeroArtifact_GameDef_S2C;
            section = info.sectionLevel ?? 0;
            preLabel = i18n(sectionName[section - 1]);
            nextLabel = i18n(sectionName[section]);
        } else {
            let info = this._transform as Magical_GameDef_S2C;
            let refSec = info.reformSection ?? 0;
            let star = info.reformStar ?? 0;
            section = refSec % max;
            if (!isBigBreak) {
                preLabel = i18n(sectionName[section == 0 ? 4 : section - 1]) + `${NUM[star]}`;
            } else {
                configStar = this._configStar;
                configUpStar = this._configUpStar;
            }
        }

        // 机械臂播放动画
        // this._spineArm.play(`tupo`, false, true);
        // this._spineArm.setCompleteListener(() => {
        //     this._spineArm.play(`daiji`, true, true);
        //     this._spineArm.setCompleteListener(undefined);

        // 突破完成飘字
        // this._spineBreakLabel.node.active = true;
        // this._spineBreakLabel.source = `toyTransform/ui/mainView/spine/ui_piaozi/ui_piaozi`;
        // this._spineBreakLabel.setLoadCompletedHandle(() => {
        //     let bone = this._spineBreakLabel.findBone(`gaizaochenggong`);
        //     if (bone) bone.active = false;
        // });

        // this._spineBreakLabel.play(`ui_piaozi`, false, true);
        // this._spineBreakLabel.setCompleteListener(() => {

        // });

        // this._spineBreakLabel.node.active = false;
        // this._spineBreakLabel.setCompleteListener(undefined);

        // todo 打开突破完成弹窗界面
        //});

        // 中间突破特效
        // this._clearEffectTimer();
        // this._effectTimer = TimeMgr.Ins.callLater(0.6, () => {
        //     this._spineBreak.node.active = true;
        //     this._spineBreak.source = `toyTransform/ui/mainView/spine/ui_wanjugaizao/ui_wanjugaizao`;
        //     this._spineBreak.play(`ui_wanjugaizao`, false, true);
        // })

        // 打开罐子动画
        // if (section + 1 <= max) {
        //     this._spineBgCan.play(`kaiqi${section + 1}`, false, true);
        //     this._spineBgCan.setCompleteListener(() => {
        //         this._spineBgCan.play(`jingzhi${section + 1}`, true, true);
        //         this._spineBgCan.setCompleteListener(undefined);
        //     });
        // }

        let data: IToyTransformBreakViewData = {
            transformInfo: this._transform,
            configSection: this._configSection,
            configUpSection: this._configUpSection,
            preLabel: preLabel,
            nextLabel: nextLabel,
            closeCb: this._onBreakViewClose.bind(this),

            curLevel: this._curLevel,
            nextLevel: this._nextLevel,

            configStar: configStar,
            configUpStar: configUpStar,
        }
        UIMgr.Ins.open(ToyTransformBreakView, UILayerType.View, data);

        this._nodeClickStoper.active = false;
    }

    private _showReward(): void {
        if (this._waitShowReward?.length) {
            let viewData: ICommonRewardData = {
                entityList: this._waitShowReward
            };
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
        }
        this._waitShowReward = null;
    }

    /* ---------- ---------- 其他 part begin ---------- ---------- */

    private _clearEffectTimer() {
        if (this._effectTimer) {
            TimeMgr.Ins.remove(this._effectTimer);
            this._effectTimer = undefined;
        }
    }

    /** 清理一些效果 */
    private _myClear() {
        this._clearEffectTimer();
        cc.Tween.stopAllByTarget(this._spriteToy.node);
        this._spriteToy.node.position = this._toySpritePos;
        return;
    }

    /* ---------- ---------- 事件回调 part begin ---------- ---------- */

    /** 点击改造（升级）按钮的回调 */
    private _onClickTransformBtn() {
        let cost: number[][] = JSON.parse(this._configUpGrade.costs);
        if (EntityDataLoader.Ins.checkEnough(cost, true)) {
            if (this._curType == ViewType.Toy) {
                HeroArtifactProxy.Ins.UpGradeHeroArtifactRequest({ uuid: this._transform.uuid });
            } else {
                MagicalProxy.Ins.UpGradeReformMagicalRequest({ uuid: this._transform.uuid });
            }
        }
    }

    /** 监听风物志改造（升级）事件的回调 */
    private _onUpGrade(target: any, args: any[]) {
        let s2c = args[0][0];
        if (s2c == undefined) return console.error(i18n`无祭炼信息`);
        if (this._curType == ViewType.Toy && s2c instanceof UpGradeHeroArtifactR_HeroArtifact_S2C) {
            this._updateToyTransform(s2c.heroArtifactList.get(0))
        } else if (this._curType == ViewType.Magical && s2c instanceof UpGradeReformMagicalR_Magical_S2C) {
            this._updateToyTransform(s2c.magicalList.get(0))
        }
        this._updateView();
        //this._startTransformAnim();
    }

    /** 点击突破（升阶）按钮的回调 */
    private _onClickBreakBtn() {
        if (this._waitToCosts.length <= 0) return PopMgr.Ins.show(i18n`请选择突破道具`);

        let uuidInfos = new List<UuidCostInfo_GameDef_S2C>();
        this._waitToCosts.forEach((fakeUuid) => {
            let trueUuid = fakeUuid.split('#')[0];
            let index = uuidInfos.getIndexByFunc((value) => value.uuid == trueUuid);
            if (index >= 0) {
                uuidInfos.get(index).num++;
            } else {
                uuidInfos.push({ uuid: trueUuid, num: 1 });
            }
        })
        if (this._curType == ViewType.Toy) {
            HeroArtifactProxy.Ins.UpSectionHeroArtifactRequest({
                uuid: this._transform.uuid,
                uuidInfos: uuidInfos
            });
        } else {
            let showTips = false;
            for (let i = 0; i < uuidInfos.length; ++i) {
                let magical = MagicalModule.Ins.getMagical(uuidInfos.get(i).uuid);
                if (magical.level > 1) {
                    showTips = true;
                    break;
                }
            }
            if (showTips) {
                let param: ICommonTipsDialogData = {
                    commonTips: i18n`确定消耗已进行过培养的武器作为本次突破消耗吗？【已消耗的武器升级培养材料会100%返还】`,
                    cb: true,
                    source: "MagicalTransformUpSectionTips",
                    clickCB: (ret: { type: number }) => {
                        if (ret.type) {
                            MagicalProxy.Ins.UpSectionReformMagicalRequest({
                                uuid: this._transform.uuid,
                                uuidInfos: uuidInfos
                            });
                        }
                    },
                };
                CommonModule.Ins.showCommonTip(param);
            } else {
                MagicalProxy.Ins.UpSectionReformMagicalRequest({
                    uuid: this._transform.uuid,
                    uuidInfos: uuidInfos
                });
            }
        }
    }

    /** 监听风物志突破（升阶）事件的回调 */
    private _onUpSection(target: any, args: any[]) {
        let s2c = args[0][0];
        if (s2c == undefined) return console.error(i18n`无祭炼信息`);
        if (this._curType == ViewType.Toy && s2c instanceof UpSectionHeroArtifactR_HeroArtifact_S2C) {
            this._updateToyTransform(s2c.heroArtifactList.get(0));
        } else if (this._curType == ViewType.Magical && s2c instanceof UpSectionReformMagicalR_Magical_S2C) {
            this._updateToyTransform(s2c.magicalList.get(0));
            if (s2c.clientReward) {
                this._waitShowReward = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward).rewardList;
            }
        }
        this._waitToCosts = [];
        this._startBreakAnim();
    }

    /** 点击改造（升级）按钮的回调 */
    private _onClickBigBreakBtn() {
        let cost: number[][] = JSON.parse(this._configUpStar.costs);
        if (EntityDataLoader.Ins.checkEnough(cost, true)) {
            if (this._curType == ViewType.Toy) {

            } else {
                MagicalProxy.Ins.UpstarReformMagicalRequest({ uuid: this._transform.uuid });
            }
        }
    }

    /** 监听风物志改造（升级）事件的回调 */
    private _onUpBigSection(target: any, args: any[]) {
        let s2c = args[0][0];
        if (s2c == undefined) return console.error(i18n`无祭炼信息`);
        if (this._curType == ViewType.Toy) {

        } else if (this._curType == ViewType.Magical && s2c instanceof UpstarReformMagicalR_Magical_S2C) {
            this._updateToyTransform(s2c.magicalList.get(0));
        }
        this._startBreakAnim(true);
    }

    /** 打开选风物志界面按钮的回调（突破时添加消耗的风物志） */
    private _onClickAddBtn() {
        let data: IToyTransformSelectViewData = {
            isShowAll: false,
            selectedUuids: this._waitToCosts,
            confirmSelect: this._onConfirmSelect.bind(this),
            noShowTabBar: true
        };
        if (this._curType == ViewType.Toy) {
            data.toyInfo = this._transform as HeroArtifact_GameDef_S2C;
            data.subViewType = ToyTransformSelectViewSubViewType.Toy;
            UIMgr.Ins.open(ToyTransformSelectView, UILayerType.View, data);

        } else {
            UIMgr.Ins.open(MagicTranSelectView, UILayerType.View, { magic: this._transform, selectedUuids: this._waitToCosts, confirmSelect: this._onConfirmSelect.bind(this) })
        }
    }

    /** 突破时添加消耗的风物志点击选择的回调 */
    private _onConfirmSelect(selectUuids: string[]): void {
        this._waitToCosts = [].concat(selectUuids);
        this._updateView();
    }

    /** 打开选风物志界面按钮的回调（选择需要改造的风物志） */
    private _onClickSelectBtn() {
        let data: IToyTransformSelectViewData = {
            isShowAll: true,
            noShowTabBar: true,
            showTitle: i18n('请选择'),
            showToyAndMagical: true,
            onClick: this._onClickSelectCallback.bind(this)
        };
        UIMgr.Ins.open(ToyTransformSelectView, UILayerType.View, data);
    }

    /** 选择改造的风物志点击选择的回调 */
    private _onClickSelectCallback(transform: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C): void {
        if (transform instanceof HeroArtifact_GameDef_S2C) {
            this._curType = ViewType.Toy;
        } else {
            this._curType = ViewType.Magical;
        }
        this._updateToyTransform(transform);
        this._waitToCosts.length = 0;
        this._updateView();
        // this._updateResourceBar();
        return;
    }

    /** 当突破界面关闭时回调（显示改造完成的弹窗）（传世风物志） */
    private _onBreakViewClose() {
        if (this._transform == undefined) return;
        let configUpSection: HeroArtifactSectionLO | MagicalReformStarLO;
        if (this._curType == ViewType.Toy) {
            let info = this._transform as HeroArtifact_GameDef_S2C;
            configUpSection = ToyTransformUtil._getUpSectionConfig(info, true);
        } else {
            let info = this._transform as Magical_GameDef_S2C;
            let star = info.reformStar ?? 0;
            configUpSection = MagicalUtil.getMagicalTransformStarCfg(info.code, star + 1);
        }
        if (configUpSection == undefined) { // 满阶了
            let data: IToyTransformFinishViewData = {
                transformInfo: this._transform,
                closeCb: this._onFinishViewClose.bind(this)
            }
            UIMgr.Ins.open(ToyTransformFinishView, UILayerType.View, data);
        }
        else this._onFinishViewClose();
    }

    private _onFinishViewClose(): void {
        this._showReward();
        this._updateView();
    }

    /** 关闭界面 */
    private _onClickCloseBtn() {
        this.close();
        return;
    }

    /** 帮助 */
    private _onClickHelpBtn() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.HeroArtifactUpSection,
            worldPos: this._btnHelp.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    // private _onCostItemUpdate(): void {
    //     // this._updateResourceBar();
    // }
}
