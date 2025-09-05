import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";

import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameRichText } from "../../extension/game/GameRichText";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEliminationArenaStage_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IHeroFormationViewData, HeroFormationView } from "../hero/HeroFormationView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { SeasonArenaMainView } from "../season_arena/SeasonArenaMainView";
import { ShopMgr } from "../shop/ShopMgr";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { HighPVPFormaTipView } from "./HighPVPFormaTipView";
import { HighPVPHistoryRankView } from "./HighPVPHistoryRankView";
import { HighPVPMainView } from "./HighPVPMainView";
import { EliminationArenaEventType, HighPVPTimeFlow } from "./comp/EliminationArenaEventType";
import { HighPVPTryoutsItemComp, HighPVPTryoutsItemCompData } from "./comp/HighPVPTryoutsItemComp";



/**
 *武神入口界面
 */
@RefClass
export class HighPVPEntranceView extends BaseView {
    private _enterBtn: CommonButtonComponent;
    private _shopBtn: CommonButtonComponent;
    private _closeBtn: CommonButtonComponent;
    private _histotyBtn: CommonButtonComponent;
    private _helpBtn: CommonButtonComponent;
    private _timePreLb: GameLabel;

    private _stageLb: GameLabel;
    private _stageDescLb: cc.Label;
    private _timeLbuse: GameLabel;
    private _areaTxt: GameLabel;
    private _timeNode: GameSprite;

    // private _midLb1: cc.Label;
    private _midLb2: cc.Label;


    private _CollectNode: cc.Node;
    private _gameNode: cc.Node;
    private _tittle2: cc.Label;
    private _content: ScrollerListComponent<HighPVPTryoutsItemCompData>;

    private _SeasonTextRank: GameRichText;
    private _formationBtn: CommonButtonComponent;


    private _isTime2: boolean = false;
    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPEntranceView';
        this.isOpaque = true;
        this.ignoreWidgetTopAdjust = true;
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._histotyBtn = this.ResBase.getComponent("histotyBtn", CommonButtonComponent);

        this._shopBtn = this.ResBase.getComponent("shopBtn", CommonButtonComponent);
        this._enterBtn = this.ResBase.getComponent("enterBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._stageDescLb = this.ResBase.getComponent("stageDescLb", cc.Label);


        this._stageLb = this.ResBase.getComponent("stageLb", GameLabel);
        this._timeLbuse = this.ResBase.getComponent("timeLbuse", GameLabel);
        // this._midLb1 = this.ResBase.getComponent("midLb1", cc.Label);
        this._midLb2 = this.ResBase.getComponent("midLb2", cc.Label);

        this._CollectNode = this.ResBase.getNode("CollectNode");

        this._gameNode = this.ResBase.getNode("gameNode");
        this._tittle2 = this.ResBase.getComponent("tittle2", cc.Label);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(HighPVPTryoutsItemComp)
        this._timePreLb = this.ResBase.getComponent("timePreLb", GameLabel);
        this._SeasonTextRank = this.ResBase.getComponent("SeasonTextRank", GameRichText);
        this._timeNode = this.ResBase.getComponent("timeNode", GameSprite);

        this._areaTxt = this.ResBase.getComponent("areaTxt", GameLabel);
        this._formationBtn = this.ResBase.getComponent("formationBtn", CommonButtonComponent);

    }
    private timer: NodeJS.Timer = undefined

    private _stopTimer() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = undefined
        }
    }

    private _decorateTimer() {
        this._stopTimer()
        let stage = EliminationArenaModule.Ins.getPVPPrecisionStageEnum();
        let openTime = EliminationArenaModule.Ins.getPVPOpenTime();
        let endDt = undefined
        let serverTime = TimerManager.Ins.getServerTime(false)
        if (stage == HighPVPTimeFlow.GroupStageGrouping) {
            endDt = openTime + (6 * 60 * 60)
        }
        if (endDt) {
            this._timePreLb.node.active = true
            this._timeLbuse.node.active = true
            this._timeNode.enabled = true
            this._timePreLb.string = i18n('分组倒计时：')
            let leftTime = endDt - serverTime
            this._timeLbuse.string = `${TimerManager.Ins.getFormatBySecond1(leftTime)}`
            this.timer = setInterval(() => {
                leftTime--
                if (leftTime >= 0) {
                    this._timeLbuse.string = `${TimerManager.Ins.getFormatBySecond1(leftTime)}`
                }

            }, 1000)
        }
        else {
            this._timePreLb.node.active = false
            this._timeLbuse.node.active = false
            this._timeNode.enabled = false
        }


    }

    public updateView(args: any): void {
        this._isTime2 = false;
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.getSeaverRankInfo, this._updateRankList, this)
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.DataUpdate, this.updateView, this)
        NoticeMgr.Ins.addNoticeListener(NoticeType.PVPHisAddRed, this._histotyBtn.node)
        this._stopTimer()
        this._stopLbTimer()
        let seaNum = EliminationArenaModule.Ins.getPVPSeasonNum();
        if (EliminationArenaModule.Ins.checkPVPIsOpen()) {
            //显示阶段
            this._gameNode.active = true;
            this._CollectNode.active = false;

            this._updateviewLb();
            this._enterBtn.string = i18n('进入大会')
            this._areaTxt.string = i18n`S${seaNum}赛季`;
            this._formationBtn.node.active = true;
        }
        else {
            //排行榜
            EliminationArenaModule.Ins.requestServerArenaHistoryRank()
            this._gameNode.active = false;
            this._CollectNode.active = true;

            this._SeasonTextRank.fontSize = 60
            this._SeasonTextRank.lineHeight = 60

            let passWeek = EliminationArenaModule.Ins.getPVPCollectWeek()
            this._SeasonTextRank.string = i18n(`<color=#ff6c6c><outline color=#1f0903  width=5>S${seaNum}</color></outline><color=#ffdd80><outline color=#1f0903  width=5>最强鬼杀</color></outline>`)
            this._tittle2.string = i18n`选拔赛总积分榜第${passWeek}周`;
            this._tittle2.node.active = passWeek != 0
            this._stageDescLb.string = i18n`跨服群雄竞争，根据前两周跨服竞技场巅峰赛区结算积分相加后的总积分排行划分晋级小组赛名单`;
            this._content.dataProvider = []
            this._stageLb.string = i18n('跨服选拔赛')
            this._enterBtn.string = i18n('进入选拔赛');//跨服竞技场

            //48小时内显示按钮；
            let openTime = EliminationArenaModule.Ins.getPVPOpenTime();
            let serverTime = TimerManager.Ins.getServerTime(false);
            if (openTime && ((openTime - serverTime) <= (48 * 60 * 60))) {
                this._formationBtn.node.active = true;
                this._isTime2 = true;
                let saveInfo = UserCacheMgr.Ins.getTodayData('HighPVPFormaTipView') as { open: boolean }
                let isCanOpen = true;
                if (saveInfo && saveInfo.open) {
                    isCanOpen = false;
                }
                if (isCanOpen) {
                    UIMgr.Ins.open(HighPVPFormaTipView, UILayerType.View);
                    UserCacheMgr.Ins.saveTodayData('HighPVPFormaTipView', { open: true });
                }
            } else {
                this._formationBtn.node.active = false;
            }
        }
    }


    private _lbTimer: NodeJS.Timer = undefined;

    private _stopLbTimer() {
        if (this._lbTimer) {
            clearInterval(this._lbTimer)
            this._lbTimer = undefined
        }
    }


    private _updateviewLb() {
        this._udpateDescLb()
        this._decorateTimer()
        this._updateStageLb()
        this._updateMidLb2()

    }


    private _udpateDescLb() {
        let state = EliminationArenaModule.Ins.getPVPCurStage()
        let desc = ''
        if (state) {
            switch (state) {
                case EEliminationArenaStage_Common_Enum.GroupStage:
                    desc = i18n('跨服小组赛内多名玩家进行1v1多轮次战斗，根据胜场获得积分进行排名晋级淘汰赛')
                    break
                case EEliminationArenaStage_Common_Enum.Elimination64:
                    desc = i18n('世界64名玩家进行单败淘汰赛，一轮战斗选出32强')
                    break
                case EEliminationArenaStage_Common_Enum.Elimination32:
                    desc = i18n('世界32名玩家进行单败淘汰赛，一轮战斗选出16强')
                    break
                case EEliminationArenaStage_Common_Enum.Elimination16:
                    desc = i18n('世界16名玩家进行单败淘汰赛，3V3多队伍战斗决出8强')
                    break
                case EEliminationArenaStage_Common_Enum.Elimination8:
                    desc = i18n('世界8名玩家进行单败淘汰赛，3V3多队伍战斗决出4强')
                    break
                case EEliminationArenaStage_Common_Enum.SemifinalStage:
                    desc = i18n('世界4名玩家进行单败淘汰赛，3V3多队伍战斗决出2强')
                    break
                case EEliminationArenaStage_Common_Enum.FinalStage:
                    desc = i18n('世界2名玩家进行单败对决，3V3多队伍战斗决出最终巅峰传说')
                    break
            }


        }
        this._stageDescLb.string = desc
    }



    private _updateStageLb() {
        let curStage = EliminationArenaModule.Ins.getPVPStageNameByConst()
        // this._midLb1.string = curStage
        this._stageLb.string = curStage
        // this._enterBtn.string = curStage
    }

    private _lbIndex: number = 0;
    private _lbTipArr = [i18n('进行中.'), i18n('进行中..'), i18n('进行中...')]

    //进行中分组中
    private _updateMidLb2() {
        this._stopLbTimer()
        let stage1 = EliminationArenaModule.Ins.getPVPPrecisionStageEnum()
        if (stage1 == HighPVPTimeFlow.GroupStageGrouping) {
            this._midLb2.string = i18n('小组赛分组中')
            this._midLb2.node.x = -151
        }
        else {
            this._lbIndex = 0
            this._midLb2.string = this._lbTipArr[this._lbIndex]
            this._lbTimer = setInterval(() => {
                this._lbIndex++
                if (this._lbIndex >= this._lbTipArr.length) this._lbIndex = 0
                this._midLb2.string = this._lbTipArr[this._lbIndex]
            }, 800)
            this._midLb2.node.x = -78
        }
    }


    protected addEvents(): void {
        this._histotyBtn.addListener(BtnEventType.OnTouchEnd, this._openHistoryView, this)
        this._shopBtn.addListener(BtnEventType.OnTouchEnd, this._openShopView, this)
        this._enterBtn.addListener(BtnEventType.OnTouchEnd, this._enterFun, this)
        this._closeBtn.addListener(BtnEventType.OnTouchEnd, this.closeFun, this)
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        this._formationBtn.addListener(BtnEventType.OnTouchEnd, this._clickFomation, this)


        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.openFormationView, this._clickFomation, this);

    }

    protected removeEvents(): void {
        NoticeMgr.Ins.removeNoticeListener(NoticeType.PVPHisAddRed)
        this._histotyBtn.removeListener(BtnEventType.OnTouchEnd, this._openHistoryView, this)
        this._shopBtn.removeListener(BtnEventType.OnTouchEnd, this._openShopView, this)
        this._enterBtn.removeListener(BtnEventType.OnTouchEnd, this._enterFun, this)
        this._closeBtn.removeListener(BtnEventType.OnTouchEnd, this.closeFun, this)
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.getSeaverRankInfo, this._updateRankList, this)
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.DataUpdate, this.updateView, this);
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.openFormationView, this._clickFomation, this);

        this._formationBtn.removeListener(BtnEventType.OnTouchEnd, this._clickFomation, this)

        this._stopTimer()
        this._stopLbTimer()

    }

   

    private _clickFomation() {
        let pvpStage = EliminationArenaModule.Ins.getPVPCurStage();
        let hide = pvpStage < EEliminationArenaStage_Common_Enum.Elimination16;
        if (this._isTime2) { hide = true };
        let data: IHeroFormationViewData = {
            moduleId: MODULE_Common_Enum.EliminationArena,
            notShowUseInfo: true,
            forceHideHideButton: hide
        }

        UIMgr.Ins.open(HeroFormationView, UILayerType.View, data)
    }

    private _updateRankList() {
        let rankInfo = EliminationArenaModule.Ins.serverRankInfo()

        let dataList = [];
        rankInfo?.ranks?.forEach((value) => {
            let data: HighPVPTryoutsItemCompData = {
                rank: value.rank,
                score: value.key,
                playerInfo: value.playerBaseInfo

            }
            dataList.push(data)
        })
        this._content.dataProvider = dataList
    }


    private _openHistoryView() {
        UIMgr.Ins.open(HighPVPHistoryRankView, UILayerType.FullScreen)

    }

    private _openShopView() {
        ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeHonour });

    }

    private _enterFun() {
        let timePoint = EliminationArenaModule.Ins.getPVPPrecisionStageEnum()
        if (timePoint == HighPVPTimeFlow.GroupStageGrouping) {
            PopMgr.Ins.show('分组中')
            return
        }
        let state = EliminationArenaModule.Ins.getPVPCurStage()
        if (state) {
            UIMgr.Ins.open(HighPVPMainView, UILayerType.FullScreen)
        }
        else {
            //未开启或者进入boss
            UIMgr.Ins.open(SeasonArenaMainView, UILayerType.FullScreen);
            this.close()

        }
    }


    protected closeFun(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close()
    }


    private onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.EliminationArena,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }


}