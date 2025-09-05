/*
 * @Author: jinkyle.li
 * @Date: 2022-10-26 21:59:45
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 18:18:09
 */

import { AgentConfig } from "../../../AgentConfig";
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { FishingExpLO } from "../../../config/FishingExpLO";
import { FishingGroundLO } from "../../../config/FishingGroundLO";
import { ItemLO } from "../../../config/ItemLO";
import { ITEM_COLOR_2_FRAME } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { AudioConfig } from "../../../extension/audio/AudioConfig";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EaseType } from "../../../extension/view/types/EaseType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EFishEquipType_Fishing_Enum, EFishingResult_Fishing_Enum } from "../../../proxy/proto/FishingProto";
import { SClientReward_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EPropertyType_Property_Enum } from "../../../proxy/proto/PropertyProto";
import { ShopType_Shop_Enum } from "../../../proxy/proto/ShopProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { ActivityModule } from "../../activity/ActivityModule";
import { ActivityModuleEventType } from "../../activity/types/ActivityModuleEventType";
import { BagModule } from "../../bag/BagModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { SimpleLabelItemRenderComponent } from "../../common/component/itemRender/SimpleLabelItemRenderComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../../common/view/CommonBuyTimesPanel";
import { GMModule } from "../../gm/GMModule";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ShopMgr } from "../../shop/ShopMgr";
import { TaskModule } from "../../task/TaskModule";
import { TaskModuleEventType } from "../../task/types/TaskModuleEventType";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";
import { FishingStatusType } from "../FishingStatusType";
import { FishItemTweenComponent } from "../component/FishItemTweenComponent";
import { FishModelComponent } from "../component/FishModelComponent";
import { FishingEquipComponent } from "../component/FishingEquipComponent";
import { FishingMainViewDailyTaskItem, IFishingMainViewDailyTaskItemData } from "../component/FishingMainViewDailyTaskItem";
import { FishDebugView } from "./FishDebugView";
import { FishingAttrDetailView } from "./FishingAttrDetailView";
import { FishingBaitView } from "./FishingBaitView";
import { FishingBoxAttrView } from "./FishingBoxAttrView";
import { FishingBoxView } from "./FishingBoxView";
import { FishingDailyTaskView } from "./FishingDailyTaskView";
import { FishingEquipUpgradeView } from "./FishingEquipUpgradeView";
import { FishingGroundView } from "./FishingGroundView";
import { FishingHandBookDetailView } from "./FishingHandBookDetailView";
import { FishingHostView } from "./FishingHostView";
import { FishingLevelView } from "./FishingLevelView";

enum RodAction {
	Idle,//准备状态
	Attack,//抛竿
	Wait,//等鱼上钓
	BreakLine,//断线
	RunAway,//鱼逃跑了
	Hit,//命中
	Pull,//拉扯状态
	Success,//成功上钓
	SuccessIdel,//上钩成功后的待机状态
}

@RefClass
export class FishingMainView extends BaseView {
	private _fishingNode: GameButton;
	private _fishingEquip_rod: FishingEquipComponent;
	private _fishingEquip_hook: FishingEquipComponent;
	private _fishingEquip_line: FishingEquipComponent;
	private _fishingEquip_float: FishingEquipComponent;

	private _attached_fish: FishModelComponent;
	private _sp_dazao: GameSpine;

	private _backBtn: GameButton;
	private _baitIcon: GameSprite;
	private _baitNum: cc.Label;
	private _baitBg: GameSprite;
	private _btn_fishlevel: GameButton;
	private _fishingBait: GameButton;
	private _fishingEquip_rod_btn: GameButton;
	private _fishingEquip_hook_btn: GameButton;
	private _fishingEquip_line_btn: GameButton;
	private _fishingEquip_float_btn: GameButton;
	private _btn_all_attr: GameButton;
	private _btn_group: GameButton;
	private _btn_shop: GameButton;

	private _btn_handbook: GameButton;
	private _fishingBox: GameButton;
	private _resourceBar: ResourceBarComponent;
	// private _powerNum: cc.RichText;
	private _btn_open_task: GameButton;
	private _list_task: ListView;
	private _img_bg: GameSprite;
	private _list_debugInfo: ScrollerListComponent<any>;
	private _btn_debug_clean: GameButton;
	private _btn_debug_quick_fish: GameButton;
	private _btn_debug_model: GameButton;
	private _btn_debug: GameButton;
	private _btn_debug_add: GameButton;
	private _btn_debug_tujian: GameButton;
	private _btn_fishcard: GameButton;

	private _debug_panel: cc.Node;
	private _node_equip_content: cc.Node;
	private _sp_huode: GameSpine;
	private _lb_fishingExp: cc.Label;
	private _sp_man: GameSpine;
	private _expbar: cc.ProgressBar;
	private _lb_fishingLevel: GameLabel;
	private _btn_open_equip: GameButton;
	private _equipPanel: cc.Node;
	private _node_task_content: GameButton;
	private _node_task: cc.Node;
	private _n_box_done_tips: cc.Node;
	private _btn_host: GameButton;
	private _gp_host_work: cc.Node;

	private _lbl_toast: cc.RichText;
	private btn_help: GameButton;

	private _sp_levelup: GameSpine;
	private _lb_power_count: GameLabel;
	private _lb_num_power: cc.RichText;
	private _sp_icon_power: GameSprite;
	private _btn_buttonAddPower: GameButton;
	private _gemItemCode: number = 30000020
	private _powerCode: number = 30000021;
	private _countDownHandler: number = 0

	private _CONFIG_FishingMaxPower: number = 0;
	private _CONFIG_FishingNormalBait: number = 0;
	private _CONFIG_FishingRecoveryCD: number = 0;

	private img_brocken: cc.Node;

	private _updateLevelTween: cc.Tween;
	private top: FishItemTweenComponent;
	private top2: FishItemTweenComponent;

	public constructor() {
		super();
		this.skinName = "fishing/prefabs/fishingMainView";
		this.isOpaque = true;
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._fishingNode = this.ResBase.getComponent("fishingNode", GameButton);

		this._CONFIG_FishingMaxPower = Number(ConstLO.get('FishingMaxPower').constValue)
		this._CONFIG_FishingNormalBait = Number(ConstLO.get('FishingNormalBait').constValue)
		this._CONFIG_FishingRecoveryCD = Number(ConstLO.get('FishingRecoveryCD').constValue)

		this._fishingEquip_rod_btn = this.ResBase.getComponent("fishingEquip_rod", GameButton);
		this._fishingEquip_hook_btn = this.ResBase.getComponent("fishingEquip_hook", GameButton);
		this._fishingEquip_line_btn = this.ResBase.getComponent("fishingEquip_line", GameButton);
		this._fishingEquip_float_btn = this.ResBase.getComponent("fishingEquip_float", GameButton);
		this._fishingEquip_rod = this.ResBase.getComponent("fishingEquip_rod", FishingEquipComponent);
		this._fishingEquip_hook = this.ResBase.getComponent("fishingEquip_hook", FishingEquipComponent);
		this._fishingEquip_line = this.ResBase.getComponent("fishingEquip_line", FishingEquipComponent);
		this._fishingEquip_float = this.ResBase.getComponent("fishingEquip_float", FishingEquipComponent);
		this._fishingBox = this.ResBase.getComponent("fishingBox", GameButton);
		this._btn_group = this.ResBase.getComponent("btn_group", GameButton);
		this._btn_shop = this.ResBase.getComponent("btn_shop", GameButton);
		this._btn_handbook = this.ResBase.getComponent("btn_handbook", GameButton);

		this._attached_fish = this.ResBase.getComponent("attached_fish", FishModelComponent);
		this._sp_dazao = this.ResBase.getComponent("sp_dazao", GameSpine);
		this._sp_dazao.node.active = false;

		this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
		this._list_debugInfo = this.ResBase.getComponent("list_debugInfo", ScrollerListComponent);
		this._fishingBait = this.ResBase.getComponent("fishingBait", GameButton);
		this._sp_levelup = this.ResBase.getComponent("sp_levelup", GameSpine);

		this._btn_debug_clean = this.ResBase.getComponent("btn_debug_clean", GameButton);
		this._btn_debug_quick_fish = this.ResBase.getComponent("btn_debug_quick_fish", GameButton);
		this._btn_debug_model = this.ResBase.getComponent("btn_debug_model", GameButton);
		this._btn_debug = this.ResBase.getComponent("btn_debug", GameButton);
		this._debug_panel = this.ResBase.getNode("debug_panel");
		this._btn_debug_add = this.ResBase.getComponent("btn_debug_add", GameButton);
		this._btn_all_attr = this.ResBase.getComponent("btn_all_attr", GameButton);
		this._btn_debug_tujian = this.ResBase.getComponent("btn_debug_tujian", GameButton);

		this._btn_fishcard = this.ResBase.getComponent("btn_fishcard", GameButton);


		this._baitIcon = this.ResBase.getComponent("baitIcon", GameSprite);
		this._baitNum = this.ResBase.getComponent("baitNum", cc.Label);
		this._baitBg = this.ResBase.getComponent("baitBg", GameSprite);
		this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
		this._backBtn = this.ResBase.getComponent("backBtn", GameButton);
		this._lbl_toast = this.ResBase.getComponent("lbl_toast", cc.RichText);

		this._sp_huode = this.ResBase.getComponent("sp_huode", GameSpine);
		this._lb_fishingExp = this.ResBase.getComponent("lb_fishingExp", cc.Label);
		this._sp_man = this.ResBase.getComponent("sp_man", GameSpine);
		this._expbar = this.ResBase.getComponent("expbar", cc.ProgressBar);
		this._lb_fishingLevel = this.ResBase.getComponent("lb_fishingLevel", GameLabel);
		this._btn_fishlevel = this.ResBase.getComponent("btn_fishlevel", GameButton);

		this.top = this.ResBase.getComponent("top", FishItemTweenComponent);
		this.top2 = this.ResBase.getComponent("top2", FishItemTweenComponent);

		this._btn_open_task = this.ResBase.getComponent("btn_open_task", GameButton);
		this.btn_help = this.ResBase.getComponent("btn_help", GameButton);

		this._list_task = this.ResBase.getComponent("list_task", ListView);

		this._btn_host = this.ResBase.getComponent("btn_host", GameButton);
		this._gp_host_work = this.ResBase.getNode("gp_host_work")

		this._btn_open_equip = this.ResBase.getComponent("btn_open_equip", GameButton);
		this._equipPanel = this.ResBase.getNode("equipPanel");
		this._node_equip_content = this.ResBase.getNode("node_equip_content");

		this._list_task.setItemComponent(FishingMainViewDailyTaskItem);
		this._node_task = this.ResBase.getNode("node_task");
		this._node_task_content = this.ResBase.getComponent("node_task_content", GameButton);
		this._n_box_done_tips = this.ResBase.getNode("n_box_done_tips");

		this._btn_buttonAddPower = this.ResBase.getComponent("buttonAddPower", GameButton);
		this._btn_buttonAddPower.node.active = false;
		this._sp_icon_power = this.ResBase.getComponent("icon_power", GameSprite);
		this._lb_num_power = this.ResBase.getComponent("num_power", cc.RichText);
		this._lb_power_count = this.ResBase.getComponent("lb_power_count", GameLabel);
		this._lb_power_count.node.parent.active = false;

		this.img_brocken = this.ResBase.getNode("img_brocken");

		this._updateLevelTween = cc.tween(this.img_brocken).repeatForever(cc.tween(this.img_brocken).set({ scale: 1 }).to(0.6, { scale: 1.3 }, EaseUtils.GetEaseData(EaseType.OutCirc)).to(0.6, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutCirc)))
		let loaderPower = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, this._powerCode)
		this._sp_icon_power.source = loaderPower.icon;

		this.root.getComponent(cc.Widget).bottom = 100;
		this._sp_levelup.node.opacity = 0;
		this._sp_levelup.source = ""

		this._btn_debug.node.active = (AgentConfig.Ins.AGENT_CODE == "test")

		this._btn_fishcard.node.active = false;

	}

	private _updateTime() {

		this._lb_power_count.node.parent.active = FishingModule.Ins.fishingInfo.power < this._CONFIG_FishingMaxPower
		let passTime = TimerManager.Ins.getServerTime() - FishingModule.Ins.fishingInfo.recoverDt
		let letftTime = this._CONFIG_FishingRecoveryCD - passTime
		this._lb_num_power.string = FishingModule.Ins.fishingInfo.power + '/' + this._CONFIG_FishingMaxPower;
		if (letftTime <= 0) {
			// this._lb_num_power.string = FishingModule.Ins.fishingInfo.power + '/' + this._CONFIG_FishingMaxPower;
		} else {
			this._lb_power_count.string = TimerManager.Ins.getFormatBySecond1(letftTime)
		}
	}

	public initRunData(params) {
		super.initRunData(params)
		this._onFishEquipUpdateHandler()
		NoticeMgr.Ins.updateNotice(NoticeType.FishingBoxProgressUpgrade1)
		NoticeMgr.Ins.updateNotice(NoticeType.FishingBoxProgressUpgrade2)
		FishingModule.Ins.hostToast = false
		this._updateFishingHost();
		this._updateFishingStatus();
		FishingProxy.Ins.GetPowerInfoRequest();
		//活动
		this._btn_fishcard.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.FishingCard);
	}

	public updateView(args: any) {
		super.updateView(args);
		this._onRefreshInfo()
		this._updateMoney()
		this._updateTaskList()
		this._updateBoxDoneTip()
		this._updatePicture()

	}

	private _rodEquipClickFunc = this._onFishingEquipClick.bind(this, EFishEquipType_Fishing_Enum.Rod);
	private _hookEquipClickFunc = this._onFishingEquipClick.bind(this, EFishEquipType_Fishing_Enum.Hook);
	private _lineEquipClickFunc = this._onFishingEquipClick.bind(this, EFishEquipType_Fishing_Enum.Line);
	private _floatEquipClickFunc = this._onFishingEquipClick.bind(this, EFishEquipType_Fishing_Enum.Float);

	protected addEvents() {
		super.addEvents();
		this._fishingNode.addListener(BtnEventType.OnTouchEnd, this._onFishingHandler, this)
		this._fishingEquip_rod_btn.addListener(BtnEventType.OnTouchEnd, this._rodEquipClickFunc, this)
		this._fishingEquip_hook_btn.addListener(BtnEventType.OnTouchEnd, this._hookEquipClickFunc, this)
		this._fishingEquip_line_btn.addListener(BtnEventType.OnTouchEnd, this._lineEquipClickFunc, this)
		this._fishingEquip_float_btn.addListener(BtnEventType.OnTouchEnd, this._floatEquipClickFunc, this)
		this._btn_handbook.addListener(BtnEventType.OnTouchEnd, this._onBtnHandBookClick, this)
		this._btn_shop.addListener(BtnEventType.OnTouchEnd, this._onBtnShopClick, this)
		this._btn_group.addListener(BtnEventType.OnTouchEnd, this._onBtnGroupClick, this)
		this._fishingBox.addListener(BtnEventType.OnTouchEnd, this._onFishingBoxClick, this)
		this._fishingBait.addListener(BtnEventType.OnTouchEnd, this._onFishingBaitClick, this)
		this._btn_debug_clean.addListener(BtnEventType.OnTouchEnd, this._onBtnDebugCleanClick, this)
		this._btn_debug_quick_fish.addListener(BtnEventType.OnTouchEnd, this._onBtnDebugQucikFishlClick, this)
		this._btn_debug.addListener(BtnEventType.OnTouchEnd, this._onBtnDebugClick, this)
		this._btn_debug_model.addListener(BtnEventType.OnTouchEnd, this._onBtnDebugModelClick, this)
		this._btn_debug_add.addListener(BtnEventType.OnTouchEnd, this._onBtnDebugAddClick, this)
		this._btn_all_attr.addListener(BtnEventType.OnTouchEnd, this._onBtnAllAttrClick, this)
		this._btn_fishlevel.addListener(BtnEventType.OnTouchEnd, this._onBtnFishLevelClick, this)
		this._node_task_content.addListener(BtnEventType.OnTouchEnd, this._onBtnOpenTaskClick, this)
		this._btn_open_task.addListener(BtnEventType.OnTouchEnd, this.switchTaskPanel, this)
		this._btn_host.addListener(BtnEventType.OnTouchEnd, this._onBtnHostSettingClick, this)
		this._btn_open_equip.addListener(BtnEventType.OnTouchEnd, this.switchEquipPanel, this)
		this._backBtn.addListener(BtnEventType.OnTouchEnd, this.close, this)
		this._btn_debug_tujian.addListener(BtnEventType.OnTouchTap, this._onDebugTujian, this);

		this._btn_fishcard.addListener(BtnEventType.OnTouchEnd, this._onBtnFishCardClick, this);

		FishingModule.Ins.addListener(FishingEventType.FishingDebugInfoUpdate, this._updateDebugInfo, this)
		FishingModule.Ins.addListener(FishingEventType.FishingInfoUpdate, this._onRefreshInfo, this)
		FishingModule.Ins.addListener(FishingEventType.FishEquipInfoUpdate, this._onFishEquipUpdateHandler, this);
		FishingModule.Ins.addListener(FishingEventType.FishingStatueUpdate, this._onFishingResultHandler, this);
		FishingModule.Ins.addListener(FishingEventType.FishingLevelInfoUpdate, this._updateFishingLevel, this);
		FishingModule.Ins.addListener(FishingEventType.FishingExpInfoUpdate, this._updateFishingExp, this);
		FishingModule.Ins.addListener(FishingEventType.FishingHostChange, this._updateFishingHost, this);
		FishingModule.Ins.addListener(FishingEventType.FishingSellResultUpdate, this._onSellFishDone, this)
		FishingModule.Ins.addListener(FishingEventType.FishBaitUpdate, this._updateBaitNum, this);
		FishingModule.Ins.addListener(FishingEventType.FishingPowerInfoUpdate, this._updatePowerInfo, this);

		this.top.resetAddCoinPanel();
		this.top2.resetAddCoinPanel();
		this.btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelp, this);
		TaskModule.Ins.addListener(TaskModuleEventType.FishingDailyTaskInfoUpdate, this._updateTaskList, this);
		// BagModule.Ins.addItemListen(this._gemItemCode, this._updateMoney, this)
		// TreasureModule.Ins.addListen(TreasureEventType.HostingInfoChanged, this._updateBoxDoneTip, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.FishingRodTask, this._fishingEquip_rod.node, { x: 73, y: 73, scale: 0.8 })
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.FishingNewBait, this._fishingBait.node.getChildByName("img_red").getComponent(GameSprite))
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.FishingLineTask, this._fishingEquip_line.node.getChildByName("img_red").getComponent(GameSprite))
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.FishingHookTask, this._fishingEquip_hook.node.getChildByName("img_red").getComponent(GameSprite))

		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.FishingFloatTask, this._fishingEquip_float.node.getChildByName("img_red").getComponent(GameSprite))
		NoticeMgr.Ins.addNoticeListener(NoticeType.FishingNewGround, this._btn_group.node.getChildByName("rp_parent"), { x: 30, y: 33, scale: 0.6 })
		// NoticeMgr.Ins.addNoticeListener(NoticeType.FishingLevelUpgrade, this._btn_fishlevel.node, { x: 43, y: 16, scale: 0.5 })
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.FishingDailyTask, this._node_task_content.node.getChildByName('red_dot').getComponent(GameSprite))
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.FishingBoxProgressUpgrade1, this._fishingBox.node.getChildByName('red_dot').getComponent(GameSprite))
		NoticeMgr.Ins.addNoticeListener(NoticeType.FishingHandBookEntrance, this._btn_handbook.node.getChildByName("rp_parent"), { x: 30, y: 33, scale: 0.6 })
		// NoticeMgr.Ins.addNoticeListener(NoticeType.FishingHandBookEntranceNew, this._btn_handbook.node.getChildByName("rp_parent"), { x: 30, y: 33, scale: 0.6 })
		NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.FishingCard], this._btn_fishcard.node.getChildByName("rp_parent"))

		if (this._countDownHandler > 0) {
			TimeMgr.Ins.remove(this._countDownHandler)
			this._countDownHandler = 0
		}
		this._countDownHandler = TimeMgr.Ins.callInterval(1, this._updateTime.bind(this), this);

		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onActFishCardUpdate, this);
	}

	protected removeEvents() {
		this._fishingNode.removeListener(BtnEventType.OnTouchEnd, this._onFishingHandler, this)
		this._fishingEquip_rod_btn.removeListener(BtnEventType.OnTouchEnd, this._rodEquipClickFunc, this)
		this._fishingEquip_hook_btn.removeListener(BtnEventType.OnTouchEnd, this._hookEquipClickFunc, this)
		this._fishingEquip_line_btn.removeListener(BtnEventType.OnTouchEnd, this._lineEquipClickFunc, this)
		this._fishingEquip_float_btn.removeListener(BtnEventType.OnTouchEnd, this._floatEquipClickFunc, this)
		this._btn_handbook.removeListener(BtnEventType.OnTouchEnd, this._onBtnHandBookClick, this)
		this._btn_shop.removeListener(BtnEventType.OnTouchEnd, this._onBtnShopClick, this)
		this._btn_group.removeListener(BtnEventType.OnTouchEnd, this._onBtnGroupClick, this)
		this._fishingBox.removeListener(BtnEventType.OnTouchEnd, this._onFishingBoxClick, this)
		this._fishingBait.removeListener(BtnEventType.OnTouchEnd, this._onFishingBaitClick, this)
		this._btn_debug_clean.removeListener(BtnEventType.OnTouchEnd, this._onBtnDebugCleanClick, this)
		this._btn_debug_quick_fish.removeListener(BtnEventType.OnTouchEnd, this._onBtnDebugQucikFishlClick, this)
		this._btn_debug.removeListener(BtnEventType.OnTouchEnd, this._onBtnDebugClick, this)
		this._btn_debug_model.removeListener(BtnEventType.OnTouchEnd, this._onBtnDebugModelClick, this)
		this._btn_debug_add.removeListener(BtnEventType.OnTouchEnd, this._onBtnDebugAddClick, this)
		this._btn_all_attr.removeListener(BtnEventType.OnTouchEnd, this._onBtnAllAttrClick, this)
		this._btn_fishlevel.removeListener(BtnEventType.OnTouchEnd, this._onBtnFishLevelClick, this)
		this._node_task_content.removeListener(BtnEventType.OnTouchEnd, this._onBtnOpenTaskClick, this)
		this._btn_open_task.removeListener(BtnEventType.OnTouchEnd, this.switchTaskPanel, this)
		this._btn_host.removeListener(BtnEventType.OnTouchEnd, this._onBtnHostSettingClick, this)
		this._btn_open_equip.removeListener(BtnEventType.OnTouchEnd, this.switchEquipPanel, this)
		this._backBtn.removeListener(BtnEventType.OnTouchEnd, this.close, this)
		this._btn_debug_tujian.removeListener(BtnEventType.OnTouchTap, this._onDebugTujian, this);
		this._btn_fishcard.removeListener(BtnEventType.OnTouchEnd, this._onBtnFishCardClick, this)

		FishingModule.Ins.removeListener(FishingEventType.FishingDebugInfoUpdate, this._updateDebugInfo, this)
		FishingModule.Ins.removeListener(FishingEventType.FishingInfoUpdate, this._onRefreshInfo, this)
		FishingModule.Ins.removeListener(FishingEventType.FishEquipInfoUpdate, this._onFishEquipUpdateHandler, this);
		FishingModule.Ins.removeListener(FishingEventType.FishingStatueUpdate, this._onFishingResultHandler, this);
		// BagModule.Ins.removeItemListen(this._gemItemCode, this._updateMoney, this)
		FishingModule.Ins.removeListener(FishingEventType.FishingLevelInfoUpdate, this._updateFishingLevel, this);
		FishingModule.Ins.removeListener(FishingEventType.FishingExpInfoUpdate, this._updateFishingExp, this);
		FishingModule.Ins.removeListener(FishingEventType.FishingHostChange, this._updateFishingHost, this);
		FishingModule.Ins.removeListener(FishingEventType.FishingSellResultUpdate, this._onSellFishDone, this);
		FishingModule.Ins.removeListener(FishingEventType.FishBaitUpdate, this._updateBaitNum, this);
		FishingModule.Ins.removeListener(FishingEventType.FishingPowerInfoUpdate, this._updatePowerInfo, this);

		this.btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelp, this);
		TaskModule.Ins.removeListener(TaskModuleEventType.FishingDailyTaskInfoUpdate, this._updateTaskList, this);
		// TreasureModule.Ins.removeListener(TreasureEventType.HostingInfoChanged, this._updateBoxDoneTip, this);


		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingNewBait)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingRodTask)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingLineTask)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingHookTask)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingFloatTask)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingBoxProgressUpgrade1)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingNewGround)
		// NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingLevelUpgrade)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.FishingCard])
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingDailyTask)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingBoxProgressUpgrade1)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingHandBookEntrance)
		// NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingHandBookEntranceNew)
		super.removeEvents();
		if (this._countDownHandler > 0) {
			TimeMgr.Ins.remove(this._countDownHandler)
			this._countDownHandler = 0
		}

		this.top.clear();
		this.top2.clear();
		this._sp_levelup.setCompleteListener(undefined);
		if (this._waitTimeHandle) {
			TimeMgr.Ins.remove(this._waitTimeHandle);
			this._waitTimeHandle = 0;
		}

		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onActFishCardUpdate, this);
	}

	private _updateBoxDoneTip() {
		// this._n_box_done_tips.active = TreasureModule.Ins.trustInfo.isTrusteeship == TreasureChestTrusteeshipType_TreasureChest_Enum.NoTrusteeship
	}

	private _updatePicture() {
		//图鉴id
		let id = FishingModule.Ins.fishingInfo.sceneId;
		//图鉴进度
		let { curValue, maxValue } = FishingModule.Ins.getHandBookProgressValueByChapterCode(id);
		//获取对应绘册数据
		let fishGroupCfgList = FishingGroundLO.store.getValues();
		let cfg = fishGroupCfgList.get(id - 1);

		this._btn_group.node.getChildByName("name_lb").getComponent(cc.Label).string = i18n("当前绘册:") + cfg.name;
		this._btn_group.node.getChildByName("jd_lb").getComponent(cc.Label).string =  i18n`收集进度: ${curValue}/${maxValue}`;
		this._btn_group.node.getChildByName("img_icon").getComponent(GameSprite).source = cfg.icon;

	}

	private _onSellFishDone(target: FishingModule, args: SClientReward_GameDef_S2C[]) {
		let rewards = EntityDataParser.Ins.getRewardFromSClientReward(args[0]).rewardList
		let basePrace = args[1];
		let loader = rewards.entites[0]

		let num = 0;
		if (basePrace) {
			num = Math.floor(loader.num / basePrace[0][2]);
		}
		if (loader.type == EEntityType_Common_Enum.EEntityTypeMoney) {
			this.top.playCoin(loader.icon, loader.name, cc.v3(0, -100, 0), 5, loader.num, num);
		} else {
			this.top2.playCoin(loader.icon, loader.name, cc.v3(0, -100, 0), 5, loader.num, num);
		}

	}

	private isSwitchingEquipPanel: boolean = false
	private switchEquipPanel() {
		if (this.isSwitchingEquipPanel) {
			return
		}
		this.isSwitchingEquipPanel = true
		if (this._equipPanel.y == 449) {
			cc.tween(this._equipPanel).to(0.5, { y: 635 }).call(() => {
				this._node_equip_content.opacity = 0
				this._btn_open_equip.node.rotation = -270
				this.isSwitchingEquipPanel = false
			}).start()
		} else {
			this._node_equip_content.opacity = 255
			cc.tween(this._equipPanel).to(0.5, { y: 449 }).call(() => {
				this._btn_open_equip.node.rotation = 270
				this.isSwitchingEquipPanel = false
			}).start()
		}
	}

	private isSwitchingTaskPanel: boolean = false
	private switchTaskPanel() {
		if (this.isSwitchingTaskPanel) {
			return
		}
		this.isSwitchingTaskPanel = true
		if (this._node_task.x == 246) {
			cc.tween(this._node_task).to(0.5, { x: 465 }).call(() => {
				this._node_task_content.node.opacity = 0
				this._btn_open_task.node.rotation = 180
				this.isSwitchingTaskPanel = false
			}).start()
		} else {
			this._node_task_content.node.opacity = 255
			cc.tween(this._node_task).to(0.5, { x: 246 }).call(() => {
				this._btn_open_task.node.rotation = 0
				this.isSwitchingTaskPanel = false
			}).start()
		}
	}

	private _updateMoney() {

		this._resourceBar.setData({
			data: [
				[EEntityType_Common_Enum.EEntityTypeItem, this._gemItemCode, false],
				[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeFishGoldMoney, false],
			],
		});
	}

	private _updateBaitNum(target, args) {

		let code = args[0];
		let defaultCode = this._CONFIG_FishingNormalBait;
		if (code.bait == defaultCode) {
			//默认
			this._baitNum.string = i18n`无限`;
		} else {
			let num = BagModule.Ins.getItemNumByID(code)
			this._baitNum.string = `x${num || 0}`;
		}
	}

	private _onBtnFishLevelClick() {
		UIMgr.Ins.open(FishingLevelView, UILayerType.View)
	}

	private _updateDebugInfo() {
		this._list_debugInfo
		let dataList: any[] = [];
		FishingModule.Ins.debugInfoMsg.forEach((value) => {
			dataList.push(value);
		})
		this._list_debugInfo.setItemComponent(SimpleLabelItemRenderComponent);
		this._list_debugInfo.dataProvider = dataList;
	}

	protected onClose(): void {
		super.onClose();
		// if (FishingModule.Ins.hostFishing) {
		// 	FishingModule.Ins.autoHandleCurrentFishing()
		// }
	}

	public destroy(): void {
		super.destroy();
	}

	private _onRefreshInfo() {
		let fishInfo = FishingModule.Ins.fishingInfo;
		//this._img_bg.source = FishingGroundLO.get(fishInfo.sceneId).bg
		this._lb_num_power.string = fishInfo.power + '/' + this._CONFIG_FishingMaxPower

		this._lb_fishingLevel.string = i18n`画师等级\nLv.${fishInfo.fishingLevel}`

		let levelCfg = FishingExpLO.get(fishInfo.fishingLevel)
		if (!levelCfg || levelCfg.exp == 0) {
			//满级
			this._lb_fishingExp.string = i18n`已满级`
			this._expbar.progress = 1
		} else {
			this._lb_fishingExp.string = `${fishInfo.fishingExp}/${levelCfg.exp}`
			this._expbar.progress = fishInfo.fishingExp / levelCfg.exp;
		}


		let batiCfg = ItemLO.get(fishInfo.bait)
		let defaultCode = this._CONFIG_FishingNormalBait;
		if (fishInfo.bait == defaultCode) {
			//默认
			this._baitNum.string = i18n`无限`;
		} else {
			let num = BagModule.Ins.getItemNumByID(fishInfo.bait)
			this._baitNum.string = `x${num || 0}`;
		}

		this._baitIcon.source = ResPathUtils.getShuzhiPath(batiCfg.icon);

		this._baitBg.source = ITEM_COLOR_2_FRAME[batiCfg.color]
		let costValue = JSON.parse(ConstLO.get('FishingHostUnlockCost').constValue);
		this._btn_host.node.getChildByName('lb_unlokc_tips').active = fishInfo.fishTimes < Number(costValue)
		this._btn_host.grayEffect.enabled = fishInfo.fishTimes < Number(costValue)


		let currentFish = FishingModule.Ins.currentfish;
		if (currentFish?.uuid) {
			// 当前有鱼
			if (!FishingModule.Ins.waitingFishing) {
				this._playeRodAction(RodAction.SuccessIdel)
				this._attached_fish.data = currentFish.code
				// console.log("这里0");
			} else {
				//等
				// console.log("这里1");
			}
		} else {
			this._attached_fish.reset()
		}

		if (FishingModule.Ins.checkFishingBreakthrough()) {
			this.img_brocken.active = true;
			this._updateLevelTween.start()
		} else {
			this.img_brocken.active = false;
			this._updateLevelTween.stop()
		}

		this._updatePicture()
	}

	private _updatePowerInfo() {

		// let fishInfo = FishingModule.Ins.fishingInfo;
		// this._lb_num_power.string = fishInfo.power + '/' + this._CONFIG_FishingMaxPower
		this._updateTime()
	}

	private _updateFishingStatus() {
		if (!FishingModule.Ins.waitingFishing) {
			this._playeRodAction(RodAction.Idle)
		} else {
			//钓鱼表现
			if (FishingModule.Ins.fishingRes) {
				//还没有掉完
				if (FishingModule.Ins.waitTimeDt < TimerManager.Ins.getServerTime()) {
					this._playeRodAction(RodAction.Attack)
				} else {
					this._playeRodAction(RodAction.Hit)
				}
			}
		}
	}

	private _updateFishingHost() {
		this._gp_host_work.active = FishingModule.Ins.hostFishing;

		let s = this._btn_host.node.getComponent(GameSprite);
		s.source = FishingModule.Ins.hostFishing ? "fishing/ui/dy_icon_tuoguangzz" : "fishing/ui/dy_icon_tuoguanwgz"
	}

	private _updateFishingExp(): void {
		let playHuode = () => {
			this._sp_huode.setAnimation(0, "ui_jingyantiao_huode", false);
			this._sp_huode.setCompleteListener(() => {
				this._sp_huode.node.active = false;
				this._sp_huode.setCompleteListener(null);
			})
		}

		this._sp_huode.node.active = true;
		if (this._sp_huode.isLoaded) {
			playHuode();
		} else {
			this._sp_huode.setLoadCompletedHandle(() => {
				this._sp_huode.setLoadCompletedHandle(null);
				playHuode();
			});
		}

		let fishInfo = FishingModule.Ins.fishingInfo;
		let levelCfg = FishingExpLO.get(fishInfo.fishingLevel)
		if (!levelCfg || levelCfg.exp == 0) {
			//满级
			this._lb_fishingExp.string = i18n("已满级")
			this._expbar.progress = 1;
		} else {
			this._lb_fishingExp.string = `${fishInfo.fishingExp}/${levelCfg.exp}`
			this._expbar.progress = fishInfo.fishingExp / levelCfg.exp;
		}

		if (FishingModule.Ins.checkFishingBreakthrough()) {
			this.img_brocken.active = true;
			this._updateLevelTween.start()
		} else {
			this.img_brocken.active = false;
			this._updateLevelTween.stop()
		}
	}

	private _updateFishingLevel(): void {
		let fishInfo = FishingModule.Ins.fishingInfo;
		// this._sp_man.node.active = true
		// this._sp_man.setAnimation(0, "ui_jingyantiao_man", false);
		// this._sp_man.setCompleteListener(() => {
		// 	this._sp_man.node.active = false;
		// 	this._sp_man.setCompleteListener(null);
		// })
		// 2024年8月1日 屏蔽钓鱼升级动画
		// this._sp_levelup.node.opacity = 255;
		// this._sp_levelup.source = "fishing/spine/ui_piaozi_yufushengjila/ui_piaozi_yufushengjila"
		// this._sp_levelup.play("ui_piaozi_yufushengjila", false, true);
		// this._sp_levelup.setCompleteListener(() => {
		// 	this._sp_levelup.setCompleteListener(undefined);

		// 	this._sp_levelup.node.opacity = 0;
		// })
		this._lb_fishingLevel.string = i18n`画师等级\nLv.${fishInfo.fishingLevel}`
	}


	private _updateTaskList() {
		let dataList: IFishingMainViewDailyTaskItemData[] = []
		let taskkList = TaskModule.Ins.getFishingDailyTask()
		if (taskkList) {
			let taskList = taskkList.getValues()
			for (let index = 0; index < taskList.length; index++) {
				const taskInfo = taskList[index];
				dataList.push({
					taskName: taskInfo.config.name,
					taskProgress: `${taskInfo.key}/${taskInfo.target}`,
					isGot: taskInfo.isTarget,
					pos: taskInfo.index,
				})
			}
		}
		dataList.sort((a, b) => {
			return a.pos - b.pos;
		});
		this._list_task.dataProvider = dataList
	}



	private _onBtnOpenTaskClick() {
		UIMgr.Ins.open(FishingDailyTaskView, UILayerType.View)
	}

	// 发起钓鱼
	private _onFishingHandler() {
		FishingModule.Ins.hostFishing = false
		if (FishingModule.Ins.waitingFishing) {
			return
		}
		let currentFish = FishingModule.Ins.currentfish;
		if (currentFish?.uuid && this.root) {
			// 当前有鱼
			FishingModule.Ins.openCurrenFishDetailView()
			return
		}
		FishingModule.Ins.startFishing()
	}

	private _waitTimeHandle = undefined;

	private _onFishingResultHandler(target: FishingModule, args: any[]) {

		let status = args[0];
		if (status == FishingStatusType.Start) {

			let fishInfo = FishingModule.Ins.fishingInfo;
			let defaultCode = this._CONFIG_FishingNormalBait;
			if (fishInfo.bait == defaultCode) {
				//默认
				this._baitNum.string = i18n`无限`;
			} else {
				let num = BagModule.Ins.getItemNumByID(fishInfo.bait)
				this._baitNum.string = `x${num || 0}`;
			}

			this._lb_num_power.string = FishingModule.Ins.fishingInfo.power + '/' + this._CONFIG_FishingMaxPower

			if (FishingModule.Ins.waitingFishing) {
                //钓鱼中
                let sound = AudioMgr.Ins.playLoopSound("make_mask");

				// 钓鱼总时长
				if (!this._waitTimeHandle) {
					let waitTime = FishingModule.Ins.waitTimeDt - TimerManager.Ins.getServerTime();
					this._waitTimeHandle = TimeMgr.Ins.callLater(waitTime, () => {
						if (this._waitTimeHandle) {
							TimeMgr.Ins.remove(this._waitTimeHandle);
							this._waitTimeHandle = 0;
						}
						this._sp_dazao.node.active = false;
						//停止钓鱼音效
						AudioMgr.Ins.stopLoopSound(sound);
					})
					this._sp_dazao.node.active = true;
					this._sp_dazao.play("dazao", true);
				}
			}
		} else if (status == FishingStatusType.Result) {
			let s2c = FishingModule.Ins.fishingRes
			if (!s2c) {
				return;
			}
			switch (s2c.result) {
				case EFishingResult_Fishing_Enum.Success:
					// 钓鱼成功
					this._attached_fish.data = s2c.fishingInfo.fish.code
					break;
				case EFishingResult_Fishing_Enum.Break:
					this._fishingToast('描画失败了')
					break;
				case EFishingResult_Fishing_Enum.Escape:
					this._fishingToast('制作失败了')
					break;
			}
		} else {
			if (this._waitTimeHandle) {
				TimeMgr.Ins.remove(this._waitTimeHandle);
				this._waitTimeHandle = 0;
			}
		}
	}

	private _fishingToast(msg: string) {
		if (this.root) {
			PopMgr.Ins.addMidMsg(msg)
		}
	}

	private _onFishEquipUpdateHandler() {
		this._fishingEquip_rod.data = FishingModule.Ins.getFishEquipInfoByType(EFishEquipType_Fishing_Enum.Rod).code
		this._fishingEquip_hook.data = FishingModule.Ins.getFishEquipInfoByType(EFishEquipType_Fishing_Enum.Hook).code
		this._fishingEquip_line.data = FishingModule.Ins.getFishEquipInfoByType(EFishEquipType_Fishing_Enum.Line).code
		this._fishingEquip_float.data = FishingModule.Ins.getFishEquipInfoByType(EFishEquipType_Fishing_Enum.Float).code
	}

	private onActFishCardUpdate(args: any) {
		let code = args[0]
		if (code == EActivityType_Activity_Enum.FishingCard) {
			if (!this._btn_fishcard.node.active) {
				this._btn_fishcard.node.active = true;
			}
		}
	}

	private showToast(ret: boolean) {
		if (ret) {
			this._lbl_toast.node.active = true
			let action = cc.tween().set({ opacity: 255 }).to(1, { opacity: 0 }).to(1, { opacity: 255 })
			cc.tween(this._lbl_toast.node).repeatForever(action).start()
		} else {
			this._lbl_toast.node.active = false
		}
	}

	private _onBtnAllAttrClick() {
		UIMgr.Ins.open(FishingAttrDetailView, UILayerType.View)
	}

	private _onFishingEquipClick(type) {
		UIMgr.Ins.open(FishingEquipUpgradeView, UILayerType.View, { type: type })
	}

	private _onFishingBaitClick() {
		UIMgr.Ins.open(FishingBaitView, UILayerType.View)
	}

	private _onFishingBoxClick() {
		UIMgr.Ins.open(FishingBoxAttrView, UILayerType.View)

	}


	private _onBtnHelp() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.Fishing,
			worldPos: this.btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.PopTip, vo);
	}

	private _onBtnDebugCleanClick() {
		FishingModule.Ins.debugInfoMsg.clear()
		FishingModule.Ins.dispatchEvent(FishingEventType.FishingDebugInfoUpdate)
	}

	private _onBtnHandBookClick() {
		UIMgr.Ins.open(FishingHandBookDetailView, UILayerType.View)
	}

	private _onBtnFishCardClick() {
		ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.FishingCard);
	}


	private _onBtnShopClick() {
		ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeBait });
	}

	private _onBtnGroupClick() {
		UIMgr.Ins.open(FishingGroundView, UILayerType.View)
	}

	private _onBtnDebugClick() {
		this._debug_panel.active = !this._debug_panel.active
	}

	private _onBtnDebugModelClick() {
		GMModule.Ins.send('test', 'FishingDebugModel', {})
	}

	private _onBtnHostSettingClick() {
		let costValue = JSON.parse(ConstLO.get('FishingHostUnlockCost').constValue);
		let leftCount = Number(costValue) - FishingModule.Ins.fishingInfo.fishTimes
		if (leftCount > 0) {
			PopMgr.Ins.addMidMsg(i18n`制作面具${costValue}次后解锁，还差${leftCount}次`)
			return
		}

		if (FishingModule.Ins.hostFishing) {
			FishingModule.Ins.hostFishing = false
			return
		}

		if (FishingModule.Ins.currentfish?.uuid) {
			PopMgr.Ins.addMidMsg(i18n('请先处理当前制作的面具'))
			return
		}
		UIMgr.Ins.open(FishingHostView, UILayerType.View)
	}

	private _onBtnDebugAddClick() {
		GMModule.Ins.send('test', 'addItem', { code: this._gemItemCode, num: 1000 })
	}

	private _onBtnDebugQucikFishlClick() {
		GMModule.Ins.send('test', 'FishingDebugFishing', { num: 10 })
	}


	private _onDebugTujian() {
		UIMgr.Ins.open(FishDebugView, UILayerType.View);
	}


	private _onBtnAddPowerClick() {
		let cur = FishingModule.Ins.fishingInfo.power || 0
		let viewData: CommonBuyTimesData = {
			moduleId: MODULE_Common_Enum.FriendPower,
			curNum: cur,
			hasBuyNum: 0,
			tips: i18n("兑换一点寿司"),
			itemCfg: { type: EEntityType_Common_Enum.EEntityTypeItem, code: 30000120 },
			buyCB: (num: number) => {
				// FishingProxy.Ins.BuyPowerRequest({
				// num: num,
				// }, [])
			},
		};
		UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
	}


	private _playeRodAction(action: RodAction, args?: any, callback?: Function) {

		// console.log("_playeRodAction", action, args);
		switch (action) {
			case RodAction.Idle:
				this.showToast(true)
				break
			default:
				this.showToast(false)
		}
		// switch (action) {
		// 	case RodAction.Idle:
		// 		this._rodSpine.play('daiji', true)
		// 		break;
		// 	case RodAction.Attack:
		// 		this._rodSpine.play('paogan', false)
		// 		break;
		// 	case RodAction.Wait:
		// 		this._rodSpine.play('dengdai', true)
		// 		break;
		// 	case RodAction.BreakLine:
		// 		this._rodSpine.play('duanxian', false)
		// 		break;
		// 	case RodAction.RunAway:
		// 		this._rodSpine.play('taotuo', false)
		// 		break;
		// 	case RodAction.Success:
		// 		this._rodSpine.play('shanggou1', false)
		// 		break;
		// 	case RodAction.SuccessIdel:
		// 		this._rodSpine.play('shanggou2', true)
		// 		break;
		// 	case RodAction.Hit:
		// 		this._rodSpine.play('zhongyu1', false)
		// 		break;
		// 	case RodAction.Pull:
		// 		this._rodSpine.play('zhongyu2', true)
		// 		break;
		// 	default:
		// 		break;
		// }
	}

}