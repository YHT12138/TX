import { ConstLO } from "../../config/ConstLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C, SimpleHero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GuildWarStatus_Guild_Enum, GuildWarType_Guild_Enum } from "../../proxy/proto/GuildProto";
import { GetBattleDetailR_GuildWar_S2C, RouteBattleRecord_GuildWar_S2C, StatusInfo_GuildWar_S2C, WarBattleInfo_GuildWar_S2C, WarPlayerEntity_GuildWar_S2C } from "../../proxy/proto/GuildWarProto";
import { GetCommonRankR_Ranking_S2C, GetCommonRank_Ranking_C2S, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBaseView } from "../guild/GuildBaseView";
import { GuildModule } from "../guild/GuildModule";
import { HeroFormationView } from "../hero/HeroFormationView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { RankModule } from "../rank/RankModule";
import { RankEventType } from "../rank/types/RankEventType";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { ShopMgr } from "../shop/ShopMgr";
import { GuildWarBattleMgr } from "./battle/GuildWarBattleMgr";
import { GuildWarFightDetailView } from "./GuildWarFightDetailView";
import { GuildWarFightInfoView } from "./GuildWarFightInfoView";
import { GuildWarFormationShowView, IGuildWarFormationShowViewData } from "./GuildWarFormationShowView";
import { GuildWarMemberView } from "./GuildWarMemberView";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarPeakednessView } from "./GuildWarPeakednessView";
import { GuildWarResultView } from "./GuildWarResultView";
import { GuildWarScheduleView } from "./GuildWarScheduleView";
import { GuildWarMainFightingInfoSubView } from "./guildWarSubView/GuildWarMainFightingInfoSubView";
import { GuildWarMainFormatBtnSubView } from "./guildWarSubView/GuildWarMainFormatBtnSubView";
import { GuildWarMainLightingSubView } from "./guildWarSubView/GuildWarMainLightingSubView";
import { GuildWarMainTopSubView } from "./guildWarSubView/GuildWarMainTopSubView";
import { GuildWarEventType } from "./types/GuildWarEventType";
import { GuildWarResultViewCacheType, PhaseNameMap } from "./types/GuildWarType";
import { GuildWarFightDetailViewVo } from "./vos/GuildWarFightDetailViewVo";
import { GuildWarMemberViewVo } from "./vos/GuildWarMemberViewVo";
import { GuildWarResultViewVo } from "./vos/GuildWarResultViewVo";

const ResMap = {
	gj_img_hongshuijing: { name: "gj_img_hongshuijing", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing" }, // 红魂火
	gj_img_hongshuijing2: { name: "gj_img_hongshuijing2", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing2" }, // 废红魂火
	gj_img_hongshuijing3: { name: "gj_img_hongshuijing3", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing3" }, // 废红塔
	gj_img_hongta: { name: "gj_img_hongta", path: "guild_war/ui/ui_atlas/gj_img_hongta" }, // 红塔
	gj_img_lanshuijing: { name: "gj_img_lanshuijing", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing" }, // 蓝魂火
	gj_img_lanshuijing2: { name: "gj_img_lanshuijing2", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing2" }, // 废蓝魂火
	gj_img_lanshuijing3: { name: "gj_img_lanshuijing3", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing3" }, // 废蓝塔
	gj_img_lanta: { name: "gj_img_lanta", path: "guild_war/ui/ui_atlas/gj_img_lanta" }, // 蓝塔
	gj_img_hongdian1: { name: "gj_img_hongdian1", path: "guild_war/ui/ui_atlas/gj_img_hongdian1" }, // 分数红亮点
	gj_img_hongdian2: { name: "gj_img_hongdian2", path: "guild_war/ui/ui_atlas/gj_img_hongdian2" }, // 分数红底
	gj_img_landian1: { name: "gj_img_landian1", path: "guild_war/ui/ui_atlas/gj_img_landian1" }, // 分数蓝亮点
	gj_img_landian2: { name: "gj_img_landian2", path: "guild_war/ui/ui_atlas/gj_img_landian2" }, // 分数蓝底

	ui_fangyutaguangyun_lang: { name: "ui_fangyutaguangyun_lang", path: "guild_war/spine/eff/ui_fangyutaguangyun_lang" },
	ui_fangyutaguangyun_hong: { name: "ui_fangyutaguangyun_hong", path: "guild_war/spine/eff/ui_fangyutaguangyun_hong" },
	ui_feixuranshao_1: { name: "ui_feixuranshao_1", path: "guild_war/spine/eff/ui_feixuranshao_1" },
	ui_shuijingguangyun_hong: { name: "ui_shuijingguangyun_hong", path: "guild_war/spine/eff/ui_shuijingguangyun_hong" },
	ui_shuijingguangyun_lang: { name: "ui_shuijingguangyun_lang", path: "guild_war/spine/eff/ui_shuijingguangyun_lang" },
	ui_fangyutabaoza_hong: { name: "ui_fangyutabaoza_hong", path: "guild_war/spine/eff/ui_fangyutabaoza_hong" },
	ui_fangyutabaoza_lang: { name: "ui_fangyutabaoza_lang", path: "guild_war/spine/eff/ui_fangyutabaoza_lang" },
	ui_shuijingbaoza_hong: { name: "ui_shuijingbaoza_hong", path: "guild_war/spine/eff/ui_shuijingbaoza_hong" },
	ui_shuijingbaoza_lang: { name: "ui_shuijingbaoza_lang", path: "guild_war/spine/eff/ui_shuijingbaoza_lang" },
};

@RefClass
export class GuildWarMain2View extends GuildBaseView {
	private readonly RouteNum = 3;
	private readonly OpenResultViewDelayTimer = 4;
	private readonly GuildWarResultViewCache = "GuildWarResultViewCache";

	private cur_phase_lb: cc.Label;
	private next_phase_count_down_lb: cc.Label;
	private help_btn: CommonButtonComponent;
	private apply_btn: CommonButtonComponent;
	private back_btn: CommonButtonComponent;
	private format_btn: CommonButtonComponent;
	private schedule_btn: CommonButtonComponent;
	private war_log_btn: CommonButtonComponent;
	private battle_team_btn: CommonButtonComponent;
	private shop_btn: CommonButtonComponent;
	private rank_btn: CommonButtonComponent;
	private peakedness_btn: CommonButtonComponent;
	private cur_round_lb: cc.Label;
	private open_member_node_2: cc.Node;


	private _module: GuildWarModule = GuildWarModule.Ins;
	// 主循环
	private _mainLoopTimer: number = 0;
	// 当前阶段信息
	private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;
	// 打开结算界面计时器
	private _openResuleViewtimer: number = 0;

	private battleMgr = new GuildWarBattleMgr();
	private guildWarMainTopSubView: GuildWarMainTopSubView = undefined;
	private guildWarMainFightingInfoSubView: GuildWarMainFightingInfoSubView = undefined;
	private guildWarMainFormatBtnSubView: GuildWarMainFormatBtnSubView = undefined;
	private guildWarMainLightingSubView: GuildWarMainLightingSubView = undefined;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_main_view_2";
		this.guildWarMainTopSubView = new GuildWarMainTopSubView();
		this.guildWarMainFightingInfoSubView = new GuildWarMainFightingInfoSubView();
		this.guildWarMainFormatBtnSubView = new GuildWarMainFormatBtnSubView();
		this.guildWarMainLightingSubView = new GuildWarMainLightingSubView();
	}

	public init(root: cc.Node) {
		super.init(root);
		this.cur_phase_lb = this.ResBase.getComponent("cur_phase_lb", cc.Label);
		this.next_phase_count_down_lb = this.ResBase.getComponent("next_phase_count_down_lb", cc.Label);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.apply_btn = this.ResBase.getComponent("apply_btn", CommonButtonComponent);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.format_btn = this.ResBase.getComponent("format_btn", CommonButtonComponent);
		this.schedule_btn = this.ResBase.getComponent("schedule_btn", CommonButtonComponent);
		this.war_log_btn = this.ResBase.getComponent("war_log_btn", CommonButtonComponent);
		this.battle_team_btn = this.ResBase.getComponent("battle_team_btn", CommonButtonComponent);
		this.shop_btn = this.ResBase.getComponent("shop_btn", CommonButtonComponent);
		this.rank_btn = this.ResBase.getComponent("rank_btn", CommonButtonComponent);
		this.peakedness_btn = this.ResBase.getComponent("peakedness_btn", CommonButtonComponent);
		this.cur_round_lb = this.ResBase.getComponent("cur_round_lb", cc.Label);
		this.open_member_node_2 = this.ResBase.getNode("open_member_node_2");

		this.guildWarMainTopSubView.init(this.root);
		this.guildWarMainFightingInfoSubView.init(this.root);
		this.guildWarMainFormatBtnSubView.init(this.root);
		this.guildWarMainLightingSubView.init(this.root);
		this.battleMgr.init(this.root);
	}

	public initRunData(args?: any) {
		this._curPhaseInfo = this._module.getCurPhaseInfo();

		// 主循环
		if (this._mainLoopTimer > 0) {
			TimeMgr.Ins.remove(this._mainLoopTimer);
			this._mainLoopTimer = 0;
		}
		this._mainLoop();
		this._mainLoopTimer = TimeMgr.Ins.callInterval(1, this._mainLoop.bind(this));

		this.guildWarMainTopSubView.initRunData(args);
		this.guildWarMainFightingInfoSubView.initRunData(args);
		this.guildWarMainFormatBtnSubView.initRunData(args);
		this.guildWarMainLightingSubView.initRunData(args);

		super.initRunData(args);

		// 弹出奖励界面 
		this._openResult();
	}

	public show(): void {
		this.guildWarMainTopSubView.show();
		this.guildWarMainFightingInfoSubView.show();
		this.guildWarMainFormatBtnSubView.show();
		this.guildWarMainLightingSubView.show();
		super.show()
	}

	protected addEvents() {
		super.addEvents();
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.apply_btn.addListener(BtnEventType.OnTouchEnd, this._onApplyBtnTouchEndHandler, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.format_btn.addListener(BtnEventType.OnTouchEnd, this._onFormatBtnTouchEndHandler, this);
		this.schedule_btn.addListener(BtnEventType.OnTouchEnd, this._onScheduleBtnTouchEndHandler, this);
		this.war_log_btn.addListener(BtnEventType.OnTouchEnd, this._onWarLogBtnTouchEndHandler, this);
		this.battle_team_btn.addListener(BtnEventType.OnTouchEnd, this._onBattleTeamBtnTouchEndHandler, this);
		this.shop_btn.addListener(BtnEventType.OnTouchEnd, this._onShopBtnTouchEndHandler, this);
		this.rank_btn.addListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);
		this.peakedness_btn.addListener(BtnEventType.OnTouchEnd, this._onPeakednessBtnTouchEndHandler, this);
		this.open_member_node_2.on(cc.Node.EventType.TOUCH_END, this._openMemberView, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildWarApply, this.apply_btn.node, { scale: 0.75, x: 62, y: 26 });
		GuildWarModule.Ins.addListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
		GuildWarModule.Ins.addListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
		GuildWarModule.Ins.addListener(GuildWarEventType.GuildWarOver, this._onGuildWarOverHandler, this);
		RankModule.Ins.addListener(RankEventType.GetRankList, this._onGetRankListHandler, this);

		this.battleMgr.addEvents();
	}

	protected removeEvents() {
		super.removeEvents();
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.apply_btn.removeListener(BtnEventType.OnTouchEnd, this._onApplyBtnTouchEndHandler, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.format_btn.removeListener(BtnEventType.OnTouchEnd, this._onFormatBtnTouchEndHandler, this);
		this.schedule_btn.removeListener(BtnEventType.OnTouchEnd, this._onScheduleBtnTouchEndHandler, this);
		this.war_log_btn.removeListener(BtnEventType.OnTouchEnd, this._onWarLogBtnTouchEndHandler, this);
		this.battle_team_btn.removeListener(BtnEventType.OnTouchEnd, this._onBattleTeamBtnTouchEndHandler, this);
		this.shop_btn.removeListener(BtnEventType.OnTouchEnd, this._onShopBtnTouchEndHandler, this);
		this.rank_btn.removeListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandler, this);
		this.peakedness_btn.removeListener(BtnEventType.OnTouchEnd, this._onPeakednessBtnTouchEndHandler, this);
		this.open_member_node_2.off(cc.Node.EventType.TOUCH_END, this._openMemberView, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildWarApply);
		GuildWarModule.Ins.removeListener(GuildWarEventType.GuildWarStatusUpdate, this._onGuildWarStatusUpdateHandler, this);
		GuildWarModule.Ins.removeListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
		GuildWarModule.Ins.removeListener(GuildWarEventType.GuildWarOver, this._onGuildWarOverHandler, this);
		RankModule.Ins.removeListener(RankEventType.GetRankList, this._onGetRankListHandler, this);

		this.battleMgr.removeEvents();
	}

	/**打开玩法说明 */
	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: MODULE_Common_Enum.GuildWar,
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

	/**报名 */
	private _onApplyBtnTouchEndHandler() {
		if (this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.Adjust) {
			return;
		}

		if (this._module.self.selfEnrolled) {
			PopMgr.Ins.show(i18n("当前已报名"));
			return;
		}

		if (this._module.lastEnroll.guildId && this._module.lastEnroll.guildId != GuildModule.Ins.playerGuildDetail?.guild?.id) {
			let GuildWarEnrollDiffGuildDtLimit = Number(ConstLO.get("GuildWarEnrollDiffGuildDtLimit").constValue);
			let serverTime = TimerManager.Ins.getServerTime();
			if (this._module.lastEnroll.dt + GuildWarEnrollDiffGuildDtLimit > serverTime) {
				PopMgr.Ins.show(i18n`需要${TimerManager.Ins.getFormatBySecond3(this._module.lastEnroll.dt + GuildWarEnrollDiffGuildDtLimit - serverTime)}后才能加入冠军联赛`);
				return;
			}
		}

		GuildWarProxy.Ins.EnrollRequest([]);
	}


	/**点击返回 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	/**打开布阵 */
	private _onFormatBtnTouchEndHandler() {
		if (!this._module.self.selfEnrolled) {
			PopMgr.Ins.show(i18n("请您先报名参加联赛，才可进行布阵。"));
			return;
		}

		if (this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.Adjust) {
			let entity: WarPlayerEntity_GuildWar_S2C = null;
			for (let i = 0, routeLen = this._module.self.routes.length; i < routeLen; i++) {
				let routeInfo = this._module.self.routes.get(i);
				for (let j = 0, entityLen = routeInfo?.entities?.length || 0; j < entityLen; j++) {
					let entityTmp = routeInfo.entities.get(j);
					if (entityTmp.baseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
						entity = entityTmp;
						break;
					}
				}

				if (entity != null) {
					break;
				}
			}

			let heroList: List<Hero_GameDef_S2C> = new List<Hero_GameDef_S2C>();
			entity?.heroList?.forEach((heroInfo: SimpleHero_GameDef_S2C, index: number) => {
				let hero: Hero_GameDef_S2C = {
					uuid: index + "",
					code: heroInfo.code,
					level: heroInfo.level,
					pos: heroInfo.pos,
					starLevel: heroInfo.starLevel,
					dermaCode: heroInfo.dermaCode,
					attr: undefined,
					skillList: undefined,
					haloAttr: undefined,
				};
				heroList.add(hero);
			});

			let viewVo: IGuildWarFormationShowViewData = {
				heroList: heroList,
				onClickItemCb: () => {
					PopMgr.Ins.show(i18n("您该轮联赛阵容已锁定，无法进行操作"));
				},
			};
			UIMgr.Ins.open(GuildWarFormationShowView, UILayerType.View, viewVo);
		} else {
			UIMgr.Ins.open(HeroFormationView, UILayerType.View);
		}
	}

	/**打开赛程表 */
	private _onScheduleBtnTouchEndHandler() {
		UIMgr.Ins.open(GuildWarScheduleView, UILayerType.View);
	}

	/**打开战斗日志 */
	private _onWarLogBtnTouchEndHandler() {
		if (this._curPhaseInfo.status >= GuildWarStatus_Guild_Enum.Battle) {
			GuildWarProxy.Ins.GetBattleRecordRequest([this._GetBattleRecordHandler.bind(this)]);
		} else {
			this._openGuildWarFightDetailView();
		}
	}

	private _GetBattleRecordHandler() {
		this._openGuildWarFightDetailView();
	}

	private _openGuildWarFightDetailView() {
		let curRoundPhaseTiemInfo = this._module.curRoundPhaseTiemInfo;
		if (this._curPhaseInfo.status < GuildWarStatus_Guild_Enum.Battle && curRoundPhaseTiemInfo.roundNum > 1) {
			// let c2s: GetBattleDetail_GuildWar_C2S = new GetBattleDetail_GuildWar_C2S();
			// c2s.guildId = GuildModule.Ins.playerGuildDetail.guild.id;
			// c2s.round = this._module.curRoundPhaseTiemInfo.roundNum - 1;
			// GuildWarProxy.Ins.GetBattleDetailRequest(c2s, [this._onGetBattleDetailHandler.bind(this)]);
			this._module.getBattleDetailByRound(GuildModule.Ins.playerGuildDetail.guild.id, this._module.curRoundPhaseTiemInfo.roundNum - 1, this._onGetBattleDetailHandler.bind(this));
		} else {
			let viewVo: GuildWarFightDetailViewVo = new GuildWarFightDetailViewVo();
			viewVo.records = this._module.myRecords;
			viewVo.leftGuildId = GuildModule.Ins.playerGuildDetail?.guild?.id;
			viewVo.rightGuildId = this._module.opponent.guild?.id;
			viewVo.isNeedCal = true;
			viewVo.isShowLeftNum = curRoundPhaseTiemInfo.roundNum > 1 || this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle;
			viewVo.round = this._module.curRoundPhaseTiemInfo.roundNum;
			UIMgr.Ins.open(GuildWarFightDetailView, UILayerType.View, viewVo);
		}
	}

	private _onGetBattleDetailHandler(s2c: GetBattleDetailR_GuildWar_S2C) {
		let records = this._curPhaseInfo.status >= GuildWarStatus_Guild_Enum.LockTeam && this._curPhaseInfo.status < GuildWarStatus_Guild_Enum.Battle ? new List<RouteBattleRecord_GuildWar_S2C>() : s2c.records;

		let viewVo: GuildWarFightDetailViewVo = new GuildWarFightDetailViewVo();
		viewVo.records = records;
		viewVo.leftGuildId = s2c.left?.guild?.id;
		viewVo.rightGuildId = s2c.right?.guild?.id;
		viewVo.leftNums_l = s2c.left?.leftNums;
		viewVo.leftNums_r = s2c.right?.leftNums;
		viewVo.isNeedCal = false;
		viewVo.isShowLeftNum = this._curPhaseInfo.status < GuildWarStatus_Guild_Enum.LockTeam;
		viewVo.round = this._module.curRoundPhaseTiemInfo.roundNum - 1;
		UIMgr.Ins.open(GuildWarFightDetailView, UILayerType.View, viewVo);
	}

	/**打开战况 */
	private _onBattleTeamBtnTouchEndHandler() {
		GuildWarProxy.Ins.GetBattleListRequest([this._GetBattleListHandler.bind(this)]);
	}

	private _GetBattleListHandler() {
		UIMgr.Ins.open(GuildWarFightInfoView, UILayerType.View);
	}

	/**打开奖励 */
	private _onShopBtnTouchEndHandler() {
		ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeDerma });
	}

	/**排行榜 */
	private _onRankBtnTouchEndHandler() {
		if (this._module.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
			UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "GuildWarRankPeak" });
		} else {
			UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "GuildWarRank" });
		}
	}

	/**巅峰赛 */
	private _onPeakednessBtnTouchEndHandler() {
		if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Close) {
			PopMgr.Ins.show(i18n("赛区尚未匹配"));
			return;
		}

		let self = this;
		RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeGuildWarScorePeak, RankingSubType_Ranking_Enum.Zero, 0, (info: GetCommonRankR_Ranking_S2C) => {
			if (!info || !self.isFocus || !self.root || !info.ranks) {
				return;
			}

			UIMgr.Ins.open(GuildWarPeakednessView, UILayerType.View);
		});
	}

	/**
	 * 打开对方成员列表
	 */
	private _openMemberView() {
		if (!this._module.opponent?.guild) {
			return;
		}

		let vo: GuildWarMemberViewVo = new GuildWarMemberViewVo();
		vo.guild = this._module.opponent.guild;
		UIMgr.Ins.open(GuildWarMemberView, UILayerType.View, vo);
	}

	private _onGuildWarStatusUpdateHandler(target: GuildWarModule, args: [GuildWarStatus_Guild_Enum, GuildWarStatus_Guild_Enum]) {
		let lastStatus = args[0];
		let curStatus = args[1];

		this._curPhaseInfo = this._module.getCurPhaseInfo();

		GuildWarProxy.Ins.GetAllRoundStatusDtRequest([]);
		GuildWarProxy.Ins.GetGuildWarInfoRequest([]);

		switch (curStatus) {
			//蝶屋报名阶段
			case GuildWarStatus_Guild_Enum.Close: {
				this.close(true);
				break;
			}
			//赛区匹配阶段
			case GuildWarStatus_Guild_Enum.ZoneMatch: {
				break;
			}
			//公会匹配阶段
			case GuildWarStatus_Guild_Enum.GuildMatch: {
				break;
			}
			//报名布阵阶段
			case GuildWarStatus_Guild_Enum.Adjust: {
				break;
			}
			//锁阵容时间
			case GuildWarStatus_Guild_Enum.LockTeam: {
				break;
			}
			//战斗阶段
			case GuildWarStatus_Guild_Enum.Battle: {
				GuildWarProxy.Ins.GetBattleRecordRequest([]);
				GuildWarProxy.Ins.GetBattleListRequest([]);
				break;
			}
			//结算阶段
			case GuildWarStatus_Guild_Enum.Account: {
				break;
			}
			//休战阶段
			case GuildWarStatus_Guild_Enum.Relax: {
				break;
			}
		}
	}

	private _onSelfGuildInfoUpdateHandler() {
		this._updateInfo();
	}

	private _onGuildWarOverHandler() {

		// 打开战斗结算界面
		this._clearOpenResuleViewTimer();
		this._openResuleViewtimer = TimeMgr.Ins.callLater(this.OpenResultViewDelayTimer, () => {
			this._clearOpenResuleViewTimer();
			this._openResult();
		});
	}

	/**
	 * 获取排行榜回调
	 * @param target
	 * @param args
	 */
	private _onGetRankListHandler(target: RankModule, args: [GetCommonRank_Ranking_C2S, GetCommonRankR_Ranking_S2C]) {
		let c2s: GetCommonRank_Ranking_C2S = args[0];
		let s2c: GetCommonRankR_Ranking_S2C = args[1];

		if (c2s.rankType != RankingType_Ranking_Enum.RankingTypeGuildWarScorePeak) {
			return;
		}

		// 兼容更出去巅峰赛排行时，未有升降级机制而导致没有排行榜的情况
		if (s2c.err == 11545) {
			PopMgr.Ins.show(i18n("该赛区尚未开启"));
		}
	}


	private _updateInfo() {
		if (this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.GuildMatch) {
			this.apply_btn.node.active = true;
			UIUtils.setGrey(this.apply_btn.node, false);
			// 报名按钮
			if (this._module.self?.selfEnrolled) {
				this.apply_btn.color = BTN_COLOR.BLUE;
				this.apply_btn.label.string = "已报名";
			} else {
				if (this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.Adjust) {
					this.apply_btn.color = BTN_COLOR.GRAY;
					this.apply_btn.label.string = "未报名";
				} else {
					this.apply_btn.color = BTN_COLOR.YELLOW;
					this.apply_btn.label.string = "报名";
				}

				if (this._module.lastEnroll.guildId && this._module.lastEnroll.guildId != GuildModule.Ins.playerGuildDetail?.guild?.id) {
					this.apply_btn.label.string = "报名";
					UIUtils.setGrey(this.apply_btn.node, true);
				}

				UIUtils.setGrey(this.apply_btn.node, false);
			}
		} else {
			this.apply_btn.node.active = false;
		}

		this.cur_round_lb.string = `第${this._module.curRoundPhaseTiemInfo.roundNum}轮`;
		this.cur_phase_lb.string = i18n`当前${PhaseNameMap[this._curPhaseInfo.status]}进行中`;

		let nextPhaseInfo: StatusInfo_GuildWar_S2C = this._module.getCurPhaseInfoByTime(this._curPhaseInfo.endDt + 10);
		this.next_phase_count_down_lb.string = i18n`${TimerManager.Ins.getFormatBySecond1(nextPhaseInfo.startDt - TimerManager.Ins.getServerTime())}进入${PhaseNameMap[nextPhaseInfo.status]}`;
	}

	private _mainLoop() {
		if (this.battleMgr) {
			this.battleMgr.mainLoop();
		}

		if (this.guildWarMainTopSubView?.isInit) {
			this.guildWarMainTopSubView.mainLoop();
		}

		if (this.guildWarMainFightingInfoSubView?.isInit) {
			this.guildWarMainFightingInfoSubView.mainLoop();
		}

		if (this.guildWarMainFormatBtnSubView?.isInit) {
			this.guildWarMainFormatBtnSubView.mainLoop();
		}

		if (this.guildWarMainLightingSubView?.isInit) {
			this.guildWarMainLightingSubView.mainLoop();
		}

		let curPhaseInfo: StatusInfo_GuildWar_S2C = this._module.getCurPhaseInfoByTime(TimerManager.Ins.getServerTime());
		if (curPhaseInfo.status != this._curPhaseInfo.status) {
			GuildWarModule.Ins.dispatchEvent(GuildWarEventType.GuildWarStatusUpdate, this._curPhaseInfo.status, curPhaseInfo.status);
			this._curPhaseInfo = curPhaseInfo;
		}

		this._updateInfo();
	}

	private _clearMainLoop() {
		if (this._mainLoopTimer > 0) {
			TimeMgr.Ins.remove(this._mainLoopTimer);
			this._mainLoopTimer = 0;
		}
	}

	private _clearOpenResuleViewTimer() {
		if (this._openResuleViewtimer > 0) {
			TimeMgr.Ins.remove(this._openResuleViewtimer);
			this._openResuleViewtimer = 0;
		}
	}

	protected onClose() {
		this._clearMainLoop();
		this._clearOpenResuleViewTimer();
		super.onClose();
	}

	public hide(): void {
		this.guildWarMainTopSubView.hide();
		this.guildWarMainFightingInfoSubView.hide();
		this.guildWarMainFormatBtnSubView.hide();
		this.guildWarMainLightingSubView.hide();
		super.hide();
	}

	protected onDestroy(): void {
		this.guildWarMainTopSubView.dispose();
		this.guildWarMainFightingInfoSubView.dispose();
		this.guildWarMainFormatBtnSubView.dispose();
		this.guildWarMainLightingSubView.dispose();
		this.battleMgr.dispose();
		super.onDestroy();
	}

	private _openResult() {
		let curRoundPhaseTiemInfo = this._module.curRoundPhaseTiemInfo;

		if (!curRoundPhaseTiemInfo) {
			return;
		}

		// 当前所在轮次开始时间
		let curRoundStartDt = curRoundPhaseTiemInfo.sInfos.get(0).startDt;
		// 缓存数据
		let GuildWarResultViewCache: GuildWarResultViewCacheType = UserCacheMgr.Ins.getData(this.GuildWarResultViewCache);
		// 是否需要打开结算界面
		let isOpen = false;

		// 第一轮忽略上周期的结果
		if (curRoundPhaseTiemInfo.roundNum == 1 && GuildWarResultViewCache && GuildWarResultViewCache.startDt != curRoundStartDt) {
			GuildWarResultViewCache = {
				round: curRoundPhaseTiemInfo.roundNum,
				startDt: curRoundPhaseTiemInfo.sInfos.get(0).startDt,
				isOpen: false,
			};
			UserCacheMgr.Ins.saveData(this.GuildWarResultViewCache, GuildWarResultViewCache);
			this._openResult();
			return;
		}

		if (GuildWarResultViewCache) {
			if (GuildWarResultViewCache.round == curRoundPhaseTiemInfo.roundNum &&
				GuildWarResultViewCache.startDt == curRoundStartDt) { // 同一轮
				if (GuildWarResultViewCache.isOpen) { // 打开过了就不管了
					return;
				} else { // 没打开过
					if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle) {
						// 三路是否打完
						let overStatusNum = 0;
						this._module.myRecords?.forEach((routeInfo: RouteBattleRecord_GuildWar_S2C) => {
							let lastBattleRecord = routeInfo.records?.get(routeInfo.records.length - 1);
							if (!lastBattleRecord || TimerManager.Ins.getServerTime() >= lastBattleRecord?.battleDt) {
								overStatusNum++;
							}
						});

						if (overStatusNum == this.RouteNum) {
							// ok
							isOpen = true;
						} else {
							return;
						}
					} else if (this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.Battle) {
						// ok
						isOpen = true;
					} else {
						return;
					}
				}
			} else {  // 不同轮
				let lastRoundDts = this._module.getRoundDtsByRound(curRoundPhaseTiemInfo.roundNum - 1);
				if (lastRoundDts.sInfos.get(0).startDt == GuildWarResultViewCache.startDt) {
					if (GuildWarResultViewCache.isOpen || this._curPhaseInfo.status >= GuildWarStatus_Guild_Enum.Battle) { // 上一轮打开过或者当前处于战斗后阶段，则不打开上一轮
						GuildWarResultViewCache = {
							round: curRoundPhaseTiemInfo.roundNum,
							startDt: curRoundPhaseTiemInfo.sInfos.get(0).startDt,
							isOpen: false,
						};
						UserCacheMgr.Ins.saveData(this.GuildWarResultViewCache, GuildWarResultViewCache);
						this._openResult();
						return;
					} else { // 上一轮未打开，则打开上一轮
						// ok
						isOpen = true;
					}
				} else {  // 上一轮未打开，删除缓存，递归调用打开上一轮
					UserCacheMgr.Ins.removaData(this.GuildWarResultViewCache);
					this._openResult();
					return;
				}


				// if (GuildWarResultViewCache.round + 1 == curRoundPhaseTiemInfo.roundNum &&
				// 	!GuildWarResultViewCache.isOpen && this._curPhaseInfo.status < GuildWarStatus_Guild_Enum.Battle) { // 只看上一轮
				// 	// ok
				// 	isOpen = true;
				// } else {
				// 	GuildWarResultViewCache = {
				// 		round: curRoundPhaseTiemInfo.roundNum,
				// 		startDt: curRoundPhaseTiemInfo.sInfos.get(0).startDt,
				// 		isOpen: false,
				// 	};
				// 	UserCacheMgr.Ins.saveData(this.GuildWarResultViewCache, GuildWarResultViewCache);
				// 	this._openResult();
				// 	return;
				// }
			}
		} else {
			if (curRoundPhaseTiemInfo.roundNum > 1 && this._curPhaseInfo.status < GuildWarStatus_Guild_Enum.Battle) { // 本轮战斗阶段前可看上一轮
				let lastRoundDts = this._module.getRoundDtsByRound(curRoundPhaseTiemInfo.roundNum - 1);
				GuildWarResultViewCache = {
					round: lastRoundDts.roundNum,
					startDt: lastRoundDts.sInfos.get(0).startDt,
					isOpen: false,
				};
			} else { // 本轮战斗阶段（含战斗阶段）之后只可看本轮
				GuildWarResultViewCache = {
					round: curRoundPhaseTiemInfo.roundNum,
					startDt: curRoundPhaseTiemInfo.sInfos.get(0).startDt,
					isOpen: false,
				};
			}

			UserCacheMgr.Ins.saveData(this.GuildWarResultViewCache, GuildWarResultViewCache);
			this._openResult();
			return;
		}


		// 获取自己盟对战信息
		let myGuildBattleInfo: WarBattleInfo_GuildWar_S2C = this._module.getMyGuildBattleInfoByRound(GuildWarResultViewCache.round);

		if (!myGuildBattleInfo || !isOpen) {
			return;
		}

		let self = this;
		GuildWarModule.Ins.getBattleDetailByRound(GuildModule.Ins.playerGuildDetail.guild.id, GuildWarResultViewCache.round, (s2c: GetBattleDetailR_GuildWar_S2C) => {
			if (!UIMgr.Ins.isOpenAndShowed(GuildWarMain2View)) {
				return;
			}

			let breakRouteNum = 0;
			let score: number[] = [];
			score[0] = 0;
			score[1] = 0;

			s2c.records?.forEach((routeInfo: RouteBattleRecord_GuildWar_S2C) => {
				if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
					breakRouteNum++;
					score[0]++;
				} else if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
					score[1]++;
				}
			});

			let vo = new GuildWarResultViewVo();
			vo.breakRouteNum = breakRouteNum;
			vo.myGuild = GuildModule.Ins.playerGuildDetail.guild;
			vo.enemyGuild = s2c.right.guild;
			vo.result = myGuildBattleInfo.result;
			vo.score = score;
			vo.round = GuildWarResultViewCache.round;
			UIMgr.Ins.open(GuildWarResultView, UILayerType.View, vo);

			let newCache: GuildWarResultViewCacheType = {
				startDt: GuildWarResultViewCache.startDt,
				round: GuildWarResultViewCache.round,
				isOpen: true,
			};
			UserCacheMgr.Ins.saveData(self.GuildWarResultViewCache, newCache);

			self._clearOpenResuleViewTimer();
		});
	}
}
