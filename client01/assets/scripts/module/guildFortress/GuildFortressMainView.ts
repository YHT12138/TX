/*
 * @Author: yg
 * @Date: 2023/05/12
 * @Description: gvg主界面
 */

import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { resource } from "../../extension/resources/ResourceManager";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EaseType } from "../../extension/view/types/EaseType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { EChatChannelType_Chat_Enum } from "../../proxy/proto/ChatProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BagModule } from "../bag/BagModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityActionType } from "../common/entites/types/EntityActionType";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { GuildChatView } from "../guild/GuildChatView";
import { GuildChatViewVo } from "../guild/vos/GuildChatViewVo";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { GuildFortressModule } from "./GuildFortressModule";
import { GuildFortressBattleMgr } from "./battle/GuildFortressBattleMgr";
import { AttackBuildResultType, GuildFortressBattleBuildShowState, GuildFortressBattleGuildState, GuildFortressBattleOperateType, GuildFortressBattlePlayerState } from "./battle/types/GuildFortressBattleEnum";
import { GuildFortressBattleEvent } from "./battle/types/GuildFortressBattleEvent";
import { GuildFortressCountDownComp } from "./components/GuildFortressCountDownComp";
import { GuildFortressMapMoveLineComp } from "./components/GuildFortressMapMoveLineComp";
import { GuildFortressMainViewMoveInfoItem, GuildFortressMainViewMoveInfoItemType, IGuildFortressMainViewMoveInfoItemData } from "./items/GuildFortressMainViewMoveInfoItem";
import { GuildFortressPlayerItem, IGuildFortressPlayerItemData } from "./items/GuildFortressPlayerItem";
import { GuildFortressMap } from "./map/GuildFortressMap";
import { GuildFortressMapEventType } from "./map/types/GuildFortressMapEventType";
import { GuildFortressMapMove, GuildFortressMapMouseWheelScale, GuildFortressMapTileClick, GuildFortressMapTwoFingerScale, GuildFortressState } from "./types/GuildFortressModuleEnum";
import { GuildFortressModuleEventType } from "./types/GuildFortressModuleEventType";
import { GuildFortressUtil } from "./utils/GuildFortressUtil";
import { GuildFortressBattleInfoTipsView } from "./views/GuildFortressBattleInfoTipsView";
import { GuildFortressBuildPlayerListSubView, GuildFortressBuildPlayerListView, IGuildFortressBuildPlayerListViewData } from "./views/GuildFortressBuildPlayerListView";
import { GuildForTressGuildWarReportView } from "./views/GuildFortressGuildWarReportView";

@RefClass
export class GuildFortressMainView extends BaseView {
    private _mapParentNode: cc.Node;
    private _closeBtn: CommonButtonComponent;
    private _powerTxt: GameLabel;
    private _powerIcon: GameSprite;
    private _resourceBar: ResourceBarComponent;
    private _helpBtn: CommonButtonComponent;
    private _formatBtn: CommonButtonComponent;
    private _warLogBtn: CommonButtonComponent;
    private _rankBtn: CommonButtonComponent;
    private _rebornBtn: CommonButtonComponent;
    private _locationBtn: CommonButtonComponent;
    private _timeGp: cc.Node;
    private _fightCountDownTips: GameLabel;
    private _fightCountDownTime: GuildFortressCountDownComp;
    private _resourceBarGp: cc.Node;
    private _failTipsGp: cc.Node;
    private _failTips: GameLabel;
    private _startTipsGp: cc.Node;
    private _startTime: GuildFortressCountDownComp;
    private _moveInfoListParent: cc.Node;
    private _moveInfoList: ScrollerListComponent<IGuildFortressMainViewMoveInfoItemData>;
    private _moveInfoSwitchArrow: GameSprite;
    private _buildInfoGp: cc.Node;
    private _buildInfoBg: GameSprite;
    private _buildTeammateListBtn: CommonButtonComponent;
    private _buildTeammateList: ScrollerListComponent<IGuildFortressPlayerItemData>;
    private _buildEnemyListBtn: CommonButtonComponent;
    private _buildEnemyList: ScrollerListComponent<IGuildFortressPlayerItemData>;
    private _buildBattleListBtn: CommonButtonComponent;
    private _buildBattleList: ScrollerListComponent<IGuildFortressPlayerItemData>;
    private _autoFightBuildGp: cc.Node;
    private _autoFightBuildStateImg: GameSprite;
    private _autoFightPlayerGp: cc.Node;
    private _autoFightPlayerStateImg: GameSprite;
    private _buildHpBar: cc.ProgressBar;
    private _buildScore: GameLabel;
    private _buildTime: GuildFortressCountDownComp;
    private _buildHp: GameLabel;
    private _buildOperateBtn: CommonButtonComponent;
    private _buildOperateTips: GameLabel;
    private _chatViewGp: cc.Node;
    private _rebornTipsGp: cc.Node;
    private _rebornEndTxt: GuildFortressCountDownComp;
    private _rebornRightNowBtn: ColorCostBtnComponent;
    private _mapMoveLineItem: GuildFortressMapMoveLineComp;
    private _moveInfoGp: cc.Node;
    private _btnGp: cc.Node;
    private _btnBg: GameSprite;
    private _buildTeammateListTouchNode: cc.Node;
    private _buildEnemyListTouchNode: cc.Node;
    private _buildBattleListTouchNode: cc.Node;
    private _playerLifeTips: GameLabel;
    private _powerGp: cc.Node;

    private _chatView: GuildChatView = undefined;
    private _chatViewPrefab: cc.Prefab = undefined;
    private _chatViewLoadId: number = -1;

    private _instanceMap: GuildFortressMap = undefined;

    private _curBuildId: number = -1;
    private _isBuildInfoShow: boolean = false;
    private _isMoveInfoListShow: boolean = true;

    private _buildInfoMaxY: number = 0;
    private _buildInfoMinY: number = 0;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressMainView";
        this.isOpaque = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._mapParentNode = this.ResBase.getNode("mapParentNode");
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._powerTxt = this.ResBase.getComponent("powerTxt", GameLabel);
        this._powerIcon = this.ResBase.getComponent("powerIcon", GameSprite);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._formatBtn = this.ResBase.getComponent("formatBtn", CommonButtonComponent);
        this._warLogBtn = this.ResBase.getComponent("warLogBtn", CommonButtonComponent);
        this._rankBtn = this.ResBase.getComponent("rankBtn", CommonButtonComponent);
        this._rebornBtn = this.ResBase.getComponent("rebornBtn", CommonButtonComponent);
        this._locationBtn = this.ResBase.getComponent("locationBtn", CommonButtonComponent);
        this._timeGp = this.ResBase.getNode("timeGp");
        this._fightCountDownTips = this.ResBase.getComponent("fightCountDownTips", GameLabel);
        this._fightCountDownTime = this.ResBase.getComponent("fightCountDownTime", GuildFortressCountDownComp);
        this._resourceBarGp = this.ResBase.getNode("resourceBarGp");
        this._failTipsGp = this.ResBase.getNode("failTipsGp");
        this._failTips = this.ResBase.getComponent("failTips", GameLabel);
        this._startTipsGp = this.ResBase.getNode("startTipsGp");
        this._startTime = this.ResBase.getComponent("startTime", GuildFortressCountDownComp);
        this._moveInfoListParent = this.ResBase.getNode("moveInfoListParent");
        this._moveInfoList = this.ResBase.getComponent("moveInfoList", ScrollerListComponent);
        this._moveInfoList.setItemComponent(GuildFortressMainViewMoveInfoItem);
        this._moveInfoSwitchArrow = this.ResBase.getComponent("moveInfoSwitchArrow", GameSprite);
        this._buildInfoGp = this.ResBase.getNode("buildInfoGp");
        this._buildInfoBg = this.ResBase.getComponent("buildInfoBg", GameSprite);
        this._buildTeammateListBtn = this.ResBase.getComponent("buildTeammateListBtn", CommonButtonComponent);
        this._buildTeammateList = this.ResBase.getComponent("buildTeammateList", ScrollerListComponent);
        this._buildTeammateList.setItemComponent(GuildFortressPlayerItem);
        this._buildEnemyListBtn = this.ResBase.getComponent("buildEnemyListBtn", CommonButtonComponent);
        this._buildEnemyList = this.ResBase.getComponent("buildEnemyList", ScrollerListComponent);
        this._buildEnemyList.setItemComponent(GuildFortressPlayerItem);
        this._buildBattleListBtn = this.ResBase.getComponent("buildBattleListBtn", CommonButtonComponent);
        this._buildBattleList = this.ResBase.getComponent("buildBattleList", ScrollerListComponent);
        this._buildBattleList.setItemComponent(GuildFortressPlayerItem);
        this._autoFightBuildGp = this.ResBase.getNode("autoFightBuildGp");
        this._autoFightBuildStateImg = this.ResBase.getComponent("autoFightBuildStateImg", GameSprite);
        this._autoFightPlayerGp = this.ResBase.getNode("autoFightPlayerGp");
        this._autoFightPlayerStateImg = this.ResBase.getComponent("autoFightPlayerStateImg", GameSprite);
        this._buildHpBar = this.ResBase.getComponent("buildHpBar", cc.ProgressBar);
        this._buildScore = this.ResBase.getComponent("buildScore", GameLabel);
        this._buildTime = this.ResBase.getComponent("buildTime", GuildFortressCountDownComp);
        this._buildHp = this.ResBase.getComponent("buildHp", GameLabel);
        this._buildOperateBtn = this.ResBase.getComponent("buildOperateBtn", CommonButtonComponent);
        this._buildOperateTips = this.ResBase.getComponent("buildOperateTips", GameLabel);
        this._chatViewGp = this.ResBase.getNode("chatViewGp");
        this._rebornTipsGp = this.ResBase.getNode("rebornTipsGp");
        this._rebornEndTxt = this.ResBase.getComponent("rebornEndTxt", GuildFortressCountDownComp);
        this._rebornRightNowBtn = this.ResBase.getComponent("rebornRightNowBtn", ColorCostBtnComponent);
        this._mapMoveLineItem = this.ResBase.getComponent("mapMoveLineItem", GuildFortressMapMoveLineComp);
        this._moveInfoGp = this.ResBase.getNode("moveInfoGp");
        this._btnGp = this.ResBase.getNode("btnGp");
        this._btnBg = this.ResBase.getComponent("btnBg", GameSprite);
        this._buildTeammateListTouchNode = this.ResBase.getNode("buildTeammateListTouchNode");
        this._buildEnemyListTouchNode = this.ResBase.getNode("buildEnemyListTouchNode");
        this._buildBattleListTouchNode = this.ResBase.getNode("buildBattleListTouchNode");
        this._playerLifeTips = this.ResBase.getComponent("playerLifeTips", GameLabel);
        this._powerGp = this.ResBase.getNode("powerGp");


        this._buildInfoMaxY = this._buildInfoBg.node.y;
        this._buildInfoMinY = -this._autoFightBuildGp.height;
        this._initChatView();
        this._initPowerIcon();
    }

    private _initChatView(): void {
        this._chatView = new GuildChatView();
        this._chatViewLoadId = resource.ResourceManager.sInstance.load("chat/prefabs/view/guildChatView", cc.Prefab, (err: Error, data: cc.Prefab) => {
            this._chatViewLoadId = -1;
            if (err) {
                this.logWarning("聊天界面加载失败");
                return;
            }

            this._chatViewPrefab = data;
            resource.ResourceManager.sInstance.cacheAsset(this._chatViewPrefab);
            let chatNode = cc.instantiate(this._chatViewPrefab);
            this._chatViewGp.addChild(chatNode);
            this._chatView.init(chatNode);
            let vo: GuildChatViewVo = {
				channel: EChatChannelType_Chat_Enum.EChatChannelTypeGuild,
				isNeedRp: false,
				isCacheCurChannelType: false,
			} 
			this._chatView.initRunData(vo);
			this._chatView.show();
        });
    }

    private _initPowerIcon(): void {
        let powerItem = GuildFortressModule.Ins.powerItem;
        let powerItemLoader = EntityDataLoader.Ins.getDataLoader(powerItem);
        this._powerIcon.source = powerItemLoader.icon;
    }

    private _initMap(): void {
        this._recoverMap();

        this._instanceMap = PoolMgr.Ins.impl(GuildFortressMap);
        this._instanceMap.init(this._mapParentNode);
        this._instanceMap.loadMapData(GuildFortressModule.Ins.mapPath);
        this._instanceMap.mapCapacoty = GuildFortressMapMove | GuildFortressMapMouseWheelScale |
            GuildFortressMapTileClick | GuildFortressMapTwoFingerScale;
        this._instanceMap.setMoveLineNode(this._mapMoveLineItem.node);
    }

    private _recoverMap(): void {
        if (this._instanceMap != null) {
            PoolMgr.Ins.recover(this._instanceMap);
            this._instanceMap = null;
        }
    }

    public initRunData(args?: any): void {
        super.initRunData(args);

        if (this._chatView.isInit) {
            this._chatView.show();
        }

        UIMgr.Ins.open(GuildFortressBattleInfoTipsView, UILayerType.Post);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._formatBtn.addListener(BtnEventType.OnTouchTap, this._onFormatBtnClick, this);
        this._warLogBtn.addListener(BtnEventType.OnTouchTap, this._onWarLogBtnClick, this);
        this._rebornBtn.addListener(BtnEventType.OnTouchTap, this._onRebornBtnClick, this);
        this._rankBtn.addListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        this._locationBtn.addListener(BtnEventType.OnTouchTap, this._onLocationBtnClick, this);
        this._buildBattleListBtn.addListener(BtnEventType.OnTouchTap, this._onBuildBattleListBtnClick, this);
        this._buildTeammateListBtn.addListener(BtnEventType.OnTouchTap, this._onBuildTeammateListBtnClick, this);
        this._buildEnemyListBtn.addListener(BtnEventType.OnTouchTap, this._onBuildEnemyListBtnClick, this);
        this._rebornRightNowBtn.addListener(BtnEventType.OnTouchTap, this._onRebornRightNowBtnClick, this);
        this._buildOperateBtn.addListener(BtnEventType.OnTouchTap, this._onBuildOperateBtnClick, this);

        this._moveInfoSwitchArrow.node.on(cc.Node.EventType.TOUCH_END, this._onSwitchMoveInfoArrowClick, this);
        this._autoFightBuildGp.on(cc.Node.EventType.TOUCH_END, this._onAutoFightBuildGpClick, this);
        this._autoFightPlayerGp.on(cc.Node.EventType.TOUCH_END, this._onAutoFightPlayerGpClick, this);
        this._buildBattleListTouchNode.on(cc.Node.EventType.TOUCH_END, this._onBuildBattleListBtnClick, this);
        this._buildTeammateListTouchNode.on(cc.Node.EventType.TOUCH_END, this._onBuildTeammateListBtnClick, this);
        this._buildEnemyListTouchNode.on(cc.Node.EventType.TOUCH_END, this._onBuildEnemyListBtnClick, this);
        this._powerGp.on(cc.Node.EventType.TOUCH_END, this._onPowerGpClick, this);

        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.AutoFightBuildUpdate, this._updateAutoFightBuildState, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.AutoFightPlayerUpdate, this._updateAutoFightPlayerState, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.PlayerInfoUpdate, this._onPlayerInfoUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.BuildInfoUpdate, this._onBuildInfoUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.GuildInfoUpdate, this._onGuildInfoUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.MoveInfoUpdate, this._onMoveInfoUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.SpeedUpCdEnd, this._updateBuildInfo, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.BuildGuildUpdate, this._onBuildGuildUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.BuildStateUpdate, this._onBuildStateUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.MyPlayerInfoUpdate, this._onMyPlayerInfoUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.MyPlayerStateUpdate, this._onMyPlayerStateUpdate, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.PlayerStateUpdate, this._onPlayerStateUpdate, this);

        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.LocationTile, this._onLocaltionTile, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.ClickBuild, this._onClickBuild, this);
        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.ClickMapEmpty, this._onClickMapEmpty, this);

        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GameStateChange, this._onGameStateChange, this);

        this._initMap();

        this._instanceMap.addListener(GuildFortressMapEventType.PrepareComplete, this._onMapPrepareComplete, this);

        let rebornCost = GuildFortressModule.Ins.rebornCost;
        if (rebornCost && rebornCost[0][0] == EEntityType_Common_Enum.EEntityTypeItem) {
            BagModule.Ins.addItemListen(rebornCost[0][1], this._updateResourceBar, this);
        }
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._formatBtn.removeListener(BtnEventType.OnTouchTap, this._onFormatBtnClick, this);
        this._warLogBtn.removeListener(BtnEventType.OnTouchTap, this._onWarLogBtnClick, this);
        this._rebornBtn.removeListener(BtnEventType.OnTouchTap, this._onRebornBtnClick, this);
        this._rankBtn.removeListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        this._locationBtn.removeListener(BtnEventType.OnTouchTap, this._onLocationBtnClick, this);
        this._buildBattleListBtn.removeListener(BtnEventType.OnTouchTap, this._onBuildBattleListBtnClick, this);
        this._buildTeammateListBtn.removeListener(BtnEventType.OnTouchTap, this._onBuildTeammateListBtnClick, this);
        this._buildEnemyListBtn.removeListener(BtnEventType.OnTouchTap, this._onBuildEnemyListBtnClick, this);
        this._rebornRightNowBtn.removeListener(BtnEventType.OnTouchTap, this._onRebornRightNowBtnClick, this);
        this._buildOperateBtn.removeListener(BtnEventType.OnTouchTap, this._onBuildOperateBtnClick, this);

        this._moveInfoSwitchArrow.node.off(cc.Node.EventType.TOUCH_END, this._onSwitchMoveInfoArrowClick, this);
        this._autoFightBuildGp.off(cc.Node.EventType.TOUCH_END, this._onAutoFightBuildGpClick, this);
        this._autoFightPlayerGp.off(cc.Node.EventType.TOUCH_END, this._onAutoFightPlayerGpClick, this);
        this._buildBattleListTouchNode.off(cc.Node.EventType.TOUCH_END, this._onBuildBattleListBtnClick, this);
        this._buildTeammateListTouchNode.off(cc.Node.EventType.TOUCH_END, this._onBuildTeammateListBtnClick, this);
        this._buildEnemyListTouchNode.off(cc.Node.EventType.TOUCH_END, this._onBuildEnemyListBtnClick, this);
        this._powerGp.off(cc.Node.EventType.TOUCH_END, this._onPowerGpClick, this);

        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.AutoFightBuildUpdate, this._updateAutoFightBuildState, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.AutoFightPlayerUpdate, this._updateAutoFightPlayerState, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.PlayerInfoUpdate, this._onPlayerInfoUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.BuildInfoUpdate, this._onBuildInfoUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.GuildInfoUpdate, this._onGuildInfoUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.MoveInfoUpdate, this._onMoveInfoUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.SpeedUpCdEnd, this._updateBuildInfo, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.BuildGuildUpdate, this._onBuildGuildUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.BuildStateUpdate, this._onBuildStateUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.MyPlayerInfoUpdate, this._onMyPlayerInfoUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.MyPlayerStateUpdate, this._onMyPlayerStateUpdate, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.PlayerStateUpdate, this._onPlayerStateUpdate, this);

        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.LocationTile, this._onLocaltionTile, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.ClickBuild, this._onClickBuild, this);
        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.ClickMapEmpty, this._onClickMapEmpty, this);

        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GameStateChange, this._onGameStateChange, this);

        this._recoverMap();

        let rebornCost = GuildFortressModule.Ins.rebornCost;
        if (rebornCost && rebornCost[0][0] == EEntityType_Common_Enum.EEntityTypeItem) {
            BagModule.Ins.removeItemListen(rebornCost[0][1], this._updateResourceBar, this);
        }
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        TimeMgr.Ins.callFew(() => {
            this._checkShowFormation();
        })

        this._updatePower();
        this._updateResourceBar();
        this._updateFightTime();
        this._updateMoveInfoList();
        this._updateCurBuildInfo();
        this._udpateTipsLayer();
        this._updateFightWatchShow();

        this._switchMoveInfoListVisible(this._isMoveInfoListShow, true);
        this._switchBuildInfoVisible(this._isBuildInfoShow, true);
    }

    private _updateFightWatchShow(): void {
        // 没有参战的玩家不显示可操作信息，查看战场阶段不显示可操作信息
        let isPlayerRegister = GuildFortressModule.Ins.isPlayerRegister;
        let gameStateInfo = GuildFortressModule.Ins.gameStateInfo;
        let passState = [
            GuildFortressState.FightProtect,
            GuildFortressState.FightNormal,
        ]
        let isFightStart = passState.includes(gameStateInfo.state);
        let showOperate = isPlayerRegister && isFightStart;
        this._moveInfoGp.active = showOperate;
        this._btnGp.active = showOperate;
        this._btnBg.node.active = showOperate;
    }

    private _checkShowFormation(): void {
        let gameStateInfo = GuildFortressModule.Ins.gameStateInfo;
        let passState = [
            GuildFortressState.FightProtect,
            GuildFortressState.FightNormal,
        ]
        if (passState.includes(gameStateInfo.state)) {
            let myInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
            let isInit = myInfo?.curState == GuildFortressBattlePlayerState.Init;
            if (isInit) {
                this._onFormatBtnClick();
                this._onLocationBtnClick();
            }
        }
    }

    private _updatePower(): void {
        let info = GuildFortressBattleMgr.Ins.myPlayerInfo;
        this._powerTxt.string = `${info?.curPower ?? 0}/${info?.maxPower ?? 50}`;
    }

    private _updateResourceBar(): void {
        let gap = this._resourceBarGp.getComponent(cc.Layout)?.spacingX ?? 30;
        let speedUpCost = GuildFortressModule.Ins.speedUpCost;
        let rebornCost = GuildFortressModule.Ins.rebornCost;
        this._resourceBar.setData({
            data: [
                [speedUpCost[0][0], speedUpCost[0][1], true],
                [rebornCost[0][0], rebornCost[0][1], true],
            ],
            gap: gap
        });
    }

    private _updateFightTime(): void {
        let leftTime = 0;
        let stateInfo = GuildFortressModule.Ins.gameStateInfo;
        if (stateInfo.state == GuildFortressState.FightProtect) {
            leftTime = GuildFortressUtil.getSurplusTime(stateInfo.serverEndDt);
            this._fightCountDownTips.string = '安全期倒计时';
        } else if (stateInfo.state == GuildFortressState.FightNormal) {
            leftTime = GuildFortressUtil.getSurplusTime(stateInfo.serverEndDt);
            this._fightCountDownTips.string = '比赛倒计时';
        }
        if (leftTime > 0) {
            this._timeGp.active = true;
            this._fightCountDownTime.startCountDown(leftTime);
        } else {
            this._timeGp.active = false;
        }
    }

    private _updateMoveInfoList(): void {
        if (!this._isMoveInfoListShow) return;

        let listData: IGuildFortressMainViewMoveInfoItemData[] = [];
        let attackMoveInfoList = GuildFortressBattleMgr.Ins.getAttactMoveInfos();
        if (attackMoveInfoList.length) {
            let startDt = 0;
            let minEndDt = Number.MAX_SAFE_INTEGER;
            attackMoveInfoList.forEach((info) => {
                if (info.endDt < minEndDt) {
                    minEndDt = info.endDt;
                    startDt = info.startDt;
                }
            })
            listData.push({
                type: GuildFortressMainViewMoveInfoItemType.Enemy,
                state: GuildFortressBattlePlayerState.Move,
                startDt: startDt,
                endDt: minEndDt,
            });
        }

        let myInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
        if (myInfo) {
            let startDt = 0;
            let endDt = 0;
            if (myInfo.curState == GuildFortressBattlePlayerState.Move) {
                let myMoveInfo = GuildFortressBattleMgr.Ins.myMoveInfo;
                startDt = myMoveInfo?.startDt ?? 0;
                endDt = myMoveInfo?.endDt ?? 0;
            } else if (myInfo.curState == GuildFortressBattlePlayerState.Fight) {
                let fightInfo = GuildFortressBattleMgr.Ins.getFightInfo(myInfo.playerId);
                startDt = fightInfo?.startDt ?? 0;
                endDt = fightInfo?.endDt ?? 0;
            } else if (myInfo.curState == GuildFortressBattlePlayerState.Dead) {
                let deadInfo = GuildFortressBattleMgr.Ins.getDeadInfo(myInfo.playerId);
                startDt = deadInfo?.startDt ?? 0;
                endDt = deadInfo?.endDt ?? 0;
            }
            let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(myInfo.gridId);
            listData.push({
                type: GuildFortressMainViewMoveInfoItemType.Myself,
                state: myInfo.curState,
                startDt: startDt,
                endDt: endDt,
                buildName: buildInfo?.name ?? 'unkonw'
            });
        }
        this._moveInfoList.dataProvider = listData;
    }

    private _updateCurBuildInfo(): void {
        if (!this._isBuildInfoShow) return;

        this._updateAutoFightBuildState();
        this._updateAutoFightPlayerState();
        this._updateBuildPlayerList();
        this._updateBuildInfo();
    }

    private _updateAutoFightBuildState(): void {
        this._autoFightBuildStateImg.node.active = GuildFortressBattleMgr.Ins.autoFightBuild;
    }

    private _updateAutoFightPlayerState(): void {
        this._autoFightPlayerStateImg.node.active = GuildFortressBattleMgr.Ins.autoFightPlayer;
    }

    private _updateBuildPlayerList(): void {
        let targetBuildId = this._curBuildId;
        if (targetBuildId < 0) return;

        let battleListData: IGuildFortressPlayerItemData[] = [];
        let teammateListData: IGuildFortressPlayerItemData[] = [];
        let enemyListData: IGuildFortressPlayerItemData[] = [];
        let allPlayers = GuildFortressBattleMgr.Ins.getBuildShowPlayers(targetBuildId);
        let myGuildInfo = GuildFortressBattleMgr.Ins.myGuildInfo;
        allPlayers.forEach((info) => {
            if (info.curState == GuildFortressBattlePlayerState.Fight) {
                battleListData.push({ playerId: info.playerId });
            } else {
                if (info.guildId == myGuildInfo?.id) {
                    teammateListData.push({ playerId: info.playerId });
                } else {
                    enemyListData.push({ playerId: info.playerId });
                }
            }
        })
        this._buildBattleList.replaceAll(battleListData);
        this._buildTeammateList.replaceAll(teammateListData);
        this._buildEnemyList.replaceAll(enemyListData);
    }

    private _updateBuildInfo(): void {
        let targetBuildId = this._curBuildId;
        if (targetBuildId < 0) return;

        this._buildOperateBtn.node.active = true;
        let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(targetBuildId);
        let myPlayerInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
        let myGird = myPlayerInfo?.gridId;
        // 更新按钮和时间
        if (myGird == targetBuildId) {
            // 在目标建筑或正在向目标建筑行军
            if (myPlayerInfo.curState == GuildFortressBattlePlayerState.Move) {
                // 向该据点移动，展示剩余时间倒计时
                let myMoveInfo = GuildFortressBattleMgr.Ins.myMoveInfo;
                let leftTime = GuildFortressUtil.getSurplusTime(myMoveInfo.endDt);
                this._buildTime.startCountDown(leftTime);
                let cdLeftTime = GuildFortressUtil.getSurplusTime(myMoveInfo.speedUpCdEndDt);
                if (cdLeftTime > 0) {
                    this._buildOperateBtn.string = '冷却中...';
                    this._buildOperateBtn.color = BTN_COLOR.GRAY;
                } else {
                    this._buildOperateBtn.string = '加速行军';
                    this._buildOperateBtn.color = BTN_COLOR.YELLOW;
                }
            } else {
                if (myPlayerInfo.curState == GuildFortressBattlePlayerState.Fight) {
                    // 正在战斗，展示战斗剩余时间倒计时
                    let fightInfo = GuildFortressBattleMgr.Ins.getFightInfo(myPlayerInfo.playerId);
                    let leftTime = GuildFortressUtil.getSurplusTime(fightInfo.endDt);
                    this._buildTime.startCountDown(leftTime);
                    this._buildOperateBtn.string = '开始进攻';
                    this._buildOperateBtn.color = BTN_COLOR.GRAY;
                } else if (myPlayerInfo.curState == GuildFortressBattlePlayerState.StandBy) {
                    // 正在待机，展示攻打改建筑消耗时间
                    this._buildOperateBtn.string = '开始进攻';
                    this._buildOperateBtn.color = BTN_COLOR.YELLOW;
                    this._buildTime.setTxt(TimerManager.Ins.getFormatBySecond1(Math.max(buildInfo?.costTime ?? 0, 0)));
                } else {
                    // 异常数据
                    this._buildOperateBtn.string = 'error';
                    this._buildOperateBtn.color = BTN_COLOR.GRAY;
                    this._buildTime.setTxt(TimerManager.Ins.getFormatBySecond1(0));
                }

                // 当前格子的归属是本蝶屋，且不在移动状态下时不显示按钮
                if (buildInfo?.guildId == myPlayerInfo.guildId) {
                    this._buildOperateBtn.node.active = false;
                }
            }
        } else {
            // 展示玩家所在据点向该据点移动总消耗的时间
            let moveCostTime = GuildFortressBattleMgr.Ins.getMoveCostTime(myGird, targetBuildId);
            this._buildTime.setTxt(TimerManager.Ins.getFormatBySecond1(Math.max(moveCostTime, 0)));
            this._buildOperateBtn.string = '开始行军';
            this._buildOperateBtn.color = BTN_COLOR.YELLOW;
        }

        // 更新占领积分
        this._buildScore.string = `+${buildInfo?.score ?? 0}点`;
        // 更新血量信息 
        let curLife = buildInfo?.curLife ?? 0;
        let maxLife = buildInfo?.maxLife ?? 50;
        this._buildHp.string = `${curLife}/${maxLife}`;
        this._buildHpBar.progress = curLife / maxLife;
        // 更新攻打消耗提示
        this._buildOperateTips.string = `攻打守卫消耗${buildInfo?.costPower ?? 0}点精力值`;
    }

    private _udpateTipsLayer(): void {
        this._updateFailTipsGp();
        this._updateStarTipsGp();
        this._updateRebornTipsGp();
    }

    private _updateFailTipsGp(): void {
        let myGuild = GuildFortressBattleMgr.Ins.myGuildInfo;
        if (myGuild?.curState == GuildFortressBattleGuildState.Dead) {
            this._failTipsGp.active = true;
            let killerGuild = GuildFortressBattleMgr.Ins.getGuildInfo(myGuild.killerId);
            if (killerGuild) {
                this._failTips.string = `攻占者：【${killerGuild.serverId}服】${killerGuild.name}`;
            } else {
                this._failTips.string = '';
            }
        } else {
            this._failTipsGp.active = false;
        }
    }

    private _updateStarTipsGp(): void {
        let leftTime = 0;
        let stateInfo = GuildFortressModule.Ins.gameStateInfo;
        if (stateInfo.state == GuildFortressState.FightWatch) {
            leftTime = GuildFortressUtil.getSurplusTime(stateInfo.serverEndDt);
        }
        if (leftTime > 0) {
            this._startTipsGp.active = true;
            this._startTime.startCountDown(leftTime);
        } else {
            this._startTipsGp.active = false;
        }
    }

    private _updateRebornTipsGp(): void {
        let leftTime = 0;
        let noLifes = false;
        let myPlayerInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
        if (myPlayerInfo?.curState == GuildFortressBattlePlayerState.Dead) {
            let deadInfo = GuildFortressBattleMgr.Ins.getDeadInfo(myPlayerInfo.playerId);
            if (deadInfo) {
                leftTime = GuildFortressUtil.getSurplusTime(deadInfo.endDt);
            }
            if (myPlayerInfo.life <= 0) {
                noLifes = true;
            }
        }

        if (leftTime > 0 || noLifes) {
            this._rebornTipsGp.active = true;
            if (noLifes) {
                this._rebornEndTxt.clearCountDown();
                this._rebornEndTxt.setTxt('免费复活次数已用尽');
            } else {
                this._rebornEndTxt.startCountDown(leftTime);
            }

            let costs = GuildFortressModule.Ins.rebornCost;
            this._rebornRightNowBtn.cost = { type: costs[0][0], code: costs[0][1], num: costs[0][2] };

            this._playerLifeTips.string = `(${myPlayerInfo?.life ?? 0}/${GuildFortressModule.Ins.fightMaxLife})`
        } else {
            this._rebornTipsGp.active = false;
        }
    }

    private _updateMap(): void {
        // 地图里所有移动的线
        this._updateMapMoveLine();
        // 地图砖块势力范围
        this._updateMapTileColor();
        // 地图中玩家自己的位置标识
        this._updateMapPlayerPosTips();
        // 更新建筑状态特效
        this._updateMapBuildEffect();
    }

    private _updateMapMoveLine(): void {
        if (!this._instanceMap) return;

        let infos = GuildFortressBattleMgr.Ins.getAllShowMoveInfo();
        this._instanceMap.updateMoveLine(infos);
    }

    private _updateMapTileColor(): void {
        if (!this._instanceMap) return;

        this._instanceMap.updateAllGroundColor();
    }

    private _updateMapPlayerPosTips(): void {
        if (!this._instanceMap) return;

        let myInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
        if (myInfo) {
            if (myInfo.curState == GuildFortressBattlePlayerState.Move) {
                let moveInfo = GuildFortressBattleMgr.Ins.getMoveInfo(myInfo.playerId);
                if (moveInfo) {
                    this._instanceMap.setPlayerIndex(moveInfo.originGridId, moveInfo.targetGridId);
                } else {
                    this.logError('错误数据，玩家在移动状态但是找不到移动信息');
                    this._instanceMap.setPlayerIndex(myInfo.gridId, -1);
                }
            } else {
                this._instanceMap.setPlayerIndex(myInfo.gridId, -1);
            }
        } else {
            this._instanceMap.setPlayerIndex(-1, -1);
        }
    }

    private _updateMapBuildEffect(): void {
        if (!this._instanceMap) return;

        this._instanceMap.updateAllBuildEffect();
    }

    private _switchMoveInfoListVisible(visible: boolean, immediate = false): void {
        if (visible != this._isMoveInfoListShow || immediate) {
            this._isMoveInfoListShow = visible;
            let targetY = visible ? 0 : this._moveInfoListParent.height;
            let targetNode = this._moveInfoListParent;
            if (immediate) {
                targetNode.y = targetY;
                targetNode.active = this._isMoveInfoListShow;
            } else {
                if (visible) targetNode.active = true;
                cc.Tween.stopAllByTarget(targetNode);
                cc.tween(targetNode)
                    .to(0.2, { y: targetY }, { easing: EaseUtils.GetEaseFun(EaseType.OutBack) })
                    .call(() => {
                        targetNode.active = this._isMoveInfoListShow;
                    }).start();
            }
            if (visible) this._updateMoveInfoList();
        }
    }

    private _switchBuildInfoVisible(visible: boolean, immediate = false): void {
        if (visible != this._isBuildInfoShow || immediate) {
            this._isBuildInfoShow = visible;
            let targetY = visible ? this._buildInfoMaxY : this._buildInfoMinY;
            let targetNode = this._buildInfoBg.node;
            if (immediate) {
                targetNode.y = targetY;
                this._buildInfoGp.active = this._isBuildInfoShow;
            } else {
                if (visible) this._buildInfoGp.active = true;
                cc.Tween.stopAllByTarget(targetNode);
                cc.tween(targetNode)
                    .to(0.3, { y: targetY }, { easing: EaseUtils.GetEaseFun(EaseType.OutBack) })
                    .call(() => {
                        this._buildInfoGp.active = this._isBuildInfoShow;
                    }).start();
            }

            if (visible) this._updateCurBuildInfo();
        }
    }

    private _onMapPrepareComplete(): void {
        this._updateMap();
        this._onLocationBtnClick();
    }

    private _onPlayerInfoUpdate(target: GuildFortressBattleMgr, args: number[]): void {
        
    }

    private _onMyPlayerInfoUpdate(): void {
        // 更新玩家自己的精力
        this._updatePower();
    }

    private _onMyPlayerStateUpdate(): void {
        // 检查布阵弹窗
        this._checkShowFormation();
        // 更新玩家位置特效
        this._updateMapPlayerPosTips();
        // 更新死亡提示
        this._updateRebornTipsGp();
        // 更新玩家自己的状态显示
        this._updateMoveInfoList();
        // 更新当前选中建筑状态显示
        this._updateBuildInfo();
    }

    private _onPlayerStateUpdate(target: GuildFortressBattleMgr, args: number[]): void {
        if (args?.length) {
            // 更新地图建筑玩家列表
            this._instanceMap?.updateAllBuildInfo();
            // 更新当前建筑玩家列表
            this._updateBuildPlayerList();
        }
    }

    private _onBuildInfoUpdate(target: GuildFortressBattleMgr, args: number[]): void {
        if (args?.length) {
            if (this._instanceMap) {
                args.forEach((index) => {
                    this._instanceMap.updateBuildInfo(index);
                    if (index == this._curBuildId) {
                        this._updateBuildInfo();
                    }
                })
            }
        }
    }

    private _onBuildGuildUpdate(): void {
        this._updateMapTileColor();
    }

    private _onBuildStateUpdate(target: GuildFortressBattleMgr, args: number[]): void {
        if (args?.length) {
            if (this._instanceMap) {
                args.forEach((index) => {
                    this._instanceMap.updateBuildEffect(index);
                })
            }
        }
    }

    private _onGuildInfoUpdate(): void {
        this._updateFailTipsGp();
    }

    private _onGameStateChange(): void {
        this._updateFightTime();
        this._updateStarTipsGp();
        this._updateFightWatchShow();

        this._checkShowFormation();
    }

    private _onMoveInfoUpdate(): void {
        // 更新强敌来袭及玩家自己的移动结束时间信息
        this._updateMoveInfoList();
        // 使用了加速，更改结束时间也要刷新当前建筑
        this._updateBuildInfo();
        // 更新地图里移动的线
        this._updateMapMoveLine();
    }

    private _onLocaltionTile(target: GuildFortressBattleMgr, args: any[]): void {
        let tileId = args[0];
        if (tileId != undefined && tileId >= 0) {
            let moveTime: number = args[1] ?? 0;
            if (typeof (moveTime) != 'number') {
                moveTime = 0;
            }
            this._instanceMap?.setMapPos(tileId, moveTime);
        }
    }

    private _onClickBuild(target: GuildFortressBattleMgr, args: any[]): void {
        let clickBuildId: number = args[0];
        this.log('点击建筑：', clickBuildId);
        // GuildFortressBattleMgr.Ins.dispatchEvent(GuildFortressBattleEvent.LocationTile, clickBuildId);
        if (!GuildFortressModule.Ins.isPlayerRegister) return;
        let gameStateInfo = GuildFortressModule.Ins.gameStateInfo;
        if (gameStateInfo.state == GuildFortressState.FightWatch) return;

        let buildInfo = GuildFortressBattleMgr.Ins.getBuildInfo(clickBuildId);
        if (buildInfo) {
            let myGuild = GuildFortressBattleMgr.Ins.myGuildInfo;
            if (buildInfo?.guildId != myGuild?.id && buildInfo.curState == GuildFortressBattleBuildShowState.Protect) {
                PopMgr.Ins.show('处于保护期，无法查看详细信息');
            } else {
                if (this._curBuildId != clickBuildId) {
                    this._curBuildId = clickBuildId;
                    if (this._isBuildInfoShow) {
                        this._updateCurBuildInfo();
                    } else {
                        this._switchBuildInfoVisible(true);
                    }
                    this._instanceMap?.setSelectBuild(this._curBuildId);
                }
            }
        } else {
            this.log('找不到所点击建筑的信息', clickBuildId);
        }
    }

    private _onClickMapEmpty(): void {
        this._switchBuildInfoVisible(false);
        this._curBuildId = -1;
        this._instanceMap?.setSelectBuild(this._curBuildId);
    }


    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.GuildFortressWarfield,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onFormatBtnClick(): void {
        let gameStateInfo = GuildFortressModule.Ins.gameStateInfo;
        if (gameStateInfo.state == GuildFortressState.FightWatch) {
            PopMgr.Ins.show('比赛未开始');
            return;
        }

        let myPlayerInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
        if (!myPlayerInfo) {
            if (!GuildFortressModule.Ins.isPlayerRegister) {
                PopMgr.Ins.show('您未参与本次比赛');
            }
            return;
        }

        let myGuildInfo = GuildFortressBattleMgr.Ins.myGuildInfo;
        if (myGuildInfo?.curState == GuildFortressBattleGuildState.Dead) {
            PopMgr.Ins.show('您的蝶屋已被淘汰');
            return;
        }

        GuildFortressBattleMgr.Ins.openFormationView();
    }

    private _onWarLogBtnClick(): void {
        UIMgr.Ins.open(GuildForTressGuildWarReportView, UILayerType.View);
    }

    private _onRebornBtnClick(): void {
        let param: ICommonTipsDialogData = {
            commonTips: i18n`休整后你将立刻死亡，进入等待复活状态，复活后恢复精力，可重新布阵`,
            clickCB: (ret: { type: number }) => {
                if (ret && ret.type) {
                    GuildFortressBattleMgr.Ins.doOperate(GuildFortressBattleOperateType.Suicide);
                }
            },
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
    }

    private _onRankBtnClick(): void {
        let config = GuildFortressModule.Ins.getGuildFortressRankConfig();
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { viewConfig: config });
    }

    private _onLocationBtnClick(): void {
        let myInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
        if (myInfo) {
            GuildFortressBattleMgr.Ins.dispatchEvent(GuildFortressBattleEvent.LocationTile, myInfo.gridId, 0.5);
        }
    }

    private _onBuildBattleListBtnClick(): void {
        if (this._curBuildId >= 0) {
            let param: IGuildFortressBuildPlayerListViewData = {
                viewType: GuildFortressBuildPlayerListSubView.Fight,
                buildId: this._curBuildId,
            }
            UIMgr.Ins.open(GuildFortressBuildPlayerListView, UILayerType.View, param);
        }
    }

    private _onBuildTeammateListBtnClick(): void {
        if (this._curBuildId >= 0) {
            let param: IGuildFortressBuildPlayerListViewData = {
                viewType: GuildFortressBuildPlayerListSubView.Teammate,
                buildId: this._curBuildId,
            }
            UIMgr.Ins.open(GuildFortressBuildPlayerListView, UILayerType.View, param);
        }
    }

    private _onBuildEnemyListBtnClick(): void {
        if (this._curBuildId >= 0) {
            let param: IGuildFortressBuildPlayerListViewData = {
                viewType: GuildFortressBuildPlayerListSubView.Enemy,
                buildId: this._curBuildId,
            }
            UIMgr.Ins.open(GuildFortressBuildPlayerListView, UILayerType.View, param);
        }
    }

    private _onRebornRightNowBtnClick(): void {
        GuildFortressBattleMgr.Ins.doOperate(GuildFortressBattleOperateType.RebornRightNow);
    }

    private _onBuildOperateBtnClick(): void {
        let targetBuildId = this._curBuildId;
        if (targetBuildId < 0) return;

        let myPlayerInfo = GuildFortressBattleMgr.Ins.myPlayerInfo;
        let myGird = myPlayerInfo?.gridId;
        if (myGird == targetBuildId) {
            // 在目标建筑或正在向目标建筑行军
            if (myPlayerInfo.curState == GuildFortressBattlePlayerState.Move) {
                // 正在移动向该目标点
                GuildFortressBattleMgr.Ins.doOperate(GuildFortressBattleOperateType.SpeedUp, targetBuildId);
            } else {
                if (myPlayerInfo.curState == GuildFortressBattlePlayerState.Fight) {
                    // 正在战斗

                } else if (myPlayerInfo.curState == GuildFortressBattlePlayerState.StandBy) {
                    // 正在待机
                    let ret = GuildFortressBattleMgr.Ins.checkCanAttackBuild(true);
                    if (ret == AttackBuildResultType.CanAttack) {
                        GuildFortressBattleMgr.Ins.doOperate(GuildFortressBattleOperateType.AttackBuild);
                    } else if (ret == AttackBuildResultType.HaveOtherGuildPlayer) {
                        this._onBuildEnemyListBtnClick();
                    }
                } else {
                    // 异常数据
                    PopMgr.Ins.show('数据异常');
                }
            }
        } else {
            GuildFortressBattleMgr.Ins.doOperate(GuildFortressBattleOperateType.Move, targetBuildId);
        }
    }

    private _onSwitchMoveInfoArrowClick(): void {
        this._switchMoveInfoListVisible(!this._isMoveInfoListShow);
    }

    private _onAutoFightBuildGpClick(): void {
        GuildFortressBattleMgr.Ins.autoFightBuild = !GuildFortressBattleMgr.Ins.autoFightBuild;
    }

    private _onAutoFightPlayerGpClick(): void {
        GuildFortressBattleMgr.Ins.autoFightPlayer = !GuildFortressBattleMgr.Ins.autoFightPlayer;
    }

    private _onPowerGpClick(): void {
        let powerItem = GuildFortressModule.Ins.powerItem;
        let powerItemLoader = EntityDataLoader.Ins.getDataLoader(powerItem);
        let worldPos = this._powerGp.parent.convertToWorldSpaceAR(this._powerGp.position);
        powerItemLoader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, this._powerGp.width, this._powerGp.height));
    }

    protected onClose(): void {
        if (this._chatView?.isInit) {
            this._chatView.hide();
        }

        if (this._chatViewLoadId > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._chatViewLoadId);
            this._chatViewLoadId = -1;
        }

        this._curBuildId = -1;
        this._isBuildInfoShow = false;

        UIMgr.Ins.close(GuildFortressBattleInfoTipsView);

        super.onClose();
    }

    public destroy(): void {
        if (this._chatView?.isInit) {
            this._chatView.dispose();
        }

        super.destroy();
    }
}