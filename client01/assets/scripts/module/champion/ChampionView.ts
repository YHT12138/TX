import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ChampionLO } from "../../config/ChampionLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { BaseView } from "../../core/view/compoment/BaseView";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { Mathf } from "../../extension/basecore/Mathf";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ChampionProxy } from "../../proxy/proxy/ChampionProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleShellView } from "../battle/view/BattleShellView";
import { BattleVo } from "../battle/vos/BattleVo";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../common/view/CommonBuyTimesPanel";
import { CommonStageInfoView, ICommonStageInfoViewData } from "../common/view/CommonStageInfoView";
import { HeroModule } from "../hero/HeroModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { ChampionModule } from "./ChampionModule";
import { ChampionPassInfoView, IChampionPassInfoViewData } from "./ChampionPassInfoView";
import { ChampionBgItemComp, IChampionBgItemCompData } from "./items/ChampionBgItemComp";
import { ChampionDoubleFloorItemComp, IChampionDoubleFloorItemCompData } from "./items/ChampionDoubleFloorItemComp";
import { ChampionFloorItemCompData2, ChampionFloorItemComp2 } from "./items/ChampionFloorItemComp2";
import { ChampionModuleEventType } from "./types/ChampionModuleEventType";
import { TowerEntranceView } from "../profTower/views/TowerEntranceView";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { SummonerSkinModule } from "../summoner/SummonerSkinModule";
import { SummonerModelHelpComp } from "../summoner/SummonerModelHelpComp";

export interface IChampionViewData {

}

/**爬塔主角动画类型 */
const enum AnimType {
    ChallengeStart,
    ChallengeFail,
    NextTower,
}

const CostItemCode = 30000123;
const level_num = 10;

@RefClass
export class ChampionView extends BaseView {
    private sl_root: cc.ScrollView;
    private btn_help: CommonButtonComponent;
    private btn_rank: CommonButtonComponent;
    private btn_order: CommonButtonComponent;
    private btn_add: CommonButtonComponent;
    private lb_recover: cc.Label;
    private btn_close: CommonButtonComponent;
    private _bgList: ListView;
    private _floorList: ScrollerListComponent<IChampionDoubleFloorItemCompData>;
    private _challengeBtn: ColorCostBtnComponent;
    private _blockNode: cc.Node;
    private _playerModel: GameSpine;
    private _buyTimes: cc.Label;
    private _buyIcon: GameSprite;
    private _buyTipGroup: cc.Widget;
    private _timeTipGroup: cc.Widget;
    private _gp_btn: cc.Widget;
    private _level_items: ChampionFloorItemComp2[];

    private _scheCountLeft: NodeJS.Timer;

    /**最大挑战次数 */
    private _ChampionMaxCount: number;
    /**挑战次数恢复时间间隔 */
    private _championRecoveryCD: number;

    private _startFloorId: number;
    private _endFloorId: number;

    private _blockRefreshList: boolean;

    private _animTyep: AnimType;

    /**背景图循环宽度 */
    private _bgImgCycleWidth = 720;

    public constructor() {
        super();
        this.skinName = "champion/prefabs/championView";
        this.isOpaque = true;
        this.ignoreWidgetTopAdjust = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this.sl_root = this.ResBase.getComponent("sl_root", cc.ScrollView);
        // this.sl_root.enabled = false;
        this.btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this.btn_rank = this.ResBase.getComponent("btn_rank", CommonButtonComponent);
        this.btn_order = this.ResBase.getComponent("btn_order", CommonButtonComponent);
        this.btn_add = this.ResBase.getComponent("btn_add", CommonButtonComponent);
        this.lb_recover = this.ResBase.getComponent("lb_recover", cc.Label);
        this.btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._bgList = this.ResBase.getComponent("bgList", ListView);
        this._bgList.setItemComponent(ChampionBgItemComp);
        this._floorList = this.ResBase.getComponent("towerContent", ScrollerListComponent);
        this._floorList.setItemComponent(ChampionDoubleFloorItemComp);
        this._challengeBtn = this.ResBase.getComponent("challengeBtn", ColorCostBtnComponent);
        this._blockNode = this.ResBase.getNode("blockNode");
        this._playerModel = this.ResBase.getComponent("playerModel", GameSpine);
        this._buyTimes = this.ResBase.getComponent("buyTimes", cc.Label);
        this._buyIcon = this.ResBase.getComponent("buyIcon", GameSprite);
        this._buyTipGroup = this.ResBase.getComponent("buyTipGroup", cc.Widget);
        this._timeTipGroup = this.ResBase.getComponent("timeTipGroup", cc.Widget);
        this._gp_btn = this.ResBase.getComponent("gp_btn", cc.Widget);
        
        this._level_items = [];
        for (let i = 0; i < level_num; ++i) {
            let item = this.ResBase.getComponent(`item${i+1}`, ChampionFloorItemComp2);
            if (item) {
                this._level_items[i]=item;
            }
        }
        this._level_items[level_num]=this.ResBase.getComponent(`reward11`, ChampionFloorItemComp2);

        this._ChampionMaxCount = ChampionModule.Ins.maxChallengeCount;
        this._championRecoveryCD = ChampionModule.Ins.championRecoveryCD;

        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, CostItemCode);
        this._challengeBtn.costIcon.source = loader.icon;
        this._buyIcon.source = loader.icon;

        this._adjustWidget();
        this._setBlockState(false);

        // scrollList组件会强制更改节点坐标和content锚点，这里要处理下
        let item = this._floorList.item;
        let offsetX = item.width / 2 - item.x;
        item.children[0].x -= offsetX;
        // this._bgImgCycleWidth -= offsetX;
        this._playerModel.node.anchorX = 0;
        this._playerModel.node.anchorY = 0;
        let comp123 = this._playerModel.getComponent(SummonerModelHelpComp) ?? this._playerModel.addComponent(SummonerModelHelpComp);
    }

    private _adjustWidget(): void {
        let top = DeviceUtils.Ins.statusBarHeight02;
        this._buyTipGroup.top += top;
        this._timeTipGroup.top += top;
        this._gp_btn.top += top;
        this.btn_order.node.parent.getComponent(cc.Widget).top += top;
    }

    /**更新模型 */
    private _updateModel(): void {
        this._playerModel.qualityLevel = SummonerUtils.getSummonerModelQuality();
        this._playerModel.play(ROLE_ACTION.DJ, true);
        this._playerModel.source = SummonerUtils.getSummonerSkinPath();
    }

    protected addEvents(): void {
        super.addEvents();
        this.btn_close.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this.btn_rank.addListener(BtnEventType.OnTouchTap, this._onClickRankBtn, this);
        this.btn_order.addListener(BtnEventType.OnTouchTap, this._onClickOrderBtn, this);
        this.btn_add.addListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this.btn_help.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._challengeBtn.addListener(BtnEventType.OnTouchTap, this._onClickChallengeBtn, this);

        ChampionModule.Ins.addListener(ChampionModuleEventType.ChampionInfoUpdate, this._onChampionInfoUpdate, this);
        ChampionModule.Ins.addListener(ChampionModuleEventType.ShowNextTower, this._showNextTower, this);

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeChampion);
        SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateModel, this);

        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.ChampionWarOrder], this.btn_order.node.parent, { scale: 1 });

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this.btn_close.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this.btn_rank.removeListener(BtnEventType.OnTouchTap, this._onClickRankBtn, this);
        this.btn_order.removeListener(BtnEventType.OnTouchTap, this._onClickOrderBtn, this);
        this.btn_add.removeListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this.btn_help.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._challengeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickChallengeBtn, this);

        ChampionModule.Ins.removeListener(ChampionModuleEventType.ChampionInfoUpdate, this._onChampionInfoUpdate, this);
        ChampionModule.Ins.removeListener(ChampionModuleEventType.ShowNextTower, this._showNextTower, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeChampion);

        SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateModel, this);

        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onBattleViewOpen, this);

        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.ChampionWarOrder]);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    public updateView(params?: IChampionViewData): void {
        if (!ChampionModule.Ins.championInfo?.id) return;

        // 更新当前塔信息
        this._updateFloorList();
        this._checkCanGetReward();
        this._delayScrollToCurFloor(0);
        // 更新挑战次数及恢复倒计时
        this._updataChallengeTimesInfo();
        this._updateModel();


        // 战令相关 更新入口按钮显示
        this._updateOrderBtnShow();
    }

    private _updateOrderBtnShow() {
        let isOpen = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.ChampionWarOrder);
        if (isOpen == false) {
            let curLevel = ChampionModule.Ins.championInfo.id - 1;
            let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.ChampionWarOrder);
            if (!info) {
                this.btn_order.node.parent.active = false;
            }
            else {
                let needLevel = info.config[0][3];
                this.btn_order.node.parent.active = curLevel < needLevel;
            }
        }
        else {
            this.btn_order.node.parent.active = true;
        }
    }

    private onDataUpdate(source, args) {
        let code = args && args[0];
        if (!code || code != EActivityType_Activity_Enum.ChampionWarOrder) return;

        this._updateOrderBtnShow();
    }

    private _updateFloorList(onleFloor2 = false): void {
        if (this._blockRefreshList) return;

        this._updateStartAndEndId();
        let minFloor = this._startFloorId;
        let passedFloor = ChampionModule.Ins.championInfo.id - 1;
        let maxFloor = this._endFloorId;
        let floorListData: IChampionDoubleFloorItemCompData[] = [];
        console.log("minFloor", minFloor, "maxFloor", maxFloor, "passedFloor", passedFloor);
        floorListData.push({
            xOffset: this._bgImgCycleWidth,
            onleFloor2: onleFloor2,
            floorData: {
                cfg: ChampionLO.get(this._endFloorId),
                isTop: true,
                curTowerMaxFloor: maxFloor,
                curTowerPassedFloor: passedFloor,
                curTowerMinFloor: minFloor,
            },
            alterOptiId: maxFloor - minFloor + 2
        });
        for (let i = maxFloor; i >= minFloor; --i) {
            floorListData.push({
                xOffset: this._bgImgCycleWidth,
                onleFloor2: onleFloor2,
                floorData: {
                    cfg: ChampionLO.get(i),
                    curTowerMaxFloor: maxFloor,
                    curTowerPassedFloor: passedFloor,
                    curTowerMinFloor: minFloor,
                },
                alterOptiId: i - minFloor + 1
            });
        }
        //////////////////////////////////////////////////////////////////
        let index = 0;
        for(let i = minFloor; i <= maxFloor; ++i) {
            let data: ChampionFloorItemCompData2 = {
                cfg: ChampionLO.get(i),
                curTowerMaxFloor: maxFloor,
                curTowerPassedFloor: passedFloor,
                curTowerMinFloor: minFloor,
                index: index,
                type:"1",
            };
            this._level_items[index].data = data;
            index++
        }
        let data: ChampionFloorItemCompData2 = {
            cfg: ChampionLO.get(this._endFloorId),
            isTop: true,
            curTowerMaxFloor: maxFloor,
            curTowerPassedFloor: passedFloor,
            curTowerMinFloor: minFloor,
            index: index,
            type:"1",
        };
        this._level_items[level_num].data = data;
        //////////////////////////////////////////////////////////////////
        floorListData.push({
            xOffset: this._bgImgCycleWidth,
            onleFloor2: onleFloor2,
            floorData: {
                cfg: undefined,
                isBottom: true,
                curTowerMaxFloor: maxFloor,
                curTowerPassedFloor: passedFloor,
                curTowerMinFloor: minFloor,
            },
            alterOptiId: 0
        });
        this._floorList.replaceAll(floorListData);
        console.log("floorListData", floorListData);////////////////////////////////
        
        let floorHeight = this._floorList.item.height;
        let contentLayout = this._floorList.content.getComponent(cc.Layout);
        let towerHeight = contentLayout.paddingTop + contentLayout.paddingBottom + floorHeight * floorListData.length;
        let bgNum = Math.ceil(towerHeight / this._bgList.item.height);
        if (this._bgList.dataProvider?.length != bgNum) {
            let bgListData: IChampionBgItemCompData[] = [];
            for (let i = 0; i < bgNum; ++i) {
                bgListData.push({ index: i });
            }
            this._bgList.dataProvider = bgListData;
        }
    }

    private _updateStartAndEndId(): void {
        let id = ChampionModule.Ins.championInfo.id;
        // 奖励未领取时还在上一个塔
        if (ChampionModule.Ins.checkCurLayerCanGet()) id -= 1;
        // 通过后定位到最后一个塔
        if (ChampionModule.Ins.isPassAllFloor) id = ChampionModule.Ins.maxFloorId - 1;

        this._startFloorId = this._getStartIndex(id);
        this._endFloorId = this._getEndIndex(id);
    }

    private _getStartIndex(id: number): number {
        if (id > 0) {
            let tempId = id;
            while (true) {
                tempId--;
                let cfg = ChampionLO.get(tempId);
                if (!cfg || cfg.achievementReward) return tempId + 1;
            }
        } else {
            return 1;
        }
    }

    private _getEndIndex(id: number): number {
        if (id > 0) {
            let tempId = id;
            while (true) {
                let cfg = ChampionLO.get(tempId);
                if (!cfg) return tempId - 1;
                if (cfg.achievementReward) return tempId;
                tempId++;
            }
        } else {
            return 1;
        }
    }

    private _delayScrollToCurFloor(frame: number): void {/////////////////////////---------------battle完后进入
        this._playerModel.node.active = false;
        cc.director.once(cc.Director.EVENT_AFTER_UPDATE, () => {
            frame--;
            if (frame <= 0) {
                this._scrollToCurFloor(0);
                this._playerModel.node.active = true;
                this._updatePlayerPos();
                this._setFloor2Visible(false);
            } else {
                this._delayScrollToCurFloor(frame);
            }
        }, this);
    }

    private _scrollToCurFloor(delay = 1): void {
        let bottomShowFloor = this._getCurBottomShowFloor();
        this._scrollToFloor(bottomShowFloor, delay);
    }

    private _getCurBottomShowFloor(): number {
        let curId = ChampionModule.Ins.championInfo.id;
        if (curId > ChampionModule.Ins.maxFloorId) curId = ChampionModule.Ins.maxFloorId;
        return curId - this._startFloorId - 1;
    }

    private _scrollToFloor(floor: number, delay = 1): void {
        let targetFloorBottom = this._getFloorScrollOffsetY(floor);
        let curScrollY = this.sl_root.getScrollOffset().y;
        this._setBlockState(false);
        // 偏移值不是精确数值，这里做下粗略判断
        if (!this._isEqual(curScrollY, targetFloorBottom)) {
            // this.sl_root.enabled = true;
            this.sl_root.scrollToOffset(new cc.Vec2(0, targetFloorBottom), delay);///////////////////////////////////
            if (delay > 0) {
                // this._setBlockState(true);
                this.sl_root.node.once("scroll-ended", () => {
                    // this._setBlockState(false);
                    // this.sl_root.enabled = false;
                }, this);
            } else {
                // this.sl_root.enabled = false;
                this._floorList.updateLayout();
            }
        }
    }

    private _getFloorScrollOffsetY(floor: number): number {
        let totalFloor = this._floorList.dataProvider.length;
        let contentLayout = this._floorList.content.getComponent(cc.Layout);
        let spaceHeight = contentLayout.spacingY;
        let floorHeight = this._floorList.item.height + spaceHeight;
        let targetFloorBottom = contentLayout.paddingTop + floorHeight * (totalFloor - floor);
        if (floor <= 0) targetFloorBottom += contentLayout.paddingBottom;
        let canvesHeight = cc.Canvas.instance.node.height;
        let scrollY = targetFloorBottom - canvesHeight;
        return scrollY < 0 ? 0 : scrollY;
    }

    private _isEqual(a: number, b: number): boolean {
        return Math.abs(a - b) < 1;
    }

    private _updataChallengeTimesInfo(): void {
        let curCanChallengeNum = ChampionModule.Ins.championInfo.challengeInfo.count;
        this._challengeBtn.costNum.string = `${curCanChallengeNum}/${this._ChampionMaxCount}`;
        this._buyTimes.string = `${curCanChallengeNum}/${this._ChampionMaxCount}`;
        this.lb_recover.node.parent.active = true;
        // 次数不满时再执行倒计时
        if (curCanChallengeNum < this._ChampionMaxCount) {
            if (!this._scheCountLeft) {
                this._scheCountLeft = setInterval(() => {
                    this._updateTimeTxt();
                }, 1000);
            }
            this._updateTimeTxt();
        } else {
            this._onTimeDone();
        }
    }

    private _updateTimeTxt(): void {
        let left = this._championRecoveryCD - (TimerManager.Ins.getServerTime() - ChampionModule.Ins.championInfo.challengeInfo.lRCD);
        if (left >= 0) {
            this.lb_recover.string = TimerManager.Ins.getFormatBySecond1(left);
        } else {
            this._onTimeDone();
        }
    }

    private _onTimeDone(): void {
        if (this._scheCountLeft) clearInterval(this._scheCountLeft);
        this._scheCountLeft = undefined;
        if (this.lb_recover) {
            this.lb_recover.node.parent.active = false;
        }
    }

    private _updatePlayerPos(): void {
        this._playerModel.play(ROLE_ACTION.DJ, true);
        let floor = this._getCurFloor();
        let pos = this._getPlayerPosByFloor(floor);
        this._playerModel.node.setPosition(pos);
    }

    private _checkCanGetReward(): void {
        // 宝箱可领取时停止刷新列表，等执行跳到下一个塔的动画时再刷新
        if (ChampionModule.Ins.checkCurLayerCanGet()) {
            this._blockRefreshList = true;
        }
    }

    public onClose() {
        super.onClose();
        this._onTimeDone();
        this._blockRefreshList = false;
        UpdateMgr.Ins.removeUpdateHandler(this);
        this._setBlockState(false);
    }

    private _buyCount(): void {
        let viewData: CommonBuyTimesData = {
            moduleId: MODULE_Common_Enum.Champion,
            hasBuyNum: ChampionModule.Ins.championInfo.challengeInfo.buyCount,
            buyCB: (num: number) => {
                ChampionProxy.Ins.BuyChallengeCountRequest({ num: num }, [() => {
                    PopMgr.Ins.addMidMsg(i18n`成功兑换${num}次`);
                }]);
            },
            itemCfg: { type: EEntityType_Common_Enum.EEntityTypeItem, code: CostItemCode, num: 1 }
        };
        UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
    }

    private _onClickCloseBtn(): void {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfPagoda, false).allow) {
            UIMgr.Ins.open(TowerEntranceView, UILayerType.FullScreen);
        } else {
            CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        }
        this.close();
    }

    private _onClickRankBtn(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "ChampionRank" });
    }

    private _onClickOrderBtn(): void {
        let curLevel = ChampionModule.Ins.championInfo.id - 1;
        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.ChampionWarOrder);
        let needLevel = info.config[0][3];

        if (curLevel >= needLevel) {
            ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.ChampionWarOrder);
        }
        else {

            PopMgr.Ins.show(i18n`通关${needLevel}层解锁`);
        }
    }

    private _onClickAddBtn(): void {
        this._buyCount();
    }

    private _onClickHelpBtn(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.Champion,
            worldPos: this.btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onClickChallengeBtn(): void {
        if (!ChampionModule.Ins.isPassAllFloor) {
            if (!ChampionModule.Ins.checkCurLayerCanGet()) {
                if (ChampionModule.Ins.championInfo.challengeInfo.count) {
                    this._openChallengePreviewPanel();
                } else {
                    this._buyCount();
                }
            } else {
                PopMgr.Ins.show(i18n("请先领取奖励"));
            }
        } else {
            PopMgr.Ins.show(i18n("已通关"));
        }
    }

    private _onChampionInfoUpdate(target: ChampionModule, args: any[]): void {
        this._checkCanGetReward();
        this._updateFloorList();
        this._updataChallengeTimesInfo();

        CommonModule.Ins.dispatchEvent(CommonModuleEventType.RefreshCommonEntranceView);
    }

    private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeChampion) {
            let bottomShowFloor = this._getCurBottomShowFloor();
            this._blockRefreshList = false;
            this._updateFloorList();
            this._checkCanGetReward();
            this._setBlockState(false);
            if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                this._scrollToFloor(bottomShowFloor - 1, 0);
                this._scrollToCurFloor();
                this._doChallengeAction();
            } else {
                // this._doChallengeFailAction();
            }
        }
    }

    private _challengeCurFloor(cb?: Function): void {
        if (!ChampionModule.Ins.isPassAllFloor) {
            if (!ChampionModule.Ins.checkCurLayerCanGet()) {
                if (ChampionModule.Ins.championInfo.challengeInfo.count) {
                    this._setBlockState(true);
                    this._blockRefreshList = true;
                    ChampionModule.Ins.curChallengeId = ChampionModule.Ins.championInfo.id;
                    ChampionProxy.Ins.ChampionBattleRequest([cb]);
                } else {
                    PopMgr.Ins.show(i18n("无挑战次数"));
                }
            } else {
                PopMgr.Ins.show(i18n("请先领取奖励"));
            }
        } else {
            PopMgr.Ins.show(i18n("已通关"));
        }
    }

    /****************** 玩家动画相关 ********************/
    private _curTime: number;
    private _endTime: number;
    private _startPos = new cc.Vec3();
    private _middlePos = new cc.Vec3();
    private _endPos = new cc.Vec3();
    private _contentOriginPos = new cc.Vec3();
    private _contentMinY: number;
    private _contentMaxY: number;
    private _playerMoveDis = 150;

    private _getCurFloor(): number {
        let curId = Math.min(ChampionModule.Ins.championInfo.id, this._endFloorId);
        return curId - this._startFloorId + 1;
    }

    private _getChallengeFloorWorldPos(floor: number): cc.Vec3 {
        let floorHeight = this._floorList.item.height;
        let contentLayout = this._floorList.content.getComponent(cc.Layout);
        let itemHeight = floorHeight + contentLayout.spacingY;
        let itemPos = this._floorList.item.position;
        let modelPos = this._floorList.item.getComponent(ChampionDoubleFloorItemComp).floor1.modelNode.parent.position;
        let pos = cc.v3(itemPos.x + modelPos.x, itemPos.y + floor * itemHeight + modelPos.y, 0);
        return this._floorList.content.convertToWorldSpaceAR(pos);
    }

    private _getPlayerPosByFloor(floor: number): cc.Vec3 {
        let floorModelWorldPos = this._getChallengeFloorWorldPos(floor);
        let playerModelLocalPos = this._playerModel.node.parent.convertToNodeSpaceAR(floorModelWorldPos);
        let xOffset = floor > 0 ? -150 : -450;
        playerModelLocalPos.x += xOffset;
        return playerModelLocalPos;
    }

    private _showNextTower(): void {// 下一章节  可能需要播放转场动画//////////////////////////////
        this._blockRefreshList = false;
        this.sl_root.stopAutoScroll();
        this.sl_root.scrollToTop();
        if (!ChampionModule.Ins.isPassAllFloor) {
            this._setBlockState(true);
            let animTime = 2;
            cc.tween(this._playerModel.node)
                .call(() => {
                    this._playerModel.play(ROLE_ACTION.PB, true);
                }).to(0.5, { x: this._playerModel.node.x + this._playerMoveDis })
                .call(() => {
                    this._playerModel.play(ROLE_ACTION.DJ, true);
                    this._playerModel.node.getPosition(this._startPos);
                    this._endPos = this._getPlayerPosByFloor(0);
                    this._endPos.x += this._bgImgCycleWidth;
                    this._middlePos.x = Mathf.lerp(this._startPos.x, this._endPos.x, 0.5);
                    this._middlePos.y = this._startPos.y + 800;
                    this._endTime = animTime;
                    this._curTime = 0;
                    this._animTyep = AnimType.NextTower;
                    this.sl_root.content.getPosition(this._contentOriginPos);
                    this._contentMinY = this.sl_root.content.y;
                    this._contentMaxY = this.sl_root.content.y + this.sl_root.getMaxScrollOffset().y;
                    UpdateMgr.Ins.addUpdateHandler(this);
                    this._setFloor2Visible(true);
                    this._updateFloorList(true);
                }).delay(animTime * 0.8)
                .call(() => {
                    this._updateFloorList();
                }).start();
        }
    }

    private _doChallengeAction(floor?: number): void {
        floor = floor ?? this._getCurFloor();
        this._playerModel.node.getPosition(this._startPos);
        this._endPos = this._getPlayerPosByFloor(floor);
        if (this._isEqual(this._startPos.y, this._endPos.y)) return;
        this._middlePos.x = Mathf.lerp(this._startPos.x, this._endPos.x, 0.5);
        this._middlePos.y = this._endPos.y + 200;
        this._endTime = 0.6;
        this._curTime = 0;
        this._animTyep = AnimType.ChallengeStart;
        UpdateMgr.Ins.addUpdateHandler(this);
    }

    private _doChallengeFailAction(floor?: number): void {
        floor = floor ?? (this._getCurFloor() - 1);
        this._playerModel.node.getPosition(this._startPos);
        this._endPos = this._getPlayerPosByFloor(floor);
        if (floor > 0) {
            this._middlePos.x = Mathf.lerp(this._startPos.x, this._endPos.x, 0.5);
            this._middlePos.y = Mathf.lerp(this._startPos.y, this._endPos.y, 0.5);
            this._endTime = 0.3;
        } else {
            this._middlePos.x = Mathf.lerp(this._startPos.x, this._endPos.x, 0.9);
            this._middlePos.y = Mathf.lerp(this._startPos.y, this._endPos.y, 0.1);
            this._endTime = 0.3;
        }
        this._curTime = 0;
        this._animTyep = AnimType.ChallengeFail;
        UpdateMgr.Ins.addUpdateHandler(this);
    }

    public onUpdate(deltaTime: number): void {
        this._setBlockState(true);
        this._curTime += deltaTime;
        if (this._curTime > this._endTime) {
            this._curTime = this._endTime;
        }

        // let easeFun = EaseUtils.GetEaseFun(EaseType.InSine);
        // let t = easeFun(Mathf.clamp(this._curTime / this._endTime, 0, 1));
        let t = Mathf.clamp(this._curTime / this._endTime, 0, 1);
        let playerPos = Mathf.bezier2(this._startPos, this._middlePos, this._endPos, t);
        this._playerModel.node.setPosition(playerPos);

        if (this._animTyep == AnimType.NextTower) {
            // 移动背景
            let floorOffsetX = this._getPlayerPosByFloor(0).x - this._getPlayerPosByFloor(1).x - this._playerMoveDis;
            let moveDisX = this._startPos.x - playerPos.x + floorOffsetX * t;
            let moveDisY = this._startPos.y - playerPos.y;
            this.sl_root.content.setPosition(this._contentOriginPos.x + moveDisX, Mathf.clamp(this._contentOriginPos.y + moveDisY, this._contentMinY, this._contentMaxY));
            this._floorList.updateLayout();
        }

        if (this._curTime == this._endTime) {
            UpdateMgr.Ins.removeUpdateHandler(this);
            if (this._animTyep == AnimType.ChallengeStart) {
                this._setBlockState(false);
            } else if (this._animTyep == AnimType.NextTower) {
                this.sl_root.content.x = 0;
                this._playerModel.node.x -= this._bgImgCycleWidth;
                this._setFloor2Visible(false);
                let shakeTw = UIUtils.shake(this.sl_root.content, 0.8, 20, 4, 2);
                shakeTw.delay(0.3);
                shakeTw.call(() => {
                    this._doChallengeAction();
                });
                shakeTw.start();
            } else {
                this._setBlockState(false);
            }
        }
    }

    private _setFloor2Visible(visible: boolean): void {
        for (let i = 0; i < this._floorList.node.children.length; ++i) {
            let comp = this._floorList.node.children[i].getComponent(ChampionDoubleFloorItemComp);
            comp.setFloor2Visible(visible);
        }
    }

    private _onBattleViewOpen(target: UIMgr, args: any[]): void {
        let name: string = args[0];
        if (name == ClassUtils.getClassName(BattleShellView)) {
            UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onBattleViewOpen, this);
            this._setBlockState(false);
        }
    }

    private _openChallengePreviewPanel(): void {
        let cfg = ChampionLO.get(ChampionModule.Ins.championInfo.id);
        if (!cfg) {
            this.logWarning('没有找到要挑战层的配置');
            this._challengeCurFloor(() => {
                UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onBattleViewOpen, this);
            });
            return;
        }
        let creeps = new Dictionary<number, string>();
        let fightCapacity = cfg.fightCapacity;
        let rewardList: IEntityData[] = [];

        for (let i = 1; i <= HeroModule.Ins.MaxFormationNum; i++) {
            let creepTmp = cfg[`creep${i}`];
            creeps.add(i, creepTmp);
        }
        let passReward: number[][] = JSON.parse(cfg.passReward);
        for (let i = 0; i < passReward.length; ++i) {
            let reward = passReward[i];
            rewardList.push({ type: reward[0], code: reward[1], num: reward[2] });
        }
        let data: ICommonStageInfoViewData = {
            creeps: creeps,
            fightCapacity: fightCapacity,
            rewardList: rewardList,
            rewardTitle: i18n('本关奖励'),
            isShowFormationBtn: true,
            // formationModuleId: MODULE_Common_Enum.Champion,
            isShowChallengeListBtn: true,
            isShowLevelInfoBtn: true,
            challengeCB: () => {
                this._challengeCurFloor(() => {
                    UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onBattleViewOpen, this);
                });
                return true;
            },
            clickChalListBtnCb: () => {
                let viewData: IChampionPassInfoViewData = {
                    rewardList: rewardList,
                    championStageId: ChampionModule.Ins.championInfo.id,
                };
                UIMgr.Ins.open(ChampionPassInfoView, UILayerType.View, viewData);
            },
            challengeBtnInfo: { costIcon: this._challengeBtn.costIcon.source, costTxt: this._challengeBtn.costNum.string },
        };
        UIMgr.Ins.open(CommonStageInfoView, UILayerType.View, data);
    }

    private _setBlockState(block: boolean): void {
        block = false;// 关卡过关不置灰
        if (this._blockNode) {
            if (this._blockNode.active != block) {
                this._blockNode.active = block;
                UIUtils.setGrey(this._challengeBtn.node, block);
            }
        }
    }
}