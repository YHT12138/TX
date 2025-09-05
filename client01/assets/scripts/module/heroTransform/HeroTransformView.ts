import { HeroTransformLO } from "../../config/HeroTransformLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C, TransformHero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../hero/HeroModule";
import { TimerManager } from "../../core/manager/TimerManager";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { GameSpine } from "../../extension/game/GameSpine";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroTransformUtil } from "./utils/HeroTransformUtil";
import { ListView } from "../../component/ui/list/ListView";
import { HeroTransformViewAttrItem, IHeroTransformViewAttrItemData } from "./HeroTransformViewAttrItem";
import { BaseItem } from "../../component/ui/item/BaseItem";
import { ADV_FUNTION_NAME, BTN_COLOR, PerformType } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { HeroTransformChoosePanel, IHeroTransformChoosePanelData } from "./HeroTransformChoosePanel";
import { HeroTransformTaskPanel, IHeroTransformTaskPanelData } from "./HeroTransformTaskPanel";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { HeroTransformModule } from "./HeroTransformModule";
import { TransformHeroProxy } from "../../proxy/proxy/TransformHeroProxy";
import { HeroTransformEventType } from "./types/HeroTransformEventType";
import { HeroTransformSkillPanel, IHeroTransformSkillPanelData } from "./HeroTransformSkillPanel";
import { HeroLO } from "../../config/HeroLO";
import { HeroUpStarAutoExchangePanel, IHeroUpStarAutoExchangePanelData } from "../hero/views/HeroUpStarAutoExchangePanel";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { HeroTransformFinishView, IHeroTransformFinishViewData } from "./HeroTransformFinishView";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { ConstLO } from "../../config/ConstLO";
import { HeroTransformAttrDetailPanel, IHeroTransformAttrDetailPanelData } from "./HeroTransformAttrDetailPanel";
import { HeroTransformBreakView, IHeroTransformBreakViewData } from "./HeroTransformBreakView";
import { HeroUpStarAttrItem, IHeroUpStarAttrItemData } from "../hero/items/HeroUpStarAttrItem";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { HeroTransformBatteryComp } from "./HeroTransformBatteryComp";
import { GameButton } from "../../extension/game/GameButton";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { HeroTransformUseItemPanel } from "./HeroTransformUseItemPanel";
import { ActivityModule } from "../activity/ActivityModule";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { GameSprite } from "../../extension/game/GameSprite";
import { isUint8ClampedArray } from "util/types";

const CONFIG_NAME: string[] = [
    "体能特训",
    "意识特训",
    "技巧特训",
    "心境特训",
    "对抗特训",
    "特训完成"
];

const CYCLE = 6;
const MAX_LEVEL = 5;
const MAX_SECTION = 5;

export interface IHeroTransformViewData { }

@RefClass
export class HeroTransformView extends BaseView {

    private _nodeTime: cc.Node;
    private _nodeCost: cc.Node;
    private _nodeBlock: cc.Node;
    private _nodeCostBar: cc.Node;

    private _spineHero: RoleSpine;
    private _spineChoose: GameSpine;
    private _spineLight1: GameSpine;
    private _spineLight2: GameSpine;
    private _spineBreak: GameSpine;
    private _spineTrans: GameSpine;

    private _lbTitle: GameLabel;
    private _lbTimeBar: GameLabel;
    private _lbTime: GameLabel;
    private _lbCostBar: GameLabel;
    private _lbCost: GameLabel;
    private lb_ads: GameLabel;

    private _barTime: cc.ProgressBar;
    private _barCost: cc.ProgressBar;

    private _btnFun: ColorCostBtnComponent;
    private _btnAdd: CommonButtonComponent;
    private _btnSelect: CommonButtonComponent;
    private _btnTask: CommonButtonComponent;
    private _btnHelp: CommonButtonComponent;
    private _btnSkill: CommonButtonComponent;
    private _btnSelAdd: CommonButtonComponent;
    private _btnAttr: CommonButtonComponent;
    private _btnUseItem: CommonButtonComponent;

    private _progressBar: cc.ProgressBar[] = [];
    private _labelSection: GameLabel[] = [];
    private _spineCan: GameSprite[] = [];
    private _spineCanAnim: GameSprite[] = [];
    private _spineBg: GameSprite[] = [];
    private _batterys: HeroTransformBatteryComp[] = [];

    private _costItem: BaseItem;
    private _listView: ListView;

    private _resourseBar: ResourceBarComponent;

    private _specialAttrList: ListView;

    private _spineBatteryDone: GameSpine;

    private _lbTimeUp: GameLabel;

    private lb_ad1: GameLabel;
    private btn_adv_label: GameLabel;
    private btn_ad: GameButton;
    private advNode: cc.Node;
    private schel_adv = 0
    private _adv_target_time: number;

    /* ---------- ---------- 一些自用变量 part ---------- ---------- */
    private _heroTransformInfo: TransformHero_GameDef_S2C;
    private _heroTransformCurCfg: HeroTransformLO;
    private _heroTransformNextCfg: HeroTransformLO;
    private _intervalTimer;

    private _lbTimeUpInitY: number;


    private _data: IHeroTransformViewData;
    public set data(data: IHeroTransformViewData) { this._data = data; }
    public get data(): IHeroTransformViewData { return this._data; }

    /* ---------- ---------- 生命周期函数相关 part ---------- ---------- */
    public constructor() {
        super();
        this.skinName = "heroTransform/prefabs/heroTransformView";
    }
    public init(root: cc.Node): void {
        super.init(root, false);

        this._nodeTime = this.ResBase.getNode("nodeTime");
        this._nodeCost = this.ResBase.getNode("nodeCost");
        this._nodeBlock = this.ResBase.getNode("nodeClickStoper");
        this._nodeCostBar = this.ResBase.getNode("nodeCostBar");

        this._spineHero = this.ResBase.getComponent("spineHero", RoleSpine);
        this._spineChoose = this.ResBase.getComponent("spineChoose", GameSpine);
        this._spineLight1 = this.ResBase.getComponent("spineLight1", GameSpine);
        this._spineLight2 = this.ResBase.getComponent("spineLight2", GameSpine);
        this._spineBreak = this.ResBase.getComponent("spineBreak", GameSpine);
        this._spineTrans = this.ResBase.getComponent("spineTrans", GameSpine);

        this._lbTitle = this.ResBase.getComponent("lbTitle", GameLabel);
        this._lbTimeBar = this.ResBase.getComponent("lbTimeBar", GameLabel);
        this._lbTime = this.ResBase.getComponent("lbTime", GameLabel);
        this._lbCostBar = this.ResBase.getComponent("lbCostBar", GameLabel);
        this._lbCost = this.ResBase.getComponent("lbCostName", GameLabel);

        this._barTime = this.ResBase.getComponent("barTime", cc.ProgressBar);
        this._barCost = this.ResBase.getComponent("barCost", cc.ProgressBar);

        this._btnFun = this.ResBase.getComponent("btnFun", ColorCostBtnComponent);
        this._btnAdd = this.ResBase.getComponent("btnAdd", CommonButtonComponent);
        this._btnSelect = this.ResBase.getComponent("btnSelect", CommonButtonComponent);
        this._btnTask = this.ResBase.getComponent("btnTask", CommonButtonComponent);
        this._btnHelp = this.ResBase.getComponent("btnHelp", CommonButtonComponent);
        this._btnSkill = this.ResBase.getComponent("btnSkill", CommonButtonComponent);
        this._btnSelAdd = this.ResBase.getComponent("btnSelectAdd", CommonButtonComponent);
        this._btnAttr = this.ResBase.getComponent("btnAttr", CommonButtonComponent);
        this._btnUseItem = this.ResBase.getComponent("btnUseItem", CommonButtonComponent);

        for (let i = 0; i < MAX_SECTION; i++) {
            this._progressBar.push(this.ResBase.getComponent(`progressBar${i + 1}`, cc.ProgressBar));
            this._labelSection.push(this.ResBase.getComponent(`lbSection${i + 1}`, GameLabel));
            this._spineCan.push(this.ResBase.getComponent(`spineCan${i + 1}`, GameSprite));
            this._spineCanAnim.push(this.ResBase.getComponent(`spineCanAnim${i + 1}`, GameSprite));
            this._spineBg.push(this.ResBase.getComponent(`spineBg${i + 1}`, GameSprite));
            this._batterys.push(this.ResBase.getComponent(`heroTransformBattery${i + 1}`, HeroTransformBatteryComp));
        }

        this._costItem = this.ResBase.getComponent("costItem", BaseItem);
        this._listView = this.ResBase.getComponent("attrListView", ListView);
        this._listView.setItemComponent(HeroTransformViewAttrItem);

        this._resourseBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);

        this._specialAttrList = this.ResBase.getComponent("specialAttrList", ListView);
        this._specialAttrList.setItemComponent(HeroUpStarAttrItem);

        this._spineBatteryDone = this.ResBase.getComponent("spineBatteryDone", GameSpine);

        this._lbTimeUp = this.ResBase.getComponent("lbTimeUp", GameLabel);
        this._lbTimeUpInitY = this._lbTimeUp.node.y;

        this.lb_ad1 = this.ResBase.getComponent("lb_ad1", GameLabel);
        this.btn_adv_label = this.ResBase.getComponent("btn_adv_label", GameLabel);
        this.btn_ad = this.ResBase.getComponent("btn_ad", GameButton);

        this.advNode = this.ResBase.getNode("btn_ad_box");

        this.lb_ads = this.ResBase.getComponent("lb_ads", GameLabel);
    }
    public initRunData(): void {
        super.initRunData();

        for (let i = 0; i < this._labelSection.length; i++) {
            this._labelSection[i].string = i18n(CONFIG_NAME[i]);
        }
    }
    protected addEvents(): void {
        super.addEvents();
        this._btnFun.addListener(BtnEventType.OnTouchTap, this._onClickFunBtn, this);
        this._btnAdd.addListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this._btnSelect.addListener(BtnEventType.OnTouchTap, this._onClickSelectBtn, this);
        this._btnTask.addListener(BtnEventType.OnTouchTap, this._onClickTaskBtn, this);
        this._btnHelp.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._btnSkill.addListener(BtnEventType.OnTouchTap, this._onClickSkillBtn, this);
        this._btnSelAdd.addListener(BtnEventType.OnTouchTap, this._onClickSelectBtn, this);
        this._btnAttr.addListener(BtnEventType.OnTouchTap, this._onClickAttrBtn, this);
        this.btn_ad.addListener(BtnEventType.OnTouchTap, this._onAdcClick, this);
        this._btnUseItem.addListener(BtnEventType.OnTouchTap, this._onClickUseItemBtn, this);

        HeroTransformModule.Ins.addListener(HeroTransformEventType.UpdateTransformHeroInfo, this._onHeroUpdate, this);

        HeroTransformModule.Ins.addListener(HeroTransformEventType.RequestHeroTransformInfo, this._onRequestHeroInfo, this);
        HeroTransformModule.Ins.addListener(HeroTransformEventType.ChooseTransformHero, this._onHeroChoose, this);
        HeroTransformModule.Ins.addListener(HeroTransformEventType.FinishTransformHero, this._onHeroTransform, this);
        HeroTransformModule.Ins.addListener(HeroTransformEventType.GetCurTransformHeroInfo, this._onGetCurInfo, this);
        HeroTransformModule.Ins.addListener(HeroTransformEventType.TransformHeroInfoPush, this._updateTimeOrCost, this);

        HeroTransformModule.Ins.addListener(HeroTransformEventType.AdvCallBack, this._onAdvCallBack, this);

        HeroTransformModule.Ins.addListener(HeroTransformEventType.ReduceTransformingTimeByItemRResponse, this._updateTimeOrCost, this);

        BagModule.Ins.addListener(BagModuleEventType.Update, this._onItemUpdate, this);
        this.lb_ads.node.on(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);

        SDKMgr.Ins.addListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this);
    }
    protected removeEvents(): void {
        super.removeEvents();
        this._btnFun.removeListener(BtnEventType.OnTouchTap, this._onClickFunBtn, this);
        this._btnAdd.removeListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this._btnSelect.removeListener(BtnEventType.OnTouchTap, this._onClickSelectBtn, this);
        this._btnTask.removeListener(BtnEventType.OnTouchTap, this._onClickTaskBtn, this);
        this._btnHelp.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._btnSkill.removeListener(BtnEventType.OnTouchTap, this._onClickSkillBtn, this);
        this._btnSelAdd.removeListener(BtnEventType.OnTouchTap, this._onClickSelectBtn, this);
        this._btnAttr.removeListener(BtnEventType.OnTouchTap, this._onClickAttrBtn, this);
        this.btn_ad.removeListener(BtnEventType.OnTouchTap, this._onAdcClick, this);
        this._btnUseItem.removeListener(BtnEventType.OnTouchTap, this._onClickUseItemBtn, this);

        HeroTransformModule.Ins.removeListener(HeroTransformEventType.UpdateTransformHeroInfo, this._onHeroUpdate, this);

        HeroTransformModule.Ins.removeListener(HeroTransformEventType.RequestHeroTransformInfo, this._onRequestHeroInfo, this);
        HeroTransformModule.Ins.removeListener(HeroTransformEventType.ChooseTransformHero, this._onHeroChoose, this);
        HeroTransformModule.Ins.removeListener(HeroTransformEventType.FinishTransformHero, this._onHeroTransform, this);
        HeroTransformModule.Ins.removeListener(HeroTransformEventType.GetCurTransformHeroInfo, this._onGetCurInfo, this);
        HeroTransformModule.Ins.removeListener(HeroTransformEventType.TransformHeroInfoPush, this._updateTimeOrCost, this);

        HeroTransformModule.Ins.removeListener(HeroTransformEventType.AdvCallBack, this._onAdvCallBack, this);

        HeroTransformModule.Ins.removeListener(HeroTransformEventType.ReduceTransformingTimeByItemRResponse, this._updateTimeOrCost, this);

        BagModule.Ins.removeListener(BagModuleEventType.Update, this._onItemUpdate, this);

        SDKMgr.Ins.removeListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this);

        this.lb_ads.node.off(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);

        this._myClear();
    }
    public updateView(arg?: IHeroTransformViewData): void {
        super.updateView(arg);
        if (arg) this.data = arg;
        TransformHeroProxy.Ins.GetTransformingHeroInfoRequest();
        this._updateView();
    }

    private onAdsClick(): void {
        // UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
    }

    /* ---------- ---------- 表现相关 part ---------- ---------- */
    private _updateView() {

        // 预处理一些东西
        this._heroTransformInfo = undefined;
        this._heroTransformCurCfg = undefined;
        this._heroTransformNextCfg = undefined;

        this._heroTransformInfo = HeroTransformModule.Ins.getCurTransformHero();
        if (this._heroTransformInfo) {
            // 获取队士特训配置
            let heroInfo = HeroModule.Ins.getHero(this._heroTransformInfo.uuid);
            this._heroTransformCurCfg = this._heroTransformNextCfg = undefined;
            this._heroTransformCurCfg = HeroTransformUtil.getHeroTransformCurCfg(heroInfo.code, this._heroTransformInfo.transformLevel);
            this._heroTransformNextCfg = HeroTransformUtil.getHeroTransformNextCfg(heroInfo.code, this._heroTransformInfo.transformLevel);
            if (!this._heroTransformCurCfg && !this._heroTransformNextCfg) return console.error(`没有读取到特训配置`);
        }

        this._updateMyView();
    }
    private _updateMyView() {
        this._updateCan();
        this._updateTitle();
        this._updateHeroMod();
        this._updateTimeOrCost();
        this._updateSkillAndAttrBtn();
        this._updateSelectAddBtn();
        this._initResourseBar();
    }
    private _updateCan() {
        // 初始化
        for (let i = 0; i < MAX_SECTION; i++) {
            // this._progressBar[i].progress = 0;
            this._progressBar[i].node.active = false;
            this._spineCan[i].node.active = false;
            this._spineCanAnim[i].node.active = false;
            this._spineBg[i].source = `heroTransform/ui/heroSubView/shu${i}.png`
        }

        if (this._heroTransformInfo) {
            let section = Math.floor(this._heroTransformInfo.transformLevel / CYCLE);
            let level = this._heroTransformInfo.transformLevel % CYCLE;

            // 设置罐子进度条
            let progressBarKey = level;
            if (progressBarKey < MAX_SECTION) {
                let bar = this._progressBar[progressBarKey];
                if (bar) {
                    bar.node.active = true;
                    cc.Tween.stopAllByTarget(bar);
                    cc.tween(bar).to(0.2, { progress: section / MAX_LEVEL }).start();
                }
            }

            // 设置罐子上的特效
            let spineCanKey = level;
            for (let i = 0; i < spineCanKey; i++) {
                let spineBg = this._spineBg[i];
                let spineCanAnim = this._spineCanAnim[i];
                if (spineCanAnim) {
                    this._spineCanAnim[i].node.active = true;
                }
                if (spineBg) {
                    this._spineBg[i].source = `heroTransform/ui/heroSubView/shu${i}1.png`;
                }
            }
            if (spineCanKey < MAX_SECTION) {
                let leftTime = this._getLeftTime();
                let spineCan = this._spineCan[spineCanKey];
                    if (spineCan) {
                        spineCan.node.active = true;
                    }
                    let spineCanAnim = this._spineCanAnim[spineCanKey];
                    if (spineCanAnim) {
                        this._spineCanAnim[spineCanKey].node.active = false;
                    }
                if (leftTime <= 0) {
                    let spineBg = this._spineBg[spineCanKey];
                    if (spineBg) {
                        this._spineBg[spineCanKey].source = `heroTransform/ui/heroSubView/shu${spineCanKey}1.png`;
                    }
                }
            }

            //this._updateCanAnim();
        }
        return;
    }
    // private _updateCanAnim(): void {
    //     this._spineCanAnim.forEach(spine => spine.setCompleteListener(null));
    //     this._batterys.forEach((battery) => {
    //         battery.curCellNum = 0;
    //         battery.node.active = false;
    //     })
    //     let leftTime = this._getLeftTime();
    //     if (leftTime > 0) {
    //         let spineCanKey = this._heroTransformInfo.transformLevel % CYCLE;
    //         let spineCanAnim = this._spineCanAnim[spineCanKey];
    //         let battery = this._batterys[spineCanKey];
    //         if (spineCanAnim && battery) {
    //             battery.node.active = true;
    //             spineCanAnim.play(`ui_jiyingshiyangshi_xunhuankaihe`, true, false);
    //             spineCanAnim.setCompleteListener(() => {
    //                 let cellNum = battery.curCellNum + 1;
    //                 battery.curCellNum = cellNum;
    //                 if (cellNum == (battery.batteryCells.length + 1)) {
    //                     spineCanAnim.timeScale = 0;
    //                     this._spineBatteryDone.source = `heroTransform/ui/heroSubView/spine/ui_jiyingshiyangshi_01/ui_jiyingshiyangshi_02`;
    //                     this._spineBatteryDone.play('ui_jiyingshiyangshi_02', false, true);
    //                     this._spineBatteryDone.setCompleteListener(() => {
    //                         this._spineBatteryDone.setCompleteListener(null);
    //                         spineCanAnim.timeScale = 1;
    //                     })
    //                 } else {
    //                     spineCanAnim.timeScale = 1;
    //                 }
    //             })
    //         }
    //     }
    // }
    private _updateTitle() {
        if (this._heroTransformInfo) {
            if (this._heroTransformNextCfg == undefined) this._lbTitle.string = i18n`队士特训已完成`;
            else {
                let curLevel = this._heroTransformInfo.transformLevel;
                // let nextLevel = curLevel + 1;
                // if (nextLevel % CYCLE == 0) this._lbTitle.string = `当前阶段：阶段突破`;
                // else this._lbTitle.string = `当前阶段：${CONFIG_NAME[Math.floor(curLevel % CYCLE)]}`;
                const NUM: string[] = [
                    "Ⅰ",
                    "Ⅱ",
                    "Ⅲ",
                    "Ⅳ",
                    "Ⅴ"
                ]
                this._lbTitle.string = i18n`阶段${NUM[Math.floor(curLevel / CYCLE)]}：(${curLevel % CYCLE}/${MAX_LEVEL})`;
            }
        }
        else this._lbTitle.string = i18n`请选择特训队士`;
    }
    private _updateHeroMod() {
        if (this._heroTransformInfo) {
            let heroInfo = HeroModule.Ins.getHero(this._heroTransformInfo.uuid);
            let heroLoader = EntityDataLoader.Ins.getDataLoader({
                type: EEntityType_Common_Enum.EEntityTypeHero,
                code: heroInfo.code,
                uuid: heroInfo.uuid
            }) as HeroDataLoader;

            this._spineHero.node.active = true;
            this._spineHero.node.scale = 0.4;
            this._spineHero.source = heroLoader.model;

            // let heroCfg = HeroLO.get(this._heroInfo.code);
            // this._labelHeroName.string = heroLoader.name + HeroUtils.getHeroNameSuffix(heroInfo);
            // this._labelHeroName.node.color = cc.color().fromHEX(COLOR[heroCfg.color] ?? "#ffffff");
        }
        else {
            this._spineHero.node.active = false;
        }
    }
    private _updateTimeOrCost() {
        this._clearIntervalTimer();
        this._nodeCost.active = false;
        this._nodeTime.active = false;
        this._lbTimeUp.node.active = false;

        if (this._heroTransformInfo) {
            let transformInfo = HeroTransformModule.Ins.getTransformInfo();
            let nowProgress = HeroTransformModule.Ins.getCurTransformHeroCurProgress();            // 目前的进度
            let totalProgress = HeroTransformModule.Ins.getCurTransformHeroTotalProgress();     // 总共的进度
            let increment = JSON.parse(ConstLO.get(`TransformHeroIncrement`).constValue);
            let addPreSec = increment[0] / increment[1];                                               // 每秒增加的进度
            let leftTime = (totalProgress - nowProgress) / addPreSec;                                  // 剩余的时间
            let serverTime = TimerManager.Ins.getServerTime();
            let fixTime = Math.max(serverTime - transformInfo.transformUpdateDt, 0);
            leftTime = Math.ceil(Math.max(0, leftTime - fixTime));
            nowProgress += (fixTime * addPreSec);

            // 进度已经满了
            if (nowProgress >= totalProgress) {
                this._nodeTime.active = false;
                this._nodeCost.active = true;
                this._btnSelect.color = BTN_COLOR.YELLOW;
                this._updateCostView();
                this._clearIntervalTimer();
                this._updateCan();
                return;
            }

            this._nodeCost.active = false;
            this._nodeTime.active = true;
            this._updateTimeView(nowProgress, totalProgress, leftTime);
            this._btnSelect.color = BTN_COLOR.GRAY;

            this._intervalTimer = setInterval(() => {
                leftTime--;
                let oldProgress = Math.floor(nowProgress);
                nowProgress += addPreSec;
                if (Math.floor(nowProgress) > oldProgress) {
                    let node = this._lbTimeUp.node;
                    node.active = true;
                    cc.Tween.stopAllByTarget(node);
                    cc.tween(node)
                        .set({ y: this._lbTimeUpInitY, opacity: 255 })
                        .to(0.5, { y: this._lbTimeUpInitY + 50, opacity: 0 })
                        .start();
                }

                if (leftTime <= 0) {
                    this._nodeTime.active = false;
                    this._nodeCost.active = true;
                    this._btnSelect.color = BTN_COLOR.YELLOW;
                    this._updateCostView();
                    this._clearIntervalTimer();
                    this._updateCan();
                    return;
                }

                this._updateTimeView(nowProgress, totalProgress, leftTime);
            }, 1000);

            this._updateAdv();
        } else {
            this._btnSelect.color = BTN_COLOR.YELLOW;
        }
    }
    private _updateAdv(): void {
        this._clearAdvTimer();
        //广告
        let showAdvGp = false;
        if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1) {
            let maxCount = Number(ConstLO.get("ADReduceHeroTransformProgressTimes").constValue);
            let curTimes = HeroTransformModule.Ins.getTransformInfo()?.adReduceProgressTimes ?? 0;
            if (curTimes < maxCount) {
                showAdvGp = true;

                let cd = Number(ConstLO.get("ADReduceHeroTransformProgressCD").constValue);
                let dt = HeroTransformModule.Ins.getTransformInfo()?.adReduceProgressDt ?? 0;
                this._adv_target_time = dt + cd;
                this._updateAdCd();

                this.schel_adv = TimeMgr.Ins.callInterval(1, this._updateAdCd.bind(this));

                this.btn_adv_label.string = `观看(${maxCount - curTimes}/${maxCount})`;

                let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
                this.btn_ad.getComponent(GrayEffect).enabled = (leftTime > 0);
            }
        }
        this.advNode.active = showAdvGp;
        this.lb_ads.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.MonthCard);
    }
    private _updateAdCd(): void {
        let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
        if (leftTime > 0) {
            let timeStr = TimerManager.Ins.getFormatBySecond1(leftTime);
            this.lb_ad1.string = `${timeStr.slice(3)}后可观看`;
        } else {
            let timeL = Number(ConstLO.get("ADReduceHeroTransformTime").constValue);
            this.lb_ad1.string = `加速${Math.floor(timeL / 3600)}小时`;
            this.btn_ad.getComponent(GrayEffect).enabled = false;
            this._clearAdvTimer();
        }
    }
    private _updateCostView() {
        // 更新属性

        if (this._heroTransformInfo && this._heroTransformNextCfg) {
            if (this._heroTransformNextCfg.type) {
                // 大阶段
                this._specialAttrList.node.active = true;
                this._listView.node.active = false;

                let hero = HeroModule.Ins.getHero(this._heroTransformInfo.uuid);
                let nextAttrCfg: number[][] = JSON.parse(this._heroTransformNextCfg.attr);
                let attrListData: IHeroUpStarAttrItemData[] = [];
                for (let i = 0; i < nextAttrCfg.length; i++) {
                    let upAttrType = nextAttrCfg[i][0];
                    let upAttrValue = nextAttrCfg[i][1];
                    // 600是特殊规则，这里先写死吧
                    let basicType = upAttrType % 600;
                    let curValue = hero.attr.getValue(basicType);
                    let ratio = 100 + GeneralConfig.getAttrValue(upAttrType, upAttrValue);
                    let nextValue = Math.floor(curValue * ratio / 100);
                    attrListData.push({
                        type: basicType,
                        curValue: curValue,
                        nextValue: nextValue,
                        upValuePrefix: 'x',
                        upAttrType: upAttrType,
                        upValue: upAttrValue + GeneralConfig.denominator,
                        showUpGroup: true,
                    });
                }
                this._specialAttrList.dataProvider = attrListData;
            } else {
                // 小阶段
                this._specialAttrList.node.active = false;
                this._listView.node.active = true;

                let totalAttr: { [type: number]: number } = {};
                let code = this._heroTransformNextCfg.code;
                let dataList: IHeroTransformViewAttrItemData[] = [];
                for (let i = 0; i <= this._heroTransformInfo.transformLevel; ++i) {
                    let cfg = HeroTransformUtil.getHeroTransformCurCfg(code, i);
                    if (!cfg.type) {
                        let attrs: number[][] = JSON.parse(cfg.attr);
                        attrs.forEach((attr) => {
                            let type = attr[0];
                            let value = attr[1];
                            if (totalAttr[type] == undefined) totalAttr[type] = 0;
                            totalAttr[type] += value;
                        })
                    }
                }
                let nextAttrCfg: number[][] = JSON.parse(this._heroTransformNextCfg.attr);
                for (let i = 0; i < nextAttrCfg.length; i++) {
                    let type = nextAttrCfg[i][0];
                    let curValue = totalAttr[type] ?? 0;
                    let nextValue = curValue + nextAttrCfg[i][1];
                    dataList.push({
                        type: type,
                        curValue: curValue,
                        nextValue: nextValue,
                    });
                }
                this._listView.dataProvider = dataList;
            }

            this._updateCostProgress();
        }
        else {
            this._nodeCost.active = false;
        }
    }
    private _updateTimeView(nowProgress: number, totalProgress: number, leftTime: number) {
        this._barTime.progress = nowProgress / totalProgress;
        if (nowProgress >= totalProgress) nowProgress = totalProgress;
        this._lbTimeBar.string = `${Math.floor(nowProgress)}/${totalProgress}`;
        this._lbTime.string = `${TimerManager.Ins.getFormatBySecond1(leftTime)}`;
    }
    private _updateSkillAndAttrBtn() {
        this._btnSkill.node.active = this._heroTransformInfo != undefined;
        this._btnAttr.node.active = this._heroTransformInfo != undefined;
    }
    private _updateCostProgress() {
        if (this._heroTransformInfo == undefined) return;

        // 更新消耗进度条和按钮显示
        let costCfgs: number[][] = JSON.parse(this._heroTransformNextCfg.costs);
        if (costCfgs[0] == undefined) return console.error(`消耗配置读取错误`);

        let uuid = this._heroTransformInfo.uuid;
        let heroInfo = HeroModule.Ins.getHero(uuid);
        let heroCfg = HeroLO.get(heroInfo.code);
        let chipCfgs = JSON.parse(heroCfg.chipRewards);
        if (chipCfgs.length <= 0) return;
        let chipCode = chipCfgs[0][1];
        let costCode = costCfgs[0][1];

        // 如果是用的碎片
        if (chipCode == costCode) {
            this._nodeCostBar.active = true;
            this._btnFun.node.active = true;
            this._btnFun.node.x = 220;

            let costCfg = costCfgs[0];
            let type = costCfg[0], code = costCfg[1], num = costCfg[2];
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code);
            // baseitem
            this._costItem.data = { type: costCfg[0], code: costCfg[1] };
            // 消耗品名称
            this._lbCost.string = `${loader.name}`;
            // 进度条
            let value = loader.hasNum / num;
            cc.Tween.stopAllByTarget(this._barCost);
            cc.tween(this._barCost).to(0.2, { progress: value }).start();
            // 进度条上文字
            this._lbCostBar.string = `${loader.hasNum}/${num}`;
            // 更新按钮显示
            let enough = EntityDataLoader.Ins.checkEnough(costCfgs);
            this._btnFun.cost = { type: type, code: code, num: num };
            this._btnFun.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
        }
        else {
            this._nodeCostBar.active = false;
            this._btnFun.node.active = true;
            this._btnFun.node.x = 0;

            let costCfg = costCfgs[0];
            let type = costCfg[0], code = costCfg[1], num = costCfg[2];
            // 更新按钮显示
            let enough = EntityDataLoader.Ins.checkEnough(costCfgs);
            this._btnFun.cost = { type: type, code: code, num: num };
            this._btnFun.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
        }
        this._btnFun.string = this._heroTransformNextCfg.type ? i18n('突 破') : i18n('特 训');
    }
    private _updateSelectAddBtn() {
        if (this._heroTransformInfo == undefined) {
            this._btnSelAdd.node.active = true;
            this._btnSelect.node.active = false;

            this._btnSelAdd.node.opacity = 255;
            cc.Tween.stopAllByTarget(this._btnSelAdd.node);
            if (HeroTransformUtil.checkHaveHeroCanTransform()) {
                cc.tween(this._btnSelAdd.node)
                    .to(1, { opacity: 0 })
                    .to(1, { opacity: 255 })
                    .union()
                    .repeatForever()
                    .start();
            }
        }
        else {
            this._btnSelAdd.node.active = false;
            this._btnSelect.node.active = true;
        }
    }

    private _getLeftTime(): number {
        let transformInfo = HeroTransformModule.Ins.getTransformInfo();
        let nowProgress = HeroTransformModule.Ins.getCurTransformHeroCurProgress();            // 目前的进度
        let totalProgress = HeroTransformModule.Ins.getCurTransformHeroTotalProgress();     // 总共的进度
        let increment = JSON.parse(ConstLO.get(`TransformHeroIncrement`).constValue);
        let addPreSec = increment[0] / increment[1];                                               // 每秒增加的进度
        let leftTime = (totalProgress - nowProgress) / addPreSec;                                  // 剩余的时间
        let serverTime = TimerManager.Ins.getServerTime();
        let fixTime = Math.max(serverTime - transformInfo.transformUpdateDt, 0);
        leftTime = Math.max(0, leftTime - fixTime);
        return leftTime;
    }


    private _initResourseBar() {
        let cost = HeroTransformModule.Ins.getTransformCost();
        let type = cost[0], code = cost[1];
        let costDatas = [];
        costDatas.push([type, code, false]);
        this._resourseBar.setData({ data: costDatas });
    }

    private _clearIntervalTimer() {
        if (this._intervalTimer) {
            clearInterval(this._intervalTimer)
            this._intervalTimer = undefined;
        }
    }

    private _clearAdvTimer(): void {
        if (this.schel_adv > 0) {
            TimeMgr.Ins.remove(this.schel_adv);
            this.schel_adv = 0;
        }
    }

    private _myClear() {
        this._clearIntervalTimer();
        this._clearAdvTimer();
        this._spineChoose.setCompleteListener(null);
        this._spineLight1.setCompleteListener(null);
        this._spineLight2.setCompleteListener(null);
        this._spineTrans.setCompleteListener(null);
        this._spineBreak.setCompleteListener(null);
        //this._spineCanAnim.forEach(spine => spine.setCompleteListener(null));
        this._spineBatteryDone.setCompleteListener(null);
        this._nodeBlock.active = false;
    }

    /* ---------- ---------- 按钮回调 part begin ---------- ---------- */

    /** 1. 按钮点击：改造 */
    private _onClickFunBtn() {
        let costs = JSON.parse(this._heroTransformNextCfg.costs);
        let enough = EntityDataLoader.Ins.checkEnough(costs);
        if (enough) {
            let isBreak: boolean = this._heroTransformNextCfg.type == 1;
            if (HeroModule.Ins.isHeroInResetState(this._heroTransformInfo.uuid)) {
                return;
            }
            TransformHeroProxy.Ins.FinishTransformHeroRequest({ uuid: this._heroTransformInfo.uuid }, [isBreak, this._heroTransformInfo.transformLevel]);
        }
        else PopMgr.Ins.show(i18n`道具不足`);
        return;
    }

    /** 2. 按钮点击：获取碎片 */
    private _onClickAddBtn() {
        let heroInfo = HeroModule.Ins.getHero(this._heroTransformInfo.uuid);
        let costs = JSON.parse(this._heroTransformNextCfg.costs);
        if (costs[0] == undefined) return console.error(`消耗配置错误`);
        let code = costs[0][1];

        let heroCfg = HeroLO.get(heroInfo.code);
        let chipCfgs = JSON.parse(heroCfg.chipRewards);
        if (chipCfgs[0] == undefined) return console.error(`消耗配置错误`);
        let chipCode = chipCfgs[0][1];

        if (code == chipCode) { // 这个判断在显隐时做了
            let data: IHeroUpStarAutoExchangePanelData = {
                heroCode: heroInfo.code,
                targetItem: costs[0],
                tips: i18n('特训'),
            }
            UIMgr.Ins.open(HeroUpStarAutoExchangePanel, UILayerType.View, data);
        }
        else console.error(`打开条件错误`);

        return;
    }

    /** 3. 按钮点击：打开选择队士特训界面 */
    private _onClickSelectBtn(): void {
        if (this._btnSelect.color == BTN_COLOR.GRAY) return PopMgr.Ins.show(i18n`冷却时间中不可切换队士`);
        let fullStarHeroList: Hero_GameDef_S2C[] = [];
        for (let i = 0; i < HeroModule.Ins.heroList.length; i++) {
            let heroInfo = HeroModule.Ins.heroList.get(i);
            let heroTransformInfo = HeroTransformModule.Ins.getHeroTransformInfo(heroInfo.uuid);
            let transformLevel = heroTransformInfo?.transformLevel ?? 0;
            if (HeroTransformUtil.getHeroTransformNextCfg(heroInfo.code, transformLevel)) {
                fullStarHeroList.push(heroInfo);
            }
        }
        let data: IHeroTransformChoosePanelData = {
            heroList: fullStarHeroList,
            lastUuid: this._heroTransformInfo?.uuid,
            clickOkBtnFunc: this._selectBtnCallBack.bind(this)
        };
        UIMgr.Ins.open(HeroTransformChoosePanel, UILayerType.View, data);
        return;
    }
    private _selectBtnCallBack(heroInfo: Hero_GameDef_S2C): void {
        if (this._heroTransformInfo?.uuid == heroInfo?.uuid) return;
        if (HeroModule.Ins.isHeroInResetState(heroInfo.uuid)) {
            return;
        }


        TransformHeroProxy.Ins.TransformHeroRequest({ uuid: heroInfo.uuid });
    }

    /** 4. 按钮点击：打开任务界面 */
    private _onClickTaskBtn() {
        if (!this._heroTransformInfo) return;
        let data: IHeroTransformTaskPanelData = {}
        UIMgr.Ins.open(HeroTransformTaskPanel, UILayerType.View, data);
        return;
    }

    /** 5. 按钮点击：打开帮助界面 */
    private _onClickHelpBtn() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.HeroTransform,
            worldPos: this._btnHelp.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
        return;
    }

    /** 6. 按钮点击：打开天赋界面 */
    private _onClickSkillBtn() {
        if (!this._heroTransformInfo) return;
        let data: IHeroTransformSkillPanelData = {
            heroUuid: this._heroTransformInfo.uuid
        };
        UIMgr.Ins.open(HeroTransformSkillPanel, UILayerType.View, data);
        return;
    }

    /** 7. 按钮点击：打开属性界面 */
    private _onClickAttrBtn() {
        let heroInfo = HeroTransformModule.Ins.getHeroTransformInfo(this._heroTransformInfo.uuid);
        if (heroInfo?.transformLevel == 0) return PopMgr.Ins.show(i18n`当前无特训属性`);

        if (!this._heroTransformInfo) return;
        let data: IHeroTransformAttrDetailPanelData = {
            heroUuid: this._heroTransformInfo.uuid
        }
        UIMgr.Ins.open(HeroTransformAttrDetailPanel, UILayerType.View, data);
        return;
    }

    private _onAdcClick(): void {
        let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
        if (leftTime > 0) {
            PopMgr.Ins.show(i18n('正在冷却中，请稍后'));
            return;
        }
        let maxCount = Number(ConstLO.get("ADReduceHeroTransformProgressTimes").constValue);
        let curTimes = HeroTransformModule.Ins.getTransformInfo()?.adReduceProgressTimes ?? 0;
        if (curTimes >= maxCount) {
            PopMgr.Ins.show(i18n('今日次数已用完'));
            return;
        }

        if (ActivityModule.Ins.haveMonthCard) {
            this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.HeroTransformReward }]);
            return;
        }

        SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.HeroTransformReward });
    }

    private _advPlayFinish(target: any, args: any[]): void {
        let params = args[0];
        let key = params["ad_position"];
        if (key == ADV_FUNTION_NAME.HeroTransformReward) {
            TransformHeroProxy.Ins.ReduceTransformingTimeByADRequest();
        }
    }

    /** 按钮点击：打开加速道具使用界面 */
    private _onClickUseItemBtn() {
        if (!this._heroTransformInfo) return;

        UIMgr.Ins.open(HeroTransformUseItemPanel, UILayerType.View);
    }

    /* ---------- ---------- 事件回调 part begin ---------- ---------- */

    /** 1. 事件监听回调：英雄改造信息变更 */
    private _onHeroUpdate(target: any, args: any[]) {
        return;
    }

    /** 2. 事件监听回调：请求英雄改造信息 */
    private _onRequestHeroInfo(target: any, args: any[]) {
        return;
    }

    /** 3. 事件监听回调：选择改造的英雄 */
    private _onHeroChoose(target: any, args: any[]) {

        this._updateView();
        // 2024年8月6日 屏蔽特效
        // this._spineChoose.source = `heroTransform/ui/heroSubView/spine/ui_chongwugaizao_chuxian/ui_chongwugaizao_chuxian`;
        // this._spineChoose.play(`ui_chongwugaizao_chuxian`, false, true);
        // this._spineChoose.setCompleteListener(() => {
        //     this._spineChoose.setCompleteListener(undefined);

        //     this._updateView();
        // })
        return;
    }

    /** 4. 事件监听回调：改造英雄 */
    private _onHeroTransform(target: any, args: any[]) {
        this._nodeBlock.active = true;

        if (args?.[0]?.[0] == undefined || args?.[0]?.[1] == undefined) return console.error(`读取不到必要数据`);
        let isBreak: boolean = args[0][0];
        let transformLevel: number = args[0][1];

        // 播放一连串特效
        this._spineLight2.source = `heroTransform/ui/heroSubView/spine/ui_chongwugaizao_ruchong_1_02/ui_chongwugaizao_ruchong_1_02`;
        this._spineLight2.play(`ui_chongwugaizao_ruchong_1_02`, false, true);
        this._spineLight2.setCompleteListener(() => {
            this._spineLight2.setCompleteListener(undefined);

            this._spineLight1.source = `heroTransform/ui/heroSubView/spine/ui_chongwugaizao_ruchong_1_01/ui_chongwugaizao_ruchong_1_01`;
            this._spineLight1.play(`ui_chongwugaizao_ruchong_1_01`, false, true);
            this._spineLight1.setCompleteListener(() => {
                this._spineLight1.setCompleteListener(undefined);

                if (isBreak == false) {         // 改造
                    // 2024年8月6日 屏蔽特效
                    this._spineTrans.node.active = false;
                    this._spineTrans.setCompleteListener(undefined);

                    // 打开改造成功界面（和风物志突破成功类似
                    let section = Math.floor(transformLevel / CYCLE);
                    let level = transformLevel % CYCLE;
                    let cur = level * CYCLE + section;
                    let preLabel = HeroTransformUtil.getTransformName(cur);
                    let nextLabel = HeroTransformUtil.getTransformName(cur + 1);
                    let data: IHeroTransformBreakViewData = {
                        heroUuid: this._heroTransformInfo.uuid,
                        heroTransformLevel: transformLevel,
                        preLabel: preLabel,
                        nextLabel: nextLabel,
                        justNextLabel: preLabel == i18n('未特训'),
                    };
                    UIMgr.Ins.open(HeroTransformBreakView, UILayerType.View, data);

                    this._nodeBlock.active = false;
                    this._updateView();
                    
                    // this._spineTrans.node.active = true;
                    // this._spineTrans.source = `toyTransform/ui/mainView/spine/ui_piaozi/ui_piaozi`;
                    // this._spineTrans.setLoadCompletedHandle(() => {
                    //     let bone = this._spineTrans.findBone(`tupochenggong`);
                    //     if (bone) bone.active = false;
                    // });

                    // this._spineTrans.play(`ui_piaozi`, false, true);
                    // this._spineTrans.setCompleteListener(() => {
                    //     this._spineTrans.node.active = false;
                    //     this._spineTrans.setCompleteListener(undefined);

                    //     // 打开改造成功界面（和风物志突破成功类似
                    //     let section = Math.floor(transformLevel / CYCLE);
                    //     let level = transformLevel % CYCLE;
                    //     let cur = level * CYCLE + section;
                    //     let preLabel = HeroTransformUtil.getTransformName(cur);
                    //     let nextLabel = HeroTransformUtil.getTransformName(cur + 1);
                    //     let data: IHeroTransformBreakViewData = {
                    //         heroUuid: this._heroTransformInfo.uuid,
                    //         heroTransformLevel: transformLevel,
                    //         preLabel: preLabel,
                    //         nextLabel: nextLabel,
                    //         justNextLabel: preLabel == '未特训',
                    //     };
                    //     UIMgr.Ins.open(HeroTransformBreakView, UILayerType.View, data);

                    //     this._nodeBlock.active = false;
                    //     this._updateView();
                    // });
                }
                else {      // 突破

                    // 2024年8月6日 屏蔽特效
                    this._spineBreak.node.active = false;
                    let heroInfo = HeroModule.Ins.getHero(this._heroTransformInfo.uuid);
                    if (!HeroTransformUtil.getHeroTransformNextCfg(heroInfo.code, transformLevel + 1)) { // 如果即将满级
                        let data: IHeroTransformFinishViewData = {
                            heroInfo: heroInfo,
                            closeCb: this._onFinishViewClose.bind(this)
                        };
                        UIMgr.Ins.open(HeroTransformFinishView, UILayerType.View, data);
                    }
                    else {
                        let data: IHeroTransformSkillPanelData = {
                            heroUuid: this._heroTransformInfo.uuid
                        };
                        UIMgr.Ins.open(HeroTransformSkillPanel, UILayerType.View, data);
                    }

                    this._nodeBlock.active = false;
                    this._updateView();

                    // this._spineBreak.node.active = true;
                    // this._spineBreak.source = `toyTransform/ui/mainView/spine/ui_piaozi/ui_piaozi`;
                    // this._spineBreak.setLoadCompletedHandle(() => {
                    //     let bone = this._spineBreak.findBone(`gaizaochenggong`);
                    //     if (bone) bone.active = false;
                    // });

                    // this._spineBreak.play(`ui_piaozi`, false, true);
                    // this._spineBreak.setCompleteListener(() => {
                    //     this._spineBreak.node.active = false;
                    //     this._spineBreak.setCompleteListener(undefined);

                    //     let heroInfo = HeroModule.Ins.getHero(this._heroTransformInfo.uuid);
                    //     if (!HeroTransformUtil.getHeroTransformNextCfg(heroInfo.code, transformLevel + 1)) { // 如果即将满级
                    //         let data: IHeroTransformFinishViewData = {
                    //             heroInfo: heroInfo,
                    //             closeCb: this._onFinishViewClose.bind(this)
                    //         };
                    //         UIMgr.Ins.open(HeroTransformFinishView, UILayerType.View, data);
                    //     }
                    //     else {
                    //         let data: IHeroTransformSkillPanelData = {
                    //             heroUuid: this._heroTransformInfo.uuid
                    //         };
                    //         UIMgr.Ins.open(HeroTransformSkillPanel, UILayerType.View, data);
                    //     }

                    //     this._nodeBlock.active = false;
                    //     this._updateView();
                    // });
                }
            });
        });

        return;
    }

    /** 达成金将界面关闭 */
    private _onFinishViewClose(heroInfo: Hero_GameDef_S2C) {
        let data: IHeroTransformSkillPanelData = {
            heroUuid: heroInfo.uuid
        };
        UIMgr.Ins.open(HeroTransformSkillPanel, UILayerType.View, data);
    }

    /** 5. 事件监听回调：获得当前信息 */
    private _onGetCurInfo(target: any, args: any[]) {
        this._updateView();
    }

    /** 6. 事件监听回调：当物品变更 */
    private _onItemUpdate(target: any, args: any[]) {
        this._updateCostProgress();
    }

    private _onAdvCallBack(): void {
        this._updateAdv();
        this._updateTimeOrCost();
    }
}
