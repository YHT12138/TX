import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { CreepLO } from "../../../config/CreepLO";
import { HeroLO } from "../../../config/HeroLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BattleMgr } from "../../battle/BattleMgr";
import { BattleModule } from "../../battle/BattleModule";
import { BattleModuleEventType } from "../../battle/types/BattleModuleEventType";
import { BattleVo } from "../../battle/vos/BattleVo";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../../hero/HeroModule";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { CommonRankShowRewardView } from "../../rank/view/CommonRankShowRewardView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

/**
 * 惊魂挑战（万圣节活动）
 * code =
 * 活动结构:
 */
@RefClass
export class ActView10027 extends ActivityBaseView {
    protected _btn_help: CommonButtonComponent;
    protected _btn_reward: CommonButtonComponent;
    protected _btn_challenge: CommonButtonComponent;
    protected _model: GameSpine;
    protected _lb_time: cc.Label;
    protected _lb_layers: cc.Label;
    // protected _lb_boss_level: cc.Label;
    protected _lb_boss_name: cc.Label;
    protected _killFlag: GameSprite;
    protected _spine_bg_1: GameSpine;
    protected _spine_bg_2: GameSpine;
    protected _rewardList: ListView;
    private _img_bg: GameSprite;
    private _Label_1: GameLabel;


    // 当前进行战斗的uuid
    protected _battleUuid: string = "";
    // 当前循环周期配置
    protected curCycleConfig = undefined;
    // curIndex
    protected _curIndex: number = 0;

    constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView10027";
    }

    init(root: cc.Node): void {
        super.init(root);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._btn_reward = this.ResBase.getComponent("btn_reward", CommonButtonComponent);
        this._btn_challenge = this.ResBase.getComponent("btn_challenge", CommonButtonComponent);
        this._model = this.ResBase.getComponent("model", GameSpine);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._lb_layers = this.ResBase.getComponent("lb_layers", cc.Label);
        this._lb_boss_name = this.ResBase.getComponent("lb_boss_name", cc.Label);
        this._killFlag = this.ResBase.getComponent("killFlag", GameSprite);
        this._spine_bg_1 = this.ResBase.getComponent("spine_bg_1", GameSpine);
        this._spine_bg_2 = this.ResBase.getComponent("spine_bg_2", GameSpine);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(BaseItem);
        // this._lb_boss_level = this.ResBase.getComponent("lb_boss_level", cc.Label);
        this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
        this._Label_1 = this.ResBase.getComponent("Label_1", GameLabel);

    }

    initRunData() {
        super.initRunData();
        this._spine_bg_1.play("ui_wangshengjie_jinghuntiaozhan1", true, true);
        this._spine_bg_1.setCompleteListener(() => {
            this._spine_bg_1.setCompleteListener(null);
        })
        this._spine_bg_2.play("ui_wangshengjie_jinghuntiaozhan2", true, true);
        this._spine_bg_2.setCompleteListener(() => {
            this._spine_bg_2.setCompleteListener(null);
        })
    }

    addEvents(): void {
        super.addEvents();
        // 挑战
        this._btn_challenge.addListener(BtnEventType.OnTouchEnd, this._onChallengeBarrierBtnHandler, this);

        this._btn_help.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnHandler, this);
        this._btn_reward.addListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnHandler, this);
        /**
         * 战斗模块
         */
        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeExtremeBattle, this._onChallengeBattleHandler, this);
        BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeExtremeBattle);

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updateModelAndInfo, this);
    }

    removeEvents(): void {
        super.removeEvents();
        this._btn_challenge.removeListener(BtnEventType.OnTouchEnd, this._onChallengeBarrierBtnHandler, this);

        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnHandler, this);
        this._btn_reward.removeListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnHandler, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeExtremeBattle, this._onChallengeBattleHandler, this);
        BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeExtremeBattle);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updateModelAndInfo, this);
    }

    updateView(args: any): void {
        super.updateView(args);

        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据，code:", this.code);
            return;
        }
        //@ts-ignore
        if (this.code == 9027) {
            this._img_bg.source = 'activity/ui/10027/qm_bg_boss'
            this._Label_1.string = 'Boss挑战'
        }
        else {
            this._img_bg.source = 'activity/ui/10027/kx_bg_kxtz'
            this._Label_1.string = '开学挑战'
        }

        let curCycle = data.curCycle || 1;
        let config = info.config;
        for (let index in config[1]) {
            let item = config[1][index];
            if (item[0] == curCycle) {
                this.curCycleConfig = item[1]
            }
        }
        if (!this.curCycleConfig) {
            console.error("活动数据错误，code:", this.code);
            return;
        }

        // 倒计时
        this.decorateTimer(this._lb_time);
        // 更新模型或…
        this.updateModelAndInfo()
    }

    /**
     * 更新模型或…
     */
    updateModelAndInfo() {
        let heroCfg: HeroLO = null;

        let data = ActivityModule.Ins.getData(this.code);
        let info = ActivityModule.Ins.getInfo(this.code);
        this._curIndex = data.currentId - 1;
        this._killFlag.node.active = false;
        this._btn_challenge.label.string = i18n("挑战");
        UIUtils.setGrey(this._btn_challenge.node, false);

        let layerId = data.currentId;
        if (this._curIndex > this.curCycleConfig.length - 1) {
            this._killFlag.node.active = true
            layerId = this.curCycleConfig.length;
            this._curIndex = this.curCycleConfig.length - 1;
            this._btn_challenge.label.string = i18n("挑战完毕");
            UIUtils.setGrey(this._btn_challenge.node, true);
        }

        this._lb_layers.string = i18n`当前层数：${layerId}/${this.curCycleConfig.length}`;

        if (this.curCycleConfig[this._curIndex]) {

            let rewardConfig = this.curCycleConfig[this._curIndex][3];
            this._rewardList.dataProvider = GeneralConfig.convertRewardList(rewardConfig);
            let arr = GeneralConfig.convertRewardList(rewardConfig);

            let creeps = this.curCycleConfig[this._curIndex][2];
            if (creeps) {
                this._model.node.opacity = 255;
                this._model.node.scaleX = this._model.node.scaleY = 0.8
                let creepsCodeTmpObj = JSON.parse(creeps);
                let creep = creepsCodeTmpObj[0][0];
                creepsCodeTmpObj.forEach(item => {
                    item[1] && (creep = item[0])
                });
                let creepConfig = CreepLO.get(creep);
                creepConfig && (heroCfg = HeroLO.get(creepConfig.heroId));
                if (heroCfg) {
                    let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, creepConfig.heroId) as HeroDataLoader;
                    this._model.setLoadCompletedHandle(() => {
                        this._model.play(ROLE_ACTION.DJ, true, true);
                        this._model.setLoadCompletedHandle(null);
                    });
                    this._model.qualityLevel = MODEL_QUALITY.HIGH;
                    this._model.source = heroDataLoader.model;
                    let preName = '开学'
                    //@ts-ignore
                    if (this.code == 9027) {
                        preName = 'Boss'
                    }
                    this._lb_boss_name.string = i18n`${preName}.${HeroModule.Ins.getHeroNameFromLo(heroCfg)}`;
                    // this._lb_boss_level.string = `Lv.${heroCfg.initStar}`;
                }
            }
        }
    }

    /**
     * 点击挑战
     */
    private _onChallengeBarrierBtnHandler() {
        if (this.data.currentId > this.curCycleConfig.length) {
            PopMgr.Ins.show(i18n("已通关"));
            return;
        }
        ActivityModule.Ins.doCommonOperation({
            code: this.code,
        });
    }

    /**
     * 发起挑战回调
     */
    private _onChallengeBattleHandler(target: BattleMgr, args: [string]) {
        // 战斗标识
        let uuid = args[0];
        this._battleUuid = uuid;
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeExtremeBattle);
    }

    /**
     * 战斗界面关闭
     */
    private _onCloseBattleResultView(target: BattleModule, args: [BattleVo]) {
        let vo = args[0];
        if (!vo || vo.uuid != this._battleUuid) return

        BattleModule.Ins.setDefaultResultView(EBattleType_Battle_Enum.EBattleTypeExtremeBattle, false);
    }

    /**
     * 打开玩法说明
     */
    private _onHelpBtnHandler(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0))
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    /**
     * 打开奖励详情
     */
    private _onRewardDetailBtnHandler(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: `FrightChallengeRewards_${this.code}` });
    }

    protected onClose(): void {
        super.onClose();
        UIUtils.setGrey(this._btn_challenge.node, false);
    }
}