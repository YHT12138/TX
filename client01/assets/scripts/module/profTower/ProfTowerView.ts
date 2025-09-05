import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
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
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleShellView } from "../battle/view/BattleShellView";
import { BattleVo } from "../battle/vos/BattleVo";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../common/view/CommonBuyTimesPanel";
import { CommonStageInfoView, ICommonStageInfoViewData } from "../common/view/CommonStageInfoView";
import { HeroModule } from "../hero/HeroModule";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { TowerEntranceView } from "../profTower/views/TowerEntranceView";
import { IProfTowerBgItemCompData, ProfTowerBgItemComp } from "./items/ProfTowerBgItemComp";
import { IProfTowerDoubleFloorItemCompData, ProfTowerDoubleFloorItemComp } from "./items/ProfTowerDoubleFloorItemComp";
import { ProfTowerModule } from "./ProfTowerModule";
import { ProfTowerModuleEventType } from "./types/ProfTowerModuleEventType";
import { IProfTowerFloorItemCompData } from "./items/ProfTowerFloorItemComp";
import { ProfPagodaProxy } from "../../proxy/proxy/ProfPagodaProxy";
import { IProfBossFormationViewData, ProfBossFormationView } from "../profBoss/views/ProfBossFormationView";
import { ProfPagodaLO } from "../../config/ProfPagodaLO";
import { IProfTowerPassInfoViewData, ProfTowerPassInfoView } from "./views/ProfTowerPassInfoView";
import { HeroLO } from "../../config/HeroLO";
import { ProFormationView, ProFormationViewData } from "../champion/views/ProFormationView";
import { IProfTowerFloorItemCompData2, ProfTowerFloorItemComp2 } from "./items/ProfTowerFloorItemComp2";

export interface IProfTowerViewData {
    moduleId: MODULE_Common_Enum;
}

/**爬塔主角动画类型 */
const enum AnimType {
    ChallengeStart,
    ChallengeFail,
    NextTower,
}

type TowerInfo = {
    /**塔背景底部图片 */
    towerBgBottomImg: string,
    /**塔背景顶部图片 */
    towerBgTopImg: string,
    /**消耗道具code */
    costItemCode: number,
    /**排行榜配置 */
    rankConfig: string,
    /**楼层顶部图片 */
    topFloorImg: string,
    /**楼层底部图片 */
    bottomFloorImg: string,
    /**楼层未通关图片 */
    normalFloorImg: string,
    /**楼层已通关图片 */
    passFloorImg: string,
    /**宝箱未领取图片 */
    normalBoxImg: string,
    /**宝箱已领取图片 */
    ReceivedBoxImg: string,
    /**楼层顶部图片位置 */
    topFloorImgPos: cc.Vec2,
    /**宝箱位置 */
    rewardBoxPos: cc.Vec2,
    /**楼层底部图片位置 */
    bottomFloorImgPos: cc.Vec2,
    /**楼层图片位置 */
    floorImgPos: cc.Vec2,
    /**怪物模型位置 */
    creepModelPos: cc.Vec2,
    /**楼层名文本位置 */
    floorTitlePos: cc.Vec2,
    /**楼层战力文本位置 */
    floorFightPos: cc.Vec2,
    /**楼层高度 */
    floorItemHeight: number,
    /**楼层高度 */
    floorItemSpaceY: number,
    /**自动回复体力 */
    autoRecoverPower: boolean,
    /**是否可购买体力 */
    canBuyPower: boolean,
}

const TowerConfig: { [id: number]: TowerInfo } = {
    [MODULE_Common_Enum.ProfPagodaTeam1]: {
        towerBgBottomImg: 'profTower/ui/pata_bg_ptbg1_h',
        towerBgTopImg: 'profTower/ui/pata_bg_ptbg2_h',
        costItemCode: 34400003,
        rankConfig: 'ProfTowerRank1',
        topFloorImg: 'profTower/ui/mainView/pata_img_wuding_h',
        bottomFloorImg: 'profTower/ui/mainView/pata_img_dizuo_h',
        normalFloorImg: 'profTower/ui/mainView/pata_img_weitongguan2_h',
        passFloorImg: 'profTower/ui/mainView/pata_img_yitonguan2_h',
        normalBoxImg: 'profTower/ui/mainView/pata_icon_baoxiangguan',
        ReceivedBoxImg: 'profTower/ui/mainView/pata_icon_baoxiangkai',
        topFloorImgPos: cc.v2(0, 108),
        rewardBoxPos: cc.v2(0, -160),
        bottomFloorImgPos: cc.v2(-4, 0),
        floorImgPos: cc.v2(0, 82),
        creepModelPos: cc.v2(76, -85),
        floorTitlePos: cc.v2(0, 43),
        floorFightPos: cc.v2(0, 22),
        floorItemHeight: 183,
        floorItemSpaceY: -12,
        autoRecoverPower: false,
        canBuyPower: false,
    },
    [MODULE_Common_Enum.ProfPagodaTeam2]: {
        towerBgBottomImg: 'profTower/ui/pata_bg_ptbg1_x',
        towerBgTopImg: 'profTower/ui/pata_bg_ptbg2_x',
        costItemCode: 34400002,
        rankConfig: 'ProfTowerRank2',
        topFloorImg: 'profTower/ui/mainView/pata_img_wuding_x',
        bottomFloorImg: 'profTower/ui/mainView/pata_img_dizuo_x',
        normalFloorImg: 'profTower/ui/mainView/pata_img_weitongguan2_x',
        passFloorImg: 'profTower/ui/mainView/pata_img_yitonguan2_x',
        normalBoxImg: 'profTower/ui/mainView/pata_icon_baoxiangguan',
        ReceivedBoxImg: 'profTower/ui/mainView/pata_icon_baoxiangkai',
        topFloorImgPos: cc.v2(0, 90),
        rewardBoxPos: cc.v2(0, -160),
        bottomFloorImgPos: cc.v2(-22, -3),
        floorImgPos: cc.v2(0, 85),
        creepModelPos: cc.v2(76, -87),
        floorTitlePos: cc.v2(0, 33),
        floorFightPos: cc.v2(0, 15),
        floorItemHeight: 183,
        floorItemSpaceY: -4,
        autoRecoverPower: false,
        canBuyPower: false,
    },
    [MODULE_Common_Enum.ProfPagodaTeam3]: {
        towerBgBottomImg: 'profTower/ui/pata_bg_ptbg1_s',
        towerBgTopImg: 'profTower/ui/pata_bg_ptbg2_s',
        costItemCode: 34400004,
        rankConfig: 'ProfTowerRank3',
        topFloorImg: 'profTower/ui/mainView/pata_img_wuding_s',
        bottomFloorImg: 'profTower/ui/mainView/pata_img_dizuo_s',
        normalFloorImg: 'profTower/ui/mainView/pata_img_weitongguan2_s',
        passFloorImg: 'profTower/ui/mainView/pata_img_yitonguan2_s',
        normalBoxImg: 'profTower/ui/mainView/pata_icon_baoxiangguan',
        ReceivedBoxImg: 'profTower/ui/mainView/pata_icon_baoxiangkai',
        topFloorImgPos: cc.v2(0, 67),
        rewardBoxPos: cc.v2(0, -160),
        bottomFloorImgPos: cc.v2(-4, 0),
        floorImgPos: cc.v2(0, 82),
        creepModelPos: cc.v2(76, -80),
        floorTitlePos: cc.v2(0, 40),
        floorFightPos: cc.v2(0, 20),
        floorItemHeight: 183,
        floorItemSpaceY: -12,
        autoRecoverPower: false,
        canBuyPower: false,
    },
}

const UseTeamId = 1;
const level_num = 10;

@RefClass
export class ProfTowerView extends BaseView {
    private sl_root: cc.ScrollView;
    private btn_help: CommonButtonComponent;
    private btn_rank: CommonButtonComponent;
    private btn_add: CommonButtonComponent;
    private lb_recover: cc.Label;
    private btn_close: CommonButtonComponent;
    private _bgList: ListView;
    private _floorList: ScrollerListComponent<IProfTowerDoubleFloorItemCompData>;
    private _challengeBtn: ColorCostBtnComponent;
    private _blockNode: cc.Node;
    private _playerModel: GameSpine;
    private _buyTimes: cc.Label;
    private _buyIcon: GameSprite;
    private _buyTipGroup: cc.Widget;
    private _timeTipGroup: cc.Widget;
    private _gp_btn: cc.Widget;
    private _level_items: ProfTowerFloorItemComp2[];

    private _scheCountLeft: NodeJS.Timer;

    /**最大挑战次数 */
    private _ChallengeMaxCount: number;
    /**挑战次数恢复时间间隔 */
    private _profTowerRecoveryCD: number;

    private _startFloorId: number;
    private _endFloorId: number;

    private _blockRefreshList: boolean;

    private _animTyep: AnimType;

    /**背景图循环宽度 */
    private _bgImgCycleWidth = 1080;

    private _curConfig: TowerInfo;
    private _curModuleId: MODULE_Common_Enum;

    public constructor() {
        super();
        this.skinName = "profTower/prefabs/profTowerView";
        this.isOpaque = true;
        this.ignoreWidgetTopAdjust = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this.sl_root = this.ResBase.getComponent("sl_root", cc.ScrollView);
        // this.sl_root.enabled = false;
        this.btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this.btn_rank = this.ResBase.getComponent("btn_rank", CommonButtonComponent);
        this.btn_add = this.ResBase.getComponent("btn_add", CommonButtonComponent);
        this.lb_recover = this.ResBase.getComponent("lb_recover", cc.Label);
        this.btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._bgList = this.ResBase.getComponent("bgList", ListView);
        this._bgList.setItemComponent(ProfTowerBgItemComp);
        this._floorList = this.ResBase.getComponent("towerContent", ScrollerListComponent);
        this._floorList.setItemComponent(ProfTowerDoubleFloorItemComp);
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
            let item = this.ResBase.getComponent(`item${i+1}`, ProfTowerFloorItemComp2);
            if (item) {
                this._level_items[i]=item;
            }
        }
        this._level_items[level_num]=this.ResBase.getComponent(`reward11`, ProfTowerFloorItemComp2);
        

        this._ChallengeMaxCount = ProfTowerModule.Ins.maxChallengeCount;
        this._profTowerRecoveryCD = ProfTowerModule.Ins.profTowerRecoveryCD;

        this._adjustWidget();
        this._setBlockState(false);

        // scrollList组件会强制更改节点坐标和content锚点，这里要处理下
        let item = this._floorList.item;
        let offsetX = item.width / 2 - item.x;
        item.children[0].x -= offsetX;
        this._bgImgCycleWidth -= offsetX;
        this._playerModel.node.anchorX = 0;
        this._playerModel.node.anchorY = 0;
    }

    private _adjustWidget(): void {
        let top = DeviceUtils.Ins.statusBarHeight02;
        this._buyTipGroup.top += top;
        this._timeTipGroup.top += top;
        this._gp_btn.top += top;
    }

    /**更新模型 */
    private _updateModel(): void {
        this._playerModel.qualityLevel = SummonerUtils.getSummonerModelQuality();
        this._playerModel.play(ROLE_ACTION.DJ, true);
        this._playerModel.source = SummonerUtils.getSummonerSkinPath()
    }

    protected addEvents(): void {
        super.addEvents();
        this.btn_close.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this.btn_rank.addListener(BtnEventType.OnTouchTap, this._onClickRankBtn, this);
        this.btn_add.addListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this.btn_help.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._challengeBtn.addListener(BtnEventType.OnTouchTap, this._onClickChallengeBtn, this);

        ProfTowerModule.Ins.addListener(ProfTowerModuleEventType.TowerInfoUpdata, this._onTowerInfoUpdate, this);
        ProfTowerModule.Ins.addListener(ProfTowerModuleEventType.ShowNextTower, this._showNextTower, this);

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeProfPagoda);
        SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateModel, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this.btn_close.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this.btn_rank.removeListener(BtnEventType.OnTouchTap, this._onClickRankBtn, this);
        this.btn_add.removeListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this.btn_help.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._challengeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickChallengeBtn, this);

        ProfTowerModule.Ins.removeListener(ProfTowerModuleEventType.TowerInfoUpdata, this._onTowerInfoUpdate, this);
        ProfTowerModule.Ins.removeListener(ProfTowerModuleEventType.ShowNextTower, this._showNextTower, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeProfPagoda);

        SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateModel, this);

        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onBattleViewOpen, this);
    }

    public updateView(params?: IProfTowerViewData): void {
        this._curConfig = TowerConfig[params?.moduleId];
        if (!this._curConfig) return;
        this._curModuleId = params.moduleId;

        if (!ProfTowerModule.Ins.getTowerInfo(this._curModuleId)?.id) return;

        this._updateScrollListInfo();

        // 更新当前塔信息
        this._updateFloorList();
        this._checkCanGetReward();
        this._delayScrollToCurFloor(0);
        // 更新挑战次数及恢复倒计时
        this._updataChallengeTimesInfo();
        this._updateModel();

        this._updateCostItemIcon();
        this.btn_add.node.active = this._curConfig.canBuyPower;
    }

    private _updateScrollListInfo(): void {
        if (!this._curConfig) return;

        // 清除所有楼层节点
        this._floorList.forceClearItems();
        // 间隔
        this._floorList.layout.spacingY = this._curConfig.floorItemSpaceY;
        // 高度
        this._floorList.item.height = this._curConfig.floorItemHeight;
        this._floorList.updateItemSize();
        // 怪物模型位置
        this._floorList.item.getComponent(ProfTowerDoubleFloorItemComp).floor1.modelNode.parent.setPosition(this._curConfig.creepModelPos);
    }

    private _updateCostItemIcon(): void {
        if (!this._curConfig) return;

        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, this._curConfig.costItemCode);
        this._challengeBtn.costIcon.source = loader.icon;
        this._buyIcon.source = loader.icon;
    }

    private _updateFloorList(onleFloor2 = false): void {
        if (this._blockRefreshList) return;
        if (!this._curConfig) return;

        this._updateStartAndEndId();
        let minFloor = this._startFloorId;
        let towerInfo = ProfTowerModule.Ins.getTowerInfo(this._curModuleId);
        let passedFloor = towerInfo.id - 1;
        let maxFloor = this._endFloorId;
        let floorListData: IProfTowerDoubleFloorItemCompData[] = [];

        floorListData.push({
            xOffset: this._bgImgCycleWidth,
            onleFloor2: onleFloor2,
            floorData: this._getFloorItemData(maxFloor, maxFloor, passedFloor, minFloor, true),
            alterOptiId: maxFloor - minFloor + 2
        });
        for (let i = maxFloor; i >= minFloor; --i) {
            floorListData.push({
                xOffset: this._bgImgCycleWidth,
                onleFloor2: onleFloor2,
                floorData: this._getFloorItemData(i, maxFloor, passedFloor, minFloor),
                alterOptiId: i - minFloor + 1
            });
        }
        floorListData.push({
            xOffset: this._bgImgCycleWidth,
            onleFloor2: onleFloor2,
            floorData: this._getFloorItemData(-1, maxFloor, passedFloor, minFloor, false, true),
            alterOptiId: 0
        });
        // this._floorList.replaceAll(floorListData);

        /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
        let index = 0;
        for(let i = minFloor; i <= maxFloor; ++i) {
            let data: IProfTowerFloorItemCompData2 = this._getFloorItemData(i, maxFloor, passedFloor, minFloor, false, false, index);
            this._level_items[index].data = data;
            index++
        }
        let data: IProfTowerFloorItemCompData2 = this._getFloorItemData(maxFloor, maxFloor, passedFloor, minFloor, true, false, index);
        this._level_items[level_num].data = data;
        /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

        let floorHeight = this._floorList.item.height;
        let contentLayout = this._floorList.content.getComponent(cc.Layout);
        let towerHeight = contentLayout.paddingTop + contentLayout.paddingBottom + floorHeight * floorListData.length;
        let bgNum = Math.ceil(towerHeight / this._bgList.item.height);
        if (this._bgList.dataProvider?.length != bgNum) {
            let bgListData: IProfTowerBgItemCompData[] = [];
            for (let i = 0; i < bgNum; ++i) {
                bgListData.push({ index: i, bottomSource: this._curConfig.towerBgBottomImg, topSource: this._curConfig.towerBgTopImg });
            }
            this._bgList.dataProvider = bgListData;
        }
    }

    private _getFloorItemData(cfgId: number, maxFloor: number, passedFloor: number, minFloor: number, isTop?: boolean, isBottom?: boolean, index?: number): IProfTowerFloorItemCompData2 {
        if (!this._curConfig) throw new Error(`职业塔找不到当前配置项, 模块ID${this._curModuleId}`);

        return {
            cfg: ProfTowerModule.Ins.getTowerCfg(this._curModuleId, cfgId),
            isTop: isTop,
            isBottom: isBottom,
            curTowerMaxFloor: maxFloor,
            curTowerPassedFloor: passedFloor,
            curTowerMinFloor: minFloor,

            moduleID: this._curModuleId,

            topFloorImg: this._curConfig.topFloorImg,
            bottomFloorImg: this._curConfig.bottomFloorImg,
            normalFloorImg: this._curConfig.normalFloorImg,
            passFloorImg: this._curConfig.passFloorImg,
            normalBoxImg: this._curConfig.normalBoxImg,
            ReceivedBoxImg: this._curConfig.ReceivedBoxImg,
            topFloorImgPos: this._curConfig.topFloorImgPos,
            rewardBoxPos: this._curConfig.rewardBoxPos,
            bottomFloorImgPos: this._curConfig.bottomFloorImgPos,
            floorImgPos: this._curConfig.floorImgPos,
            creepModelPos: this._curConfig.creepModelPos,
            floorTitlePos: this._curConfig.floorTitlePos,
            floorFightPos: this._curConfig.floorFightPos,
            index:index,
            type : "1",
        }
    }

    private _updateStartAndEndId(): void {
        if (!this._curModuleId) return;

        let moduleID = this._curModuleId;
        let id = ProfTowerModule.Ins.getTowerInfo(moduleID).id;
        // 奖励未领取时还在上一个塔
        if (ProfTowerModule.Ins.checkCurLayerCanGet(moduleID)) id -= 1;
        // 通过后定位到最后一个塔
        if (ProfTowerModule.Ins.isPassAllFloor(moduleID)) id = ProfTowerModule.Ins.getMaxFloorId(moduleID) - 1;

        this._startFloorId = this._getStartIndex(id);
        this._endFloorId = this._getEndIndex(id);
    }

    private _getStartIndex(id: number): number {
        if (!this._curModuleId) return 1;

        if (id > 0) {
            let tempId = id;
            while (true) {
                tempId--;
                let cfg = ProfTowerModule.Ins.getTowerCfg(this._curModuleId, tempId);
                if (!cfg || cfg.achievementReward) return tempId + 1;
            }
        } else {
            return 1;
        }
    }

    private _getEndIndex(id: number): number {
        if (!this._curModuleId) return 1;

        if (id > 0) {
            let tempId = id;
            while (true) {
                let cfg = ProfTowerModule.Ins.getTowerCfg(this._curModuleId, tempId);
                if (!cfg) return tempId - 1;
                if (cfg.achievementReward) return tempId;
                tempId++;
            }
        } else {
            return 1;
        }
    }

    private _delayScrollToCurFloor(frame: number): void {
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
        if (!this._curModuleId) return 0;

        let moduleID = this._curModuleId;
        let curId = ProfTowerModule.Ins.getTowerInfo(moduleID).id;
        let maxFloorId = ProfTowerModule.Ins.getMaxFloorId(moduleID);
        if (curId > maxFloorId) curId = maxFloorId;
        return curId - this._startFloorId - 1;
    }

    private _scrollToFloor(floor: number, delay = 1): void {
        let targetFloorBottom = this._getFloorScrollOffsetY(floor);
        let curScrollY = this.sl_root.getScrollOffset().y;
        this._setBlockState(false);
        // 偏移值不是精确数值，这里做下粗略判断
        if (!this._isEqual(curScrollY, targetFloorBottom)) {
            // this.sl_root.enabled = true;
            this.sl_root.scrollToOffset(new cc.Vec2(0, targetFloorBottom), delay);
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
        } else {
            this._floorList.updateLayout();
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
        if (!this._curModuleId || !this._curConfig) return;

        let curCanChallengeNum = ProfTowerModule.Ins.getTowerInfo(this._curModuleId).challengeInfo.count;
        this._challengeBtn.costNum.string = `${curCanChallengeNum}/${this._ChallengeMaxCount}`;
        this._buyTimes.string = `${curCanChallengeNum}/${this._ChallengeMaxCount}`;
        if (this._curConfig.autoRecoverPower) {
            this.lb_recover.node.parent.active = true;
            // 次数不满时再执行倒计时
            if (curCanChallengeNum < this._ChallengeMaxCount) {
                if (!this._scheCountLeft) {
                    this._scheCountLeft = setInterval(() => {
                        this._updateTimeTxt();
                    }, 1000);
                }
                this._updateTimeTxt();
            } else {
                this._onTimeDone();
            }
        } else {
            this._onTimeDone();
        }
    }

    private _updateTimeTxt(): void {
        if (!this._curModuleId) return;

        let left = this._profTowerRecoveryCD - (TimerManager.Ins.getServerTime() - ProfTowerModule.Ins.getTowerInfo(this._curModuleId).challengeInfo.lRCD);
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
        if (!this._curModuleId) return;

        // 宝箱可领取时停止刷新列表，等执行跳到下一个塔的动画时再刷新
        if (ProfTowerModule.Ins.checkCurLayerCanGet(this._curModuleId)) {
            this._blockRefreshList = true;
        }
    }

    public onClose() {
        super.onClose();
        this._onTimeDone();
        this._blockRefreshList = false;
        UpdateMgr.Ins.removeUpdateHandler(this);
        this._setBlockState(false);
        this._curConfig = null;
    }

    private _buyCount(): void {
        if (!this._curConfig) return;

        if (this._curConfig.canBuyPower) {
            let moduleID = this._curModuleId;
            let viewData: CommonBuyTimesData = {
                moduleId: moduleID,
                hasBuyNum: ProfTowerModule.Ins.getTowerInfo(moduleID).challengeInfo.buyCount,
                buyCB: (num: number) => {
                    ProfPagodaProxy.Ins.BuyChallengeCountRequest({ moduleId: moduleID, num: num }, [() => {
                        PopMgr.Ins.addMidMsg(i18n`成功兑换${num}次`);
                    }]);
                },
                itemCfg: { type: EEntityType_Common_Enum.EEntityTypeItem, code: this._curConfig.costItemCode, num: 1 }
            };
            UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
        }
    }

    private _onClickCloseBtn(): void {
        UIMgr.Ins.open(TowerEntranceView, UILayerType.FullScreen);
        this.close();
    }

    private _onClickRankBtn(): void {
        if (!this._curConfig) return;

        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: this._curConfig.rankConfig });
    }

    private _onClickAddBtn(): void {
        this._buyCount();
    }

    private _onClickHelpBtn(): void {
        if (!this._curModuleId) return;

        let vo: CommonRulerHelperViewVo = {
            moduleId: this._curModuleId,
            worldPos: this.btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onClickChallengeBtn(): void {
        if (!this._curModuleId || !this._curConfig) return;

        let moduleId = this._curModuleId;

        let isOpen = ProfTowerModule.Ins.isTowerOpenToday(moduleId);
        if (!isOpen) {
            PopMgr.Ins.show('该塔今日已关闭');
            return;
        }

        if (!ProfTowerModule.Ins.isPassAllFloor(moduleId)) {
            if (!ProfTowerModule.Ins.checkCurLayerCanGet(moduleId)) {
                if (ProfTowerModule.Ins.getTowerInfo(moduleId).challengeInfo.count) {
                    this._openChallengePreviewPanel();
                } else {
                    if (this._curConfig.canBuyPower) {
                        this._buyCount();
                    } else {
                        PopMgr.Ins.show(i18n("挑战次数不足"));
                    }
                }
            } else {
                PopMgr.Ins.show(i18n("请先领取奖励"));
            }
        } else {
            PopMgr.Ins.show(i18n("已通关"));
        }
    }

    private _onTowerInfoUpdate(target: ProfTowerModule, args: any[]): void {
        this._checkCanGetReward();
        this._updateFloorList();
        this._updataChallengeTimesInfo();
    }

    private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeProfPagoda) {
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
        if (!this._curModuleId) return;

        let moduleId = this._curModuleId;
        if (!ProfTowerModule.Ins.isPassAllFloor(moduleId)) {
            let isOpen = ProfTowerModule.Ins.isTowerOpenToday(moduleId);
            if (!isOpen) {
                PopMgr.Ins.show('该塔今日已关闭');
                return;
            }

            if (!ProfTowerModule.Ins.checkCurLayerCanGet(moduleId)) {
                let towerInfo = ProfTowerModule.Ins.getTowerInfo(moduleId);
                if (towerInfo.challengeInfo.count) {
                    this._setBlockState(true);
                    this._blockRefreshList = true;
                    ProfTowerModule.Ins.curChallengeId = towerInfo.id;
                    ProfTowerModule.Ins.curChallengeModuleId = moduleId;
                    ProfPagodaProxy.Ins.ProfPagodaBattleRequest({ moduleId: moduleId }, [cb]);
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
        if (!this._curModuleId) return 0;

        let curId = Math.min(ProfTowerModule.Ins.getTowerInfo(this._curModuleId).id, this._endFloorId);
        return curId - this._startFloorId + 1;
    }

    private _getChallengeFloorWorldPos(floor: number): cc.Vec3 {
        let floorHeight = this._floorList.item.height;
        let contentLayout = this._floorList.content.getComponent(cc.Layout);
        let spacingY = contentLayout.spacingY;
        let itemHeight = floorHeight + spacingY;
        let contentHeight = contentLayout.paddingBottom + contentLayout.paddingTop + itemHeight * 12 - spacingY;
        let bottomItemPosY = -contentHeight + contentLayout.paddingBottom + floorHeight * 0.5;
        let bottomItemPosX = this._floorList.item.x;
        let modelPos = this._floorList.item.getComponent(ProfTowerDoubleFloorItemComp).floor1.modelNode.parent.position;
        let floorY = floor * itemHeight;
        let pos = cc.v3(bottomItemPosX + modelPos.x, bottomItemPosY + floorY + modelPos.y, 0);
        return this._floorList.content.convertToWorldSpaceAR(pos);
    }

    private _getPlayerPosByFloor(floor: number): cc.Vec3 {
        let floorModelWorldPos = this._getChallengeFloorWorldPos(floor);
        let playerModelLocalPos = this._playerModel.node.parent.convertToNodeSpaceAR(floorModelWorldPos);
        let xOffset = floor > 0 ? -150 : -450;
        playerModelLocalPos.x += xOffset;
        return playerModelLocalPos;
    }

    private _showNextTower(): void {
        if (!this._curModuleId) return;

        this._blockRefreshList = false;
        this.sl_root.stopAutoScroll();
        this.sl_root.scrollToTop();
        if (!ProfTowerModule.Ins.isPassAllFloor(this._curModuleId)) {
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
            let comp = this._floorList.node.children[i].getComponent(ProfTowerDoubleFloorItemComp);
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
        if (!this._curModuleId) return;

        let moduleId = this._curModuleId;
        let towerInfo = ProfTowerModule.Ins.getTowerInfo(moduleId);
        let cfg = ProfTowerModule.Ins.getTowerCfg(moduleId, towerInfo.id);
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



        let allCfgs = ProfPagodaLO.store;
        let profession: number[] = [];
        for (let i = 0; i < allCfgs.length; ++i) {
            let cfg = allCfgs.getValueByIndex(i);
            let find = false;
            let profLimits: number[][] = JSON.parse(cfg.profession);
            for (let j = 0; j < profLimits.length; ++j) {
                let limit = profLimits[j];
                if (limit[0] == moduleId) {
                    profession = profession.concat(limit.slice(1));
                    find = true;
                    break;
                }
            }
            if (find) break;
        }

        let cb: (formation: Dictionary<number, string>) => boolean;

        cb = (formation) => {
            let close = true;
            if (formation.length > 0) {
                let vaild = this._checkFormationVaile(profession, formation);
                if (vaild) {
                    this._challengeCurFloor(() => {
                        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onBattleViewOpen, this);
                    });
                } else {
                    PopMgr.Ins.show('阵容不符合要求');
                    close = false;
                }
            } else {
                PopMgr.Ins.show('请选择要出战的队士');
                close = false;
            }
            return close;
        };

        let useData: ProFormationViewData = {
            creeps: creeps,
            rewardList: rewardList,
            fightCapacity: fightCapacity,
            challengeBtnInfo: { costIcon: this._challengeBtn.costIcon.source, costTxt: this._challengeBtn.costNum.string },
            clickChalListBtnCb: () => {
                let viewData: IProfTowerPassInfoViewData = {
                    moduleId: moduleId,
                    rewardList: rewardList,
                    stageId: cfg.id,
                };
                UIMgr.Ins.open(ProfTowerPassInfoView, UILayerType.View, viewData);
            },
            moduleId: this._curModuleId,
            teamId: UseTeamId,
            profession: profession,
            confirmCb: cb,

        }
        UIMgr.Ins.open(ProFormationView, UILayerType.View, useData)




        // let data: ICommonStageInfoViewData = {
        //     creeps: creeps,
        //     fightCapacity: fightCapacity,
        //     rewardList: rewardList,
        //     rewardTitle: i18n('本关奖励'),
        //     // isShowFormationBtn: true,
        //     isShowChallengeListBtn: true,
        //     isShowLevelInfoBtn: true,
        //     challengeCB: () => {
        //         this._openProfFormationView(moduleId, true);
        //         return true;
        //     },
        //     clickChalListBtnCb: () => {
        //         let viewData: IProfTowerPassInfoViewData = {
        //             moduleId: moduleId,
        //             rewardList: rewardList,
        //             stageId: cfg.id,
        //         };
        //         UIMgr.Ins.open(ProfTowerPassInfoView, UILayerType.View, viewData);
        //     },
        //     customClickFormationFunc: () => {
        //         this._openProfFormationView(moduleId);
        //     },
        //     challengeBtnInfo: { costIcon: this._challengeBtn.costIcon.source, costTxt: this._challengeBtn.costNum.string },
        // };



        //     UIMgr.Ins.open(CommonStageInfoView, UILayerType.View, data);


    }


    private _setBlockState(block: boolean): void {
        block = false;
        if (this._blockNode) {
            if (this._blockNode.active != block) {
                this._blockNode.active = block;
                UIUtils.setGrey(this._challengeBtn.node, block);
            }
        }
    }

    private _openProfFormationView(moduleId: MODULE_Common_Enum, challenge = false): void {
        let allCfgs = ProfPagodaLO.store;
        let profession: number[] = [];
        for (let i = 0; i < allCfgs.length; ++i) {
            let cfg = allCfgs.getValueByIndex(i);
            let find = false;
            let profLimits: number[][] = JSON.parse(cfg.profession);
            for (let j = 0; j < profLimits.length; ++j) {
                let limit = profLimits[j];
                if (limit[0] == moduleId) {
                    profession = profession.concat(limit.slice(1));
                    find = true;
                    break;
                }
            }
            if (find) break;
        }

        let cb: (formation: Dictionary<number, string>) => boolean;
        if (challenge) {
            cb = (formation) => {
                let close = true;
                if (formation.length > 0) {
                    let vaild = this._checkFormationVaile(profession, formation);
                    if (vaild) {
                        this._challengeCurFloor(() => {
                            UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onBattleViewOpen, this);
                        });
                    } else {
                        PopMgr.Ins.show('阵容不符合要求');
                        close = false;
                    }
                } else {
                    PopMgr.Ins.show('请选择要出战的队士');
                    close = false;
                }
                return close;
            };
        }
        let param: IProfBossFormationViewData = {
            moduleId: moduleId,
            profession: profession,
            teamId: UseTeamId,
            confirmCb: cb,
        }
        UIMgr.Ins.open(ProfBossFormationView, UILayerType.View, param);
    }

    private _checkFormationVaile(profession: number[], formation: Dictionary<number, string>): boolean {
        if (!formation.length) return false;

        for (let i = 0; i < formation.length; ++i) {
            let uuid = formation.getValueByIndex(i);
            let heroInfo = HeroModule.Ins.getHero(uuid);
            let cfg = HeroLO.get(heroInfo.code);

            let heroProfession = cfg.profession
            if (cfg.isVoidHero && heroInfo.boundHeroUuid) {
                let bindHero = HeroModule.Ins.getHero(heroInfo.boundHeroUuid)
                if (bindHero) {
                    heroProfession = HeroLO.get(bindHero.code).profession
                }
            }
            if (!profession.includes(heroProfession)) {
                return false;
            }
        }
        return true;
    }
}