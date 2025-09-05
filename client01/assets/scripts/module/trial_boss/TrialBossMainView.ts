import { ListView } from "../../component/ui/list/ListView";
import { CreepLO } from "../../config/CreepLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { HeroLO } from "../../config/HeroLO";
import { TrialBossBossLO } from "../../config/TrialBossBossLO";
import { TrialBossTargetLO } from "../../config/TrialBossTargetLO";
import { PROFESSION_CONFIG, SKILL_CODE } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Challenge_TrialBoss_C2S } from "../../proxy/proto/TrialBossProto";
import { TrialBossProxy } from "../../proxy/proxy/TrialBossProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ISkillItemData, SkillItemComponent } from "../common/component/SkillItemComponent";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { TrailBossRewardPackItem } from "./components/TrailBossRewardPackItem";
import { TrialBossModule } from "./TrialBossModule";
import { TrialBossType } from "./types/TrialBossType";
import { TrailBossRewardPackItemVo } from "./vos/TrailBossRewardPackItemVo";
import { BattleVo } from "../../module/battle/vos/BattleVo";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { RankModule } from "../rank/RankModule";
import { GetCommonRankR_Ranking_S2C, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { GameSprite } from "../../extension/game/GameSprite";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { UnequalProgressBar } from "../../component/ui/progressBar/UnequalProgressBar";
import { CommonModule } from "../common/CommonModule";
import { HeroModule } from "../hero/HeroModule";
import { UIUtils } from "../../core/utils/UIUtils";
import { BaseItem } from "../../component/ui/item/BaseItem";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { TrialBossMainViewVo } from "./vos/TrialBossMainViewVo";
import { ServerBossModule } from "../server_boss/ServerBossModule";
import { ServerBossProxy } from "../../proxy/proxy/ServerBossProxy";
import { ServerBossType } from "../server_boss/types/ServerBossType";
import { ServerBossTargetLO } from "../../config/ServerBossTargetLO";
import { ServerBossBossLO } from "../../config/ServerBossBossLO";
import { GuildModule } from "../guild/GuildModule";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ConstLO } from "../../config/ConstLO";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { Mathf } from "../../extension/basecore/Mathf";
import { ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { PublicBuyCostLO } from "../../config/PublicBuyCostLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { BattleFormationComponent } from "../battleFormation/components/BattleFormationComponent";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { ActivityModule } from "../activity/ActivityModule";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { IProfBossSelectBossViewData, ProfBossSelectBossView } from "../profBoss/views/ProfBossSelectBossView";
import { ProfBossModule } from "../profBoss/ProfBossModule";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { IProfBossMainViewBossItemData, ProfBossMainViewBossItem } from "../profBoss/items/ProfBossMainViewBossItem";
import { ProfBossProxy } from "../../proxy/proxy/ProfBossProxy";
import { ProfBossModuleEventType } from "../profBoss/types/ProfBossModuleEventType";
import { GameButton } from "../../extension/game/GameButton";
import { ProfBossLO } from "../../config/ProfBossLO";
import { IProfBossFormationViewData, ProfBossFormationView } from "../profBoss/views/ProfBossFormationView";
import { GameLabel } from "../../extension/game/GameLabel";

const UseTeamId = 1;

@RefClass
export class TrialBossMainView extends BaseView {
	private readonly DelayTime: number = 12;

	private countdown_lb_0: cc.Label;
	private countdown_lb_1: cc.Label;
	private countdown_lb_2: cc.Label;
	private name_lb: cc.Label;
	private model: GameSpine;
	private help_btn: CommonButtonComponent;
	private damage_lb: cc.Label;
	private rank_lb: cc.Label;
	private reward_detail_btn: CommonButtonComponent;
	private challenge_trial_btn: CommonButtonComponent;
	private challenge_server_btn: ColorCostBtnComponent;
	private back_btn: CommonButtonComponent;
	private rank_btn: CommonButtonComponent;
	private damage_pro_bar_scroll: cc.ScrollView;
	private damage_pro_bar: UnequalProgressBar;
	private reward_pack_list: ListView;
	private skillItem_01: SkillItemComponent;
	private skillItem_02: SkillItemComponent;
	private skillItem_03: SkillItemComponent;
	private skillItem_04: SkillItemComponent;
	private next_one_avatar_img: GameSprite;
	private next_one_name_lb: cc.Label;
	private reward_pop_panel: cc.Node;
	private reward_pre_node: cc.Node;
	private reward_pre_list: ListView;
	private route_tab_bar: TabBarComponent;
	private hurt_desc_lb: cc.Label;
	private rank_desc_lb: cc.Label;
	private next_boss_tip_lb: cc.Label;
	private red_point_gp: cc.Node;
	private bg_img: GameSprite;
	private _battleFormationComponent: BattleFormationComponent;
	private _profBossScrollListView: cc.ScrollView;
	private _profBossList: ScrollerListComponent<IProfBossMainViewBossItemData>;
	private _profBossChallengeBtn: ColorCostBtnComponent;
	private _profBossFormationBtn: GameButton;
	private _bossProfessionTxt: GameLabel;
	private _nextOneBossBg: GameSprite;
	//private _damageBarTipsGp: GameSprite;
	private _damageBarBg: GameSprite;

	private _btn_order: CommonButtonComponent;
	private _lb_order_level: cc.Label;

	private _trialModule: TrialBossModule = TrialBossModule.Ins;
	private _serverModule: ServerBossModule = ServerBossModule.Ins;
	private _profModule: ProfBossModule = ProfBossModule.Ins;
	// 当前时间
	private _curDate: Date = new Date();
	// 结束时间
	private _overDate: Date = new Date();
	// 倒计时
	private _countDownTimer: number = undefined;
	// 玩法开启结算时间
	private _entranceTime = undefined;
	// 当前进行的战斗的uuid
	private _battleUuid: string = "";
	// 当前显示的奖励
	private _vo: TrailBossRewardPackItemVo = null;
	//
	private _curModuleId: number = -1;

	private _indexMapModule = {
		[0]: MODULE_Common_Enum.TrialBoss,
		[1]: MODULE_Common_Enum.ServerBoss,
		[2]: MODULE_Common_Enum.ProfBoss,
	};

	constructor() {
		super();
		this.skinName = "trial_boss/prefabs/view/trial_boss_main_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.countdown_lb_0 = this.ResBase.getComponent("countdown_lb_0", cc.Label);
		this.countdown_lb_1 = this.ResBase.getComponent("countdown_lb_1", cc.Label);
		this.countdown_lb_2 = this.ResBase.getComponent("countdown_lb_2", cc.Label);
		this.name_lb = this.ResBase.getComponent("name_lb", cc.Label);
		this.model = this.ResBase.getComponent("model", GameSpine);
		for (let i = 1; i < 5; i++) {
			this[`skillItem_0${i}`] = this.ResBase.getComponent(`skillItem_0${i}`, SkillItemComponent);
		}
		this.damage_lb = this.ResBase.getComponent("damage_lb", cc.Label);
		this.rank_lb = this.ResBase.getComponent("rank_lb", cc.Label);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.reward_detail_btn = this.ResBase.getComponent("reward_detail_btn", CommonButtonComponent);
		this.challenge_trial_btn = this.ResBase.getComponent("challenge_trial_btn", CommonButtonComponent);
		this.challenge_server_btn = this.ResBase.getComponent("challenge_server_btn", ColorCostBtnComponent);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.rank_btn = this.ResBase.getComponent("rank_btn", CommonButtonComponent);
		this.damage_pro_bar_scroll = this.ResBase.getComponent("damage_pro_bar_scroll", cc.ScrollView);
		this.damage_pro_bar = this.ResBase.getComponent("damage_pro_bar", UnequalProgressBar);
		this.reward_pack_list = this.ResBase.getComponent("reward_pack_list", ListView);
		this.reward_pack_list.setItemComponent(TrailBossRewardPackItem);
		this.next_one_avatar_img = this.ResBase.getComponent("next_one_avatar_img", GameSprite);
		this.next_one_name_lb = this.ResBase.getComponent("next_one_name_lb", cc.Label);
		this.reward_pop_panel = this.ResBase.getNode("reward_pop_panel");
		this.reward_pre_node = this.ResBase.getNode("reward_pre_node");
		this.reward_pre_list = this.ResBase.getComponent("reward_pre_list", ListView);
		this.reward_pre_list.setItemComponent(BaseItem);
		this.route_tab_bar = this.ResBase.getComponent("tab_bar", TabBarComponent);
		this.route_tab_bar.onItemSelectCallback = this._onTabbarSelect.bind(this);
		this._entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.TrialBoss).timeConfig);
		this.hurt_desc_lb = this.ResBase.getComponent("hurt_desc_lb", cc.Label);
		this.rank_desc_lb = this.ResBase.getComponent("rank_desc_lb", cc.Label);
		this.next_boss_tip_lb = this.ResBase.getComponent("next_boss_tip_lb", cc.Label);
		this.red_point_gp = this.ResBase.getNode("red_point_gp");
		this.bg_img = this.ResBase.getComponent("bg_img", GameSprite);
		this._battleFormationComponent = this.ResBase.getComponent("battleFormationComponent", BattleFormationComponent);
		this._profBossScrollListView = this.ResBase.getComponent("profBossScrollListView", cc.ScrollView);
		this._profBossList = this.ResBase.getComponent("profBossList", ScrollerListComponent);
		this._profBossList.setItemComponent(ProfBossMainViewBossItem);
		this._profBossChallengeBtn = this.ResBase.getComponent("profBossChallengeBtn", ColorCostBtnComponent);
		this._profBossFormationBtn = this.ResBase.getComponent("profBossFormationBtn", GameButton);
		this._bossProfessionTxt = this.ResBase.getComponent("bossProfessionTxt", GameLabel);
		this._nextOneBossBg = this.ResBase.getComponent("nextOneBossBg", GameSprite);
		//this._damageBarTipsGp = this.ResBase.getComponent("damageBarTipsGp", GameSprite);
		this._damageBarBg = this.ResBase.getComponent("damageBarBg", GameSprite);

		this._btn_order = this.ResBase.getComponent("order_btn", CommonButtonComponent);
		this._lb_order_level = this.ResBase.getComponent("order_level", cc.Label);

		PublicBuyCostLO.store.forEach((cfg: PublicBuyCostLO, index: number) => {
			if (cfg.type == MODULE_Common_Enum.ServerBoss) {
				this.costCfgStore.add(cfg.num, cfg);
			} else if (cfg.type == MODULE_Common_Enum.ProfBoss) {
				this.profCostCfgStore.add(cfg.num, cfg);
			}
		});

		this._initTabBar();
	}

	private _initTabBar(): void {
		let arr: ITabBarItemData[] = [
			{
				background: "trial_boss/ui/ui/sjbs_img_xk1",
				index: 0,
				text: "野外boss",
				fontFixedColor: "#f9e38a",
			},
			{
				background: "trial_boss/ui/ui/sjbs_img_xk2",
				index: 1,
				text: "世界boss",
				fontFixedColor: "#f9e38a",
			},
			{
				background: "trial_boss/ui/ui/sjbs_img_xk3",
				index: 2,
				text: "秘境boss",
				fontFixedColor: "#f9e38a",
			},
		];

		this.route_tab_bar.setData(arr);
	}

	private _onTabbarSelect(index: number, data?: ITabBarItemData) {
		if (this._curModuleId == this._indexMapModule[data.index]) return;

		if (this._indexMapModule[data.index] == MODULE_Common_Enum.ServerBoss) {
			if (!GuildModule.Ins.isJoinGuild()) {
				PopMgr.Ins.show(i18n("加入蝶屋后才可以挑战"));
				return;
			} else if (this._serverModule.guildInfo?.warId == 0) {
				PopMgr.Ins.show(i18n("请等待下一周期世界boss开启"));
				return;
			} else {
				let isOpen = false;
				for (let i = 0, len = this._serverModule.restTimeCfg.length; i < len; i++) {
					let cfg = this._serverModule.restTimeCfg[i];
					if (cfg["isOpen"] == true) {
						isOpen = true;
						break;
					}
				}

				let curServerTime = TimerManager.Ins.getServerTime();
				let gameStartTime = this._serverModule.restTimeCfg[0]["openTimeDt"];
				if (isOpen == false || (curServerTime >= gameStartTime && curServerTime <= gameStartTime + this.DelayTime)) {
					PopMgr.Ins.show(i18n("请等待下一阶段世界boss开启"));
					return;
				}
			}
		} else if (this._indexMapModule[data.index] == MODULE_Common_Enum.ProfBoss) {
			if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfBoss, true).allow) {
				return;
			}

			// if (!this._profModule.isOpen()) {
			// 	PopMgr.Ins.show(i18n("请等待下一阶段秘境boss开启"));
			// 	return;
			// }

			if (!this._profModule.curBossIndex && this._profModule.isOpen()) {
				let curDayCfg = this._profModule.curDayCfg;
				let param: IProfBossSelectBossViewData = {
					code: curDayCfg.code,
				}
				UIMgr.Ins.open(ProfBossSelectBossView, UILayerType.View, param);
			}
		}

		let profBossUnlock = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfBoss, false).allow;
		for (let index in this._indexMapModule) {
			UIUtils.setBlack(this.route_tab_bar.node.children[index], true);
			UIUtils.setBlack(this[`countdown_lb_${index}`], true);
			let id = this._indexMapModule[index];
			if (id == MODULE_Common_Enum.ProfBoss) {
				if (!profBossUnlock) {
					// 不确定这两个组件enable的顺序，保险点还是设置black为false
					UIUtils.setBlack(this.route_tab_bar.node.children[index], false);
					UIUtils.setBlack(this[`countdown_lb_${index}`], false);
					UIUtils.setGrey(this.route_tab_bar.node.children[index], true);
					UIUtils.setGrey(this[`countdown_lb_${index}`], true);
				}
			}
		}

		if (this._indexMapModule[data.index] == MODULE_Common_Enum.ProfBoss) {
			if (profBossUnlock) {
				UIUtils.setBlack(this.route_tab_bar.node.children[data.index], false);
				UIUtils.setBlack(this[`countdown_lb_${data.index}`], false);
				UIUtils.setGrey(this.route_tab_bar.node.children[index], false);
				UIUtils.setGrey(this[`countdown_lb_${index}`], false);
			}
		} else {
			UIUtils.setBlack(this.route_tab_bar.node.children[data.index], false);
			UIUtils.setBlack(this[`countdown_lb_${data.index}`], false);
		}

		this._curModuleId = this._indexMapModule[data.index];
		// this._battleFormationComponent.moduleId = this._curModuleId;

		this.updateUI();
	}

	public initRunData(args: TrialBossMainViewVo) {
		super.initRunData(args);
		this.reward_pop_panel.active = false;
		this._serverModule.calCfgTime();

		let moduleId = args.module;

		let selectIndex = 0;
		for (let index in this._indexMapModule) {
			if (this._indexMapModule[index] == moduleId) {
				selectIndex = Number(index);
			}
		}

		this.route_tab_bar.setIndex(selectIndex);
	}

	protected addEvents() {
		super.addEvents();
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.reward_detail_btn.addListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnTouchEndHandler, this);
		this.challenge_trial_btn.addListener(BtnEventType.OnTouchEnd, this._onChallengeTrialBtnTouchEndHandler, this);
		this.challenge_server_btn.addListener(BtnEventType.OnTouchEnd, this._onChallengeServerBtnTouchEndHandler, this);
		this._profBossChallengeBtn.addListener(BtnEventType.OnTouchEnd, this._onChallengeProfBtnTouchEndHandler, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.rank_btn.addListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);
		this._btn_order.addListener(BtnEventType.OnTouchEnd, this._onOrderButtonTap, this);
		this.reward_pop_panel.on(cc.Node.EventType.TOUCH_START, this._onRewardPopPanelTouchEndHandler, this);
		this._profBossFormationBtn.addListener(BtnEventType.OnTouchEnd, this._onProfFormationBtnTouchEndHandler, this);

		TrialBossModule.Ins.addListener(TrialBossType.InfoUpdate, this._onTrialInfoUpdateHandler, this);
		TrialBossModule.Ins.addListener(TrialBossType.ChallengeRResponse, this._onTrialChallengeRResponseHandler, this);
		TrialBossModule.Ins.addListener(TrialBossType.OnRewardPreClick, this._onRewardPreClick, this);

		ServerBossModule.Ins.addListener(ServerBossType.InfoUpdate, this._onServerInfoUpdateHandler, this);
		ServerBossModule.Ins.addListener(ServerBossType.ChallengeRResponse, this._onServerChallengeRResponseHandler, this);

		ProfBossModule.Ins.addListener(ProfBossModuleEventType.InfoUpdate, this._onProfInfoUpdateHandler, this);
		ProfBossModule.Ins.addListener(ProfBossModuleEventType.SelectProfBossRResponse, this._onSelectProfBossRResponse, this);
		ProfBossModule.Ins.addListener(ProfBossModuleEventType.ChallengeProfBossRResponse, this._onProfChallengeRResponseHandler, this);
		ProfBossModule.Ins.addListener(ProfBossModuleEventType.CurBossClose, this._onProfBossClose, this);

		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeTrialBoss, this._onTrialBattleHandler, this);
		BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeTrialBoss);

		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeServerBoss, this._onServerBattleHandler, this);
		BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeServerBoss);

		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeProfessionBoss, this._onProfBattleHandler, this);
		BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeProfessionBoss);

		BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onBattleViewCloseHandler, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.ServerBoss, this.red_point_gp, { scale: 1, x: 80, y: 15 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.ProfBoss, this.red_point_gp, { scale: 1, x: 310, y: 15 });
		NoticeMgr.Ins.addNoticeListener(NoticeType.makeActivityType(EActivityType_Activity_Enum.TrialBossOrder), this._btn_order.node.parent, { scale: 0.6 });

		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.reward_detail_btn.removeListener(BtnEventType.OnTouchEnd, this._onRewardDetailBtnTouchEndHandler, this);
		this.challenge_trial_btn.removeListener(BtnEventType.OnTouchEnd, this._onChallengeTrialBtnTouchEndHandler, this);
		this.challenge_server_btn.removeListener(BtnEventType.OnTouchEnd, this._onChallengeServerBtnTouchEndHandler, this);
		this._profBossChallengeBtn.removeListener(BtnEventType.OnTouchEnd, this._onChallengeProfBtnTouchEndHandler, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.rank_btn.removeListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);
		this._btn_order.removeListener(BtnEventType.OnTouchEnd, this._onOrderButtonTap, this);
		this.reward_pop_panel.off(cc.Node.EventType.TOUCH_START, this._onRewardPopPanelTouchEndHandler, this);
		this._profBossFormationBtn.removeListener(BtnEventType.OnTouchEnd, this._onProfFormationBtnTouchEndHandler, this);

		TrialBossModule.Ins.removeListener(TrialBossType.InfoUpdate, this._onTrialInfoUpdateHandler, this);
		TrialBossModule.Ins.removeListener(TrialBossType.ChallengeRResponse, this._onTrialChallengeRResponseHandler, this);
		TrialBossModule.Ins.removeListener(TrialBossType.OnRewardPreClick, this._onRewardPreClick, this);

		ServerBossModule.Ins.removeListener(ServerBossType.InfoUpdate, this._onServerInfoUpdateHandler, this);
		ServerBossModule.Ins.removeListener(ServerBossType.ChallengeRResponse, this._onServerChallengeRResponseHandler, this);

		ProfBossModule.Ins.removeListener(ProfBossModuleEventType.InfoUpdate, this._onProfInfoUpdateHandler, this);
		ProfBossModule.Ins.removeListener(ProfBossModuleEventType.SelectProfBossRResponse, this._onSelectProfBossRResponse, this);
		ProfBossModule.Ins.removeListener(ProfBossModuleEventType.ChallengeProfBossRResponse, this._onProfChallengeRResponseHandler, this);
		ProfBossModule.Ins.removeListener(ProfBossModuleEventType.CurBossClose, this._onProfBossClose, this);

		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeTrialBoss, this._onTrialBattleHandler, this);
		BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeTrialBoss);

		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeServerBoss, this._onServerBattleHandler, this);
		BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeServerBoss);

		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeProfessionBoss, this._onProfBattleHandler, this);
		BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeProfessionBoss);

		BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onBattleViewCloseHandler, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.ServerBoss);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.ProfBoss);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.makeActivityType(EActivityType_Activity_Enum.TrialBossOrder));

		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
	}

	/**打开玩法说明 */
	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: this._curModuleId,
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

	/**
	 * 打开奖励详情
	 */
	private _onRewardDetailBtnTouchEndHandler() {
		switch (this._curModuleId) {
			case MODULE_Common_Enum.TrialBoss: {
				UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "TrialBossReward" });
				break;
			}
			case MODULE_Common_Enum.ServerBoss: {
				UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "ServerBossReward" });
				break;
			}
		}
	}

	/**
	 * 点击挑战
	 */
	private _onChallengeTrialBtnTouchEndHandler() {
		if (!this._trialModule.curBossCfg) {
			return;
		}

		if (this._trialModule.isFighting) {
			return;
		}

		this._trialModule.isFighting = true;
		UIUtils.setGrey(this.challenge_trial_btn.node, true);

		let c2s: Challenge_TrialBoss_C2S = new Challenge_TrialBoss_C2S();
		c2s.code = this._trialModule.curBossCfg.code;
		TrialBossProxy.Ins.ChallengeRequest(c2s, []);

		this._resetTimer = TimeMgr.Ins.callLater(5, () => {
			this._trialModule.isFighting = false;
		});
	}

	private _resetTimer: number = 0;

	private costCfgStore: Dictionary<number, PublicBuyCostLO> = new Dictionary<number, PublicBuyCostLO>();
	private profCostCfgStore: Dictionary<number, PublicBuyCostLO> = new Dictionary<number, PublicBuyCostLO>();

	/**
	 * 点击挑战
	 */
	private _onChallengeServerBtnTouchEndHandler() {
		if (!GuildModule.Ins.isJoinGuild()) {
			PopMgr.Ins.show(i18n("加入蝶屋后才可以挑战"));
			return;
		}

		let isOpen = false;
		for (let i = 0, len = this._serverModule.startTimeCfg.length; i < len; i++) {
			let cfg = this._serverModule.startTimeCfg[i];
			if (cfg["isOpen"] == true) {
				isOpen = true;
			}
		}

		if (isOpen == false) {
			PopMgr.Ins.show(i18n("世界boss已在结算期，无法挑战"));
			return;
		}

		if (this._serverModule.isFighting) {
			return;
		}

		if (this._serverModule.info.times == 0) {
			let costEntity: IEntityDataLoader = null;
			if (this._serverModule.info.buyTimes + 1 >= this.costCfgStore.getValueByIndex(this.costCfgStore.length - 1).num) {
				costEntity = this.costCfgStore.getValueByIndex(this.costCfgStore.length - 1).costs.entites.get(0);
			} else {
				costEntity = this.costCfgStore.getValue(this._serverModule.info.buyTimes + 1).costs.entites.get(0);
			}

			let param: ICommonTipsDialogData = {
				costTips: i18n("，购买一次闯关次数吗？"),
				source: "serverBossBuyTime",
				cost: [[costEntity.type, costEntity.code, costEntity.num]],
				cb: true,
				clickCB: (ret) => {
					if (ret.type === 1) {
						if (EntityDataLoader.Ins.checkEnough([[costEntity.type, costEntity.code, costEntity.num]])) {
							this._serverModule.isFighting = true;
							UIUtils.setGrey(this.challenge_server_btn.node, true);

							ServerBossProxy.Ins.ChallengeRequest([]);

							this._resetTimer = TimeMgr.Ins.callLater(5, () => {
								this._serverModule.isFighting = false;
							});
						} else {
							PopMgr.Ins.show(i18n`${costEntity.name}不足`);
						}
					}
				},
			};
			CommonModule.Ins.showCommonTip(param);
		} else {
			this._serverModule.isFighting = true;
			UIUtils.setGrey(this.challenge_server_btn.node, true);

			ServerBossProxy.Ins.ChallengeRequest([]);

			this._resetTimer = TimeMgr.Ins.callLater(5, () => {
				this._serverModule.isFighting = false;
			});
		}
	}

	private _onChallengeProfBtnTouchEndHandler() {
		if (!this._profModule.isOpen()) {
			PopMgr.Ins.show(i18n("今日秘境boss已关闭，无法挑战"));
			return;
		}

		if (!this._profModule.curBossIndex) {
			PopMgr.Ins.show(i18n("请先选择要挑战的boss"));
			return;
		}

		if (this._profModule.isFighting) {
			return;
		}

		// let info = this._profModule.curBossFormationInfo;
		// if (!info.moduleId) return;
		// let heroList = BattleTeamModule.Ins.getOnPosHerosInfo(info.moduleId);
		// if (!heroList.length) {
		// 	this._onProfFormationBtnTouchEndHandler();
		// 	return;
		// }

		if (this._profModule.getSurplusChallengeTimes() <= 0) {
			let costEntity: IEntityDataLoader = null;
			let buyTimes = this._profModule.info?.buyTimes ?? 0;
			if (buyTimes + 1 >= this.profCostCfgStore.getValueByIndex(this.profCostCfgStore.length - 1).num) {
				costEntity = this.profCostCfgStore.getValueByIndex(this.profCostCfgStore.length - 1).costs.entites.get(0);
			} else {
				costEntity = this.profCostCfgStore.getValue(buyTimes + 1).costs.entites.get(0);
			}

			let param: ICommonTipsDialogData = {
				costTips: i18n("，购买一次挑战次数吗？"),
				source: "profBossBuyTime",
				cost: [[costEntity.type, costEntity.code, costEntity.num]],
				cb: true,
				clickCB: (ret) => {
					if (ret.type === 1) {
						if (EntityDataLoader.Ins.checkEnough([[costEntity.type, costEntity.code, costEntity.num]])) {
							this._openProfFormationView(true);
						} else {
							PopMgr.Ins.show(i18n`${costEntity.name}不足`);
						}
					}
				},
			};
			CommonModule.Ins.showCommonTip(param);
		} else {
			this._openProfFormationView(true);
		}
	}

	private _challengeProfBoss(): void {
		this._profModule.isFighting = true;
		UIUtils.setGrey(this._profBossChallengeBtn.node, true);

		let buyTimes = this._profModule.getSurplusChallengeTimes() <= 0;
		ProfBossProxy.Ins.ChallengeProfBossRequest({ buyTimes: buyTimes }, []);

		this._resetTimer = TimeMgr.Ins.callLater(5, () => {
			this._profModule.isFighting = false;
		});
	}

	private _onProfFormationBtnTouchEndHandler(): void {
		this._openProfFormationView();
	}

	private _openProfFormationView(challenge = false): void {
		let info = this._profModule.curBossFormationInfo;
		let moduleId = info?.moduleId;
		if (moduleId) {
			let profession = info.profession;
			let cb: (formation: Dictionary<number, string>) => boolean;
			if (challenge) {
				cb = (formation) => {
					let close = true;
					if (formation.length > 0) {
						let vaild = this._checkFormationVaile(profession, formation);
						if (vaild) {
							this._challengeProfBoss();
						} else {
							PopMgr.Ins.show(i18n('阵容不符合要求'));
							close = false;
						}
					} else {
						PopMgr.Ins.show(i18n('请选择要出战的队士'));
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

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
		this.close();
	}

	/**
	 * 打开boss战令
	 */
	private _onOrderButtonTap() {
		ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.TrialBossOrder);
	}

	/**
	 * 打开排行
	 */
	private _onRankBtnTouchEndHandler() {
		switch (this._curModuleId) {
			case MODULE_Common_Enum.TrialBoss: {
				UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "TrialBossRank" });
				break;
			}
			case MODULE_Common_Enum.ServerBoss: {
				UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "ServerBossRank" });
				break;
			}
			case MODULE_Common_Enum.ProfBoss: {
				UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "ProfBossRank" });
				break;
			}
		}
	}

	/**
	 * 点击奖励预览面板
	 * @param e
	 */
	private _onRewardPopPanelTouchEndHandler(e: cc.Event.EventTouch) {
		let worldPos2ContentPos = this.reward_pack_list.content.node.convertToNodeSpaceAR(e.getLocation());
		let choosed = false;
		for (let i = 0, len = this.reward_pack_list.dataProvider.length; i < len; i++) {
			let packItemNode = this.reward_pack_list.getItemNodeByIndex(i);
			if (packItemNode) {
				let packItemBoundingBox: cc.Rect = packItemNode.getBoundingBox();
				if (packItemBoundingBox.contains(worldPos2ContentPos)) {
					let packItemComp = packItemNode.getComponent(TrailBossRewardPackItem);
					if (this._vo?.index == packItemComp.data.index) {
						break;
					}
					this._showRewardPop(packItemComp.data);
					choosed = true;
					break;
				}
			}
		}

		if (!choosed) {
			this.reward_pop_panel.active = false;
		}
	}

	/**
	 * 玩法信息更新回调
	 */
	private _onTrialInfoUpdateHandler() {
		if (this._curModuleId != MODULE_Common_Enum.TrialBoss) {
			return;
		}
		this._updateTrialRewardList();
		RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeTrialBossHurt, RankingSubType_Ranking_Enum.Zero, 0, (info: GetCommonRankR_Ranking_S2C) => {
			this.rank_lb.string = info.selfRank.rank > 0 ? info.selfRank.rank + "" : i18n("未上榜");
		});
	}

	/**
	 * 玩法信息更新回调
	 */
	private _onServerInfoUpdateHandler() {
		if (this._curModuleId != MODULE_Common_Enum.ServerBoss) {
			return;
		}

		this._updateServerRewardList();
		RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypePlayerServerBossHurt, RankingSubType_Ranking_Enum.Zero, 0, (info: GetCommonRankR_Ranking_S2C) => {
			this.rank_lb.string = info?.selfRank?.rank > 0 ? info.selfRank.rank + "" : i18n("未上榜");
		});
	}

	private _onProfInfoUpdateHandler(): void {
		if (this._curModuleId != MODULE_Common_Enum.ProfBoss) {
			return;
		}

		this._updateProfBossChallengeBtn();
		this._updateProfBossRank();
		this._updateProfBossDamage();
	}

	private _onSelectProfBossRResponse(): void {
		this.updateUI();
	}

	/**
	 * 挑战回调
	 */
	private _onTrialChallengeRResponseHandler() {
		this._trialModule.isFighting = false;
		UIUtils.setGrey(this.challenge_trial_btn.node, false);
	}

	/**
	 * 挑战回调
	 */
	private _onServerChallengeRResponseHandler() {
		this._serverModule.isFighting = false;
		UIUtils.setGrey(this.challenge_server_btn.node, false);
	}

	private _onProfChallengeRResponseHandler(): void {
		this._profModule.isFighting = false;
		UIUtils.setGrey(this._profBossChallengeBtn.node, false);
	}

	private _onProfBossClose(): void {
		if (this._curModuleId != MODULE_Common_Enum.ProfBoss) {
			return;
		}

		this._updateProfBossChallengeBtn();
	}

	private _onRewardPreClick(target: TrialBossModule, args: [TrailBossRewardPackItemVo]) {
		let data = args[0];
		if (!data) {
			return;
		}

		this._showRewardPop(data);
	}

	/**
	 * 发起挑战回调
	 */
	private _onTrialBattleHandler(target: BattleMgr, args: [string]) {
		BattleModule.Ins.setDefaultResultView(EBattleType_Battle_Enum.EBattleTypeTrialBoss, true);

		// 战斗标识
		let uuid = args[0];
		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeTrialBoss);

		this._battleUuid = uuid;

		// 缓存奖励，用于战斗结束后表现
		let vo = BattleModule.Ins.getBattleByUUID(uuid);
	}

	/**
	 * 发起挑战回调
	 */
	private _onServerBattleHandler(target: BattleMgr, args: [string]) {
		BattleModule.Ins.setDefaultResultView(EBattleType_Battle_Enum.EBattleTypeServerBoss, true);

		// 战斗标识
		let uuid = args[0];
		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeServerBoss);

		this._battleUuid = uuid;

		// 缓存奖励，用于战斗结束后表现
		let vo = BattleModule.Ins.getBattleByUUID(uuid);
	}

	private _onProfBattleHandler(target: BattleMgr, args: [string]): void {
		BattleModule.Ins.setDefaultResultView(EBattleType_Battle_Enum.EBattleTypeProfessionBoss, true);

		// 战斗标识
		let uuid = args[0];
		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeProfessionBoss);

		this._battleUuid = uuid;
	}

	/**
	 * 战斗界面关闭
	 */
	private _onBattleViewCloseHandler(target: BattleModule, args: [BattleVo]) {
		let vo = args[0];
		if (!vo || vo.uuid != this._battleUuid) {
			return;
		}

		switch (this._curModuleId) {
			case MODULE_Common_Enum.TrialBoss: {
				BattleModule.Ins.setDefaultResultView(EBattleType_Battle_Enum.EBattleTypeTrialBoss, false);
				break;
			}
			case MODULE_Common_Enum.ServerBoss: {
				BattleModule.Ins.setDefaultResultView(EBattleType_Battle_Enum.EBattleTypeServerBoss, false);
				break;
			}
			case MODULE_Common_Enum.ProfBoss: {
				BattleModule.Ins.setDefaultResultView(EBattleType_Battle_Enum.EBattleTypeProfessionBoss, false);
				break;
			}
		}

		// if (this._clientRewardCache) {
		// 	let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(this._clientRewardCache);
		// 	if (rewardList && rewardList.length > 0) {
		// 		// 打开奖励界面
		// 		UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: rewardList.rewardList, serverReward: rewardList });
		// 	}
		// }
	}

	public updateUI() {
		this.model.node.opacity = 0;
		let heroCfg: HeroLO = null;
		let bossCfg: TrialBossBossLO | ServerBossBossLO = null;
		let nextBossCfg: TrialBossBossLO | ServerBossBossLO = null;
		this.reward_pop_panel.active = false;

		this._clearInternal();
		this._updateTrialTimer();
		this._countDownTimer = TimeMgr.Ins.callInterval(1, this._updateTrialTimer.bind(this));

		switch (this._curModuleId) {
			case MODULE_Common_Enum.TrialBoss: {
				this.reward_pop_panel.active = false;
				this.reward_detail_btn.node.active = true;
				this._battleFormationComponent.node.active = true;
				this._profBossFormationBtn.node.active = false;

				// 初始化boss
				this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
				let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();
				if (this._entranceTime[0][2].indexOf(curDay) > -1) {
					bossCfg = TrialBossBossLO.get(curDay);
					this._trialModule.curBossCfg = bossCfg;
				}

				this._updateTrialRewardList();
				RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeTrialBossHurt, RankingSubType_Ranking_Enum.Zero, 0, (info: GetCommonRankR_Ranking_S2C) => {
					this.rank_lb.string = info.selfRank.rank > 0 ? info.selfRank.rank + "" : i18n("未上榜");
				});
				this._setNextBossGpVisible(true);
				this._setDamageBarVisible(true);
				this._profBossScrollListView.node.active = false;

				// 明日预告
				let nextDay = this._curDate.getDay() == 0 ? 1 : this._curDate.getDay() + 1;
				nextBossCfg = TrialBossBossLO.get(nextDay);

				this.hurt_desc_lb.string = i18n("我的伤害");
				this.rank_desc_lb.string = i18n("我的排名");
				this.next_boss_tip_lb.string = i18n("明日预告");
				this._bossProfessionTxt.string = '';

				// 背景
				this.bg_img.source = "trial_boss/ui/sjbs_bg_sjbscj";

				// 挑战按钮
				this.challenge_trial_btn.node.active = true;
				this.challenge_server_btn.node.active = false;
				this._profBossChallengeBtn.node.active = false;
				break;
			}
			case MODULE_Common_Enum.ServerBoss: {
				this.reward_detail_btn.node.active = true;
				this._battleFormationComponent.node.active = true;
				this._profBossFormationBtn.node.active = false;

				bossCfg = ServerBossBossLO.get(this._serverModule.bossInfo.code);

				this._updateServerRewardList();
				RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypePlayerServerBossHurt, RankingSubType_Ranking_Enum.Zero, 0, (info: GetCommonRankR_Ranking_S2C) => {
					this.rank_lb.string = info?.selfRank?.rank > 0 ? info.selfRank.rank + "" : i18n("未上榜");
				});
				this._setNextBossGpVisible(true);
				this._setDamageBarVisible(true);
				this._profBossScrollListView.node.active = false;

				// 下周预告
				nextBossCfg = ServerBossBossLO.get(this._serverModule.bossInfo.code + 1);
				if (!nextBossCfg) {
					nextBossCfg = ServerBossBossLO.get(1);
				}

				this.hurt_desc_lb.string = i18n("我的伤害");
				this.rank_desc_lb.string = i18n("我的排名");
				this.next_boss_tip_lb.string = i18n("下周预告");
				this._bossProfessionTxt.string = '';

				// 背景
				this.bg_img.source = "trial_boss/ui/sjbs_bg_sjbscj2";

				// 挑战按钮
				this.challenge_trial_btn.node.active = false;
				this.challenge_server_btn.node.active = true;
				this._profBossChallengeBtn.node.active = false;
				if (this._serverModule.info.times == 0) {
					let costEntity: IEntityDataLoader = null;
					if (this._serverModule.info.buyTimes + 1 >= this.costCfgStore.getValueByIndex(this.costCfgStore.length - 1).num) {
						costEntity = this.costCfgStore.getValueByIndex(this.costCfgStore.length - 1).costs.entites.get(0);
					} else {
						costEntity = this.costCfgStore.getValue(this._serverModule.info.buyTimes + 1).costs.entites.get(0);
					}

					this.challenge_server_btn.costIcon.node.active = true;
					this.challenge_server_btn.costIcon.source = costEntity.icon;
					this.challenge_server_btn.costNum.string = costEntity.num + "";
				} else {
					let ServerBossDailyChallengeCount = Number(ConstLO.get("ServerBossDailyChallengeCount").constValue);
					this.challenge_server_btn.costIcon.node.active = false;
					this.challenge_server_btn.costNum.string = `${this._serverModule.info.times}/${ServerBossDailyChallengeCount}`;
				}

				if (GuildModule.Ins.isJoinGuild()) {
					UIUtils.setGrey(this.challenge_server_btn.node, false);
				} else {
					UIUtils.setGrey(this.challenge_server_btn.node, true);
				}
				break;
			}
			case MODULE_Common_Enum.ProfBoss: {
				this.reward_detail_btn.node.active = false;
				this._battleFormationComponent.node.active = false;
				this._profBossFormationBtn.node.active = true;

				this.hurt_desc_lb.string = i18n("我的伤害");
				this.rank_desc_lb.string = i18n("我的排名");

				// 背景
				let bgSource: string = 'sjbs_bg_sjbscj3';

				// boss数据
				this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
				let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();
				let cfg = ProfBossLO.get(curDay);
				let professionTxt: string = '';
				if (cfg) {
					let bossIndex = this._profModule.curBossIndex;
					if (bossIndex) {
						let creepList: number[][][] = JSON.parse(cfg.creep);
						let bossList: number[][] = JSON.parse(cfg.profession);
						let bossBackgroundList: string[] = JSON.parse(cfg.bossBackground);
						if (creepList[bossIndex - 1]) {
							let creepCode = creepList[bossIndex - 1][1][0];
							let creepCfg = CreepLO.get(creepCode);
							if (creepCfg) {
								heroCfg = HeroLO.get(creepCfg.heroId);
							}

							let limitProf = bossList[bossIndex - 1].slice(1);
							professionTxt += i18n('可用');
							limitProf.forEach((pfor, index, arr) => {
								professionTxt += `${i18n(PROFESSION_CONFIG[pfor]?.name) ?? 'error'}${index < (arr.length - 1) ? '、' : i18n('挑战')}`;
							})

							bgSource = bossBackgroundList[bossIndex - 1];
						}
					}
				} else {
					this.logError(i18n('找不到对应的秘境boss配置'), curDay);
				}
				this._bossProfessionTxt.string = professionTxt;
				this.bg_img.source = `trial_boss/ui/${bgSource}`;

				this._updateProfBossList();
				this._updateProfBossRank();
				this._updateProfBossDamage();
				this._setNextBossGpVisible(false);
				this._setDamageBarVisible(false);
				this._profBossScrollListView.node.active = true;

				// 挑战按钮
				this.challenge_trial_btn.node.active = false;
				this.challenge_server_btn.node.active = false;
				this._profBossChallengeBtn.node.active = true;
				this._updateProfBossChallengeBtn();
			}
		}

		if (this._curModuleId != MODULE_Common_Enum.ProfBoss) {
			for (let i = 1; i < 7; i++) {
				let creepCodeTmp = bossCfg[`creep${i}`];
				if (creepCodeTmp) {
					let creepCodeTmpObj = JSON.parse(creepCodeTmp);
					let creepCfgTmp = CreepLO.get(creepCodeTmpObj[0]);
					if (creepCfgTmp) {
						heroCfg = HeroLO.get(creepCfgTmp.heroId);
						break;
					}
				}
			}
		}

		if (heroCfg) {
			this.model.node.opacity = 255;

			let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroCfg.code) as HeroDataLoader;
			this.model.setLoadCompletedHandle(() => {
				this.model.play(ROLE_ACTION.DJ, true, true);
				this.model.setLoadCompletedHandle(null);
			});
			this.model.qualityLevel = MODEL_QUALITY.HIGH;
			this.model.source = heroDataLoader.model;
			this.name_lb.string = HeroModule.Ins.getHeroNameFromLo(heroCfg);

			// 技能展示
			Object.keys(SKILL_CODE).forEach((pos) => {
				let skillComp: SkillItemComponent = <SkillItemComponent>this[`skillItem_0${pos}`];
				if (Number(pos) != 0 && skillComp) {
					let skillCode = heroCfg[SKILL_CODE[pos]];
					if (skillCode) {
						skillComp.node.active = true;
						let skillItemData: ISkillItemData = {
							code: skillCode,
						};
						skillComp.data = skillItemData;
					} else {
						skillComp.node.active = false;
					}
				}
			});
		} else {
			this.name_lb.string = '';
			Object.keys(SKILL_CODE).forEach((pos) => {
				let skillComp: SkillItemComponent = <SkillItemComponent>this[`skillItem_0${pos}`];
				if (Number(pos) != 0 && skillComp) {
					skillComp.node.active = false;
				}
			});
		}

		let nextHeroCfg: HeroLO = null;
		if (this._curModuleId != MODULE_Common_Enum.ProfBoss) {
			for (let i = 1; i < 7; i++) {
				let creepCodeTmp = nextBossCfg[`creep${i}`];
				if (creepCodeTmp) {
					let creepCodeTmpObj = JSON.parse(creepCodeTmp);
					let creepCfgTmp = CreepLO.get(creepCodeTmpObj[0]);
					if (creepCfgTmp) {
						nextHeroCfg = HeroLO.get(creepCfgTmp.heroId);
						break;
					}
				}
			}
		}
		if (nextHeroCfg) {
			this.next_one_avatar_img.source = `ext-res/shuzhi/${nextBossCfg.bossAvatar}`;
			this.next_one_name_lb.string = HeroModule.Ins.getHeroNameFromLo(nextHeroCfg);
		}

		// 战令相关
		this._updateOrderBtn();
	}

	private _updateOrderBtn(): void {
		let passModule = [
			MODULE_Common_Enum.TrialBoss,
			MODULE_Common_Enum.ServerBoss,
		]
		this._btn_order.node.parent.active = passModule.includes(this._curModuleId) && ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.TrialBossOrder);
		this._lb_order_level.string = ActivityModule.Ins.getData(EActivityType_Activity_Enum.TrialBossOrder)?.level ?? 0;
	}

	private _setNextBossGpVisible(visible: boolean): void {
		this.next_one_name_lb.node.active = visible;
		this.next_boss_tip_lb.node.active = visible;
		this.next_one_avatar_img.node.active = visible;
		this._nextOneBossBg.node.active = visible;
	}

	private _setDamageBarVisible(visible: boolean): void {
		this.damage_pro_bar_scroll.node.active = visible;
		// this._damageBarBg.node.active = visible;
		//this._damageBarTipsGp.node.active = visible;
	}

	private onDataUpdate(source, args) {
		let code = args && args[0];
		if (!code || code != EActivityType_Activity_Enum.TrialBossOrder) return;

		this._updateOrderBtn();
	}

	private _updateTrialRewardList() {
		if (!this._trialModule.curBossCfg) {
			return;
		}

		this.challenge_trial_btn.node.active = true;
		this.challenge_server_btn.node.active = false;
		this._profBossChallengeBtn.node.active = false;

		// 初始化奖励列表
		let dataProvider: TrailBossRewardPackItemVo[] = [];
		let valueSection: number[] = [];
		let curTargetCfg = this._trialModule.getTrialBossTragetCfgByBossCode(this._trialModule.curBossCfg.code);
		curTargetCfg.forEach((cfg: TrialBossTargetLO, index: number) => {
			let vo = new TrailBossRewardPackItemVo();
			vo.cfg = cfg;
			vo.index = index;
			vo.module = MODULE_Common_Enum.TrialBoss;
			dataProvider.push(vo);

			valueSection.push(cfg.hurt);
		});
		this.reward_pack_list.dataProvider = dataProvider;

		// 进度条
		let lastTargetCfg: TrialBossTargetLO = curTargetCfg.get(curTargetCfg.length - 1);
		this.damage_lb.string = `${NumberFormatUtils.formatNumStyle1(this._trialModule.info.maxHurt)}`;
		this.damage_pro_bar.node.height = dataProvider.length * this.reward_pack_list.item.height + (dataProvider.length - 1) * this.reward_pack_list.content.spacingY + this.reward_pack_list.getComponent(cc.Layout).paddingBottom - this.reward_pack_list.item.height / 2;
		this.damage_pro_bar.progress.totalLength = this.damage_pro_bar.node.height;
		this.damage_pro_bar.sections = valueSection;
		this.damage_pro_bar.maxValue = lastTargetCfg.hurt;
		this.damage_pro_bar.curValue = this._trialModule.info.maxHurt;
		// 滚动进度条
		this.damage_pro_bar_scroll.scheduleOnce(() => {
			this.damage_pro_bar.node.children[0].getComponent(cc.Widget).updateAlignment();

			this.damage_pro_bar.node.parent.height = this.damage_pro_bar.node.height + this.reward_pack_list.item.height / 2;
			let halfOfheightContent = this.damage_pro_bar_scroll.node.height / 2;
			let proLen = this.damage_pro_bar.node.height * this.damage_pro_bar.progress.progress;
			if (proLen < halfOfheightContent) {
				// 进度条长度没有超过 content 一半，无需滚动
				this.damage_pro_bar_scroll.scrollToBottom(0.5);
				return;
			} else if (proLen >= this.damage_pro_bar.node.height - halfOfheightContent) {
				// 进度条快接近尾端了，直接滚动到最右边
				this.damage_pro_bar_scroll.scrollToTop(0.5);
			} else {
				this.damage_pro_bar_scroll.scrollToOffset(cc.v2(0, this.damage_pro_bar.node.height-proLen), 0.5);
			}
		});
	}

	private _updateServerRewardList() {
		let ServerBossDailyChallengeCount = Number(ConstLO.get("ServerBossDailyChallengeCount").constValue);
		this.challenge_trial_btn.node.active = false;
		this.challenge_server_btn.node.active = true;
		this._profBossChallengeBtn.node.active = false;

		if (this._serverModule.info.times == 0) {
			let costEntity: IEntityDataLoader = null;
			if (this._serverModule.info.buyTimes + 1 >= this.costCfgStore.getValueByIndex(this.costCfgStore.length - 1).num) {
				costEntity = this.costCfgStore.getValueByIndex(this.costCfgStore.length - 1).costs.entites.get(0);
			} else {
				costEntity = this.costCfgStore.getValue(this._serverModule.info.buyTimes + 1).costs.entites.get(0);
			}

			this.challenge_server_btn.costIcon.node.active = true;
			this.challenge_server_btn.costIcon.source = costEntity.icon;
			this.challenge_server_btn.costNum.string = costEntity.num + "";
		} else {
			let ServerBossDailyChallengeCount = Number(ConstLO.get("ServerBossDailyChallengeCount").constValue);
			this.challenge_server_btn.costIcon.node.active = false;
			this.challenge_server_btn.costNum.string = `${this._serverModule.info.times}/${ServerBossDailyChallengeCount}`;
		}

		if (GuildModule.Ins.isJoinGuild()) {
			UIUtils.setGrey(this.challenge_server_btn.node, false);
		} else {
			UIUtils.setGrey(this.challenge_server_btn.node, true);
		}

		// 初始化奖励列表
		let dataProvider: TrailBossRewardPackItemVo[] = [];
		let valueSection: number[] = [];
		let curTargetCfg = this._serverModule.getServerBossTragetCfgByBossCode(this._serverModule.bossInfo.code);
		curTargetCfg.forEach((cfg: ServerBossTargetLO, index: number) => {
			let vo = new TrailBossRewardPackItemVo();
			vo.cfg = cfg;
			vo.index = index;
			vo.module = MODULE_Common_Enum.ServerBoss;
			dataProvider.push(vo);

			valueSection.push(cfg.hurt);
		});
		this.reward_pack_list.dataProvider = dataProvider;

		// 进度条
		let lastTargetCfg: ServerBossTargetLO = curTargetCfg.get(curTargetCfg.length - 1);
		this.damage_lb.string = `${NumberFormatUtils.formatNumStyle1(this._serverModule.info.maxHurt)}`;
		this.damage_pro_bar.node.height = dataProvider.length * this.reward_pack_list.item.height + (dataProvider.length - 1) * this.reward_pack_list.content.spacingY + this.reward_pack_list.getComponent(cc.Layout).paddingBottom - this.reward_pack_list.item.height / 2;
		this.damage_pro_bar.progress.totalLength = this.damage_pro_bar.node.height;
		this.damage_pro_bar.sections = valueSection;
		this.damage_pro_bar.maxValue = lastTargetCfg.hurt;
		this.damage_pro_bar.curValue = this._serverModule.info.maxHurt;

		// 滚动进度条
		this.damage_pro_bar_scroll.scheduleOnce(() => {
			this.damage_pro_bar.node.children[0].getComponent(cc.Widget).updateAlignment();

			this.damage_pro_bar.node.parent.height = this.damage_pro_bar.node.height + this.reward_pack_list.item.height / 2;
			let halfOfheightContent = this.damage_pro_bar_scroll.node.height / 2;
			let proLen = this.damage_pro_bar.node.height * this.damage_pro_bar.progress.progress;
			if (proLen < halfOfheightContent) {		
				// 进度条长度没有超过 content 一半，无需滚动
				this.damage_pro_bar_scroll.scrollToBottom(0.5);
				return;
			} else if (proLen >= this.damage_pro_bar.node.height - halfOfheightContent) {
				// 进度条快接近尾端了，直接滚动到最右边
				this.damage_pro_bar_scroll.scrollToTop(0.5);
			} else {
				this.damage_pro_bar_scroll.scrollToOffset(cc.v2(0, this.damage_pro_bar.node.height-proLen), 0.5);
			}
		});
	}

	private _updateProfBossList(): void {
		let map: { [id: number]: { itemBgSource: string, bossImgSource: string, bossName: string, openTime: string } } = {};
		ProfBossLO.store.foreach((day, cfg) => {
			let bossList: number[][] = JSON.parse(cfg.profession);
			if (bossList?.length) {
				let bossAvatarBehindList: string[] = JSON.parse(cfg.bossAvatarBehind);
				let bossAvatarList: string[] = JSON.parse(cfg.bossAvatar);
				let creepList: number[][][] = JSON.parse(cfg.creep);
				bossList.forEach((boss, index) => {
					let moduleId = boss[0];
					if (!map[moduleId]) {
						let bossName: string = '';
						if (creepList[index]) {
							let creepCode = creepList[index][1][0];
							let creepCfg = CreepLO.get(creepCode);
							if (creepCfg) {
								let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, creepCfg.heroId) as HeroDataLoader;
								bossName = heroDataLoader.name ?? '';
							}
						}
						map[moduleId] = {
							itemBgSource: bossAvatarBehindList[index] ? `profBoss/ui/auto/${bossAvatarBehindList[index]}` : '',
							bossImgSource: bossAvatarList[index] ? `ext-res/shuzhi/${bossAvatarList[index]}` : '',
							bossName: bossName,
							openTime: '',
						}
					}

					map[moduleId].openTime += `${TimerManager.Ins.num2week[day]}、`;
				});
			}
		})

		let curBossModuleId: number = this._profModule.curBossFormationInfo.moduleId;
		let listData: IProfBossMainViewBossItemData[] = [];
		for (let key in map) {
			let info = map[key];
			let openTimeStr = info.openTime;
			let moduleId = +key;
			listData.push({
				itemBgSource: info.itemBgSource,
				bossImgSource: info.bossImgSource,
				bossName: info.bossName,
				openTime: openTimeStr.slice(0, openTimeStr.length - 1) + i18n('开启'),
				gray: curBossModuleId != moduleId,
			})
		}
		this._profBossList.dataProvider = listData;
	}

	private _updateProfBossChallengeBtn(): void {
		let bossIndex = this._profModule.curBossIndex;
		if (bossIndex) {
			this._profBossChallengeBtn.node.active = true;

			let surplusChallengeTimes = this._profModule.getSurplusChallengeTimes();
			if (surplusChallengeTimes <= 0) {
				let costEntity: IEntityDataLoader = null;
				let buyTimes = this._profModule.info?.buyTimes ?? 0;
				if (buyTimes + 1 >= this.profCostCfgStore.getValueByIndex(this.profCostCfgStore.length - 1).num) {
					costEntity = this.profCostCfgStore.getValueByIndex(this.profCostCfgStore.length - 1).costs.entites.get(0);
				} else {
					costEntity = this.profCostCfgStore.getValue(buyTimes + 1).costs.entites.get(0);
				}

				this._profBossChallengeBtn.costIcon.node.active = true;
				this._profBossChallengeBtn.costIcon.source = costEntity.icon;
				this._profBossChallengeBtn.costNum.string = costEntity.num + "";
			} else {
				this._profBossChallengeBtn.costIcon.node.active = false;
				this._profBossChallengeBtn.costNum.string = `${surplusChallengeTimes}/${this._profModule.MaxChallengeTimes}`;
			}

			if (!this._profModule.isFighting) {
				let isOpen = this._profModule.isOpen();
				UIUtils.setGrey(this._profBossChallengeBtn.node, !isOpen);
			}
		} else {
			this._profBossChallengeBtn.node.active = false;
		}
	}

	private _updateProfBossRank(): void {
		RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeProfBossDayRank, RankingSubType_Ranking_Enum.Zero, 0, (info: GetCommonRankR_Ranking_S2C) => {
			this.rank_lb.string = info?.selfRank?.rank > 0 ? info.selfRank.rank + "" : i18n("未上榜");
		});
	}

	private _updateProfBossDamage(): void {
		let maxHurt = this._profModule.info?.damage ?? 0;
		this.damage_lb.string = `${NumberFormatUtils.formatNumStyle1(maxHurt)}`;
	}

	/**
	 * 结束倒计时
	 */
	private _updateTrialTimer() {
		// 野外boss倒计时
		this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
		this._overDate.setFullYear(this._curDate.getFullYear(), this._curDate.getMonth(), this._curDate.getDate());
		this._overDate.setHours(this._entranceTime[0][1][0], this._entranceTime[0][1][1], this._entranceTime[0][1][2]);
		// this._overDate.setMinutes();
		// this._overDate.setSeconds();
		this.countdown_lb_0.string = i18n`${TimerManager.Ins.getFormatBySecond3(Math.ceil((this._overDate.getTime() - this._curDate.getTime()) / 1000))}后消失`;

		// 世界Boss倒计时
		this._curDate.setTime((TimerManager.Ins.getServerTime(false) - this.DelayTime) * 1000);
		// if (this._curDate.getDay() == 0 && this._curDate.getHours() >= 23) {
		// 	this.countdown_lb_1.string = "休战中";
		// } else {
		let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();
		let remain = TimerManager.Ins.getFormatBySecond3(Mathf.clamp(7 - curDay, 0, Number.MAX_VALUE) * 24 * 60 * 60 + (24 * 60 * 60 - this._curDate.getHours() * 60 * 60 - this._curDate.getMinutes() * 60 - this._curDate.getSeconds()));
		if (!GuildModule.Ins.isJoinGuild() || this._serverModule.guildInfo?.warId == 0) {
			this.countdown_lb_1.string = remain + i18n("开启下一期");
		} else {
			this.countdown_lb_1.string = remain + i18n("后消失");
		}
		// }

		// 秘境boss倒计时
		let profBossPassInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfBoss, false);
		if (profBossPassInfo.allow) {
			this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
			let openTimeJsonString = ConstLO.get('ProfBossEntryOpenTime')?.constValue ?? '';
			let openTimeConfig: number[][] = JSON.parse(openTimeJsonString);
			this._overDate.setHours(openTimeConfig[1][0], openTimeConfig[1][1], openTimeConfig[1][2]);
			let surTime = Math.ceil((this._overDate.getTime() - this._curDate.getTime()) / 1000);
			if (surTime > 0) {
				this.countdown_lb_2.string = i18n`${TimerManager.Ins.getFormatBySecond3(surTime)}后消失`;
			} else {
				this._overDate.setHours(24, 0, 0);
				this._overDate.setHours(openTimeConfig[0][0], openTimeConfig[0][1], openTimeConfig[0][2]);
				surTime = Math.floor((this._overDate.getTime() - this._curDate.getTime()) / 1000);
				this.countdown_lb_2.string = i18n`${TimerManager.Ins.getFormatBySecond3(surTime)}开启下一期`;
			}
		} else {
			this.countdown_lb_2.string = profBossPassInfo.ext.tips;
		}
	}

	/**
	 * 展示奖励预览
	 * @param vo
	 */
	private _showRewardPop(vo: TrailBossRewardPackItemVo) {
		if (!vo) {
			return;
		}

		this._vo = vo;

		this.reward_pop_panel.active = true;

		let rewards = vo.cfg.reward.entites.getArray();
		if (vo.cfg.extraReward) {
			let ret = {
				condition: undefined,
				id: undefined,
				allow: true,
				isCurLevelUnlock: false,
				ext: {
					tips: undefined,
					requestLevel: undefined,
					viplevel: undefined,
					openDt: undefined,
					lockType: undefined,
					needOpen: undefined,
				},
			};
			UnlockMgr.Ins.checkPassForInfo(JSON.parse(vo.cfg.extraCondition), ret);
			if (ret.allow) {
				rewards = rewards.concat(vo.cfg.extraReward.entites.getArray());
			}
		}
		this.reward_pre_list.dataProvider = rewards;

		let packItemNode = this.reward_pack_list.getItemNodeByIndex(vo.index);

		this.reward_pre_node.width = (this.reward_pre_list.item.width * this.reward_pre_list.dataProvider.length + (this.reward_pre_list.dataProvider.length - 1) * this.reward_pre_list.node.getComponent(cc.Layout).spacingX) * this.reward_pre_list.node.scale + 100;
		if (this.reward_pre_node.width < 360) {
			this.reward_pre_node.width = 360;
		}
		// 设置奖励框位置，并且约束其不超过屏幕
		let halfOfPrewidth = this.reward_pre_node.width / 2;
		let halfOfRootwidth = this.root.width / 2;
		let minX = -(halfOfRootwidth - halfOfPrewidth);
		let maxX = halfOfRootwidth - halfOfPrewidth;
		let itemNodePos2RootPos = this.reward_pop_panel.convertToNodeSpaceAR(packItemNode.convertToWorldSpaceAR(cc.v2(0, 0)));

		let preNodeX = itemNodePos2RootPos.x - halfOfPrewidth - packItemNode.width / 2 + 10;
		if (preNodeX < minX) {
			preNodeX = itemNodePos2RootPos.x + halfOfPrewidth + packItemNode.width / 2 - 10;
		}
		// this.reward_pre_node.x = Mathf.clamp(itemNodePos2RootPos.x, minX, maxX); // 约束其不超过屏幕
		this.reward_pre_node.x = preNodeX;
		this.reward_pre_node.y = itemNodePos2RootPos.y + 60;
	}

	private _clearInternal() {
		if (this._countDownTimer) {
			TimeMgr.Ins.remove(this._countDownTimer);
			this._countDownTimer = 0;
		}
	}

	protected onClose(): void {
		super.onClose();

		this._vo = null;
		this._trialModule.isFighting = false;
		this._serverModule.isFighting = false;
		this._profModule.isFighting = false;
		UIUtils.setGrey(this.challenge_trial_btn.node, false);
		UIUtils.setGrey(this.challenge_server_btn.node, false);
		UIUtils.setGrey(this._profBossChallengeBtn.node, false);

		this._curModuleId = -1;

		this._clearInternal();
		if (this._resetTimer > 0) {
			TimeMgr.Ins.remove(this._resetTimer);
			this._resetTimer = 0;
		}
	}
}
