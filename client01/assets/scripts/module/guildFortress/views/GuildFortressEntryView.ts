/*
 * @Author: yg
 * @Date: 2023/05/24
 * @Description: 堡垒站报名入口界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ConstLO } from "../../../config/ConstLO";
import { GuildFortressAreaInfoLO } from "../../../config/GuildFortressAreaInfoLO";
import { AgentMgr } from "../../../core/agent/AgentMgr";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityState_GuildFortress_Enum, GetRankInfoR_GuildFortress_S2C, RankInfo_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildModule } from "../../guild/GuildModule";
import { PlayerModule } from "../../player/PlayerModule";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { GuildFortressMainView } from "../GuildFortressMainView";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressCountDownComp } from "../components/GuildFortressCountDownComp";
import { GuildFortressEntryViewGuildItem, IGuildFortressEntryViewGuildItemData } from "../items/GuildFortressEntryViewGuildItem";
import { GuildFortressEntryViewProgressItem, IGuildFortressEntryViewProgressItemData } from "../items/GuildFortressEntryViewProgressItem";
import { GuildFortressEntryViewRankItem, IGuildFortressEntryViewRankItemData } from "../items/GuildFortressEntryViewRankItem";
import { GuildFortressFightType, GuildFortressState } from "../types/GuildFortressModuleEnum";
import { GuildFortressModuleEventType } from "../types/GuildFortressModuleEventType";
import { GuildFortressUtil } from "../utils/GuildFortressUtil";
import { GuildFortressMonthTeamPreviewView } from "./GuildFortressMonthTeamPreviewView";
import { GuildFortressProgressPreviewView } from "./GuildFortressProgressPreviewView";

const DefaultRankType = RankingType_Ranking_Enum.RankingTypeGuildFortressPersonal;

@RefClass
export class GuildFortressEntryView extends BasePanel {
    private _condition1Done: cc.Node;
    private _condition1Txt: GameLabel;
    private _condition2Done: cc.Node;
    private _condition2Txt: GameLabel;
    private _condition3Done: cc.Node;
    private _condition3Txt: GameLabel;
    private _countDownTips: GameLabel;
    private _countDownTime: GuildFortressCountDownComp;
    private _helpBtn: CommonButtonComponent;
    private _confirmBtn: CommonButtonComponent;
    private _progressList: ListView;
    private _registerGp: cc.Node;
    private _matchGp: cc.Node;
    private _progressPreviewBtn: CommonButtonComponent;
    private _rewardPreviewBtn1: CommonButtonComponent;
    private _rewardPreviewBtn2: CommonButtonComponent;
    private _guildList: ScrollerListComponent<IGuildFortressEntryViewGuildItemData>;
    private _closeGp: cc.Node;
    private _countDownGp: cc.Node;
    private _warRound: GameLabel;
    private _warName: GameLabel;
    private _timeProgressBar: cc.ProgressBar;
    private _closeBtn: CommonButtonComponent;
    private _matchFailTipsGp: cc.Node;
    private _matchFailTips: GameLabel;
    private _rankGp: cc.Node;
    private _rankList: ScrollerListComponent<IGuildFortressEntryViewRankItemData>;
    private _rankTabBar: TabBarComponent;
    private _myRankItem: GuildFortressEntryViewRankItem;
    private _rankFailTipsGp: cc.Node;
    private _waitMatchGp: cc.Node;
    private _testBtn: CommonButtonComponent;
    private _monthRewardBtn: CommonButtonComponent;
    private _monthPreviewBtn: CommonButtonComponent;
    private _monthGp: cc.Node;
    private _monthGuildList: ScrollerListComponent<IGuildFortressEntryViewGuildItemData>;
    private _monthFightOpenGp: cc.Node;
    private _monthFightNotOpenGp: cc.Node;
    private _autoCheckInGp: cc.Node;
    private _autoCheckInBtn: GameButton;
    private _autoCheckStateImg: cc.Node;

    private _curGameId: number = -1;
    private _curFightType: GuildFortressFightType = GuildFortressFightType.None;
    private _curSelectGameId: number = -1;
    private _curSelectFightType: GuildFortressFightType = GuildFortressFightType.None;

    private _curRankType: RankingType_Ranking_Enum = DefaultRankType;

    private _needGetMonthCheckInData: boolean = true;

    private _timer: number = 0;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressEntryView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._condition1Done = this.ResBase.getNode("condition1Done");
        this._condition1Txt = this.ResBase.getComponent("condition1Txt", GameLabel);
        this._condition2Done = this.ResBase.getNode("condition2Done");
        this._condition2Txt = this.ResBase.getComponent("condition2Txt", GameLabel);
        this._condition3Done = this.ResBase.getNode("condition3Done");
        this._condition3Txt = this.ResBase.getComponent("condition3Txt", GameLabel);
        this._countDownTips = this.ResBase.getComponent("countDownTips", GameLabel);
        this._countDownTime = this.ResBase.getComponent("countDownTime", GuildFortressCountDownComp);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
        this._progressList = this.ResBase.getComponent("progressList", ListView);
        this._progressList.setItemComponent(GuildFortressEntryViewProgressItem);
        this._registerGp = this.ResBase.getNode("registerGp");
        this._matchGp = this.ResBase.getNode("matchGp");
        this._progressPreviewBtn = this.ResBase.getComponent("progressPreviewBtn", CommonButtonComponent);
        this._rewardPreviewBtn1 = this.ResBase.getComponent("rewardPreviewBtn1", CommonButtonComponent);
        this._rewardPreviewBtn2 = this.ResBase.getComponent("rewardPreviewBtn2", CommonButtonComponent);
        this._guildList = this.ResBase.getComponent("guildList", ScrollerListComponent);
        this._guildList.setItemComponent(GuildFortressEntryViewGuildItem);
        this._closeGp = this.ResBase.getNode("closeGp");
        this._countDownGp = this.ResBase.getNode("countDownGp");
        this._warRound = this.ResBase.getComponent("warRound", GameLabel);
        this._warName = this.ResBase.getComponent("warName", GameLabel);
        this._timeProgressBar = this.ResBase.getComponent("timeProgressBar", cc.ProgressBar);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._matchFailTipsGp = this.ResBase.getNode("matchFailTipsGp");
        this._matchFailTips = this.ResBase.getComponent("matchFailTips", GameLabel);
        this._rankGp = this.ResBase.getNode("rankGp");
        this._rankList = this.ResBase.getComponent("rankList", ScrollerListComponent);
        this._rankList.setItemComponent(GuildFortressEntryViewRankItem);
        this._rankTabBar = this.ResBase.getComponent("rankTabBar", TabBarComponent);
        this._rankTabBar.onItemSelectCallback = this._onRankTabClick.bind(this);
        this._myRankItem = this.ResBase.getComponent("myRankItem", GuildFortressEntryViewRankItem);
        this._rankFailTipsGp = this.ResBase.getNode("rankFailTipsGp");
        this._waitMatchGp = this.ResBase.getNode("waitMatchGp");
        this._testBtn = this.ResBase.getComponent("testBtn", CommonButtonComponent);
        this._monthRewardBtn = this.ResBase.getComponent("monthRewardBtn", CommonButtonComponent);
        this._monthPreviewBtn = this.ResBase.getComponent("monthPreviewBtn", CommonButtonComponent);
        this._monthGp = this.ResBase.getNode("monthGp");
        this._monthGuildList = this.ResBase.getComponent("monthGuildList", ScrollerListComponent);
        this._monthGuildList.setItemComponent(GuildFortressEntryViewGuildItem);
        this._monthFightOpenGp = this.ResBase.getNode("monthFightOpenGp");
        this._monthFightNotOpenGp = this.ResBase.getNode("monthFightNotOpenGp");
        this._autoCheckInGp = this.ResBase.getNode("autoCheckInGp");
        this._autoCheckInBtn = this.ResBase.getComponent("autoCheckInBtn", GameButton);
        this._autoCheckStateImg = this.ResBase.getNode("autoCheckStateImg");

        this._initRankTabbar();
    }

    private _initRankTabbar(): void {
		let icon = 'guildFortress/ui/auto/blz_bt_anniu2';
		let listDatas: ITabBarItemData[] = [
			{ index: RankingType_Ranking_Enum.RankingTypeGuildFortressPersonal, text: '个人排行', icon: icon },
			{ index: RankingType_Ranking_Enum.RankingTypeGuildFortressGuild, text: '蝶屋排行', icon: icon },
		];
		this._rankTabBar.setData(listDatas);
	}

    protected addEvents(): void {
        super.addEvents();

        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
        this._progressPreviewBtn.addListener(BtnEventType.OnTouchTap, this._onProgressPreviewBtnClick, this);
        this._rewardPreviewBtn1.addListener(BtnEventType.OnTouchTap, this._onRewardPreviewBtn1Click, this);
        this._rewardPreviewBtn2.addListener(BtnEventType.OnTouchTap, this._onRewardPreviewBtn2Click, this);
        this._testBtn.addListener(BtnEventType.OnTouchTap, this._onTestBtnClick, this);
        this._monthRewardBtn.addListener(BtnEventType.OnTouchTap, this._onMonthRewardBtnClick, this);
        this._monthPreviewBtn.addListener(BtnEventType.OnTouchTap, this._onMonthPreviewBtnClick, this);
        this._autoCheckInBtn.addListener(BtnEventType.OnTouchTap, this._onAutoCheckInBtnClick, this);

        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GameStateChange, this._onGameStateChange, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GuildRegisterChange, this._onGuildRegisterChange, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.RoundInfoUpdate, this._onRoundInfoUpdate, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.WarFieldIdUpdate, this._onWarFieldIdUpdate, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.PlayerRegisterChange, this._onPlayerRegisterChange, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GuildFortressRankDataReturn, this._onGuildFortressRankDataReturn, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.RegisterGuildListUpdate, this._onRegisterGuildListUpdate, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.AutoCheckInStateUpdate, this._updateAutoCheckInGp, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.WarOpenStateUpdate, this._updateMatchGp, this);
    }

    protected removeEvents(): void {
        super.removeEvents();

        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
        this._progressPreviewBtn.removeListener(BtnEventType.OnTouchTap, this._onProgressPreviewBtnClick, this);
        this._rewardPreviewBtn1.removeListener(BtnEventType.OnTouchTap, this._onRewardPreviewBtn1Click, this);
        this._rewardPreviewBtn2.removeListener(BtnEventType.OnTouchTap, this._onRewardPreviewBtn2Click, this);
        this._testBtn.removeListener(BtnEventType.OnTouchTap, this._onTestBtnClick, this);
        this._monthRewardBtn.removeListener(BtnEventType.OnTouchTap, this._onMonthRewardBtnClick, this);
        this._monthPreviewBtn.removeListener(BtnEventType.OnTouchTap, this._onMonthPreviewBtnClick, this);
        this._autoCheckInBtn.removeListener(BtnEventType.OnTouchTap, this._onAutoCheckInBtnClick, this);

        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GameStateChange, this._onGameStateChange, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GuildRegisterChange, this._onGuildRegisterChange, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.RoundInfoUpdate, this._onRoundInfoUpdate, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.WarFieldIdUpdate, this._onWarFieldIdUpdate, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.PlayerRegisterChange, this._onPlayerRegisterChange, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GuildFortressRankDataReturn, this._onGuildFortressRankDataReturn, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.RegisterGuildListUpdate, this._onRegisterGuildListUpdate, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.AutoCheckInStateUpdate, this._updateAutoCheckInGp, this);
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.WarOpenStateUpdate, this._updateMatchGp, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        // 进入界面拉取下报名数据
        GuildFortressModule.Ins.getCurGameCheckInInfo();
        this._needGetMonthCheckInData = true;

        this._updateCurGameId();
        this._updateWarInfo();
        this._rankTabBar.setIndex(DefaultRankType);
    }

    private _updateCurGameId(): void {
        this._curGameId = GuildFortressModule.Ins.curGameId;
        this._curFightType = GuildFortressModule.Ins.curFightType;
        this._onProgressItemClick(this._curGameId, this._curFightType);
    }

    private _updateWarInfo(): void {
        let module = GuildFortressModule.Ins;
        let curGame = module.curGameId;
        this._warRound.string = `S${Math.ceil(curGame / module.roundPerSeason)}赛季`;
        let warFieldId = 0;
        let passState = [
            GuildFortressState.MatchWatch,
            GuildFortressState.FightWatch,
            GuildFortressState.FightProtect,
            GuildFortressState.FightNormal,
        ]
        if (passState.includes(GuildFortressModule.Ins.gameStateInfo.state)) {
            warFieldId = GuildFortressModule.Ins.warFieldId;
        }
        this._warName.string = this._getWarName(warFieldId, this._curFightType);
    }

    private _getWarName(warFieldId: number, fightType: GuildFortressFightType): string {
        if (warFieldId > 0) {
            if (fightType == GuildFortressFightType.Month) {
                return GuildFortressAreaInfoLO.get(warFieldId)?.name_month || `第${warFieldId}战场`;
            } else {
                return GuildFortressAreaInfoLO.get(warFieldId)?.name || `第${warFieldId}战场`;
            }
        } else {
            return `暂无战场`;
        }
    }

    private _updateProgress(): void {
        let listData: IGuildFortressEntryViewProgressItemData[] = [];
        let roundInfo = GuildFortressModule.Ins.warRoundInfo;
        if (roundInfo?.roundInfos?.length) {
            roundInfo.roundInfos.forEach((info) => {
                let fightType = info.isMonth ? GuildFortressFightType.Month : GuildFortressFightType.Week;
                listData.push({
                    roundInfo: info,
                    isCur: info.gameId == this._curSelectGameId,
                    fightType: fightType,
                    onClick: this._onProgressItemClick.bind(this),
                });
            });
        }
        listData.sort((a, b) => {
            return a.roundInfo.gameId - b.roundInfo.gameId;
        })
        this._progressList.dataProvider = listData;

        if (listData.length > 1) {
            let firstGameId = listData[0].roundInfo.gameId;
            this._timeProgressBar.progress = Math.max(this._curGameId - firstGameId, 0) / (listData.length - 1);
        } else {
            this._timeProgressBar.progress = 1;
        }
    }

    private _onProgressItemClick(gameId: number, fightType: GuildFortressFightType): void {
        if (this._curSelectGameId == gameId) return;

        this._curSelectGameId = gameId;
        this._curSelectFightType = fightType;
        this._updateProgress();
        this._updateCloseGp();
        this._updateRegisterGp();
        this._updateWaitMatchGp();
        this._updateMatchGp();
        this._updateRankGp();
        this._updateCountDownTime();
        this._updateConfirmBtn();
        this._updateMonthGp();
        this._updateAutoCheckInGp();

        if (this._needGetMonthCheckInData && fightType == GuildFortressFightType.Month && GuildFortressModule.Ins.curFightType == GuildFortressFightType.Week) {
            // 拉取月赛入围列表
            GuildFortressProxy.Ins.CheckInInfoRequest({ isMonth: true }, [GuildFortressFightType.Month]);
            this._needGetMonthCheckInData = false;
        }
    }

    private _updateCloseGp(): void {
        if (this._curSelectFightType == GuildFortressFightType.Month) {
            this._closeGp.active = false;
            return;
        }

        if (this._curSelectGameId < this._curGameId) {
            this._closeGp.active = false;
        } else if (this._curSelectGameId > this._curGameId) {
            this._closeGp.active = true;
        } else {
            // this._closeGp.active = GuildFortressModule.Ins.gameStateInfo.state == GuildFortressState.Close;
            // 该阶段显示报名条件
            this._closeGp.active = false;
        }
    }

    private _updateRegisterGp(): void {
        if (this._curSelectFightType == GuildFortressFightType.Month) {
            this._registerGp.active = false;
            return;
        }

        if (this._curSelectGameId < this._curGameId) {
            this._registerGp.active = false;
        } else if (this._curSelectGameId > this._curGameId) {
            this._registerGp.active = false;
        } else {
            let passState = [
                GuildFortressState.Close,
                GuildFortressState.Register,
            ]
            if (passState.includes(GuildFortressModule.Ins.gameStateInfo.state)) {
                this._registerGp.active = true;
    
                let guildMemberNum = GuildModule.Ins.memberList.length;
                let guildFightCap = GuildModule.Ins.playerGuildDetail?.guild?.fightCap ?? 0;
                let guildSignNum = GuildModule.Ins.playerGuildDetail?.weekDevotes ?? 0;
                
                // 报名人数门槛
                let needMember = GuildFortressModule.Ins.registerMemberNeed;
                this._condition1Txt.string = i18n`蝶屋人数（${guildMemberNum}/${needMember}）`;
                this._condition1Done.active = guildMemberNum >= needMember;
    
                // 报名战力门槛
                let needFight = GuildFortressModule.Ins.registerFightNeed;
                this._condition2Txt.string = i18n`蝶屋总战力（${NumberFormatUtils.formatNumStyle1(guildFightCap)}/${NumberFormatUtils.formatNumStyle1(needFight)}）`;
                this._condition2Done.active = guildFightCap >= needFight;
    
                // 报名签到门槛
                let needSign = GuildFortressModule.Ins.registerSignNeed;
                this._condition3Txt.string = i18n`蝶屋当周累计签到次数（${guildSignNum}/${needSign}）`;
                this._condition3Done.active = guildSignNum >= needSign;
            } else {
                this._registerGp.active = false;
            }
        }
    }

    private _updateWaitMatchGp(): void {
        if (this._curSelectFightType == GuildFortressFightType.Month) {
            this._waitMatchGp.active = false;
            return;
        }

        if (this._curSelectGameId < this._curGameId) {
            this._waitMatchGp.active = false;
        } else if (this._curSelectGameId > this._curGameId) {
            this._waitMatchGp.active = false;
        } else {
            let state = GuildFortressModule.Ins.gameStateInfo.state;
            let passState = [
                GuildFortressState.WaitMatch,
            ];
            if (passState.includes(state)) {
                this._waitMatchGp.active = true;
            } else {
                this._waitMatchGp.active = false;
            }
        }
    }

    private _updateMatchGp(): void {
        if (this._curSelectFightType == GuildFortressFightType.Month) {
            this._matchGp.active = false;
            return;
        }

        if (this._curSelectGameId < this._curGameId) {
            this._matchGp.active = false;
        } else if (this._curSelectGameId > this._curGameId) {
            this._matchGp.active = false;
        } else {
            let state = GuildFortressModule.Ins.gameStateInfo.state;
            let passState = [
                GuildFortressState.MatchWatch,
                GuildFortressState.FightWatch,
                GuildFortressState.FightProtect,
                GuildFortressState.FightNormal,
            ];
            if (passState.includes(state)) {
                this._matchGp.active = true;
                if (GuildFortressModule.Ins.warFieldId > 0) {
                    this._matchFailTipsGp.active = false;
                    this._guildList.scrollerView.node.active = true;
                    let listData: IGuildFortressEntryViewGuildItemData[] = [];
                    GuildFortressModule.Ins.curFightRegisterGuildList.forEach((guildInfo) => {
                        listData.push({ guildInfo: guildInfo, fightType: this._curFightType });
                    });
                    this._guildList.dataProvider = listData;
                } else {
                    this._matchFailTipsGp.active = true;
                    this._guildList.scrollerView.node.active = false;
                    if (GuildFortressModule.Ins.isGuildRegister) {
                        if (GuildFortressModule.Ins.warOpen) {
                            this._matchFailTips.string = i18n('您所在蝶屋未入围本场比赛，请下场再来');
                        } else {
                            this._matchFailTips.string = i18n('报名蝶屋数不足，本场比赛未开启');
                        }
                    } else {
                        this._matchFailTips.string = i18n('您所在蝶屋未报名本场比赛');
                    }
                }
            } else {
                this._matchGp.active = false;
            }
        }
    }

    private _updateRankGp(): void {
        if (!this._curRankType) {
            this.logError('没有当前排行榜类型数据');
            return;
        }

        if (this._curSelectGameId < this._curGameId) {
            this._rankGp.active = true;
            this._updateRankList();
            // 下一帧再拉数据，否则监听不到
            TimeMgr.Ins.callFew(() => {
                let rankType = this._getTrueRankType();
                GuildFortressModule.Ins.getGuildFortessRankData(this._curSelectGameId, rankType);
            })
        } else if (this._curSelectGameId > this._curGameId) {
            this._rankGp.active = false;
        } else {
            let state = GuildFortressModule.Ins.gameStateInfo.state;
            let passState = [
                GuildFortressState.FightEnd,
            ];
            if (passState.includes(state)) {
                this._rankGp.active = true;
                this._updateRankList();
                // 下一帧再拉数据，否则监听不到
                TimeMgr.Ins.callFew(() => {
                    let rankType = this._getTrueRankType();
                    GuildFortressModule.Ins.getGuildFortessRankData(this._curSelectGameId, rankType);
                })
            } else {
                this._rankGp.active = false;
            }
        }
    }

    private _getTrueRankType(): RankingType_Ranking_Enum {
        if (this._curSelectFightType == GuildFortressFightType.Month) {
            if (this._curRankType == RankingType_Ranking_Enum.RankingTypeGuildFortressPersonal) {
                return RankingType_Ranking_Enum.RankingTypeGuildFortressMonthPersonal;
            } else {
                return RankingType_Ranking_Enum.RankingTypeGuildFortressMonthGuild;
            }
        } else {
            return this._curRankType;
        }
    }

    private _updateRankList(s2c?: GetRankInfoR_GuildFortress_S2C): void {
        if (!this._rankGp.active) return;

        let isGuild = this._curRankType == RankingType_Ranking_Enum.RankingTypeGuildFortressGuild;
        if (s2c) {
            if (s2c.ranks?.length) {
                this._rankFailTipsGp.active = false;
                this._rankList.scrollerView.node.active = true;
                this._rankTabBar.node.active = true;
                this._myRankItem.node.active = true;

                let listData: IGuildFortressEntryViewRankItemData[] = [];
                s2c.ranks?.forEach?.((rank) => {
                    listData.push({ rankInfo: rank, isGuild: isGuild, isSelf: false, gameId: this._curSelectGameId });
                })
                this._rankList.dataProvider = listData;

                let myRanks = s2c.myRanks;
                if (!myRanks) {
                    myRanks = this._getMyRankInfo(isGuild);
                }
                let showDetaileBtn: boolean;
                let noRankTxt: string;
                if (this._curSelectFightType == GuildFortressFightType.Month) {
                    // 月赛未参加蝶屋不显示详情按钮
                    let myGuildId = GuildModule.Ins.playerGuild?.guildId ?? 0;
                    let selfInFight = GuildFortressModule.Ins.monthRegisterGuildList.some((info) => info.id == myGuildId);
                    if (!selfInFight) {
                        noRankTxt = '未参赛';
                    }
                    if (isGuild) {
                        showDetaileBtn = selfInFight;
                    }
                } else {
                    showDetaileBtn = isGuild;
                }
                this._myRankItem.data = { rankInfo: myRanks, isGuild: isGuild, isSelf: true, gameId: this._curSelectGameId, showDetailBtn: showDetaileBtn, noRankTxt: noRankTxt };
            } else {
                this._rankFailTipsGp.active = true;
                this._rankList.scrollerView.node.active = false;
                this._rankTabBar.node.active = false;
                this._myRankItem.node.active = false;
            }
        } else {
            this._rankFailTipsGp.active = false;
            this._rankList.scrollerView.node.active = true;
            this._rankTabBar.node.active = true;
            this._myRankItem.node.active = true;
            this._rankList.dataProvider = [];
            let myRanks = this._getMyRankInfo(isGuild);
            this._myRankItem.data = {
                rankInfo: myRanks,
                isGuild: isGuild,
                isSelf: true,
                gameId: this._curSelectGameId,
            }
        }
    }

    private _getMyRankInfo(isGuild: boolean): RankInfo_GuildFortress_S2C {
        // 后端在没有排行的时候不给数据，这里自己获取下
        let ret = new RankInfo_GuildFortress_S2C();
        if (isGuild) {
            let guild = GuildModule.Ins.playerGuildDetail?.guild;
            if (guild) {
                ret.rank = 0;
                ret.id = guild.id;
                ret.score = 0;
                ret.avatar = guild.avatar;
                ret.name = guild.name;
                ret.serverId = guild.serverId;
                ret.icon = guild.icon;
                ret.fightCap = guild.fightCap;
            }
        } else {
            let playerInfo = PlayerModule.Ins.playerInfo;
            if (playerInfo) {
                ret.rank = 0;
                ret.id = playerInfo.playerId;
                ret.score = 0;
                ret.avatar = playerInfo.avatar;
                ret.name = playerInfo.name;
                ret.serverId = AgentMgr.Ins.selectServer?.s_id ?? 0;
                ret.icon = '';
                ret.fightCap = playerInfo.fightCap;
            }
        }
        return ret;
    }

    private _updateCountDownTime(): void {
        this._countDownTime.clearCountDown();
        this._countDownGp.active = false;

        if (this._curSelectGameId < this._curGameId) {
            
        } else if (this._curSelectGameId > this._curGameId) {
            
        } else {
            let stateInfo = GuildFortressModule.Ins.gameStateInfo;
            let state = stateInfo.state;
            let endDt = stateInfo.serverEndDt;
            let leftTime = GuildFortressUtil.getSurplusTime(endDt);
            if (state == GuildFortressState.Close) {
                this._countDownGp.active = true;

                this._countDownTips.string = '距离报名开始还有：';
                this._countDownTime.startCountDown(leftTime);
            } else if (state == GuildFortressState.Register) {
                this._countDownGp.active = true;

                this._countDownTips.string = '距离报名结束还有：';
                this._countDownTime.startCountDown(leftTime);
            } else if (state == GuildFortressState.WaitMatch) {
                this._countDownGp.active = true;

                this._countDownTips.string = '距离匹配结束还有：';
                this._countDownTime.startCountDown(leftTime);
            } else if (state == GuildFortressState.MatchWatch || state == GuildFortressState.FightWatch) {
                // 月赛战场未开启不显示倒计时
                if (this._curFightType == GuildFortressFightType.Month && !GuildFortressModule.Ins.checkInInfoDic.getValue(GuildFortressFightType.Month)?.isOpen) return;
                this._countDownGp.active = true;

                this._countDownTips.string = '距离比赛开始还有：';
                if (state == GuildFortressState.MatchWatch) {
                    leftTime += GuildFortressModule.Ins.watchFightTime;
                }
                this._countDownTime.startCountDown(leftTime);
            } else if (state == GuildFortressState.FightProtect || state == GuildFortressState.FightNormal) {
                // 月赛战场未开启不显示倒计时
                if (this._curFightType == GuildFortressFightType.Month && !GuildFortressModule.Ins.checkInInfoDic.getValue(GuildFortressFightType.Month)?.isOpen) return;
                this._countDownGp.active = true;

                let warRoundInfo = GuildFortressModule.Ins.warRoundInfo;
                let fightRoundInfo = warRoundInfo?.stateInfos?.filter?.((info) => info.state == EActivityState_GuildFortress_Enum.Fight).get(0);
                if (fightRoundInfo) {
                    this._countDownTips.string = '距离比赛结束还有：';
                    leftTime = GuildFortressUtil.getSurplusTime(fightRoundInfo.endDt);
                    this._countDownTime.startCountDown(leftTime);
                } else {
                    if (state == GuildFortressState.FightProtect) {
                        this._countDownTips.string = '距离混战模式开启还有：';
                        this._countDownTime.startCountDown(leftTime);
                    } else {
                        this._countDownTips.string = '距离比赛结束还有：';
                        this._countDownTime.startCountDown(leftTime);
                    }
                }
            }
        }
    }

    private _updateConfirmBtn(): void {
        this._confirmBtn.node.active = false;

        if (this._curSelectGameId < this._curGameId) {
            
        } else if (this._curSelectGameId > this._curGameId) {
            
        } else {
            let state = GuildFortressModule.Ins.gameStateInfo.state;
            if (state == GuildFortressState.Close) {
                
            } else if (state == GuildFortressState.Register) {
                this._confirmBtn.node.active = true;

                if (GuildFortressModule.Ins.isGuildRegister) {
                    this._confirmBtn.color = BTN_COLOR.GRAY;
                    this._confirmBtn.string = '已报名';
                } else {
                    this._confirmBtn.color = BTN_COLOR.YELLOW;
                    this._confirmBtn.string = '报名';
                }
            } else if (state == GuildFortressState.MatchWatch) {
                // 月赛战场未开启不显示按钮
                if (this._curFightType == GuildFortressFightType.Month && !GuildFortressModule.Ins.checkInInfoDic.getValue(GuildFortressFightType.Month)?.isOpen) return;
                this._confirmBtn.node.active = true;

                this._confirmBtn.color = BTN_COLOR.GRAY;
                this._confirmBtn.string = '进入战场';
            } else if (state == GuildFortressState.FightWatch || state == GuildFortressState.FightProtect || state == GuildFortressState.FightNormal) {
                // 月赛战场未开启不显示按钮
                if (this._curFightType == GuildFortressFightType.Month && !GuildFortressModule.Ins.checkInInfoDic.getValue(GuildFortressFightType.Month)?.isOpen) return;
                this._confirmBtn.node.active = true;

                if (GuildFortressModule.Ins.warFieldId > 0 && GuildFortressModule.Ins.isPlayerRegister) {
                    this._confirmBtn.color = BTN_COLOR.YELLOW;
                } else {
                    this._confirmBtn.color = BTN_COLOR.GRAY;
                }
                this._confirmBtn.string = '进入战场';
            }
        }
    }

    private _updateMonthGp(): void {
        if (this._curSelectFightType != GuildFortressFightType.Month) {
            this._monthGp.active = false;
            return;
        }

        let state = GuildFortressModule.Ins.gameStateInfo.state;
        if (state == GuildFortressState.FightEnd && this._curFightType == GuildFortressFightType.Month) {
            // 该阶段显示排行榜
            this._monthGp.active = false;
            return;
        }

        this._monthGp.active = true;

        if (this._curFightType != GuildFortressFightType.Month || GuildFortressModule.Ins.checkInInfoDic.getValue(GuildFortressFightType.Month)?.isOpen) {
            this._monthFightOpenGp.active = true;
            this._monthFightNotOpenGp.active = false;

            let listData: IGuildFortressEntryViewGuildItemData[] = [];
            GuildFortressModule.Ins.monthRegisterGuildList.forEach((guildInfo) => {
                listData.push({ guildInfo: guildInfo, fightType: GuildFortressFightType.Month });
            });
            this._monthGuildList.dataProvider = listData;

            let scrollerViewHeight = 566;
            let passState = [
                GuildFortressState.MatchWatch,
                GuildFortressState.FightWatch,
                GuildFortressState.FightProtect,
                GuildFortressState.FightNormal,
            ];
            if (passState.includes(state)) {
                scrollerViewHeight = 427;
            }
            this._monthGuildList.scrollerView.node.height = scrollerViewHeight;
        } else {
            this._monthFightOpenGp.active = false;
            this._monthFightNotOpenGp.active = true;
        }
    }

    private _updateAutoCheckInGp(): void {
        this._autoCheckInGp.active = false;
        this._clearTimer();

        if (this._curFightType == GuildFortressFightType.Month) return;

        if (this._curSelectGameId < this._curGameId) {
            
        } else if (this._curSelectGameId > this._curGameId) {
            
        } else {
            let stateInfo = GuildFortressModule.Ins.gameStateInfo;
            let state = stateInfo.state;
            if (state == GuildFortressState.Close) {
                this._autoCheckInGp.active = true;
                this._autoCheckStateImg.active = GuildFortressModule.Ins.autoCheckInState;
            } else if (state == GuildFortressState.Register) {
                let endDt = stateInfo.serverEndDt;
                let leftTime = GuildFortressUtil.getSurplusTime(endDt);
                let time = +(ConstLO.get('GuildFortressAutoCheckInLimit')?.constValue ?? 0);
                let showLeftTime = leftTime - time;
                if (showLeftTime > 0) {
                    this._autoCheckInGp.active = true;
                    this._autoCheckStateImg.active = GuildFortressModule.Ins.autoCheckInState;
                    this._timer = TimeMgr.Ins.callLater(showLeftTime, () => {
                        this._updateAutoCheckInGp();
                    })
                }
            }
        }
    }

    private _onRankTabClick(index: number, data?: ITabBarItemData): void {
        if (this._curRankType != index) {
            this._curRankType = index;
            this._updateRankGp();
        }
	}

    private _onGameStateChange(): void {
        let oldIndex = this._curSelectGameId;
        let oldFightType = this._curSelectFightType;
        this._curSelectGameId = -1;
        this._curSelectFightType = GuildFortressFightType.None;
        this._onProgressItemClick(oldIndex, oldFightType);
        this._updateWarInfo();
    }

    private _onGuildRegisterChange(): void {
        this._updateConfirmBtn();
    }

    private _onPlayerRegisterChange(): void {
        this._updateConfirmBtn();
    }

    private _onRoundInfoUpdate(): void {
        this._updateWarInfo();
    }

    private _onWarFieldIdUpdate(): void {
        this._updateWarInfo();
        let oldIndex = this._curSelectGameId;
        let oldFightType = this._curSelectFightType;
        this._curSelectGameId = -1;
        this._curSelectFightType = GuildFortressFightType.None;
        this._onProgressItemClick(oldIndex, oldFightType);
    }

    private _onGuildFortressRankDataReturn(target: GuildFortressModule, args: any[]): void {
        if (!args) return;

        let gameId: number = args[0];
        let rankType: RankingType_Ranking_Enum = args[1];
        let trueRankType = this._getTrueRankType();
        if (gameId == this._curSelectGameId && rankType == trueRankType) {
            let s2c: GetRankInfoR_GuildFortress_S2C = args[2];
            this._updateRankList(s2c);
        }
    }

    private _onRegisterGuildListUpdate(): void {
        this._updateMatchGp();
        this._updateMonthGp();

        // 月赛未开启不显示按钮和倒计时
        this._updateCountDownTime();
        this._updateConfirmBtn();
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: GuildFortressUtil.ModuleId,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onConfirmBtnClick(): void {
        let state = GuildFortressModule.Ins.gameStateInfo.state;
        if (state == GuildFortressState.Close) {

        } else if (state == GuildFortressState.Register) {
            if (GuildFortressModule.Ins.isGuildRegister) {
                PopMgr.Ins.show('您所在的蝶屋已经报名');
            } else {
                let canRegister = GuildFortressModule.Ins.checkRegisterPermission();
                if (canRegister) {
                    if (GuildFortressModule.Ins.checkRegisterCondition()) {
                        GuildFortressProxy.Ins.CheckInRequest();
                    } else {
                        PopMgr.Ins.show('您所在蝶屋当前未满足报名条件');
                    }
                } else {
                    PopMgr.Ins.show('仅蝶屋长或副屋长可以代表蝶屋报名');
                }
            }
        } else if (state == GuildFortressState.MatchWatch) {
            PopMgr.Ins.show(`比赛开启前${Math.floor(GuildFortressModule.Ins.watchFightTime / 60)}分钟可以进入战场，请稍后再来`);
        } else if (state == GuildFortressState.FightWatch || state == GuildFortressState.FightProtect || state == GuildFortressState.FightNormal) {
            if (GuildFortressModule.Ins.warFieldId > 0) {
                if (GuildFortressModule.Ins.isPlayerRegister) {
                    this.close();
                    UIMgr.Ins.open(GuildFortressMainView, UILayerType.View);
                } else {
                    PopMgr.Ins.show('您未参加该场比赛，请下次再来');
                }
            } else {
                if (GuildFortressModule.Ins.isGuildRegister) {
                    if (GuildFortressModule.Ins.warOpen) {
                        PopMgr.Ins.show(i18n('您所在蝶屋未入围本场比赛，请下场再来'));
                    } else {
                        PopMgr.Ins.show(i18n('报名蝶屋数不足，本场比赛未开启'));
                    }
                } else {
                    PopMgr.Ins.show(i18n('您所在蝶屋未报名本场比赛'));
                }
            }
        }
    }

    private _onProgressPreviewBtnClick(): void {
        UIMgr.Ins.open(GuildFortressProgressPreviewView, UILayerType.View);
    }

    private _onRewardPreviewBtn1Click(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: 'GuildFortressRankReward1' });
    }

    private _onRewardPreviewBtn2Click(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: 'GuildFortressRankReward2' });
    }

    private _onMonthRewardBtnClick(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: 'GuildFortressMonthRankReward' });
    }

    private _onMonthPreviewBtnClick(): void {
        UIMgr.Ins.open(GuildFortressMonthTeamPreviewView, UILayerType.View);
    }

    private _onAutoCheckInBtnClick(): void {
        let canRegister = GuildFortressModule.Ins.checkRegisterPermission();
        if (!canRegister) {
            PopMgr.Ins.show(i18n('仅蝶屋长或副屋长可以勾选自动报名'));
            return;
        }

        GuildFortressProxy.Ins.SetAutoCheckInRequest({ set: !GuildFortressModule.Ins.autoCheckInState });
    }

    private _onTestBtnClick(): void {
        this.close();
        UIMgr.Ins.open(GuildFortressMainView, UILayerType.View);
    }

    private _clearTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = 0;
        }
    }

    protected onClose(): void {
		super.onClose();

        this._curGameId = -1;
        this._curFightType = GuildFortressFightType.None;
        this._curSelectGameId = -1;
        this._curSelectFightType = GuildFortressFightType.None;
        this._clearTimer();
	}
}