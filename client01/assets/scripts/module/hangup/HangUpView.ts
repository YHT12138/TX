import { CanyonLO } from "../../config/CanyonLO";
import { ConstLO } from "../../config/ConstLO";
import { HangUpCompetitionLO } from "../../config/HangUpCompetitionLO";
import { HangUpLO } from "../../config/HangUpLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { ConfigMgr } from "../../core/manager/ConfigMgr";
import { GameMgr } from "../../core/manager/GameMgr";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SceenRecordMgr } from "../../core/screen_record/SceenRecordMgr";
import { SceenRecordMgrEvents } from "../../core/screen_record/SceenRecordMgrEvents";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameRichText } from "../../extension/game/GameRichText";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { resource } from "../../extension/resources/ResourceManager";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { EaseType } from "../../extension/view/types/EaseType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { CanyonStatusType_Canyon_Enum } from "../../proxy/proto/CanyonProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GuildWarStatus_Guild_Enum } from "../../proxy/proto/GuildProto";
import { GetAchievementRewards_HangUpSystem_C2S } from "../../proxy/proto/HangUpSystemProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { HangUpSystemProxy } from "../../proxy/proxy/HangUpSystemProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleBossDescView } from "../battle/view/BattleBossDescView";
import { BattleShellController } from "../battle/view/BattleShellController";
import { IBattleShellView } from "../battle/view/IBattleShellView";
import { BattleBossDescViewVo } from "../battle/vos/BattleBossDescViewVo";
import { CanyonModule } from "../canyon/CanyonModule";
import { CanyonEventType } from "../canyon/types/CanyonEventType";
import { ChatBroadcastMsgView } from "../chat/ChatBroadcastMsgView";
import { ChatModule } from "../chat/ChatModule";
import { ChatModuleEventType } from "../chat/types/ChatModuleEventType";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { GuideModule } from "../guide/GuideModule";
import { GuildChatView } from "../guild/GuildChatView";
import { GuildChatViewVo } from "../guild/vos/GuildChatViewVo";
import { GuildWarModule } from "../guild_war/GuildWarModule";
import { GuildWarEventType } from "../guild_war/types/GuildWarEventType";
import { EliminationArenaEventType } from "../higtPVP/comp/EliminationArenaEventType";
import { EliminationArenaModule } from "../higtPVP/EliminationArenaModule";
import { HighPVPRedBagView } from "../higtPVP/HighPVPRedBagView";
import { ShenHeMgr } from "../login/ShenHeMgr";
import { BTN_ID, BUTTON_TYPE, MainBtnConfig } from "../main/MainBtnConfig";
import { MainToolsButton } from "../main/MainToolsButton";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { FrameItemComp } from "../player/FrameItemComp";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { PlayerInfoPanel } from "../player/PlayerInfoPanel";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { RechargeModule } from "../recharge/RechargeMoudle";
import { RechargeModuleEventType } from "../recharge/types/RechargeModuleEventType";
import { TournamentModule } from "../Tournament/TournamentModule";
import { TournamentModuleEventType, TournamentStageType } from "../Tournament/TournamentModuleEventType";
import { WalletModule } from "../wallet/WalletModule";
import { HangupRoundTypeIcon } from "./HangUpEnum";
import { HangUpModule } from "./HangUpModule";
import { HangUpModuleEventType } from "./HangUpModuleEventType";
import { HangupOfflineRewardView } from "./HangupOfflineRewardView";
import { HangupPathUtils } from "./HangupPathUtils";
import { HangupRewardPreviewView } from "./HangupRewardPreviewView";
import { HANDUP_BTN_GROUP_CONFIG } from "./HangUpToolsBtnConfig";

@RefClass
export class HangUpView extends BaseView implements IBattleShellView {
	private _buttonGroupNodeMap: { [key: string]: cc.Node } = {};
	// private _buttonIcons: { [key: string]: MainToolsButton } = {};
	private _buttonIcons: Dictionary<BTN_ID, MainToolsButton> = new Dictionary<BTN_ID, MainToolsButton>();

	private _gp_right: cc.Node;
	private _btn_right: GameButton;
	private _sl_right: cc.ScrollView;
	private _gp_rightNotice: GameSprite;
	private _gp_right_first_one: cc.Node;

	private _gp_left: cc.Node;
	private _btn_left: GameButton;
	private _sl_left: cc.ScrollView;
	private _gp_leftNotice: GameSprite;


	// private _btn_left: GameButton;
	private _battle_layer: cc.Node;

	private _putAwayRight = true;
	private _putAwayLeft = true;

	// private icons: cc.Node;

	private lb_wave_name: cc.Label;

	private lb_wave: cc.Label;
	private lb_reward: cc.Label;
	private lb_reward_level: cc.Label;

	private node_cup: GameSprite;
	private node_cup_gray: GameSprite;
	private btn_reward: GameButton;
	private node_cup_red: GameSprite;

	private btn_offline_reward: GameButton;
	private rewardIcon: GameSprite;
	private lb_reward_cd: cc.Label;
	private btn_left_bottom: GameButton;
	private btn_left_bottom_sp: GameSprite;
	private btn_left_bottom_red: GameSprite;
	private _frameItem: FrameItemComp;

	private iconAdd: cc.Node;
	private iconAdd_label: cc.Label;

	private lb_fightcap: cc.Label;
	private img_icon_full: cc.Node;
	private img_icon1: GameSprite;
	private _isbtnListOpen: boolean = false;

	private _act1: cc.Tween<cc.Node> = null;
	private _act2: cc.Tween<cc.Node> = null;
	private _act3: cc.Tween<cc.Node> = null;
	private _act4: cc.Tween<cc.Node> = null;

	private btn_report: GameButton;
	private btn_replay: cc.Toggle;
	private sp_icon1: GameSpine;
	private sp_icon2: GameSpine;//需要添加 sp_icon2 看spine用

	private _playerHeadComponent: PlayerHeadDataComponent;
	private _playerNameLabel: cc.Label;
	private _resourceBarComponent: ResourceBarComponent;
	private _resourceBarComponent2: ResourceBarComponent;

	private _highPVPBtn: GameButton;
	private _highPVPDese1: GameLabel;
	private _highPVPDese2: GameLabel;
	private _highPVPTimeLb: GameLabel;
	private _highPVPTimer: NodeJS.Timer = undefined

	private _btn_record: CommonButtonComponent;
	private _lb_recordTime: GameLabel;
	private _btnRecordTouchTime = 0
	private _timerRecord = 0
	private _recordTimeCount = 0


	private _shellController: BattleShellController;
	//给功能开启定位用的
	private _gp_auto: cc.Node;
	private _gp_leftBottom: cc.Node;
	private _offlineTimer: number = 0;

	// 广播界面
	private ChatBroadcastMsgView: ChatBroadcastMsgView = undefined;
	// 广播预制加载id
	private _loadBroadcastViewId: number = -1;
	// 广播预制
	private _BroadcastViewPrefab: cc.Prefab = null;

	//聊天小窗口
	private ChatMinMsgView: GuildChatView = undefined;

	//峡谷攻防
	private btn_canyon: GameButton;
	private lb_canyon_tip: cc.Label;
	private lb_canyon_tip2: cc.Label;

	//锦标赛
	private _btn_tournament: GameButton;
	private _lb_Tournament_tip: cc.Label;
	private _lb_Tournament_tip2: GameRichText;



	private _pro_battle_2: cc.Node;
	private _lb_level_next: GameLabel;
	private _endBossIcon: GameSprite;
	private _RIGHT3: cc.Node;
	private _right3Btn: GameButton;
	private _right3BtnRed: cc.Node;


	//为真是隐藏状态
	private _isRight3NodeShow = false;
	private _configShowList: BTN_ID[] = [];
	private _origiShowNum: number = 2;
	private _haveShowList: BTN_ID[] = [];

	public constructor() {
		super();
		this.skinName = `hangup/prefabs/view/hangupView`;
		this.alwaysCache = true;
		this.isPlayDefaultCloseSound = false;

	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);

		this._buttonGroupNodeMap["TOP"] = this.ResBase.getNode("TOP");
		this._buttonGroupNodeMap["RIGHT"] = this.ResBase.getNode("RIGHT");
		this._buttonGroupNodeMap["RIGHT2"] = this.ResBase.getNode("RIGHT2");
		this._buttonGroupNodeMap["LEFT"] = this.ResBase.getNode("LEFT");
		this._buttonGroupNodeMap["LEFT"].parent.height = 740
		this._buttonGroupNodeMap["LEFT_FIX"] = this.ResBase.getNode("LEFT_FIX");
		this._buttonGroupNodeMap["LEFT_TOP"] = this.ResBase.getNode("LEFT_TOP");
		this._buttonGroupNodeMap["LEFT_BOTTOM"] = this.ResBase.getNode("LEFT_BOTTOM");
		this._gp_leftBottom = this.ResBase.getNode("LEFT_BOTTOM");
		this._buttonGroupNodeMap["CENTER_BOTTOM"] = this.ResBase.getNode("CENTER_BOTTOM");
		this._buttonGroupNodeMap["RIGHT_BOTTOM"] = this.ResBase.getNode("RIGHT_BOTTOM");
		// this._buttonIcons = {};

		this._gp_right = this.ResBase.getNode("gp_right");
		this._btn_right = this.ResBase.getComponent("btn_right", GameButton);
		this._sl_right = this.ResBase.getComponent("sl_right", cc.ScrollView);
		this._gp_rightNotice = this.ResBase.getComponent("gp_rightNotice", GameSprite);
		this._gp_right_first_one = this.ResBase.getNode("gp_right_first_one");

		this._gp_left = this.ResBase.getNode("gp_left");
		this._sl_left = this.ResBase.getComponent("sl_left", cc.ScrollView);
		this._btn_left = this.ResBase.getComponent("btn_left", GameButton);
		this._gp_leftNotice = this.ResBase.getComponent("gp_leftNotice", GameSprite);

		this._battle_layer = this.ResBase.getNode("battle_layer");
		// this.icons = this.ResBase.getNode("icons");

		this.lb_wave_name = this.ResBase.getComponent("lb_wave_name", cc.Label);

		this.lb_wave = this.ResBase.getComponent("lb_wave", cc.Label);

		this.lb_reward = this.ResBase.getComponent("lb_reward", cc.Label);
		this.lb_reward_level = this.ResBase.getComponent("lb_reward_level", cc.Label);

		this.node_cup = this.ResBase.getComponent("img_cup", GameSprite);
		this.node_cup_gray = this.ResBase.getComponent("img_cup_gray", GameSprite);
		this.node_cup_red = this.ResBase.getComponent("img_cup_red", GameSprite);
		this.btn_reward = this.ResBase.getComponent("node_reward", GameButton);

		this.btn_offline_reward = this.ResBase.getComponent("btn_offline_reward", GameButton);
		this.lb_reward_cd = this.ResBase.getComponent("lb_reward_cd", cc.Label);

		this.btn_left_bottom = this.ResBase.getComponent("btn_left_bottom", GameButton);
		this.btn_left_bottom_sp = this.ResBase.getComponent("btn_left_bottom", GameSprite);
		this.btn_left_bottom_red = this.ResBase.getComponent("btn_left_bottom_red", GameSprite);
		this.img_icon1 = this.ResBase.getComponent("img_icon1", GameSprite);
		this.lb_fightcap = this.ResBase.getComponent("lb_fightcap", cc.Label);

		this.btn_canyon = this.ResBase.getComponent("btn_canyon", GameButton);
		this.lb_canyon_tip = this.ResBase.getComponent("lb_canyon_tip", cc.Label);
		this.lb_canyon_tip2 = this.ResBase.getComponent("lb_canyon_tip2", cc.Label);

		this.img_icon_full = this.ResBase.getNode("img_icon_full");

		this.iconAdd = this.ResBase.getNode("gp_addPanel")
		this.iconAdd_label = this.ResBase.getComponent("lb_addcoin", cc.Label);

		this.sp_icon1 = this.ResBase.getComponent("sp_icon1", GameSpine)

		this._gp_auto = this.ResBase.getNode("gp_auto");

		this._playerHeadComponent = this.ResBase.getComponent("playerHead", PlayerHeadDataComponent) as PlayerHeadDataComponent;

		this._playerNameLabel = this.ResBase.getComponent<cc.Label>("playerName", cc.Label);

		this._resourceBarComponent = this.ResBase.getComponent<ResourceBarComponent>("resourceBar", ResourceBarComponent);
		this._resourceBarComponent2 = this.ResBase.getComponent<ResourceBarComponent>("resourceBar2", ResourceBarComponent);

		this._btn_record = this.ResBase.getComponent("btn_record", CommonButtonComponent);
		//屏蔽录像功能
		this._btn_record.node.active = false//(SDKMgr.Ins.getPerformConfig(PerformType.SceneRecord, 0) == 1)
		this._lb_recordTime = this.ResBase.getComponent("lb_recordTime", GameLabel);
		this._lb_recordTime.string = ``

		//spine 测试-----------------------
		// console.log("----sp_icon2  测试spine----");
		// this.sp_icon2 = this.ResBase.getComponent("sp_icon2", GameSpine);
		// // this.sp_icon2.source = "model/LYXSL_01/LYXSL_01";
		// // this.sp_icon2.source = "guild_war/spine/eff/ui_zhangdoutubiao_1.json";
		// this.sp_icon2.source = "battleSkillRes/spine/common_general_skill/common_general_skill_03";
		// // this.sp_icon2.source = "battleSkillRes/spine/common_yuji_skill/common_yuji_skill_01_4";
		// // console.log("this.sp_icon2.source   ",this.sp_icon2.source);
		// this.sp_icon2.node.active = true;
		// this.sp_icon2.node.scale = 0.3;
		// this.sp_icon2.play("common_general_skill_03",true,true);
		// this.sp_icon2.node.setPosition(0, -100);

		// // this.sp_icon2.source = "battleSkillRes/spine/common_zhongwuyan_skill/common_zhongwuyan_skill_01_1";
		// this.sp_icon2.qualityLevel = 2;
		// this.sp_icon2.play("jineng", true, true);
		// console.log("----sp_icon2 end----");
		//顶部金币和钻石的UI适配

		// let resourceBar = this.ResBase.getComponent("resourceBar", cc.Layout);
		// let resourceBarWidget = this.ResBase.getComponent("resourceBar", cc.Widget);
		// let playerInfo = this.ResBase.getComponent("playerInfo", cc.Widget);


		// let cHeight2 = 20;
		// if (DeviceUtils.Ins.IsXyx && SDKMgr.Ins.getPerformConfig(PerformType.XYXUIFit, 1) == 1) {
		// 	resourceBar.type = cc.Layout.Type.VERTICAL;
		// 	resourceBarWidget.right = 20 + 300;
		// 	resourceBarWidget.top = 24 - cHeight2
		// 	playerInfo.top = - cHeight2
		// } else {
		// 	resourceBarWidget.right = 20
		// 	resourceBarWidget.top = 24
		// 	playerInfo.top = 0
		// }

		//默认不展开
		this._buttonGroupNodeMap["LEFT"].y = -600;
		// this._isbtnListOpen = true;
		// this.onClickBtnList();

		this.btn_report = this.ResBase.getComponent("btn_report", GameButton);
		this.btn_replay = this.ResBase.getComponent("btn_replay", cc.Toggle);

		let debugPanel = this.ResBase.getNode("gp_test")
		if (SDKMgr.Ins.getPerformConfig(PerformType.OpenGM, 0) == 1) {
			debugPanel.active = true;
			this.btn_replay.isChecked = HangUpModule.Ins.debugReplay;
		} else {
			debugPanel.active = false
		}

		this.resetAddCoinPanel();

		// let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
		// this._shellController = new BattleShellController(runtime);

        //获得金币的UI适配

		// let bg_add = this.ResBase.getNode("bg_add");
		// let bg_addWidget = this.ResBase.getComponent("bg_add", cc.Widget);
		// let node_reward_widge = this.ResBase.getComponent("node_reward", cc.Widget);
		// let top_widge = this.ResBase.getComponent("top", cc.Widget);
		// let btn_layer_widge = this.ResBase.getComponent("btn_layer", cc.Widget);

		// let cHeight = 0;

		// if (DeviceUtils.Ins.IsXyx && SDKMgr.Ins.getPerformConfig(PerformType.XYXUIFit, 1) == 1) {
		// 	bg_add.x = 40
		// 	bg_addWidget.top = -15;
		// 	node_reward_widge.top = 30
		// 	top_widge.top = 80 - cHeight;
		// 	btn_layer_widge.top = 0 - cHeight;
		// } else {
		// 	bg_add.x = 85
		// 	bg_addWidget.top = -15 //75
		// 	node_reward_widge.top = 56
		// 	top_widge.top = 80;
		// 	btn_layer_widge.top = 0;
		// }

		if (SDKMgr.Ins.getPerformConfig(PerformType.TouTiao, false)) {
			SDKMgr.Ins.sdk.cmd({
				type: "TTKefu",
				visible: true
			})
		}

		this._highPVPBtn = this.ResBase.getComponent("pvpRedNode", GameButton);
		this._highPVPDese2 = this.ResBase.getComponent("lv_pvpNum", GameLabel);
		this._highPVPDese1 = this.ResBase.getComponent("lb_pvp1", GameLabel);
		this._highPVPTimeLb = this.ResBase.getComponent("lv_pvpTimer", GameLabel);

		this._frameItem = this.ResBase.getComponent("frameItem", FrameItemComp);


		this._btn_tournament = this.ResBase.getComponent("btn_tournament", GameButton);
		this._lb_Tournament_tip = this.ResBase.getComponent("lb_Tournament_tip", cc.Label);
		this._lb_Tournament_tip2 = this.ResBase.getComponent("lb_Tournament_tip2", GameRichText);


		this._pro_battle_2 = this.ResBase.getNode("pro_battle_2");
		this._lb_level_next = this.ResBase.getComponent("lb_level_next", GameLabel);
		this._endBossIcon = this.ResBase.getComponent("endBossIcon", GameSprite);
		this._RIGHT3 = this.ResBase.getNode("RIGHT3");
		this._right3Btn = this.ResBase.getComponent("right3Btn", GameButton);
		this._right3BtnRed = this._right3Btn.node.children[0];
		this._configShowList = [];
		this._RIGHT3.parent.getComponent(cc.Widget).updateAlignment();

		let buttonList: BTN_ID[] = HANDUP_BTN_GROUP_CONFIG['RIGHT_NEW'];
		buttonList.forEach((value) => {
			let iconLabelConfig = JSON.parse(ConstLO.get(`ActivityEntrance${value}`)?.constValue || "")
			if (iconLabelConfig && iconLabelConfig[2] && !this._configShowList.includes(value)) {
				this._configShowList.push(value);
			}
		})
	}

	public initRunData(args?: any): void {
		super.initRunData(args);

		let chatNode = this.ResBase.getNode("gp_chat")
		chatNode.active = false;

		//审核服配置
        if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    if (SDKMgr.Ins.getPerformConfig(PerformType.OpenWorldChat, 0) == 1) {
				this.initChatWidget(true);
			} else {
				this.initChatWidget(false);
			}
		}

		if (!this._shellController) {
			let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
			this._shellController = new BattleShellController(runtime);
		}
	}

	private initChatWidget(show: boolean) {
		let chatNode = this.ResBase.getNode("gp_chat")
		if (!show) {
			chatNode.active = false;
			return
		}
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ChatServer, false).allow) {
			if (!this.ChatMinMsgView) {
				this.ChatMinMsgView = new GuildChatView();
				let vo: GuildChatViewVo = {
					channel: ChatModule.Ins.curChannel,
					isNeedRp: true,
					noticeType: NoticeType.ChatHangupView,
					noticeParams: { scale: 1, x: 220, y: 40, showNum: true },
					isCacheCurChannelType: true,
				}
				this.ChatMinMsgView.init(chatNode)
				this.ChatMinMsgView.initRunData(vo);
				if (show) {
					this.ChatMinMsgView.show();
					chatNode.active = true;
				}
			} else {
				let vo: GuildChatViewVo = {
					channel: ChatModule.Ins.curChannel,
					isNeedRp: true,
					noticeType: NoticeType.ChatHangupView,
					noticeParams: { scale: 1, x: 220, y: 40, showNum: true },
					isCacheCurChannelType: true,
				}
				this.ChatMinMsgView.initRunData(vo);
				if (show) {
					this.ChatMinMsgView.show();
					chatNode.active = true;
				}
			}
		} else {
			if (this.ChatMinMsgView) {
				this.ChatMinMsgView.hide();
				this.ChatMinMsgView = undefined;
			}
			chatNode.active = false;
		}
	}

	public updateView(args: any) {
		super.updateView(args);
		this._isRight3NodeShow = false;
		this.updateButtons();
		this._right3BtnClick();
		this.updatePlayerInfo();
		this.updateAvatar();
		this.updateMoney();
		this.updateMoney2();
		this._onShowBroadcastMsgHandler();

		this.updateCanyonBtn();
		this.updateTournamentBtn();
		this.ChatMinMsgView?.updateView();
		this._updateGuildWarTip();
		this._updatePVPBtn();
		this._updateFrame()
	}

	/**更新头像框 */
	private _updateFrame() {
		let curUseFrame = Number(PlayerModule.Ins.playerInfo.frame);
		this._frameItem.code = curUseFrame;
		if (this._frameItem.spine.node.active) {
			this._frameItem.node.scale = 0.9;
			this.lb_fightcap.node.parent.x = -140;
		}
		else {
			this._frameItem.node.scale = 1;
			this.lb_fightcap.node.parent.x = -140;
		}
	}

	public updateButtons() {
		// 审核服配置 主界面功能
		ShenHeMgr.Ins.init();
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    this.btn_reward.node.active = false;
			this.lb_reward_level.node.active = false;
			this.lb_reward.node.active = false;
			this.iconAdd.active = false;
			this._right3Btn.node.active = false;
		}
		// 聊天检测开放
		if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    if (SDKMgr.Ins.getPerformConfig(PerformType.OpenWorldChat, 0) == 1) {
				this.initChatWidget(true);
			} else {
				this.initChatWidget(false);
			}
		}

		let keys = Object.keys(HANDUP_BTN_GROUP_CONFIG);
		//拿到类型
		for (let i = 0; i < keys.length; i++) {
			let nodeName = keys[i];
			if (nodeName == 'RIGHT_NEW') {
				this._updateNewBtnGroup();
			}
			else {
				this._updateButtonByGroupName(nodeName);
			}
		}
		GuideModule.Ins.tiggerCheck();
	}

		//活动数据全部拉取到后，再次更新按钮
		private _actUpdateNewBtn() {
			this._updateNewBtnGroup();
		}
	
	
		//初始化
		private _updateNewBtnGroup() {
			this._haveShowList = [];
			let buttonList: BTN_ID[] = HANDUP_BTN_GROUP_CONFIG['RIGHT_NEW'];
			let invalidBtnIDs: BTN_ID[] = [];
			let addBtnNum = 0;
			for (let j = 0; j < buttonList.length; j++) {
				let buttonId = buttonList[j];
				let buttonConfig = MainBtnConfig.BTN_CONFIG[buttonId];
				let moduleUnlock = buttonConfig.unlockModule ? UnlockMgr.Ins.checkPass(buttonConfig.unlockModule, false).allow : true; // TODO checkUnlock
				if (buttonConfig.isOpenFunc() && (buttonConfig.isShowWhenModuleLock || moduleUnlock)) {
					let iconButton: MainToolsButton = this._buttonIcons[buttonId];
					if (!iconButton) {
						iconButton = new MainToolsButton();
						this._buttonIcons.add(buttonId, iconButton);
					}
					//修改btnconfig，太多了，手动写巨麻烦；
					let iconLabelConfig = JSON.parse(ConstLO.get(`ActivityEntrance${buttonId}`)?.constValue || "")
					if (iconLabelConfig) {
						if (iconLabelConfig[0]) {
							buttonConfig.icon = ResPathUtils.getShuzhiPath(iconLabelConfig[0]);
						}
						if (iconLabelConfig[1]) {
							buttonConfig.label = i18n(iconLabelConfig[1]);
						}
						if (iconLabelConfig[3] == 0) {
							//强制不显示倒计时
							if (buttonConfig.timerFunc) {
								buttonConfig.timerFunc = undefined;
							}
						}
					}
					buttonConfig.buttonType = BUTTON_TYPE.ICON_WITH_TIME;
					iconButton.data = buttonConfig;
					iconButton.root.stopAllActions();
					iconButton.root.parent = this._RIGHT3;
					if (this._configShowList.includes(buttonId)) {
						iconButton.root.active = true;
						let pos = this._getNewGroupPos(++addBtnNum);
						if (!buttonConfig.timerFunc) pos.y += 15;
						iconButton.root.setPosition(pos.x, pos.y);
					}
					else {
						iconButton.root.active = false;
						this._haveShowList.push(buttonId);
					}
				} else {
					invalidBtnIDs.push(buttonId);
				}
			}
			this._origiShowNum = addBtnNum;
			this._UpdateRight3BtnShow()
			//回收
			for (let index = 0; index < invalidBtnIDs.length; index++) {
				let buttonId = invalidBtnIDs[index];
				let button = this._buttonIcons[buttonId]
				if (button) {
					button.destroy();
					this._buttonIcons.remove(buttonId)
				}
			}
		}
	
		private _right3BtnShow(){
			let buttonList: BTN_ID[] = this._haveShowList;
			let addBtnNum = this._origiShowNum;
			for (let j = 0; j < buttonList.length; j++) {
				let buttonId = buttonList[j];
				let iconButton: MainToolsButton = this._buttonIcons[buttonId];
				if (iconButton && iconButton.root) {
					let endPos = this._getNewGroupPos(++addBtnNum);
					let buttonConfig = MainBtnConfig.BTN_CONFIG[buttonId];
					if (!buttonConfig.timerFunc) endPos.y += 15;
					iconButton.root.setPosition(endPos.x, endPos.y);
					iconButton.root.active = true;
				}
			}
			let endPos = this._getNewGroupPos(++addBtnNum);
			this._right3Btn.node.setPosition(endPos.x, endPos.y + 10);
		}
	
	
		private _right3BtnHide(){
			let buttonList: BTN_ID[] = this._haveShowList;
			for (let j = 0; j < buttonList.length; j++) {
				let buttonId = buttonList[j];
				let iconButton: MainToolsButton = this._buttonIcons[buttonId];
				if (!iconButton || !iconButton.root) continue;
				iconButton.root.active = false;
			}
			let endPos = this._getNewGroupPos(this._origiShowNum + 1);
			this._right3Btn.node.setPosition(endPos.x, endPos.y + 10);
		}
	
		private _UpdateRight3BtnShow() {
			if (this._isRight3NodeShow) {
				//展开
				this._right3BtnShow()
			}
			else {
				//隐藏
				this._right3BtnHide()
			}
			this._updateRight3Red();
		}
	
		private _right3BtnClick() {
			if (this._isRight3NodeShow) {
				UserCacheMgr.Ins.saveBaseTypeData("isRight3NodeHide",0)
				this._isRight3NodeShow = false;
				//隐藏
				this._right3BtnHide()
			}
			else {
				UserCacheMgr.Ins.saveBaseTypeData("isRight3NodeHide",1)
				this._isRight3NodeShow = true;
				//展开
				this._right3BtnShow()
			}
			this._updateRight3Red();
	
		}
	

	private _updateRight3Red() {
		if (this._isRight3NodeShow) {
			this._right3Btn.node.rotation = 0;
			this._right3BtnRed.opacity = 0;
		}
		else {
			this._right3Btn.node.rotation = 180;
			//红点
			for (let i = 0; i < this._haveShowList.length; i++) {
				let buttonId = this._haveShowList[i];
				let iconButton: MainToolsButton = this._buttonIcons[buttonId];
				if (iconButton && iconButton.data && iconButton.data.noticeType) {
					if (NoticeMgr.Ins.isNoticeShow(iconButton.data.noticeType)) {
						this._right3BtnRed.opacity = 255;
						this._right3BtnRed.setPosition(-18, -22);
						this._right3BtnRed.rotation = 180;
						return
					}
				}
			}
			this._right3BtnRed.opacity = 0;
		}
	}

	//从1开始
	private _getNewGroupPos(i: number): { x: number, y: number } {
		let oriX = -470
		let oriY = -60;
		let spanX = 88;
		let spanY = 110;
		let col = 6;
		let myRow = Math.floor((i - 1) / col) + 1;
		let myCol = ((i - 1) % col) + 1;

		myCol = 7 - myCol;

		let x = oriX + (myCol - 1) * spanX;
		let y = oriY - (myRow - 1) * spanY;
		return { x: x, y: y };
	}

	private _updateButtonByGroupName(nodeName: string) {

		let rootNode = this._buttonGroupNodeMap[nodeName];
		//对应位置的数组
		let buttonList: BTN_ID[] = HANDUP_BTN_GROUP_CONFIG[nodeName];
		let invalidBtnIDs: BTN_ID[] = [];
		let addBtnNum = 0;
		for (let j = 0; j < buttonList.length; j++) {
			let buttonId = buttonList[j];
			let buttonConfig = MainBtnConfig.BTN_CONFIG[buttonId];
			let moduleUnlock = buttonConfig.unlockModule ? UnlockMgr.Ins.checkPass(buttonConfig.unlockModule, false).allow : true; // TODO checkUnlock
			if (buttonConfig.isOpenFunc() && (buttonConfig.isShowWhenModuleLock || moduleUnlock)) {
				let iconButton: MainToolsButton = this._buttonIcons[buttonId];
				if (!iconButton) {
					iconButton = new MainToolsButton();
					this._buttonIcons.add(buttonId, iconButton);
				}
				iconButton.data = buttonConfig;
				if (addBtnNum == 0 && nodeName == "RIGHT") {
					iconButton.root.parent = this._gp_right_first_one;
					this._gp_right_first_one.y = -iconButton.rootHeight / 2
				} else {
					iconButton.root.parent = rootNode;
				}
				addBtnNum++;
				iconButton.root.setSiblingIndex(addBtnNum);
			} else {
				invalidBtnIDs.push(buttonId)
			}
		}

		//回收
		for (let index = 0; index < invalidBtnIDs.length; index++) {
			let buttonId = invalidBtnIDs[index];
			let button = this._buttonIcons[buttonId]
			if (button) {
				button.destroy();
				this._buttonIcons.remove(buttonId)
			}
		}

		switch (nodeName) {
			case "RIGHT":
				this.updateGpRight();
				break;
			case "LEFT_TOP":
				this.updateGpLeft();
				break;
			case "LEFT":
				this.btn_left_bottom.node.active = rootNode.children.length > 0;
				this.updateLeftBottomBtn();
				break;
			case "LEFT_BOTTOM": {
				this.ResBase.getNode("LEFT_BOTTOM_BG").active = rootNode.children.length > 0;
				break;
			}
		}
	}

	private updateActivityButtons() {
		this._updateButtonByGroupName("RIGHT");
		this._updateButtonByGroupName("LEFT_TOP");
		this._updateGuildWarTip();
	}

	private _onLevelUp(): void {
		this.updateButtons();
	}

	/**鬼杀红包 */
	private _updatePVPBtn() {

		// 审核服配置 鬼杀红包
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
			this._highPVPBtn.node.active = false;
			this._highPVPDese1.node.active = false;
			this._highPVPDese2.node.active = false
			this._highPVPTimeLb.node.active = false
		   return
		}

		this._stopHighPVPTimer()
		let show = EliminationArenaModule.Ins.isHavePVPRedBag();
		let active = show ? true : false
		this._highPVPBtn.node.active = active;
		this._highPVPDese1.node.active = active;
		this._highPVPDese2.node.active = active
		this._highPVPTimeLb.node.active = active
		if (active) {
			let info = EliminationArenaModule.Ins.pvpRedBagInfo;
			if (info.playerIds && info.playerIds.length) {
				this._highPVPDese2.string = i18n`可领取红包：${info.playerIds.length}个`;
			}
			this._highPVPTimeLb.string = i18n`倒计时:${TimerManager.Ins.getFormatBySecond1(show)}`;
			this._highPVPTimer = setInterval(() => {
				show--
				if (show <= 0) {
					this._stopHighPVPTimer();
					this._highPVPBtn.node.active = false;
					this._highPVPDese1.node.active = false;
					this._highPVPDese2.node.active = false
					this._highPVPTimeLb.node.active = false
					if (UIMgr.Ins.isOpen(HighPVPRedBagView)) {
						UIMgr.Ins.close(HighPVPRedBagView)
					}
				}
				else {
					this._highPVPTimeLb.string = i18n`倒计时:${TimerManager.Ins.getFormatBySecond1(show)}`;
				}
			}, 1000)
		}
	}

	private _stopHighPVPTimer() {
		if (this._highPVPTimer) {
			clearInterval(this._highPVPTimer);
			this._highPVPTimer = undefined
		}
	}

	private _openPVPRedBagView() {
		UIMgr.Ins.open(HighPVPRedBagView, UILayerType.View)
	}

	protected addEvents() {
		this._btn_record.addListener(BtnEventType.OnTouchTap, this._onBtnRecordTap, this)
		// PlayerModule.Ins.addListener(PlayerModuleEventType.LevelUp, this._onLevelUp, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.UpdateBtns, this.updateButtons, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.BattleRecived, this.battleRecived, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.BattleStart, this.battleStart, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.BattleEnd, this.battleEnd, this);

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challagenInfoUpdate, this);

		HangUpModule.Ins.addListener(HangUpModuleEventType.InfoUpdate, this.updateOfflineRewardInfo, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.updateOfflineRewardInfo, this);
		ActivityModule.Ins.addListener(ActivityModuleEventType.INFOS_UPDATE, this.updateActivityButtons, this);
		ActivityModule.Ins.addListener(ActivityModuleEventType.INFO_UPDATE, this.updateActivityButtons, this);
		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updateActivityButtons, this);
		PlayerModule.Ins.addListener(PlayerModuleEventType.PlayerFightUpdate, this.updateFightCap, this);

		HangUpModule.Ins.addListener(HangUpModuleEventType.CollectCoin, this.onCollectCoinEvent, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.updateActBtn, this._actUpdateNewBtn, this);


		CommonModule.Ins.addListener(CommonModuleEventType.BeforeRestart, this.onBeforeRestart, this)

		this._playerHeadComponent.node.on(cc.Node.EventType.TOUCH_END, this.showPlayerInfo, this);
		PlayerModule.Ins.addListener(PlayerModuleEventType.PlayerInfoUpdate, this.updateView, this);

		WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeDiamond, this.updateMoney, this);
		WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeGold, this.updateMoney, this);

		ChatModule.Ins.addListener(ChatModuleEventType.ShowBroadcastMsg, this._onShowBroadcastMsgHandler, this);

		this.btn_canyon.addListener(BtnEventType.OnTouchTap, this.onCanyonClick, this);
		CanyonModule.Ins.addListener(CanyonEventType.StageInfoUpdate, this.updateCanyonBtn, this);

		// NoticeMgr.Ins.addNoticeListener(NoticeType.HangupLeftBottomBtn, this.btn_left_bottom.node, { x: 30, y: 30, scale: 0.8 });
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.HangupLeftBottomBtn, this.btn_left_bottom_red);
		this.btn_reward.addListener(BtnEventType.OnTouchTap, this.getSectionReward, this);

		this.btn_offline_reward.addListener(BtnEventType.OnTouchTap, this.openOfflineReward, this);

		this.btn_left_bottom.addListener(BtnEventType.OnTouchTap, this.onClickBtnList, this);

		this._btn_right.addListener(BtnEventType.OnTouchTap, this._onBtnRightTap, this);
		this._btn_left.addListener(BtnEventType.OnTouchTap, this._onBtnLeftTap, this);

		RechargeModule.Ins.addListener(RechargeModuleEventType.RechargeActivityChanged, this.updateMoney2, this);

		this._curCustomWaveID = 0;
		this.btn_report.addListener(BtnEventType.OnTouchTap, this._onPrintBattleReport, this);
		// this._btn_left.addListener(BtnEventType.OnTouchTap, this._onBtnLeftTap, this);
		this.challagenInfoUpdate();
		this.updateOfflineRewardInfo();
		this.updateFightCap();

		// NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.Entrance_Arrow, this._gp_rightNotice);
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.Entrance_Arrow_Left, this._gp_leftNotice);

		this.btn_replay.node.on("toggle", this._onReplayChanged, this);
		this.updateGpRight(true)
		this.updateGpLeft(true)

		if (SDKMgr.Ins.getPerformConfig(PerformType.OpenWorldChat, 0) == 1) {
			this.ChatMinMsgView?.show();
		}

		this._shellController.link(this, this._battle_layer);

		GuildWarModule.Ins.addListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.HANGUP_PLAYER, this._playerHeadComponent.node, { x: 30, y: 30, scale: 0.6 })

		this._sl_right.node.on('scrolling', this._updateRedpoint, this)

		SceenRecordMgr.Ins.addListener(SceenRecordMgrEvents.WaitStart, this.onRecordStateChange, this)
		SceenRecordMgr.Ins.addListener(SceenRecordMgrEvents.Start, this.onRecordStateChange, this)
		SceenRecordMgr.Ins.addListener(SceenRecordMgrEvents.WaitEnd, this.onRecordStateChange, this)
		SceenRecordMgr.Ins.addListener(SceenRecordMgrEvents.End, this.onRecordStateChange, this)
		SceenRecordMgr.Ins.addListener(SceenRecordMgrEvents.Error, this.onRecordStateChange, this)

		EliminationArenaModule.Ins.addListener(EliminationArenaEventType.redBagInfoUpdate, this._updatePVPBtn, this)
		this._highPVPBtn.addListener(BtnEventType.OnTouchEnd, this._openPVPRedBagView, this);

		PlayerModule.Ins.addListener(PlayerModuleEventType.frameChange, this._updateFrame, this);

		TournamentModule.Ins.addListener(TournamentModuleEventType.StageInfoUpdate, this.updateTournamentBtn, this);
		this._btn_tournament.addListener(BtnEventType.OnTouchTap, this.onTournamentClick, this);
		this._lb_Tournament_tip2.node.on(cc.Node.EventType.TOUCH_END, this.onTournamentClick, this);
		this._right3Btn.addListener(BtnEventType.OnTouchTap, this._right3BtnClick, this);


	}

	protected removeEvents() {
		this._btn_record.removeListener(BtnEventType.OnTouchTap, this._onBtnRecordTap, this)
		// PlayerModule.Ins.removeListener(PlayerModuleEventType.LevelUp, this._onLevelUp, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.UpdateBtns, this.updateButtons, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.BattleStart, this.battleStart, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.BattleEnd, this.battleEnd, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challagenInfoUpdate, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.InfoUpdate, this.updateOfflineRewardInfo, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.updateOfflineRewardInfo, this);
		PlayerModule.Ins.removeListener(PlayerModuleEventType.PlayerFightUpdate, this.updateFightCap, this);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.HangupLeftBottomBtn);

		HangUpModule.Ins.removeListener(HangUpModuleEventType.CollectCoin, this.onCollectCoinEvent, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.updateActBtn, this._actUpdateNewBtn, this);


		this.btn_reward.removeListener(BtnEventType.OnTouchTap, this.getSectionReward, this);
		this.btn_offline_reward.removeListener(BtnEventType.OnTouchTap, this.openOfflineReward, this);
		this.btn_left_bottom.removeListener(BtnEventType.OnTouchTap, this.onClickBtnList, this);

		ActivityModule.Ins.removeListener(ActivityModuleEventType.INFOS_UPDATE, this.updateActivityButtons, this);
		ActivityModule.Ins.removeListener(ActivityModuleEventType.INFO_UPDATE, this.updateActivityButtons, this);
		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updateActivityButtons, this);
		CommonModule.Ins.removeListener(CommonModuleEventType.BeforeRestart, this.onBeforeRestart, this)

		this._playerHeadComponent.node.off(cc.Node.EventType.TOUCH_END, this.showPlayerInfo, this);
		PlayerModule.Ins.removeListener(PlayerModuleEventType.PlayerInfoUpdate, this.updateView, this);
		WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeDiamond, this.updateMoney, this);
		WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeGold, this.updateMoney, this);

		ChatModule.Ins.removeListener(ChatModuleEventType.ShowBroadcastMsg, this._onShowBroadcastMsgHandler, this);


		this.btn_canyon.removeListener(BtnEventType.OnTouchTap, this.onCanyonClick, this);
		CanyonModule.Ins.removeListener(CanyonEventType.StageInfoUpdate, this.updateCanyonBtn, this);

		this.btn_report.removeListener(BtnEventType.OnTouchTap, this._onPrintBattleReport, this);
		this._btn_right.removeListener(BtnEventType.OnTouchTap, this._onBtnRightTap, this);
		this._btn_left.removeListener(BtnEventType.OnTouchTap, this._onBtnLeftTap, this);
		this.clearOfflineTimer();
		RechargeModule.Ins.removeListener(RechargeModuleEventType.RechargeActivityChanged, this.updateMoney2, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.Entrance_Arrow)
		this.btn_replay.node.off("toggle", this._onReplayChanged, this);

		this.ChatMinMsgView?.hide();

		if (this._act1) {
			this._act1.stop()
			this._act1 = undefined
		}
		// this.resetAddCoinPanel();

		// for (let i = 0; i < 4; i++) {
		// 	let icon = this.icons.children[i];
		// 	icon.stopAllActions()
		// }
		this._shellController.unlink(this, this._battle_layer);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.COMMUNITY_WELFARE_ENTRANCE)

		GuildWarModule.Ins.removeListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.HANGUP_PLAYER)

		this._sl_right.node.off('scrolling', this._updateRedpoint, this)

		SceenRecordMgr.Ins.removeListener(SceenRecordMgrEvents.WaitStart, this.onRecordStateChange, this)
		SceenRecordMgr.Ins.removeListener(SceenRecordMgrEvents.Start, this.onRecordStateChange, this)
		SceenRecordMgr.Ins.removeListener(SceenRecordMgrEvents.WaitEnd, this.onRecordStateChange, this)
		SceenRecordMgr.Ins.removeListener(SceenRecordMgrEvents.End, this.onRecordStateChange, this)
		SceenRecordMgr.Ins.removeListener(SceenRecordMgrEvents.Error, this.onRecordStateChange, this)

		EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.redBagInfoUpdate, this._updatePVPBtn, this)
		this._highPVPBtn.removeListener(BtnEventType.OnTouchEnd, this._openPVPRedBagView, this)
		this._stopHighPVPTimer()
		PlayerModule.Ins.removeListener(PlayerModuleEventType.frameChange, this._updateFrame, this);

		TournamentModule.Ins.removeListener(TournamentModuleEventType.StageInfoUpdate, this.updateTournamentBtn, this);
		this._btn_tournament.removeListener(BtnEventType.OnTouchTap, this.onTournamentClick, this);
		this._lb_Tournament_tip2.node.off(cc.Node.EventType.TOUCH_END, this.onTournamentClick, this);
		this._right3Btn.removeListener(BtnEventType.OnTouchTap, this._right3BtnClick, this);

	}

	private onTournamentClick() {
		JumpMgr.Ins.jumpTo(MODULE_Common_Enum.HangUpCompetition);
	}

	private showPlayerInfo() {
		JumpMgr.Ins.jumpTo(PlayerInfoPanel);
	}

	public updatePlayerInfo() {
		this.updateAvatar();

		this._playerNameLabel.string = `${PlayerModule.Ins.playerInfo.name}`;
	}

	public updateAvatar() {
		this._playerHeadComponent.data = {
			baseInfo: PlayerModule.Ins.playerInfo,
			heroList: undefined,
		};
	}

	public updateMoney() {
		// this._resourceBarComponent.setData({
		// 	data: [
		// 		[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],
		// 		[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeGold, true],
		// 	],
		// });
	}

	public updateMoney2() {
		//审核服配置 铜币，勾玉按钮
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    this._resourceBarComponent2.setData({
				data: [
					[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, false],
				],
				gap : 50
			});
		}else {
			this._resourceBarComponent2.setData({
				data: [
					[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeGold, true],
					[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],
				],
				gap : 50
			});
		}
		// 2024年7月15日 屏蔽金券 调整UI
		// if (RechargeModule.Ins.canShowVouchersNumBar()) {
		// 	this._resourceBarComponent2.setData({
		// 		data: [
		// 			[EEntityType_Common_Enum.EEntityTypeItem, RechargeModule.Ins.vouchersCode, true]
		// 		]
		// 	});
		// } else {
		// 	this._resourceBarComponent2.setData({
		// 		data: []
		// 	});
		// }
	}

	private _fightCap: number = -1;
	private updateFightCap() {
		let fightcap = PlayerModule.Ins.playerInfo.fightCap;
		if (this._fightCap != fightcap) {

			if (this._fightCap > 0 && fightcap > this._fightCap) {
				//
			}
			this._fightCap = fightcap;
			this.lb_fightcap.string = i18n`${NumberFormatUtils.formatNumStyle1(this._fightCap)}`;
		}
	}

	private _updateSectionIcon(icon: GameSprite, sectionId: number, round: number, index: number) {

		let store = HangUpLO.store;
		let source = ""
		if (index < 0) {
			//上一波的
			source = HangupPathUtils.getUIPath("common_icon_youling");
		} else {

			let cfg = HangUpLO.get(sectionId);
			let t = round + index;
			if (t > cfg.round.length) {
				//下一关
				if (store.contains(sectionId + 1)) {
					let tRound = t % cfg.round.length;
					let roundType = HangUpModule.Ins.getRoundType(sectionId + 1, tRound);
					source = HangupPathUtils.getUIPath(HangupRoundTypeIcon[roundType])
				} else {
					source = ""
				}
			} else {
				let roundType = HangUpModule.Ins.getRoundType(sectionId, t);
				source = HangupPathUtils.getUIPath(HangupRoundTypeIcon[roundType])
			}
		}
		icon.source = source;
		// icon.node.getComponent(GrayEffect).enabled = index > 0;
	}

	private _curCustomWaveID = 0;
	private _childrenIndex = 0;

	private config = {
		[-1]: { x: -250, y: 10, scale: 0.3, opacity: 0 },
		[0]: { x: -143, y: 10, scale: 0.7, opacity: 255 },
		[1]: { x: 0, y: 16, scale: 1, opacity: 255 },
		[2]: { x: 143, y: 10, scale: 0.7, opacity: 255 },
		[3]: { x: 250, y: 10, scale: 0.3, opacity: 0 },
	}

	// private updateWaveIcon(sectionId: number, round: number) {
	// 	let newCID = sectionId * 10 + round;
	// 	if (this._curCustomWaveID == newCID) {
	// 		return
	// 	}

	// 	if (this._curCustomWaveID <= 0) {
	// 		this._childrenIndex = 0;
	// 		//直接设置
	// 		// for (let i = 0; i < 4; i++) {
	// 		// 	let icon = this.icons.children[(this._childrenIndex + i) % 4];
	// 		// 	icon.stopAllActions();
	// 		// 	this._updateSectionIcon(icon.getComponent(GameSprite), sectionId, round, i - 1);
	// 		// }
	// 	} else {
	// 		// for (let i = 0; i < 4; i++) {
	// 		// 	let icon1 = this.icons.children[(this._childrenIndex + i) % 4];
	// 		// 	this._updateSectionIcon(icon1.getComponent(GameSprite), sectionId, round, i - 2);
	// 		// 	icon1.stopAllActions();
	// 		// 	let cpc = this.config[i];
	// 		// 	let tc = this.config[i - 1];
	// 		// 	icon1.position = cc.v3(cpc.x, cpc.y);
	// 		// 	icon1.scale = cpc.scale;
	// 		// 	icon1.opacity = cpc.opacity;
	// 		// 	if (i == 3) {
	// 		// 		cc.tween(icon1).to(0.3, tc, { easing: EaseUtils.GetEaseFun(EaseType.OutSine) }).call(() => {
	// 		// 			let iconN = this.icons.children[(this._childrenIndex + 3) % 4];
	// 		// 			let tcc = this.config[3];
	// 		// 			iconN.position = cc.v3(tcc.x, tcc.y);
	// 		// 			iconN.scale = tcc.scale;
	// 		// 			iconN.opacity = tcc.opacity;
	// 		// 			this._updateSectionIcon(iconN.getComponent(GameSprite), sectionId, round, 2);
	// 		// 		}).start();
	// 		// 	} else {
	// 		// 		cc.tween(icon1).to(0.3, tc, { easing: EaseUtils.GetEaseFun(EaseType.OutSine) }).start();
	// 		// 	}
	// 		// }
	// 		this._childrenIndex++;
	// 	}

	// 	this._curCustomWaveID = newCID;
	// }

	private _update_pro_battle_2(cur: number, max: number) {
		max = max - 1
		if (max > 6) max = 6;
		let x = -45;
		let w = 108;
		let span = w / max
		for (let i = 0; i < 6; i++) {
			if (i + 1 > max) {
				this._pro_battle_2.children[i].active = false;
			}
			else {
				this._pro_battle_2.children[i].active = true;
				if (i + 1 < cur) {
					this._pro_battle_2.children[i].getComponent(GameSprite).source = 'hangup/ui/common_img_dian4';
				}
				else if (i + 1 == cur) {
					this._pro_battle_2.children[i].getComponent(GameSprite).source = 'hangup/ui/common_img_dian3';
				}
				else {
					this._pro_battle_2.children[i].getComponent(GameSprite).source = 'hangup/ui/common_img_dian';
				}
				let newX = x + span * i;
				this._pro_battle_2.children[i].x = newX
			}
		}
	}

	private challagenInfoUpdate() {

		let info = HangUpModule.Ins.challengeInfo;
		if (!info) return;


		this.lb_wave_name.string = i18n`第 ${info.sectionId} 关`;

		// let maxLevel = HangUpLO.store.getValueByIndex(HangUpLO.store.length - 1).id;
		// this._lb_level_next.string = `${(info.sectionId + 1) > maxLevel ? maxLevel : (info.sectionId + 1)}`;
		this._updateSectionIcon(this._endBossIcon, info.sectionId, 7, 0);

		let hcfg = HangUpLO.get(info.sectionId);

		// this.updateWaveIcon(info.sectionId, info.round);

		this.lb_wave.string = `${info.round}/${hcfg.round.length}`;
		this._update_pro_battle_2(info.round, hcfg.round.length)


		//解锁关卡
		let nextRewardSectionID = HangUpModule.Ins.getNextRewardSectionID();
		if (nextRewardSectionID > 0) {
			this.lb_reward_level.string = `${nextRewardSectionID}`
			if (nextRewardSectionID <= info.record) {
				//可领取
				this.lb_reward.string = i18n`可领取`
				this.node_cup.node.active = true;
				this.node_cup_gray.node.active = false;
				this.node_cup_red.node.active = true;
				// NoticeMgr.Ins.addNoticeImg(this.node_cup.node, cc.v3(30, 25, 0), 0.8);
			} else {
				this.lb_reward.string = i18n`未解锁`
				this.node_cup.node.active = false;
				this.node_cup_gray.node.active = true;
				this.node_cup_red.node.active = false;
				// NoticeMgr.Ins.removeNoticeImg(this.node_cup.node);
			}
		} else {
			this.lb_reward_level.string = ""
			this.lb_reward.string = ``
			this.node_cup.node.active = false;
			this.node_cup_gray.node.active = false;
			this.node_cup_red.node.active = false;
			// NoticeMgr.Ins.removeNoticeImg(this.node_cup.node);
		}

		// if (!this.ChatMinMsgView) {
		// 	this.initChatWidget(false);
		// }

	}

	private getSectionReward() {
		// //解锁关卡
		let info = HangUpModule.Ins.challengeInfo;
		let nextRewardSectionID = HangUpModule.Ins.getNextRewardSectionID();
		if (nextRewardSectionID > 0) {
			if (nextRewardSectionID <= info.record) {
				let s2c = new GetAchievementRewards_HangUpSystem_C2S();
				s2c.id = nextRewardSectionID;
				HangUpSystemProxy.Ins.GetAchievementRewardsRequest(s2c, []);
			} else {
				MsgUtils.Ins.addMidMsg(i18n`${nextRewardSectionID}关可领取`);
				UIMgr.Ins.open(HangupRewardPreviewView, UILayerType.View, { sectionID: nextRewardSectionID });
			}
		}
		// UIMgr.Ins.open(HangupBattleOfflineRewardView, UILayerType.View);
	}

	private updateOfflineRewardInfo() {

		let data = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpSystemEarn, false);
		if (data.allow) {
			this.btn_offline_reward.node.active = true;
			this.lb_reward_cd.node.active = true;
			this.updateOfflineRewardCD();
		} else {
			//尚未开启
			this.btn_offline_reward.node.active = false;
			this.lb_reward_cd.node.active = false;
		}

		//审核服配置 挂机奖励
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    this.btn_offline_reward.node.active = false;
			this.lb_reward_cd.node.active = false;
		}
	}

	private _iconFlag: number = 0;
	private updateOfflineRewardCD() {
		// 2024年8月6日 屏蔽无限列车特效
		let hangupInfo = HangUpModule.Ins.hangupInfo;
		if (hangupInfo) {
			let curTime = GameMgr.Ins.serverTime();
			let startTime = (hangupInfo.hangUpLGDt || 0);
			let endTime = (hangupInfo.hangUpLGDt || 0) + hangupInfo.hangUpLimit;
			if (endTime < curTime) {
				this.img_icon_full.active = true;
				if (this._iconFlag != 5) {
					this.sp_icon1.source = HangupPathUtils.getSpinePath("ui_goupen_gao")
					this.sp_icon1.play("ui_goupen_gao", true, true);
					this._iconFlag = 5;
				}

				//可领取
				this.lb_reward_cd.string = TimerManager.Ins.getFormatBySecond1(hangupInfo.hangUpLimit);
				this.clearOfflineTimer();
			} else {
				this.img_icon_full.active = false;
				
				let cd = curTime - startTime;
				//倒计时
				this.lb_reward_cd.string = TimerManager.Ins.getFormatBySecond1(cd);
				if (this._offlineTimer <= 0) {
					// this._offlineTimer = setInterval(this.updateOfflineRewardCD.bind(this), 1000);
					this._offlineTimer = TimeMgr.Ins.callInterval(1, this.updateOfflineRewardCD.bind(this));
				}

				let cdMin = ConfigMgr.getConstValue("HangUpSystemCD")
				if (cd <= 60) {//小于60秒 为空状态
					this.img_icon1.source = "hangup/ui/common_img_kong.png";
				}else {
					this.img_icon1.source = "hangup/ui/common_icon_goupen0.png";
				}
				let flag = 0;
				let path = ""
				if (cd >= 1800) {
					path = "ui_goupen_gao";
					flag = 4;
				} else if (cd >= 600) {
					path = "ui_goupen_zhong";
					flag = 3;
				} else if (cd >= Number(cdMin)) {
					path = "ui_goupen_di";
					flag = 2;
				} else {
					path = ""
					flag = 1;
				}

				if (flag != this._iconFlag) {
					if (path != "") {
						this.sp_icon1.source = HangupPathUtils.getSpinePath(path)
						this.sp_icon1.play(path, true, true);
					} else {
						this.sp_icon1.source = ""
					}
					this._iconFlag = flag;
				}
			}
		} else {
			this.img_icon_full.active = false;
			this.sp_icon1.source = ""
			this._iconFlag = 0;
			this.clearOfflineTimer();
		}
	}

	private clearOfflineTimer() {
		if (this._offlineTimer > 0) {
			TimeMgr.Ins.remove(this._offlineTimer);
			this._offlineTimer = 0;
		}
	}

	private openOfflineReward() {
		// let curTime = TimerManager.Ins.getServerTime();
		// let info = HangUpModule.Ins.hangupInfo;
		// let cd = ConfigMgr.getConstValue("HangUpSystemCD")
		// if (curTime - info.hangUpLGDt <= cd) {
		// 	MsgUtils.Ins.addMidMsg(i18n("暂时无法领取挂机奖励"))
		// } else {
		UIMgr.Ins.open(HangupOfflineRewardView, UILayerType.View);
		// }
	}

	private onClickBtnList() {
		this._isbtnListOpen = !this._isbtnListOpen;
		let node = this._buttonGroupNodeMap["LEFT"]
		node.stopAllActions();
		let y = 0;
		if (!this._isbtnListOpen) {
			y = - node.height - 50;
		}
		console.log("this._isbtnListOpen ", this._isbtnListOpen );
		this.btn_left_bottom_sp.source = this._isbtnListOpen ? "hangup/ui/common_img_shizi_xia.png" : "hangup/ui/common_img_shizi.png";
		cc.tween(node).to(0.3, { y: y }, { easing: EaseUtils.GetEaseFun(EaseType.InOutBack) }).start();
	}


	private _oldLeftBtnNum = -1;
	private updateLeftBottomBtn() {
		let node = this._buttonGroupNodeMap["LEFT"]
		if (this._oldLeftBtnNum != node.children.length) {
			node.stopAllActions();
			let pos = node.position.clone();
			if (!this._isbtnListOpen) {
				pos.y = - (node.children.length * 128)
			} else {
				pos.y = 0;
			}
			node.position = pos
			this._oldLeftBtnNum = node.children.length
		}
	}

	//峡谷攻防战
	private updateCanyonBtn() {
		let info = CanyonModule.Ins.stageInfo;
		let show = false;
		if (info) {
			let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
			let stageLen = CanyonLO.store.length;

			if (info.isNewRound == false && info.status == CanyonStatusType_Canyon_Enum.Challenging && curDate.getDay() != 0 && CanyonModule.Ins.stageInfo.stageId <= stageLen) {
				show = true;
				this.lb_canyon_tip2.string = i18n`正在挑战第${info.stageId}波`
			}
		}
		this.btn_canyon.node.active = show;
		this.lb_canyon_tip.node.active = show;
		this.lb_canyon_tip2.node.active = show;
		// 2024年8月6日 屏蔽特效
		this.btn_canyon.node.getChildByName("sp_icon1").active = false;
	}




	//锦标赛
	private updateTournamentBtn() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpCompetition, false).allow) {
			let show = false;
			let cur_stage = TournamentModule.Ins.GetTournamentStage();
			let signUp = TournamentModule.Ins.SignUpStage;
			if (cur_stage == TournamentStageType.matchStage && signUp) {
				let isFail = UserCacheMgr.Ins.getData(TournamentModule.tournamentSaveDataKey);
				//@ts-ignore
				if (isFail && isFail.isMatchingFail) {
					//比赛阶段匹配失败了，无法参加比赛
				} else {
					show = true;
					//当前关卡
					let curPass = 1;
					let stageLen = HangUpCompetitionLO.store.length;
					if (TournamentModule.Ins?.challengeInfo?.sectionId) {
						curPass = TournamentModule.Ins.challengeInfo.sectionId > stageLen ? stageLen : TournamentModule.Ins.challengeInfo.sectionId;
					}
					this._lb_Tournament_tip2.string = i18n`<outline color=#000000 width=3>第<color=#81ff70>${curPass}</color>关</outlione>`;
				}

			}
			this._btn_tournament.node.active = show;
			this._lb_Tournament_tip.node.active = show;
			this._lb_Tournament_tip2.node.active = show;
		}
		else {
			this._btn_tournament.node.active = false;
			this._lb_Tournament_tip.node.active = false;
			this._lb_Tournament_tip2.node.active = false;
		}

	}



	private _guildWarTipNode: cc.Node = undefined;
	private _guildWarTipTimer: number = 0
	// 公会战报名提示
	private _updateGuildWarTip() {
		let guildBtn = this._buttonIcons.getValue(BTN_ID.Guild);
		if (!guildBtn || !guildBtn.root) {
			return;
		}

		if (this._guildWarTipTimer > 0) {
			TimeMgr.Ins.remove(this._guildWarTipTimer);
			this._guildWarTipTimer = 0;
		}

		if (this._guildWarTipNode) {
			this._guildWarTipNode.active = false;
		}

		//屏蔽公会战提示
		let isShow = false;
		// if (GuildWarModule.Ins.isGameStart()) {
		// 	let curPhaseInfo = GuildWarModule.Ins.getCurPhaseInfo();
		// 	if (!GuildWarModule.Ins.self?.selfEnrolled && curPhaseInfo?.status == GuildWarStatus_Guild_Enum.Adjust && GuildWarModule.Ins.isAchieve()) {
		// 		isShow = true;
		// 	}
		// }

		if (isShow) {
			this._guildWarTipTimer = TimeMgr.Ins.callLater(1, () => {
				if (!this._guildWarTipNode) {
					this._guildWarTipNode = new cc.Node();
					this._guildWarTipNode.addComponent(GameSprite).source = ResPathUtils.getCommonTexturePath("btn/common_img_qipao");

					let tipNode = new cc.Node;
					tipNode.color = ColorUtils.hexToCCColor(0xfff777);
					tipNode.y = -11;

					let tipLb = tipNode.addComponent(cc.Label);
					tipLb.string = i18n("可报名");
					tipLb.fontSize = 17;
					UIUtils.setCommonFont("stfont_0", tipLb);

					let tipOutline = tipNode.addComponent(cc.LabelOutline);
					tipOutline.color = ColorUtils.hexToCCColor(0x030200);
					tipOutline.width = 2;

					this._guildWarTipNode.addChild(tipNode);
					this.root.addChild(this._guildWarTipNode);
				}

				this._guildWarTipNode.active = true;

				this._guildWarTipNode.setPosition(this.root.convertToNodeSpaceAR(guildBtn.root.convertToWorldSpaceAR(cc.Vec3.ZERO)));
				this._guildWarTipNode.x += 50;
				this._guildWarTipNode.y += 50;
			})
		}
	}

	private _onSelfGuildInfoUpdateHandler() {
		this._updateGuildWarTip();
	}

	private onCanyonClick() {
		JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Canyon)
	}


	private onCollectCoinEvent(target, params: any[]) {
		let isShow = params[0];
		if (isShow == 1) {
			let showNum = params[1] || 0;
			this.openAddPanel(showNum);
		} else {
			this.closeAddPanel();
		}
	}

	private rewardNum = 0;
	private resetAddCoinPanel() {
		this.rewardNum = 0;
		this.iconAdd.position = cc.v3(-80, 0);
		this.iconAdd.stopAllActions();
		this.iconAdd.scale = 0;
		this.iconAdd_label.node.active = false;
		// this.iconAdd.active = false;
	}

	private closeAddPanel() {
		cc.tween(this.iconAdd)
			.to(0.5, { x: -80, scale: 0 }, { easing: EaseUtils.GetEaseFun(EaseType.InCirc) })
			.call(() => { this.iconAdd_label.node.active = false })
			.start();
		this.rewardNum = 0;
	}

	private checkClose() {
		let round = HangUpModule.Ins.challengeInfo.round || 0;
		if (round == 1) {
			this.closeAddPanel()
		}
	}

	private openAddPanel(iconWillAdd) {
		let newNum = this.rewardNum + iconWillAdd;
		this.iconAdd_label.string = `+${newNum}`
		if (this.rewardNum <= 0) {
			//展开
			this.iconAdd_label.node.active = true;
			//审核服配置 铜币获取提示
			if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
				this.iconAdd_label.node.active = false;
			}
			this.iconAdd.position = cc.v3(-80, 0);
			this.iconAdd.scale = 0;
			cc.tween(this.iconAdd)
				.to(0.2, { x: 0, scale: 1 }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) })
				.call(() => {
					this.checkClose()
				})
				.start();
		} else {
			//抖动
			cc.tween(this.iconAdd)
				.to(0.1, { scaleX: 1.2, scaleY: 0.8 }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) })
				.to(0.1, { scaleX: 1, scaleY: 1 }, { easing: EaseUtils.GetEaseFun(EaseType.OutCirc) })
				.call(() => {
					this.checkClose()
				})
				.start();
		}
		this.rewardNum = newNum;
	}



	private battleRecived() {

	}

	private battleStart() {
		this._shellController.start()
	}

	private battleEnd() {
		//
		// this._shellController.resetView()
	}

	public hide() {

		super.hide();
	}


	private _updateBattleForce(value: boolean) {
		let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
		if (runtime) {
			runtime.focus(value);
		}
	}

	protected onFocusUpdate(): void {
		// console.log("焦点变化", this.isFocus);
		// this.visible = this.isFocus;
		// this._updateBattleForce(this.isFocus);
		// HangUpModule.Ins.viewOnForce = this.visible;
	}

	protected onVisibleChange(): void {
		super.onVisibleChange();
		this._updateBattleForce(this.visible);
		HangUpModule.Ins.viewOnForce = this.visible;

		if (SDKMgr.Ins.getPerformConfig(PerformType.TouTiao, false)) {
			SDKMgr.Ins.sdk.cmd({
				type: "TTKefu",
				visible: this.visible
			})
		}
	}

	public close(isDestroy: boolean = false) {
		// UIMgr.Ins.close(ClassUtils.getClass(this.name), isDestroy === true);
	}


	private onBeforeRestart() {
		while (this._buttonIcons.length > 0) {
			let btn = this._buttonIcons.removeAt(0);
			btn.destroy();
		}
		// for (const key in this._buttonIcons) {
		// 	let btn = this._buttonIcons[key];
		// 	PoolMgr.Ins.recover(this._buttonIcons[key]);
		// }
		// this._buttonIcons = {};

		for (let i = 1; i < 5; i++) {
			if (this[`_act${i}`] != null) {
				this[`_act${i}`].stop();
				this[`_act${i}`] = null;
			}
		}
	}

	protected onClose() {
		// super.onClose() 不要开出来，故意不调用super的onClose
		//这个界面常驻
		this.visible = false;
		this._updateBattleForce(false);
		AudioMgr.Ins.playSound(AudioConfig.UI_Switch);
		if (this.ChatBroadcastMsgView) {
			this.ChatBroadcastMsgView.hide();
		}

		if (this._guildWarTipTimer > 0) {
			TimeMgr.Ins.remove(this._guildWarTipTimer);
			this._guildWarTipTimer = 0;
		}
	}

	public getEntryIcon(type: BTN_ID): cc.Node {
		let btn = this._buttonIcons[type];
		if (btn != null) {
			return btn.root;
		}

		return null;
	}

	private _onPrintBattleReport() {
		let uuid = HangUpModule.Ins.battleData.uuid;
		BattleMgr.Ins.debugPrint(uuid);
	}

	private _onReplayChanged() {
		HangUpModule.Ins.debugReplay = this.btn_replay.isChecked;
	}

	private _onBtnRightTap() {
		this._putAwayRight = !this._putAwayRight
		this.updateGpRight()
	}
	private _onBtnLeftTap() {
		this._putAwayLeft = !this._putAwayLeft
		this.updateGpLeft()
	}

	//实现即可，不用自己调用
	public onStartLoadResources(): void {
	}

	public onFinishLoadResources(): void {

	};

	public onBattleFrameShow() {

	};

	public onBattleFrameHide() {

	};

	private updateGpRight(immediate = false) {
		if (this._gp_right_first_one.children.length <= 0) {
			this._gp_right.active = false;
			return;
		}
		let rightGp = this._buttonGroupNodeMap["RIGHT"]
		let childCount = rightGp.children.length;

		this._gp_right.active = true;
		let slWidget = this._sl_right.node.getComponent(cc.Widget);
		let rightLayout = rightGp.getComponent(cc.Layout);
		slWidget.top = -2 * this._gp_right_first_one.y || 0
		let top = (slWidget?.top ?? 0) + (rightLayout.paddingTop ?? 0);
		let bottom = slWidget?.bottom ?? 70;
		let showArrow = childCount > 0;
		let arrowBtnNode = this._btn_right.node;
		arrowBtnNode.active = showArrow;
		this._gp_right.getComponent(GameSprite).enabled = showArrow;

		if (this._act1) {
			this._act1.stop();
			this._act1 = undefined;
		}

		let targetHeight = top + bottom;
		if (this._putAwayRight) {
			arrowBtnNode.parent.scaleY = 1;
			rightGp.getComponent(GameButton).enabled = true
			rightGp.opacity = 0;
			// NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.Entrance_Arrow, this._gp_rightNotice);
		} else {
			rightGp.getComponent(GameButton).enabled = false
			arrowBtnNode.parent.scaleY = -1;
			rightGp.opacity = 255;
			this._sl_right.vertical = true;
			let sum = 0;
			let count = 0
			let buttonList: BTN_ID[] = HANDUP_BTN_GROUP_CONFIG["RIGHT"];
			buttonList.forEach((buttonId, index) => {
				let btn = this._buttonIcons[buttonId];
				if (btn) {
					if (count == 0) {
						//第一个不在这个组里
						count++
						return
					}
					if (count < 6) {
						sum += btn.rootHeight
					} else if (count == 6) {
						sum += btn.rootHeight / 2;
					}
					count++
				}
			})

			targetHeight += sum;

			NoticeMgr.Ins.removeNoticeListener(NoticeType.Entrance_Arrow);
			// this._gp_rightNotice.node.active = false;
		}
		let curHeight = this._gp_right.height
		if (curHeight == targetHeight) return
		let targetTime = immediate ? 0 : 0.04 * childCount;
		this._updateRedpoint()
		this._act1 = cc.tween(this._gp_right)
			.call(() => {
				rightGp.opacity = 255;
			})
			.to(targetTime, { height: targetHeight })
			.call(() => {
				slWidget?.updateAlignment();
				// 更新mask节点大小
				this._sl_right.node.children[0].getComponent(cc.Widget)?.updateAlignment();
				arrowBtnNode.getComponent(cc.Widget)?.updateAlignment();
				let vertical = this._sl_right.vertical;
				this._sl_right.vertical = true;
				this._sl_right.scrollToTop();
				this._sl_right.vertical = vertical;
				this._updateRedpoint()
				rightGp.opacity = this._putAwayRight ? 0 : 255;
			})
			.start();

		let arrowRedNode = this._gp_rightNotice.node;
		arrowRedNode.getComponent(cc.Widget)?.updateAlignment();
		//负负得正
		arrowRedNode.scaleY = Math.abs(arrowRedNode.scaleY) * (arrowBtnNode.parent.scaleY > 0 ? 1 : -1);
	}

	private updateGpLeft(immediate = false) {
		let childCount = this._buttonGroupNodeMap["LEFT_TOP"].children.length;
		if (childCount <= 0) {
			this._gp_left.active = false;
			return;
		}

		this._gp_left.active = true;
		let slWidget = this._sl_left.node.getComponent(cc.Widget);
		let leftLayout = this._buttonGroupNodeMap["LEFT_TOP"].getComponent(cc.Layout);
		let top = (slWidget?.top ?? 0) + (leftLayout.paddingTop ?? 0);
		let bottom = slWidget?.bottom ?? 70;
		let showArrow = childCount > 1;
		let arrowBtnNode = this._btn_left.node;
		arrowBtnNode.active = showArrow;
		this._gp_left.getComponent(GameSprite).enabled = showArrow;

		if (this._act1) {
			this._act1.stop();
			this._act1 = undefined;
		}

		let targetHeight = top + bottom;
		if (this._putAwayLeft) {
			arrowBtnNode.parent.scaleY = 1;
			this._sl_left.vertical = false;
			targetHeight += 100;
			NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.Entrance_Arrow_Left, this._gp_leftNotice);
		} else {
			arrowBtnNode.parent.scaleY = -1;
			this._sl_left.vertical = true;
			let sum = 0;
			this._buttonGroupNodeMap["LEFT_TOP"].children.forEach(e => {
				sum += e.height;
			});
			targetHeight += sum;

			NoticeMgr.Ins.removeNoticeListener(NoticeType.Entrance_Arrow_Left);
			this._gp_leftNotice.node.active = false;
		}
		let targetTime = immediate ? 0 : 0.04 * childCount;
		this._act1 = cc.tween(this._gp_left)
			.to(targetTime, { height: targetHeight })
			.call(() => {
				slWidget?.updateAlignment();
				// 更新mask节点大小
				this._sl_left.node.children[0].getComponent(cc.Widget)?.updateAlignment();
				arrowBtnNode.getComponent(cc.Widget)?.updateAlignment();
				let vertical = this._sl_left.vertical;
				this._sl_left.vertical = true;
				this._sl_left.scrollToTop();
				this._sl_left.vertical = vertical;
			})
			.start();

		let arrowRedNode = this._gp_leftNotice.node;
		arrowRedNode.getComponent(cc.Widget)?.updateAlignment();
		//负负得正
		arrowRedNode.scaleY = Math.abs(arrowRedNode.scaleY) * (arrowBtnNode.parent.scaleY > 0 ? 1 : -1);
	}

	public getBattleRoleWorldPos() {
		let rolePos = cc.v2(HangUpModule.Ins.rolePos);
		let newPos = this._battle_layer.convertToWorldSpaceAR(rolePos);
		return newPos
	}

	/**
	 * 播放广播
	 */
	private _onShowBroadcastMsgHandler() {
		// 广播改为全部界面都播放
		return;

		if (ChatModule.Ins.broadcastPopInfoQueue.length <= 0) {
			return;
		}

		if (this.ChatBroadcastMsgView.isInit) {
			this.ChatBroadcastMsgView.show();
			this.ChatBroadcastMsgView.updateView();
		} else {
			// 加载广播预制
			this._loadBroadcastViewId = resource.ResourceManager.sInstance.load("chat/prefabs/view/chat_broadcast_msg_view", cc.Prefab, (err: Error, prefab: cc.Prefab) => {
				this._loadBroadcastViewId = -1;
				if (err) {
					this.logError("广播预制加载失败");
					return;
				}

				this._BroadcastViewPrefab = prefab
				resource.ResourceManager.sInstance.cacheAsset(this._BroadcastViewPrefab);

				this.ChatBroadcastMsgView.init(cc.instantiate(this._BroadcastViewPrefab));
				if (this.ChatBroadcastMsgView.root.parent == null) {
					this.root.addChild(this.ChatBroadcastMsgView.root);
				}
				this.ChatBroadcastMsgView.show();
				this.ChatBroadcastMsgView.updateView();
			})
		}

	}

	public destroy(): void {
		super.destroy()
		if (this._shellController) {
			this._shellController.clear(true);
		}
		this._shellController = undefined
		this._oldLeftBtnNum = -1

		// 清除广播相关缓存
		if (this.ChatBroadcastMsgView) {
			this.ChatBroadcastMsgView.destroy();
		}

		this.ChatBroadcastMsgView = undefined;
		if (this._loadBroadcastViewId > 0) {
			resource.ResourceManager.sInstance.stopLoad(this._loadBroadcastViewId);
			this._loadBroadcastViewId = -1;
		}

		if (this._BroadcastViewPrefab) {
			resource.ResourceManager.sInstance.uncacheAsset(this._BroadcastViewPrefab);
			this._BroadcastViewPrefab = undefined
		}

		this._guildWarTipNode = undefined;

		this.ChatMinMsgView?.dispose();
	}


	private _updateRedpoint() {
		let showCount = this._putAwayRight ? 0 : 6
		let offect = this._sl_right.getScrollOffset()
		let minY = offect.y
		let maxY = offect.y + this._sl_right.node.height
		let buttonList: BTN_ID[] = HANDUP_BTN_GROUP_CONFIG["RIGHT"];
		let childCount = this._gp_right.children.length
		let count = 0
		let y = 0
		let active = false
		for (let i = 0; i < buttonList.length; i++) {
			let btnName = buttonList[i]
			let btn = this._buttonIcons.getValue(btnName)
			if (btn) {
				let beginY = y
				let endY = y + btn.rootHeight
				y += btn.rootHeight
				if (beginY > maxY || endY < minY) {
					//不在可视范围
					if (count > showCount) {
						let notice = btn.data.noticeType
						if (notice && NoticeMgr.Ins.isNoticeShow(notice)) {
							active = true
						}
					}
				} else {

				}
				count++
			}

		}

		this._gp_rightNotice.node.active = active

	}

	private _onBtnRecordTap() {
		let cur = TimerManager.Ins.getServerTime()
		if (cur - this._btnRecordTouchTime <= 1) {
			PopMgr.Ins.show(i18n`按钮点击频繁`)
			return
		}
		this._btnRecordTouchTime = cur
		if (SceenRecordMgr.Ins.isRecording) {
			SceenRecordMgr.Ins.stopRecord()
		} else {
			SceenRecordMgr.Ins.startRecord()
		}
	}

	private onRecordStateChange(source: SceenRecordMgr, args: any[]) {
		let state = args[0]
		switch (state) {
			case SceenRecordMgrEvents.Start:
				this._btn_record.setIcon("hangup/ui/common_icon_tingzhi")
				this._recordTimeCount = 0
				if (this._timerRecord) {
					TimeMgr.Ins.remove(this._timerRecord)
					this._timerRecord = 0
				}
				this._timerRecord = TimeMgr.Ins.callInterval(1, () => {
					this._recordTimeCount++
					this._lb_recordTime.string = TimerManager.Ins.getFormatBySecond1(this._recordTimeCount)
				})
				break
			case SceenRecordMgrEvents.WaitStart:
				break
			case SceenRecordMgrEvents.End:
				this._lb_recordTime.string = ``
				this._btn_record.setIcon("hangup/ui/common_icon_luxiang")
				if (this._timerRecord) {
					TimeMgr.Ins.remove(this._timerRecord)
					this._timerRecord = 0
				}
				break
			case SceenRecordMgrEvents.WaitEnd:
				break
			case SceenRecordMgrEvents.Error:
				this._lb_recordTime.string = ``
				this._btn_record.setIcon("hangup/ui/common_icon_luxiang")
				if (this._timerRecord) {
					TimeMgr.Ins.remove(this._timerRecord)
					this._timerRecord = 0
				}
				break

		}
	}
}
