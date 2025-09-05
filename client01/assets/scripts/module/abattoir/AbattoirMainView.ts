/*
 * @Author: yg
 * @Date: 2023/08/02
 * @Description: 角斗场主界面
 */

import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { ConfigMgr } from "../../core/manager/ConfigMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GetCommonRankR_Ranking_S2C, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { AbattoirProxy } from "../../proxy/proxy/AbattoirProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { Act382ConfigType } from "../activity/types/ActivityClientEnum";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleVo } from "../battle/vos/BattleVo";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { RankModule } from "../rank/RankModule";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { AbattoirModule } from "./AbattoirModule";
import { AbattoirStatus } from "./types/AbattoirEnum";
import { AbattoirModuleEventType } from "./types/AbattoirModuleEventType";
import { AbattoirAccountView } from "./views/AbattoirAccountView";
import { AbattoirFormationView, IAbattoirFormationViewData } from "./views/AbattoirFormationView";
import { AbattoirInitView } from "./views/AbattoirInitView";
import { AbattoirSelectHeroView } from "./views/AbattoirSelectHeroView";

export interface IAbattoirMainViewData {
    activityCode?: number;
}

const EffectMap: { [index: number]: { source: string, normalAnim: string, downAnim: string } } = {
    [1]: {
        source: 'abattoir/spine/ui_txzb/ui_txzb',
        normalAnim: 'ui_qizi_pd_qing',
        downAnim: 'ui_txzb_qing',
    },
    [2]: {
        source: 'abattoir/spine/ui_txzb/ui_txzb',
        normalAnim: 'ui_qizi_pd_hong',
        downAnim: 'ui_txzb_hong',
    },
    [3]: {
        source: 'abattoir/spine/ui_txzb/ui_txzb',
        normalAnim: 'ui_qizi_pd_zi',
        downAnim: 'ui_txzb_zi',
    },
    [4]: {
        source: 'abattoir/spine/ui_txzb/ui_txzb',
        normalAnim: 'ui_qizi_pd_huang',
        downAnim: 'ui_txzb_huang',
    },
    [5]: {
        source: 'abattoir/spine/ui_txzb/ui_txzb',
        normalAnim: 'ui_qizi_pd_lv',
        downAnim: 'ui_txzb_lv',
    },
    [6]: {
        source: 'abattoir/spine/ui_txzb/ui_txzb',
        normalAnim: 'ui_qizi_pd_fen',
        downAnim: 'ui_txzb_fen',
    },
    [7]: {
        source: 'abattoir/spine/ui_txzb/ui_txzb',
        normalAnim: 'ui_qizi_pd_lan',
        downAnim: 'ui_txzb_lan',
    },
}

@RefClass
export class AbattoirMainView extends BaseView {
    private _win1: GameSpine;
    private _win2: GameSpine;
    private _win3: GameSpine;
    private _win4: GameSpine;
    private _win5: GameSpine;
    private _win6: GameSpine;
    private _win7: GameSpine;
    private _lose1: GameSprite;
    private _lose2: GameSprite;
    private _lose3: GameSprite;
    private _winTimes: GameLabel;
    private _rankTxt: GameLabel;
    private _scoreTxt: GameLabel;
    private _maxWinTxt: GameLabel;
    private _remainTime: cc.Label;
    private _rewardList: ListView;
    private _rewardDetailBtn: GameButton;
    private _challengeTimeTxtTips: GameLabel;
    private _challengeTimeTxt: GameLabel;
    private _buyTimeTxt: GameLabel;
    private _formationBtn: CommonButtonComponent;
    private _challengeBtn: ColorCostBtnComponent;
    private _helpBtn: CommonButtonComponent;
    private _rankBtn: CommonButtonComponent;
    private _closeBtn: GameButton;
    private _battleEffectNode: GameSpine;
    private _loseEffect: GameSpine;

    private _actCode: number;

    private _matchTimer: number;
    private _matchCountDown = 3;
    private _matchCountDownTime = 3;

    private _timer: number;
    private _loseEffectTimer: number;

    public constructor() {
        super();
        this.skinName = "abattoir/prefabs/abattoirMainView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        for (let i = 1; i <= AbattoirModule.Ins.AbattoirMaxWinCount; ++i) {
            this['_win' + i] = this.ResBase.getComponent("win" + i, GameSpine);
        }
        for (let i = 1; i <= AbattoirModule.Ins.AbattoirMaxLoseCount; ++i) {
            this['_lose' + i] = this.ResBase.getComponent("lose" + i, GameSprite);
        }
        this._winTimes = this.ResBase.getComponent("winTimes", GameLabel);
        this._rankTxt = this.ResBase.getComponent("rankTxt", GameLabel);
        this._scoreTxt = this.ResBase.getComponent("scoreTxt", GameLabel);
        this._maxWinTxt = this.ResBase.getComponent("maxWinTxt", GameLabel);
        this._remainTime = this.ResBase.getComponent("remainTime", cc.Label);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(BaseItem);
        this._rewardDetailBtn = this.ResBase.getComponent("rewardDetailBtn", GameButton);
        this._challengeTimeTxtTips = this.ResBase.getComponent("challengeTimeTxtTips", GameLabel);
        this._challengeTimeTxt = this.ResBase.getComponent("challengeTimeTxt", GameLabel);
        this._buyTimeTxt = this.ResBase.getComponent("buyTimeTxt", GameLabel);
        this._formationBtn = this.ResBase.getComponent("formationBtn", CommonButtonComponent);
        this._challengeBtn = this.ResBase.getComponent("challengeBtn", ColorCostBtnComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._rankBtn = this.ResBase.getComponent("rankBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._battleEffectNode = this.ResBase.getComponent("battleEffectNode", GameSpine);
        this._loseEffect = this.ResBase.getComponent("loseEffect", GameSpine);

        this._battleEffectNode.play('daiji', true, true);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._rankBtn.addListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        this._rewardDetailBtn.addListener(BtnEventType.OnTouchTap, this._onRewardDetailBtnClick, this);
        this._formationBtn.addListener(BtnEventType.OnTouchTap, this._onFormationBtnClick, this);
        this._challengeBtn.addListener(BtnEventType.OnTouchTap, this._onChanllengeBtnClick, this);

        AbattoirModule.Ins.addListener(AbattoirModuleEventType.RefreshMainView, this._onRefreshMainView, this);

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._rankBtn.removeListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        this._rewardDetailBtn.removeListener(BtnEventType.OnTouchTap, this._onRewardDetailBtnClick, this);
        this._formationBtn.removeListener(BtnEventType.OnTouchTap, this._onFormationBtnClick, this);
        this._challengeBtn.removeListener(BtnEventType.OnTouchTap, this._onChanllengeBtnClick, this);

        AbattoirModule.Ins.removeListener(AbattoirModuleEventType.RefreshMainView, this._onRefreshMainView, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        this._closeClear();
    }

    public updateView(arg?: IAbattoirMainViewData): void {
        super.updateView(arg);
        this._actCode = arg?.activityCode;
        this._closeBtn.node.active = !this._actCode;
        if (!this._actCode) return;

        this._countDownTime();
        this._updateInfo();
        this._updateRewardList();
        this._updateBottomBtn();
    }

    private _updateInfo(): void {
        // 胜利图片
        let challengeInfo = AbattoirModule.Ins.challengeInfo;
        let winCount = challengeInfo?.winCount ?? 0;

        for (let i = 1; i <= AbattoirModule.Ins.AbattoirMaxWinCount; i++) {
            let winSpine = this[`_win${i}`] as GameSpine;
            if (winSpine) {
                let config = EffectMap[i];
                winSpine.source = config.source;
                winSpine.play(config.normalAnim, true, false);
                winSpine.node.active = i <= winCount;
            }
        }
        // 失败图片
        this._loseEffect.node.active = false;
        let loseCount = challengeInfo?.loseCount ?? 0;
        for (let i = 1; i <= AbattoirModule.Ins.AbattoirMaxLoseCount; i++) {
            let loseSprite = this[`_lose${i}`] as GameSprite;
            if (loseSprite) {
                loseSprite.source = i <= loseCount ? "abattoir/ui/auto/znq_img_xingxing2" : "abattoir/ui/auto/znq_img_xingxing1";
            }
        }

        let config: Act382ConfigType = ActivityModule.Ins.getInfo(this._actCode)?.config;
        let buyTimesMax = config?.t_const?.buyCountLimit ?? 0;
        let countInfo = AbattoirModule.Ins.countInfo;
        let AbattoirMaxWinCount = AbattoirModule.Ins.AbattoirMaxWinCount;

        this._buyTimeTxt.string = `${buyTimesMax - countInfo.buyCount}/${buyTimesMax}`;
        this._winTimes.string = `${winCount}/${AbattoirMaxWinCount}场`;
        this._rankTxt.string = i18n("暂无排名");
        RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeAbattoir, this._actCode, 0, (info: GetCommonRankR_Ranking_S2C) => {
            let selfRank = info?.selfRank?.rank ?? 0;
            if (selfRank > 0) {
                let tempRank = 9000;
                this._rankTxt.string = selfRank > tempRank ? `>${tempRank}` : selfRank.toString();
            } else {
                this._rankTxt.string = i18n("暂无排名");
            }
		});
        this._scoreTxt.string = (countInfo?.score ?? 0).toString();
        this._maxWinTxt.string = (countInfo?.hCWinCount ?? 0).toString();
    }

    private _updateRewardList(): void {
        let config: Act382ConfigType = ActivityModule.Ins.getInfo(this._actCode)?.config;
        let rewards: number[][] = [];
        if (config) {
            let challengeInfo = AbattoirModule.Ins.challengeInfo;
            let winCount = challengeInfo?.winCount ?? 0;
            rewards = config.t_const.accountRewards[winCount];
        }
        this._rewardList.dataProvider = GeneralConfig.convertRewardList(rewards ?? []);
    }

    private _updateBottomBtn(): void {
        let config: Act382ConfigType = ActivityModule.Ins.getInfo(this._actCode)?.config;
        if (!config) return;

        let countInfo = AbattoirModule.Ins.countInfo;
        let freeTimesMax = config.t_const.freeCount;
        let buyTimesMax = config.t_const.buyCountLimit;

        let statusInfo = AbattoirModule.Ins.caculateStatus();
        this._formationBtn.node.active = true;
        this._challengeTimeTxtTips.node.active = false;
        this._challengeTimeTxt.node.active = false;
        this._challengeBtn.cost = undefined;
        this._challengeBtn.color = BTN_COLOR.BLUE;
        switch (statusInfo.status) {
            case AbattoirStatus.UnOpen:
                this._formationBtn.node.active = false;
                this._challengeBtn.color = BTN_COLOR.YELLOW;
                break;
            case AbattoirStatus.UnStart:
                this._formationBtn.node.active = false;
                this._challengeBtn.color = BTN_COLOR.YELLOW;
                this._challengeTimeTxtTips.node.active = true;
                this._challengeTimeTxt.node.active = true;

                let cost: IEntityData;
                let count = countInfo?.count ?? 0;
                let buyCount = countInfo?.buyCount ?? 0;
                if (count <= 0 && buyCount < buyTimesMax) {
                    cost = ConfigMgr.publicBuyCostConfig(MODULE_Common_Enum.Abattoir, buyCount).costs.entites.get(0).entity;
                }
                let dailyMaxTimes = freeTimesMax + buyTimesMax;
                let curDayChallengeTimes = dailyMaxTimes - (freeTimesMax + buyCount - count);
                this._challengeTimeTxt.string = `${curDayChallengeTimes}/${dailyMaxTimes}`;
                this._challengeBtn.cost = cost;
                this._challengeBtn.string = "开 启";
                break;
            case AbattoirStatus.UnInit:
                UIMgr.Ins.open(AbattoirInitView, UILayerType.View);
                this._challengeBtn.string = "匹 配";
                break;
            case AbattoirStatus.UnMatch:
                this._challengeBtn.string = "匹 配";
                break;
            case AbattoirStatus.Challenge:
                let param: IAbattoirFormationViewData = {
                    enemy: true,
                }
                UIMgr.Ins.open(AbattoirFormationView, UILayerType.View, param);
                this._challengeBtn.string = "返回匹配";
                break;
            case AbattoirStatus.SelectHero:
                UIMgr.Ins.open(AbattoirSelectHeroView, UILayerType.View);
                this._challengeBtn.string = "匹 配";
                break;
            case AbattoirStatus.Account:
                UIMgr.Ins.open(AbattoirAccountView, UILayerType.View);
                this._challengeBtn.string = "结 算";
                break;
        }
    }

    private _countDownTime(): void {
        this._clearCountDownTimer();

        if (this._actCode) {
            let endDt = ActivityModule.Ins.getActivityEndDt(this._actCode);
            let serverTime = TimerManager.Ins.getServerTime();
            let leftTime = endDt - serverTime;
            this._remainTime.string = TimerManager.Ins.getFormatBySecond3(leftTime);
            this._timer = TimeMgr.Ins.callInterval(1, () => {
                leftTime--;
                this._remainTime.string = TimerManager.Ins.getFormatBySecond3(leftTime);
            });
        }
    }

    private _fadeMatchCountDown(): void {
        this._challengeBtn.string = `匹配中`;
        for (let i = this._matchCountDownTime; i > this._matchCountDown; i--) {
            this._challengeBtn.string += `.`;
        }
        this._matchCountDown--;
        if (this._matchCountDown < 0) {
            this._clearMatchTimer();
            AbattoirProxy.Ins.MatchPlayerRequest({ code: this._actCode }, [() => {
                let param: IAbattoirFormationViewData = {
                    enemy: true,
                }
                UIMgr.Ins.open(AbattoirFormationView, UILayerType.View, param);
                this._challengeBtn.string = "返回匹配";
            }])
        }
    }

    private _onRefreshMainView(): void {
        this._updateInfo();
        this._updateRewardList();
        this._updateBottomBtn();
    }

    private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeAbattoir) {
            if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                this._playWinEffect();
            } else {
                this._playLoseEffect();
            }
        }
    }

    private _playWinEffect(forceCount?: number): void {
        let winCount = forceCount ?? AbattoirModule.Ins.challengeInfo?.winCount ?? 0;
        let winSpine = this[`_win${winCount}`] as GameSpine;
        if (winSpine) {
            winSpine.node.active = true;
            let config = EffectMap[winCount];
            winSpine.source = config.source;
            winSpine.setCompleteListener(() => {
                winSpine.setCompleteListener(null);
                this._onRefreshMainView();
            })
            winSpine.play(config.downAnim, false, true);
        } else {
            this._onRefreshMainView();
        }
    }

    private _playLoseEffect(forceCount?: number): void {
        let loseCount = forceCount ?? AbattoirModule.Ins.challengeInfo?.loseCount ?? 0;
        let targetNode = (this[`_lose${loseCount}`] as GameSprite)?.node;
        if (targetNode) {
            this._loseEffect.node.active = true;
            let targetNodeWorldPos = targetNode.parent.convertToWorldSpaceAR(targetNode.position);
            let loseEffectLocalPos = this._loseEffect.node.parent.convertToNodeSpaceAR(targetNodeWorldPos);
            loseEffectLocalPos.y -= 2;
            this._loseEffect.node.setPosition(loseEffectLocalPos);
            this._loseEffect.source = 'abattoir/spine/ui_txzb_px/ui_txzb_px';
            this._loseEffect.setCompleteListener(() => {
                this._loseEffect.setCompleteListener(null);
                this._loseEffect.node.active = false;
                this._clearLoseEffectTimer();
                this._loseEffectTimer = TimeMgr.Ins.callLater(0.6, () => {
                    this._onRefreshMainView();  
                })
                this._updateInfo();
            })
            this._loseEffect.play('ui_txzb_px', false, true);
        } else {
            this._onRefreshMainView();
        }
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.Abattoir,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onRankBtnClick(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "AbattoirRank" });
    }

    private _onRewardDetailBtnClick(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "AbattoirRewardPreview" });
    }

    private _onFormationBtnClick(): void {
        if (AbattoirModule.Ins.selfInfo) {
            UIMgr.Ins.open(AbattoirFormationView, UILayerType.View);
        }
    }

    private _onChanllengeBtnClick(): void {
        let statusInfo = AbattoirModule.Ins.caculateStatus();
        switch (statusInfo.status) {
            case AbattoirStatus.UnOpen:
                PopMgr.Ins.show(`活动未开启`);
                return
            case AbattoirStatus.UnStart:
                let countInfo = AbattoirModule.Ins.countInfo;
                let actCode = this._actCode;
                if (countInfo?.count > 0) {
                    AbattoirProxy.Ins.StartAbattoirRequest({ code: actCode });
                } else {
                    let config: Act382ConfigType = ActivityModule.Ins.getInfo(actCode).config;
                    let buyCount = countInfo?.buyCount ?? 0;
                    let maxBuyCount = config?.t_const?.buyCountLimit ?? 0;
                    if (buyCount < maxBuyCount) {
                        let costs = ConfigMgr.publicBuyCostConfig(MODULE_Common_Enum.Abattoir, buyCount).costs.entites;
                        let firstCost = costs.get(0).entity;
                        let param: ICommonTipsDialogData = {
                            costTips: i18n("，购买一次挑战次数？"),
                            cost: [[firstCost.type, firstCost.code, firstCost.num]],
                            clickCB: (ret) => {
                                if (ret.type === 1) {
                                    let costArr: number[][] = [];
                                    costs.forEach((singleCost) => costArr.push([singleCost.type, singleCost.code, singleCost.num]));
                                    if (EntityDataLoader.Ins.checkEnough(costArr, true)) {
                                        AbattoirProxy.Ins.BuyChallengeCountRequest({ code: actCode, count: 1 });
                                    }
                                }
                            }
                        }
                        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
                    } else {
                        PopMgr.Ins.show('今日购买次数已用尽');
                    }
                }
                break;
            case AbattoirStatus.UnInit:
                PopMgr.Ins.show(i18n`未选择队士`);
                break;
            case AbattoirStatus.UnMatch:
                if (this._matchTimer) {
                    this._clearMatchTimer();
                    this._challengeBtn.string = "匹 配";
                } else {
                    this._matchCountDown = this._matchCountDownTime;
                    this._fadeMatchCountDown();
                    this._matchTimer = TimeMgr.Ins.callInterval(1, () => {
                        this._fadeMatchCountDown();
                    });
                }
                break;
            case AbattoirStatus.Challenge:
                let param: IAbattoirFormationViewData = {
                    enemy: true,
                }
                UIMgr.Ins.open(AbattoirFormationView, UILayerType.View, param);
                break;
            case AbattoirStatus.SelectHero:
                UIMgr.Ins.open(AbattoirSelectHeroView, UILayerType.View);
                break;
            case AbattoirStatus.Account:
                UIMgr.Ins.open(AbattoirAccountView, UILayerType.View);
                break;
        }
    }

    private _clearMatchTimer(): void {
        if (this._matchTimer) {
            TimeMgr.Ins.remove(this._matchTimer);
            this._matchTimer = 0;
        }
    }

    private _clearCountDownTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = 0;
        }
    }

    private _clearLoseEffectTimer(): void {
        if (this._loseEffectTimer) {
            TimeMgr.Ins.remove(this._loseEffectTimer);
            this._loseEffectTimer = 0;
        }
    }

    private _closeClear(): void {
        this._clearMatchTimer();
        this._clearCountDownTimer();
        this._clearLoseEffectTimer();

        for (let i = 1; i <= AbattoirModule.Ins.AbattoirMaxWinCount; i++) {
            let winSpine = this[`_win${i}`] as GameSpine;
            if (winSpine) {
                winSpine.setCompleteListener(null);
            }
        }

        this._loseEffect.setCompleteListener(null);
    }
}