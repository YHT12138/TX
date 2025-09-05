/*
 * @Author: yg
 * @Date: 2022/11/22
 * @Description: 
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { UnequalProgressBar } from "../../../component/ui/progressBar/UnequalProgressBar";
import { QualifyingBattleTimesLO } from "../../../config/QualifyingBattleTimesLO";
import { QualifyingLevelLO } from "../../../config/QualifyingLevelLO";
import { VipLO } from "../../../config/VipLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { MathUtils } from "../../../core/utils/MathUtils";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { Mathf } from "../../../extension/basecore/Mathf";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { RoleSpine } from "../../../extension/game/RoleSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { ShopType_Shop_Enum } from "../../../proxy/proto/ShopProto";
import { QualifyingProxy } from "../../../proxy/proxy/QualifyingProxy";
import { ActivityModule } from "../../activity/ActivityModule";
import { BattleMgr } from "../../battle/BattleMgr";
import { BattleModule } from "../../battle/BattleModule";
import { BattleModuleEventType } from "../../battle/types/BattleModuleEventType";
import { BattleVo } from "../../battle/vos/BattleVo";
import { BattleFormationComponent } from "../../battleFormation/components/BattleFormationComponent";
import { CommonModule } from "../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../../common/view/CommonBuyTimesPanel";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { PlayerModule } from "../../player/PlayerModule";
import { CommonRankAndRewardPanelViewType, RankAndRewardConfig } from "../../rank/types/RankEnumType";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { ShopMgr } from "../../shop/ShopMgr";
import { IQualifyingMainViewChallengeRewardItemData, QualifyingMainViewChallengeRewardItem } from "../items/QualifyingMainViewChallengeRewardItem";
import { IQualifyingMainViewPromotionItemData, QualifyingMainViewPromotionItem } from "../items/QualifyingMainViewPromotionItem";
import { QualifyingStageItem } from "../items/QualifyingStageItem";
import { QualifyingModule } from "../QualifyingModule";
import { PromotionState, QualifyingStage } from "../types/QualifyingEnum";
import { QualifyingModuleEventType } from "../types/QualifyingModuleEventType";
import { QualifyingUtils } from "../utils/QualifyingUtils";
import { IQualifyHonourRankViewData, QualifyHonourRankView } from "./QualifyHonourRankView";
import { QualifyingHangUpDetailView } from "./QualifyingHangUpDetailView";
import { QualifyingHangUpRatioView } from "./QualifyingHangUpRatioView";
import { QualifyingLevelUpdateView } from "./QualifyingLevelUpdateView";
import { IQualifyingMatchViewData, QualifyingMatchView } from "./QualifyingMatchView";
import { QualifyingRcordView } from "./QualifyingRcordView";
import { QualifyingStageRewardView } from "./QualifyingStageRewardView";

export interface IQualifyingMainViewData {
    activityCode?: number
}

@RefClass
export class QualifyingMainView extends BaseView {
    private _remainTime: cc.Label;
    private _battleBg: GameSprite;
    private _battleEffect: GameSpine;
    private _helpBtn: CommonButtonComponent;
    private _rankBtn: CommonButtonComponent;
    private _rewardBtn: CommonButtonComponent;
    private _rewardBtnRedParent: cc.Node;
    private _recordBtn: CommonButtonComponent;
    private _qualifyingStageItem: QualifyingStageItem;
    private _promotionGp: cc.Node;
    private _promotionTips: cc.Label;
    private _promotionList: ListView;
    private _hangUpGp: cc.Node;
    private _hangUpRewardImg: GameSprite;
    private _hangUpRewardBtn: GameButton;
    private _hangUpRewardFullImg: GameSprite;
    private _hangUpTime: cc.Label;
    private _hangUpPb: cc.ProgressBar;
    private _curChallengeTime: cc.Label;
    private _totalChallengeTime: cc.Label;
    private _myRankTips: cc.Label;
    private _myRank: cc.Label;
    private _myScore: cc.Label;
    private _challengePb: UnequalProgressBar;
    private _challengeRewardList: ListView;
    private _matchBtn: ColorCostBtnComponent;
    private _matchBtnChallengeTImes: cc.Label;
    private _closeBtn: GameButton;
    private _remainTimeTips: cc.Label;
    private _hangUpEffect: GameSpine;
    private _battleBgChangeEffect: GameSpine;
    private _dailyChallengeRewardGp: cc.Node;
    private _dailyChallengeRewardBg: cc.Node;
    private _dailyChallengeRewardList: ListView;
    private _battleFormationComponent: BattleFormationComponent;
    private _areaTxt: GameLabel;
    private _shopBtn: CommonButtonComponent;
    private _ratioRewardIcon: GameSprite;
    private _ratioRewardNum: cc.Label;
    private _honourRankBtn: CommonButtonComponent;

    private _titleBgWidget: cc.Widget;
    private _countDownGpWidget: cc.Widget;
    private _btnGpWidget: cc.Widget;
    private _matchBtnWidget: cc.Widget;
    private _closeBtnGpWidget: cc.Widget;
    private _formationGpWidget: cc.Widget;

    private _remainTimer: number;
    private _rewardTimer: number;

    private _blockRefresh: boolean;

    private _actCode: number;

    private _roleSpine_left: RoleSpine;
    private _roleSpine_right: RoleSpine;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyingMainView";
        this.isOpaque = true;
        // this.ignoreWidgetTopAdjust = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._remainTime = this.ResBase.getComponent("remainTime", cc.Label);
        this._battleBg = this.ResBase.getComponent("battleBg", GameSprite);
        this._battleEffect = this.ResBase.getComponent("battleEffect", GameSpine);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._rankBtn = this.ResBase.getComponent("rankBtn", CommonButtonComponent);
        this._rewardBtn = this.ResBase.getComponent("rewardBtn", CommonButtonComponent);
        this._rewardBtnRedParent = this.ResBase.getNode("rewardBtnRedParent");
        this._recordBtn = this.ResBase.getComponent("recordBtn", CommonButtonComponent);
        this._qualifyingStageItem = this.ResBase.getComponent("qualifyingStageItem", QualifyingStageItem);
        this._promotionGp = this.ResBase.getNode("promotionGp");
        this._promotionTips = this.ResBase.getComponent("promotionTips", cc.Label);
        this._promotionList = this.ResBase.getComponent("promotionList", ListView);
        this._promotionList.setItemComponent(QualifyingMainViewPromotionItem);
        this._hangUpGp = this.ResBase.getNode("hangUpGp");
        this._hangUpRewardImg = this.ResBase.getComponent("hangUpRewardImg", GameSprite);
        this._hangUpRewardBtn = this.ResBase.getComponent("hangUpRewardImg", GameButton);
        this._hangUpRewardFullImg = this.ResBase.getComponent("hangUpRewardFullImg", GameSprite);
        this._hangUpTime = this.ResBase.getComponent("hangUpTime", cc.Label);
        this._hangUpPb = this.ResBase.getComponent("hangUpPb", cc.ProgressBar);
        this._curChallengeTime = this.ResBase.getComponent("curChallengeTime", cc.Label);
        this._totalChallengeTime = this.ResBase.getComponent("totalChallengeTime", cc.Label);
        this._myRankTips = this.ResBase.getComponent("myRankTips", cc.Label);
        this._myRank = this.ResBase.getComponent("myRank", cc.Label);
        this._myScore = this.ResBase.getComponent("myScore", cc.Label);
        this._challengePb = this.ResBase.getComponent("challengePb", UnequalProgressBar);
        this._challengeRewardList = this.ResBase.getComponent("challengeRewardList", ListView);
        this._challengeRewardList.setItemComponent(QualifyingMainViewChallengeRewardItem);
        this._matchBtn = this.ResBase.getComponent("matchBtn", ColorCostBtnComponent);
        this._matchBtnChallengeTImes = this.ResBase.getComponent("matchBtnChallengeTImes", cc.Label);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._remainTimeTips = this.ResBase.getComponent("remainTimeTips", cc.Label);
        this._hangUpEffect = this.ResBase.getComponent("hangUpEffect", GameSpine);
        this._battleBgChangeEffect = this.ResBase.getComponent("battleBgChangeEffect", GameSpine);
        this._dailyChallengeRewardGp = this.ResBase.getNode("dailyChallengeRewardGp");
        this._dailyChallengeRewardBg = this.ResBase.getNode("dailyChallengeRewardBg");
        this._dailyChallengeRewardList = this.ResBase.getComponent("dailyChallengeRewardList", ListView);
        this._dailyChallengeRewardList.setItemComponent(BaseItem);
        this._battleFormationComponent = this.ResBase.getComponent("battleFormationComponent", BattleFormationComponent);
        this._areaTxt = this.ResBase.getComponent("areaTxt", GameLabel);
        this._shopBtn = this.ResBase.getComponent("shopBtn", CommonButtonComponent);
        this._ratioRewardIcon = this.ResBase.getComponent("ratioRewardIcon", GameSprite);
        this._ratioRewardNum = this.ResBase.getComponent("ratioRewardNum", cc.Label);
        this._honourRankBtn = this.ResBase.getComponent("honourRankBtn", CommonButtonComponent);

        this._titleBgWidget = this.ResBase.getComponent("titleBg", cc.Widget);
        this._countDownGpWidget = this.ResBase.getComponent("countDownGp", cc.Widget);
        this._btnGpWidget = this.ResBase.getComponent("btnGp", cc.Widget);
        this._matchBtnWidget = this.ResBase.getComponent("matchBtn", cc.Widget);
        this._closeBtnGpWidget = this.ResBase.getComponent("closeBtnGp", cc.Widget);
        this._formationGpWidget = this.ResBase.getComponent("formationGp", cc.Widget);

        this._roleSpine_left = this.ResBase.getComponent("roleSpine_left", RoleSpine);
        this._roleSpine_right = this.ResBase.getComponent("roleSpine_right", RoleSpine);

        // 2024年7月16日 屏蔽动画
        // this._battleEffect.source = `qualifying/ui/spine/common_paiweisai/common_paiweisai`;
        // this._battleEffect.play('pk', true, true);

        // this._qualifyingStageItem.isTopStar = false;
        // this._qualifyingStageItem.showStageNameBg = false;
        this._qualifyingStageItem.starNumFontSize = 32;

        // this._battleFormationComponent.moduleId = MODULE_Common_Enum.Qualifying;
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._rankBtn.addListener(BtnEventType.OnTouchTap, this._onClickRankBtn, this);
        this._rewardBtn.addListener(BtnEventType.OnTouchTap, this._onClickRewardBtn, this);
        this._recordBtn.addListener(BtnEventType.OnTouchTap, this._onClickRecordBtn, this);
        this._hangUpRewardBtn.addListener(BtnEventType.OnTouchTap, this._onClickHangUpRewardBtn, this);
        this._matchBtn.addListener(BtnEventType.OnTouchTap, this._onClickMatchBtn, this);
        this._shopBtn.addListener(BtnEventType.OnTouchTap, this._onClickShopBtn, this);
        this._honourRankBtn.addListener(BtnEventType.OnTouchTap, this._onClickHonourRankBtn, this);
        NoticeMgr.Ins.addNoticeListener(NoticeType.QualifyingAddRed, this._honourRankBtn.node.children[1], { scale: 1 })

        this._dailyChallengeRewardGp.on(cc.Node.EventType.TOUCH_START, this._onDailyChallengeRewardGpClick, this);

        QualifyingModule.Ins.addListener(QualifyingModuleEventType.InfoUpdate, this._onQualifyingInfoUpdate, this);
        QualifyingModule.Ins.addListener(QualifyingModuleEventType.BattleRecordUpdate, this._onBattleRecordUpdate, this);

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeQualifying);

        UIMgr.Ins.addListener(UIEventType.Close, this._onViewClose, this);

        NoticeMgr.Ins.addNoticeListener(NoticeType.QualifyingRewardEntrance, this._rewardBtnRedParent, { scale: 1 });
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._rankBtn.removeListener(BtnEventType.OnTouchTap, this._onClickRankBtn, this);
        this._rewardBtn.removeListener(BtnEventType.OnTouchTap, this._onClickRewardBtn, this);
        this._recordBtn.removeListener(BtnEventType.OnTouchTap, this._onClickRecordBtn, this);
        this._hangUpRewardBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHangUpRewardBtn, this);
        this._matchBtn.removeListener(BtnEventType.OnTouchTap, this._onClickMatchBtn, this);
        this._shopBtn.removeListener(BtnEventType.OnTouchTap, this._onClickShopBtn, this);
        this._honourRankBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHonourRankBtn, this);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.QualifyingAddRed)

        this._dailyChallengeRewardGp.off(cc.Node.EventType.TOUCH_START, this._onDailyChallengeRewardGpClick, this);

        QualifyingModule.Ins.removeListener(QualifyingModuleEventType.InfoUpdate, this._onQualifyingInfoUpdate, this);
        QualifyingModule.Ins.removeListener(QualifyingModuleEventType.BattleRecordUpdate, this._onBattleRecordUpdate, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeQualifying);

        UIMgr.Ins.removeListener(UIEventType.Close, this._onViewClose, this);

        NoticeMgr.Ins.removeNoticeListener(NoticeType.QualifyingRewardEntrance);

        // 兼容活动界面
        this._clear();
    }

    public updateView(arg?: IQualifyingMainViewData): void {
        super.updateView(arg);
        this._actCode = arg?.activityCode ?? 0;
        this._blockRefresh = false;
        this._updateWidgetState();
        this._initAnimState();
        this._updateRemainTime();
        this._updateBattleGp();
        this._updateStageItem();
        this._updatePromotionGp();
        this._updateHangUpGp();
        this._updateInfoGp();
        this._updateMatchBtnState();
        this._updateArea();

        this._dailyChallengeRewardGp.active = false;
        let showRank = QualifyingModule.Ins.isShowRank;
        this._rankBtn.node.active = showRank;
        this._myRankTips.node.active = showRank;
        this._myRank.node.active = showRank;

        this._roleSpine_left.source = "model/XNK_JS_01/XNK_JS_01";
		this._roleSpine_right.source = "model/XM_HQ_01/XM_HQ_01";
    }

    private _updateWidgetState(): void {
        if (this._actCode) {
            this._matchBtnWidget.bottom = 10;
            this._formationGpWidget.bottom = 65;
            this._countDownGpWidget.top = 37;
            this._closeBtn.node.active = false;
            this._titleBgWidget.node.active = false;
        } else {
            this._matchBtnWidget.bottom = 152;
            this._formationGpWidget.bottom = 195;
            this._countDownGpWidget.top = 215;
            this._closeBtn.node.active = true;
            this._titleBgWidget.node.active = true;
        }
        this._closeBtnGpWidget.bottom = this._formationGpWidget.bottom;
        this._matchBtnWidget.updateAlignment();
        this._formationGpWidget.updateAlignment();
        this._closeBtnGpWidget.updateAlignment();
        this._countDownGpWidget.updateAlignment();
    }

    private _initAnimState(): void {
        this._battleBg.node.opacity = 255;
        this._battleBgChangeEffect.node.active = false;
        this._battleEffect.node.active = true;
    }

    private _updateRemainTime(): void {
        if (!this._remainTimer) {
            this._remainTimer = TimeMgr.Ins.callInterval(1, this._updateRemainTime.bind(this));
        }
        let left = 0;
        if (this._actCode) {
            let endDt = ActivityModule.Ins.getActivityEndDt(this._actCode);
            let serverTime = TimerManager.Ins.getServerTime();
            left = endDt - serverTime;
            this._remainTimeTips.string = i18n('距离活动结束：');
        } else {
            let openInfo = QualifyingUtils.getQualifyingOpenInfo();
            if (openInfo.stage == QualifyingStage.WaitOpen) {
                this._remainTimeTips.string = i18n('距离赛季开始：');
                left = openInfo.leftNextOpenTime;
            } else {
                this._remainTimeTips.string = i18n('距离赛季结算：');
                left = openInfo.leftEndTime;
            }
        }
        this._remainTime.string = TimerManager.Ins.getFormatBySecond3(left);
    }

    private _updateBattleGp(): void {
        if (this._blockRefresh) return;

        let level = QualifyingModule.Ins.info?.level ?? 1;
        let cfg = QualifyingUtils.getLevelCfg(level);
        this._battleBg.source = `qualifying/ui/${cfg?.battleBg || 'pw_img_qingtong'}`;
    }

    private _updateStageItem(): void {
        if (this._blockRefresh) return;

        let level = QualifyingModule.Ins.info?.level ?? 1;
        this._qualifyingStageItem.level = level;
    }

    private _updatePromotionGp(): void {
        if (this._blockRefresh) return;

        let level = QualifyingModule.Ins.info?.level ?? 1;
        let cfg = QualifyingUtils.getLevelCfg(level);
        let promotioTimes = cfg.promotioTimes;
        if (promotioTimes) {
            this._promotionGp.active = true;
            let mid = promotioTimes / 2;
            this._promotionTips.string = i18n`${promotioTimes}局${promotioTimes % 2 == 0 ? mid : Math.ceil(mid)}胜可晋级`;
            let listData: IQualifyingMainViewPromotionItemData[] = [];
            let promotio = QualifyingModule.Ins.info?.promotio;
            for (let i = 0; i < promotioTimes; ++i) {
                listData.push({ state: promotio?.get(i) ?? PromotionState.WaitBattle });
            }
            this._promotionList.dataProvider = listData;
        } else {
            this._promotionGp.active = false;
        }
    }

    private _updateHangUpGp(): void {
        let info = QualifyingModule.Ins.info;
        let level = info?.level ?? 1;
        let cfg = QualifyingUtils.getLevelCfg(level);
        if (cfg.hangUpMaxDuration <= 0) {
            this._hangUpGp.active = false;
            return;
        }
        if (!this._rewardTimer) {
            this._rewardTimer = TimeMgr.Ins.callInterval(1, this._updateHangUpGp.bind(this));
        }
        this._hangUpGp.active = true;
        let lHangUpTargetedDt = info?.lHangUpTargetedDt ?? Number.MAX_SAFE_INTEGER;
        let serverTime = TimerManager.Ins.getServerTime();
        let maxHangUpTime = cfg.hangUpMaxDuration;
        let hangUpTime = Mathf.clamp(serverTime - lHangUpTargetedDt, 0, maxHangUpTime);
        let hangUpImgSource = 'pw_icon_baoxiang1';
        let hangUpEffectSource = 'ui_leitai_xiangzi';
        if (hangUpTime >= maxHangUpTime) {
            hangUpImgSource = 'pw_icon_baoxiang4';
            hangUpEffectSource = 'ui_leitai_xingxing';
        } else if (hangUpTime >= (60 * 60)) {
            hangUpImgSource = 'pw_icon_baoxiang3';
            hangUpEffectSource = 'ui_leitai_xingxing';
        } else if (hangUpTime >= (20 * 60)) {
            hangUpImgSource = 'pw_icon_baoxiang2';
            hangUpEffectSource = 'ui_leitai_xingxing_3';
        } else if (hangUpTime >= cfg.hangUpCd) {
            hangUpImgSource = 'pw_icon_baoxiang1';
            hangUpEffectSource = 'ui_leitai_xingxing_2';
        }
        this._hangUpRewardFullImg.node.active = hangUpTime >= maxHangUpTime;
        this._hangUpRewardImg.source = hangUpImgSource ? `qualifying/ui/auto/${hangUpImgSource}` : '';
        this._hangUpEffect.source = hangUpEffectSource ? `qualifying/ui/spine/${hangUpEffectSource}/${hangUpEffectSource}` : '';
        hangUpEffectSource && this._hangUpEffect.play(hangUpEffectSource, true);
        this._hangUpTime.string = TimerManager.Ins.getFormatBySecond1(hangUpTime);
        this._hangUpPb.progress = hangUpTime / maxHangUpTime;

        let rewardRate = 60 * 60 / cfg.hangUpCd;
        let rewardLoader = cfg.hangUpRewards.entites.get(0);
        this._ratioRewardIcon.source = rewardLoader.icon;
        this._ratioRewardNum.string = i18n`${rewardLoader.num * rewardRate}/小时`;
    }

    private _updateInfoGp(): void {
        let info = QualifyingModule.Ins.info;
        let rank = info?.cRank ?? 0;
        this._myRank.string = rank > 0 ? rank.toString() : i18n('未上榜');
        let grade = info?.grade ?? 0;
        this._myScore.string = grade.toString();
        let todayChallengeTime = info?.hDailyBattleTimes ?? 0;
        this._curChallengeTime.string = todayChallengeTime.toString();
        let maxRewardChallengeTimes = 0;
        let sections: number[] = [];
        let listData: IQualifyingMainViewChallengeRewardItemData[] = [];
        QualifyingBattleTimesLO.store.foreach((code, cfg, index) => {
            let needChallengeTimes = cfg.key;
            sections.push(needChallengeTimes);
            listData.push({ cfg: cfg, index: index + 1, onClickItem: this._onDailyChallengeRewardItemClick.bind(this) });
            if (needChallengeTimes > maxRewardChallengeTimes) maxRewardChallengeTimes = needChallengeTimes;
        });
        this._totalChallengeTime.string = maxRewardChallengeTimes.toString();
        this._challengePb.sections = sections;
        this._challengePb.maxValue = maxRewardChallengeTimes;
        this._challengePb.curValue = todayChallengeTime;
        let maxWidth = this._challengePb.progress.totalLength;
        let sectionWidth = maxWidth / sections.length;
        this._challengeRewardList.content.paddingLeft = sectionWidth;
        this._challengeRewardList.content.spacingX = sectionWidth;
        this._challengeRewardList.dataProvider = listData;
    }

    private _updateMatchBtnState(): void {
        let canBattleTime = QualifyingModule.Ins.info?.cBattleTimes ?? 0;
        this._matchBtnChallengeTImes.string = `${canBattleTime}/${QualifyingModule.Ins.dailyFreeChallengeCount}`;
    }

    private _updateArea(): void {
        let area = QualifyingModule.Ins.qualifyingArea;
        this._areaTxt.string = i18n`第${MathUtils.formatNumToCharacter(area)}赛区`;
    }

    private _playBattleBgChangeAnim(): void {
        this._battleBgChangeEffect.node.active = true;
        this._battleEffect.node.active = false;
        this._hangUpGp.active = false;
        let effect = `qualifying/ui/spine/ui_leitai_gaojie/ui_leitai_gaojie`;
        let onEffectLoad = () => {
            this._battleBgChangeEffect.setLoadCompletedHandle(null);
            TimeMgr.Ins.callLater(0.3, () => {
                this._battleBg.node.opacity = 0;
                this._updateBattleGp();
            })
        }
        if (this._battleBgChangeEffect.source != effect) {
            this._battleBgChangeEffect.source = effect;
            this._battleBgChangeEffect.setLoadCompletedHandle(onEffectLoad);
        } else {
            onEffectLoad();
        }
        this._battleBgChangeEffect.play('ui_leitai_gaojie', false, true);
        this._battleBgChangeEffect.setCompleteListener(() => {
            this._battleBgChangeEffect.setCompleteListener(null);
            this._battleBg.node.opacity = 255;
            this._battleBgChangeEffect.node.active = false;
            this._battleEffect.node.active = true;
            this._battleEffect.play('pk', true, true);
            // 动画完成，刷新界面
            this._onQualifyingInfoUpdate(QualifyingModule.Ins, []);
        });
    }

    private _playPromotionAnim(index: number, isWin: boolean, cb?: Function): void {
        if (this._promotionGp.active) {
            let node = this._promotionList.content.node.children[index];
            if (node.active) {
                if (isWin) {
                    node.getComponent(QualifyingMainViewPromotionItem).doWinAnim(cb);
                } else {
                    node.getComponent(QualifyingMainViewPromotionItem).doFailAnim(cb);
                }
            }
        }
    }

    private _onDailyChallengeRewardItemClick(cfg: QualifyingBattleTimesLO, index: number): void {
        let openInfo = QualifyingUtils.getQualifyingOpenInfo();
        if (openInfo.stage != QualifyingStage.Open) {
            PopMgr.Ins.show(i18n('赛季未开始'));
            return;
        }
        if (QualifyingModule.Ins.isDailyChallengeRewardReceived(cfg.code)) {
            PopMgr.Ins.show(i18n('该奖励已领取'));
            this._showRewardPop(cfg, index);
        } else {
            let todayChallengeTime = QualifyingModule.Ins.info?.hDailyBattleTimes ?? 0;
            if (todayChallengeTime >= cfg.key) {
                QualifyingProxy.Ins.ReceiveBattleTimesRewardRequest({ code: cfg.code }, []);
            } else {
                PopMgr.Ins.show(i18n`今日挑战${cfg.key}次可领取`);
                this._showRewardPop(cfg, index);
            }
        }
    }

    private _showRewardPop(cfg: QualifyingBattleTimesLO, index: number): void {
        this._dailyChallengeRewardGp.active = true;

        let rewards = cfg.rewards.entites.getArray();
        this._dailyChallengeRewardList.dataProvider = rewards;
        this._dailyChallengeRewardBg.width = (this._dailyChallengeRewardList.item.width * this._dailyChallengeRewardList.dataProvider.length + (this._dailyChallengeRewardList.dataProvider.length - 1) * this._dailyChallengeRewardList.node.getComponent(cc.Layout).spacingX) * this._dailyChallengeRewardList.node.scale + 44;

        let challengeItemNode = this._challengeRewardList.getItemNodeByIndex(index);
        if (!challengeItemNode) return;

        // 设置奖励框位置，并且约束其不超过屏幕
        let halfOfBgWidth = this._dailyChallengeRewardBg.width / 2;
        let halfOfRootwidth = this.root.width / 2;
        let minX = -(halfOfRootwidth - halfOfBgWidth);
        let maxX = halfOfRootwidth - halfOfBgWidth;
        let itemNodePos2RootPos = this._dailyChallengeRewardGp.convertToNodeSpaceAR(challengeItemNode.convertToWorldSpaceAR(cc.v2(0, 0)));
        this._dailyChallengeRewardBg.x = Mathf.clamp(itemNodePos2RootPos.x, minX, maxX);;
        this._dailyChallengeRewardBg.y = itemNodePos2RootPos.y + 30;
    }

    private _onQualifyingInfoUpdate(target: QualifyingModule, args: any[]): void {
        this._updateBattleGp();
        this._updateStageItem();
        this._updatePromotionGp();
        this._updateHangUpGp();
        this._updateInfoGp();
        this._updateMatchBtnState();
    }

    private _onBattleRecordUpdate(target: QualifyingModule, args: any[]): void {
        this._blockRefresh = true;
    }

    private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeQualifying) {
            let oldInfo = QualifyingModule.Ins.oldInfo;
            let newInfo = QualifyingModule.Ins.info;
            if (!oldInfo || !newInfo) {
                this._blockRefresh = false;
                return;
            }
            let oldLevel = oldInfo.level ?? 1;
            let newLevel = newInfo.level ?? 1;
            if (oldLevel == newLevel) {
                // 晋级赛数据变更
                let abnormal = true;
                let promotio = newInfo.promotio;
                if (promotio?.length) {
                    for (let i = promotio.length - 1; i >= 0; --i) {
                        let state = promotio.get(i);
                        if (state != PromotionState.WaitBattle) {
                            abnormal = false;
                            this._playPromotionAnim(i, state == PromotionState.Succ);
                            break;
                        }
                    }
                }
                this._blockRefresh = false;
                if (abnormal) {
                    // 服务端数据错误，等级未变化且没有晋级赛数据，直接刷新界面
                    this._onQualifyingInfoUpdate(QualifyingModule.Ins, []);
                }
            } else {
                let promotio = oldInfo.promotio;
                if (promotio?.length) {
                    // 晋级赛结束
                    let oldCfg = QualifyingLevelLO.get(oldLevel);
                    for (let i = 0; i < promotio.length; ++i) {
                        let state = promotio.get(i);
                        if (state == PromotionState.WaitBattle) {
                            this._playPromotionAnim(i, oldCfg.nextCode == newLevel, () => {
                                UIMgr.Ins.open(QualifyingLevelUpdateView, UILayerType.View);
                            });
                            break;
                        }
                    }
                } else {
                    // 等级提升
                    let oldCfg = QualifyingUtils.getLevelCfg(oldInfo.level);
                    let newCfg = QualifyingUtils.getLevelCfg(newInfo.level);
                    // 段位特效变更才展示升级界面
                    if (oldCfg.stageEffect != newCfg.stageEffect) {
                        UIMgr.Ins.open(QualifyingLevelUpdateView, UILayerType.View);
                    } else {
                        let endCb = () => {
                            this._blockRefresh = false;
                            this._onQualifyingInfoUpdate(QualifyingModule.Ins, []);
                        };
                        if (oldCfg.stars != newCfg.stars) {
                            // 同阶升星或降星，注意这里的时序，动画需要在star赋值data后进行，OpenAnimationDone时可认为已满足
                            if (oldCfg.stars < newCfg.stars) {
                                this._qualifyingStageItem.playUpStarAnim(oldCfg.stars, endCb);
                            } else {
                                this._qualifyingStageItem.playDownStarAnim(newCfg.stars, endCb);
                            }
                        } else {
                            endCb();
                        }
                    }
                }
            }
        }
    }

    private _onViewClose(target: UIMgr, args: [string]): void {
        let className = args[0];
        if (className && className == ClassUtils.getClassName(QualifyingLevelUpdateView)) {
            this._blockRefresh = false;
            let oldLevel = QualifyingModule.Ins.oldInfo?.level ?? 1;
            let newLevel = QualifyingModule.Ins.info?.level ?? 1;
            let oldCfg = QualifyingUtils.getLevelCfg(oldLevel);
            let newCfg = QualifyingUtils.getLevelCfg(newLevel);
            if (oldCfg && newCfg && oldCfg.battleBg != newCfg.battleBg) {
                this._playBattleBgChangeAnim();
            } else {
                // 动画完成，刷新界面
                this._onQualifyingInfoUpdate(QualifyingModule.Ins, []);
            }
        }
    }

    private _onClickHelpBtn(): void {
        let moduleId = MODULE_Common_Enum.Qualifying;
        if (this._actCode) {
            moduleId = ActivityModule.Ins.getActivityModuleId(this._actCode);
        }
        let vo: CommonRulerHelperViewVo = {
            moduleId: moduleId,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onClickRankBtn(): void {
        let openInfo = QualifyingUtils.getQualifyingOpenInfo();
        if (openInfo.stage != QualifyingStage.Open) {
            PopMgr.Ins.show(i18n('赛季未开始'));
            return;
        }
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: 'QualifyingRank' });
    }

    private _onClickRewardBtn(): void {
        let openInfo = QualifyingUtils.getQualifyingOpenInfo();
        if (openInfo.stage != QualifyingStage.Open) {
            PopMgr.Ins.show(i18n('赛季未开始'));
            return;
        }
        let config: RankAndRewardConfig[] = [];
        if (QualifyingModule.Ins.isShowRank) {
            config.push({
                viewType: CommonRankAndRewardPanelViewType.REWARD,
                rankType: RankingType_Ranking_Enum.RankingTypeServerQualifying,
                titleStr: "赛季奖励",
                tabTxt: "赛季奖励",
            })
        }
        config.push({
            viewType: CommonRankAndRewardPanelViewType.REWARD,
            rankType: RankingType_Ranking_Enum.RankingTypeServerQualifying,
            tabbarData: {
                text: i18n("段位奖励"),
                notice: NoticeType.QualifyingHLevelReward,
                backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
                background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
            },
            viewClass: QualifyingStageRewardView
        })
        let level = QualifyingModule.Ins.info?.level ?? 1;
        let cfg = QualifyingUtils.getLevelCfg(level);
        let showHangUpReward = cfg.hangUpMaxDuration > 0;
        if (showHangUpReward) {
            config.push({
                viewType: CommonRankAndRewardPanelViewType.REWARD,
                rankType: RankingType_Ranking_Enum.RankingTypeServerQualifying,
                tabTxt: i18n("挂机效率"),
                viewClass: QualifyingHangUpRatioView
            })
        }
        if (config.length) {
            UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { viewConfig: config });
        }
    }

    private _onClickRecordBtn(): void {
        let openInfo = QualifyingUtils.getQualifyingOpenInfo();
        if (openInfo.stage != QualifyingStage.Open) {
            PopMgr.Ins.show(i18n('赛季未开始'));
            return;
        }
        UIMgr.Ins.open(QualifyingRcordView, UILayerType.View);
    }

    private _onClickHangUpRewardBtn(): void {
        let openInfo = QualifyingUtils.getQualifyingOpenInfo();
        if (openInfo.stage != QualifyingStage.Open) {
            PopMgr.Ins.show(i18n('赛季未开始'));
            return;
        }
        // UIMgr.Ins.open(QualifyingHangUpDetailView, UILayerType.View);
        QualifyingProxy.Ins.ReceiveHangUpRewardsRequest([]);
    }

    private _onClickMatchBtn(): void {
        let openInfo = QualifyingUtils.getQualifyingOpenInfo();
        if (openInfo.stage != QualifyingStage.Open) {
            PopMgr.Ins.show(i18n('赛季未开始'));
            return;
        }
        let canBattleTime = QualifyingModule.Ins.info?.cBattleTimes ?? 0;
        if (canBattleTime > 0) {
            let param: IQualifyingMatchViewData = {
                isModel: !!this._actCode
            }
            UIMgr.Ins.open(QualifyingMatchView, UILayerType.View, param);
        } else {
            let maxBuyNum: number = VipLO.get(PlayerModule.Ins.playerVip.vipLevel)?.qualifyingMaxBuyBattleTimes ?? 0;
            let hasBuyNum = QualifyingModule.Ins.info?.hBuyBattleTimes ?? 0;
            if (hasBuyNum < maxBuyNum) {
                let viewData: CommonBuyTimesData = {
                    moduleId: MODULE_Common_Enum.Qualifying,
                    hasBuyNum: hasBuyNum,
                    maxBuyNum: maxBuyNum,
                    buyCB: (num: number) => {
                        QualifyingProxy.Ins.BuyBattleTimesRequest({ times: num }, [() => {
                            PopMgr.Ins.show(i18n`成功兑换${num}次`);
                        }]);
                    },
                    itemCfg: { type: EEntityType_Common_Enum.EEntityTypeItem, code: 30000182, num: 1 }
                };
                UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
            } else {
                PopMgr.Ins.show(i18n('次数不足'));
            }
        }
    }

    private _onClickCloseBtn(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close();
    }

    private _onClickShopBtn() {
        ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeHonour });
    }

    private _onClickHonourRankBtn() {
        let param: IQualifyHonourRankViewData = {
            area: QualifyingModule.Ins.qualifyingArea
        }
        UIMgr.Ins.open(QualifyHonourRankView, UILayerType.FullScreen, param);
    }

    private _onDailyChallengeRewardGpClick(): void {
        this._dailyChallengeRewardGp.active = false;
    }

    private _clearRemainTimer(): void {
        if (this._remainTimer) {
            TimeMgr.Ins.remove(this._remainTimer);
            this._remainTimer = undefined;
        }
    }

    private _clearRewardTimer(): void {
        if (this._rewardTimer) {
            TimeMgr.Ins.remove(this._rewardTimer);
            this._rewardTimer = undefined;
        }
    }

    private _clear(): void {
        this._clearRemainTimer();
        this._clearRewardTimer();
        this._actCode = undefined;
    }

    protected onClose(): void {
        super.onClose();
        this._clear();
    }

}