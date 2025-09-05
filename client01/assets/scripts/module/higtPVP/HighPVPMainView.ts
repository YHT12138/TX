import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BaseView } from "../../core/view/compoment/BaseView"
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEliminationArenaStage_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";

import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroFormationView, IHeroFormationViewData } from "../hero/HeroFormationView";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { HighPVPBattleAllView } from "./HighPVPBattleAllView";
import { HighPVPBattleListView } from "./HighPVPBattleListView";
import { HighPVPBattleRecordView, HighPVPBattleRecordViewData } from "./HighPVPBattleRecordView";
import { HighPVPChampionView } from "./HighPVPChampionView";
import { HighPVPCurBattleScheduleView } from "./HighPVPCurBattleScheduleView";
import { HighPVPEntranceView } from "./HighPVPEntranceView";
import { HighPVPGuessView } from "./HighPVPGuessView";
import { HighPVPHisGuessView } from "./HighPVPHisGuessView";
import { HighPVPRewardView } from "./HighPVPRewardView";
import { HighPVPTeamScoreRankView } from "./HighPVPTeamScoreRankView";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";



/**
 *主界面，展示对战信息和各种信息
 */
@RefClass
export class HighPVPMainView extends BaseView {
    private _btn_close: CommonButtonComponent;
    private _gp_content: ViewStackComponent;
    private _tabbar: TabBarComponent;
    private _formationBtn: CommonButtonComponent;
    private _hisGuessBtn: CommonButtonComponent;
    private _helpBtn: CommonButtonComponent;
    private _SeasonLb: cc.Label;

    private _hisBattleBtn: CommonButtonComponent;

    private _curIndex: number = 0
    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPMainView';
        this.isOpaque = true;
        this.ignoreWidgetTopAdjust = true;
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._gp_content = this.ResBase.getComponent("gp_content", ViewStackComponent);
        this._hisGuessBtn = this.ResBase.getComponent("hisGuessBtn", CommonButtonComponent);
        this._hisBattleBtn = this.ResBase.getComponent("hisBattleBtn", CommonButtonComponent);

        this._formationBtn = this.ResBase.getComponent("formationBtn", CommonButtonComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._SeasonLb = this.ResBase.getComponent("SeasonLb", cc.Label);

    }

    public updateView(args: any): void {
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.jumpToSchduleView, this._jumpToView, this)


        let useIndex = undefined;
        this._SeasonLb.string = EliminationArenaModule.Ins.getPVPSeason()

        let state = EliminationArenaModule.Ins.getPVPCurStage()
        let config: ITabBarItemData[] = []
        if (EliminationArenaModule.Ins.getSelfStage()) {
            config.push({
                icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
                text: '我的对战',
                index: 0,
            })

        }




        if (state == EEliminationArenaStage_Common_Enum.GroupStage) {
            //小组赛

            config.push({
                icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
                text: '小组积分',
                index: 1,
            })
            config.push({
                icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
                text: '奖励预览',
                index: 2,
            })

            useIndex = 2;
        }
        else {
            //淘汰赛

            let openTime = EliminationArenaModule.Ins.getPVPOpenTime();
            let curTime = TimerManager.Ins.getServerTime(false)
            if (curTime - openTime >= (24 * 60 * 60)) {
                config.push({
                    icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
                    text: '竞猜对阵',
                    index: 3,
                    notice: NoticeType.PVPGuessRed
                })
                useIndex = 3;
            }



            config.push({
                icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
                text: '当前赛程',
                index: 4,
            })
            config.push({
                icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
                text: '赛程总览',
                index: 5,
            })

            config.push({
                icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
                text: '排行榜单',
                index: 6,
            })

            config.push({
                icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
                text: '奖励预览',
                index: 2,
            })
        }
        this._curIndex = -1
        if (useIndex == undefined) {
            useIndex = config[0].index;
        }
        this._tabbar.currentIndex = useIndex;
        this._tabbar.setData(config)
        this._onTabbarTap(useIndex)
    }

    private _onTabbarTap(index: number, tabData?: any, forceStage?: number) {
        if (index == this._curIndex) return
        this._curIndex = index
        console.log("index-high",index)
        switch (index) {
            case 0:

                this._gp_content.open(HighPVPBattleListView)
                break
            case 1:
                this._gp_content.open(HighPVPTeamScoreRankView)
                break
            case 2:
                this._gp_content.open(HighPVPRewardView)
                break
            case 3:
                this._gp_content.open(HighPVPGuessView)
                break
            case 4:
                this._gp_content.open(HighPVPCurBattleScheduleView)
                break
            case 5:
                //阶段不同进入的界面同
                let curStage: any = EliminationArenaModule.Ins.getPVPCurStage()
                if (forceStage) {
                    curStage = forceStage
                }
                
                if (curStage <= EEliminationArenaStage_Common_Enum.Elimination32) {
                    this._gp_content.open(HighPVPBattleAllView)
                }
                else {
                    this._gp_content.open(HighPVPChampionView)
                }
                break
            case 6:
                this._gp_content.open(HighPVPTeamScoreRankView)
                break

        }
        this._updateBtn()
    }

    protected addEvents(): void {
        this._btn_close.addListener(BtnEventType.OnTouchEnd, this.closeFun, this)
        this._tabbar.onItemSelectCallback = this._onTabbarTap.bind(this)
        this._formationBtn.addListener(BtnEventType.OnTouchEnd, this._clickFomation, this)
        this._hisGuessBtn.addListener(BtnEventType.OnTouchEnd, this._clickHisGusee, this)
        this._hisBattleBtn.addListener(BtnEventType.OnTouchEnd, this._clickHisBattleInfo, this)

        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.DataUpdate, this._checkIsOpen, this);


    }

    protected removeEvents(): void {
        this._btn_close.removeListener(BtnEventType.OnTouchEnd, this.closeFun, this)
        this._tabbar.onItemSelectCallback = undefined
        this._formationBtn.removeListener(BtnEventType.OnTouchEnd, this._clickFomation, this)
        this._hisGuessBtn.removeListener(BtnEventType.OnTouchEnd, this._clickHisGusee, this)
        this._hisBattleBtn.removeListener(BtnEventType.OnTouchEnd, this._clickHisBattleInfo, this)
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.jumpToSchduleView, this._jumpToView, this)
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.DataUpdate, this._checkIsOpen, this);

    }


    private _checkIsOpen() {
        //登录的时候，跨天的时候，更新武神，如果武神大会结束就关闭这个界面；
        if (!EliminationArenaModule.Ins.checkPVPIsOpen()) {
            this.closeFun();
        }
    }

    private onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.EliminationArena,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    private _jumpToView(args, args1) {
        if (args1 && args1[0]) {
            this._tabbar.setIndex(5, false)
            this._onTabbarTap(5, undefined, args1[0])
        }
        else {
            this._tabbar.setIndex(5, false)
            this._onTabbarTap(5)

        }
    }


    private _updateBtn() {
        let selfStage = EliminationArenaModule.Ins.getSelfStage();
        let showFormation = false
        let showGuess = false
        let showHis = false
        let pvpStage = EliminationArenaModule.Ins.getPVPCurStage()

        if (selfStage && pvpStage) {
            if (pvpStage != EEliminationArenaStage_Common_Enum.GroupStage && this._curIndex == 0) {
                showGuess = true
            }
            if (this._curIndex == 0) {
                showHis = true;
                showFormation = true
            }
        }
        this._formationBtn.node.active = showFormation
        this._hisGuessBtn.node.active = showGuess
        this._hisBattleBtn.node.active = showHis
        this._btn_close.node.active = true;
    }

    private _clickFomation() {
        let pvpStage = EliminationArenaModule.Ins.getPVPCurStage()
        let data: IHeroFormationViewData = {
            moduleId: MODULE_Common_Enum.EliminationArena,
            notShowUseInfo: true,
            forceHideHideButton: pvpStage < EEliminationArenaStage_Common_Enum.Elimination16
        }

        UIMgr.Ins.open(HeroFormationView, UILayerType.View, data)
    }

    private _clickHisGusee() {
        UIMgr.Ins.open(HighPVPHisGuessView, UILayerType.View)
    }

    private _clickHisBattleInfo() {
        let data: HighPVPBattleRecordViewData = {
            playerId: PlayerModule.Ins.playerInfo.playerId
        }
        UIMgr.Ins.open(HighPVPBattleRecordView, UILayerType.View, data)
    }

    private closeFun(): void {
        UIMgr.Ins.open(HighPVPEntranceView, UILayerType.FullScreen);
        // CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close()
    }



}