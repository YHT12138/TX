import { ConstLO } from "../../config/ConstLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BaseInfo_GameDef_S2C, Hero_GameDef_S2C, SimpleHero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EGuildPositionType_Guild_Enum, GuildWarStatus_Guild_Enum, GuildWarType_Guild_Enum } from "../../proxy/proto/GuildProto";
import { GetBattleDetailR_GuildWar_S2C, GetBattleDetail_GuildWar_C2S, RouteBattleRecord_GuildWar_S2C, RouteInfo_GuildWar_S2C, StatusInfo_GuildWar_S2C, WarBattleInfo_GuildWar_S2C, WarPlayerEntity_GuildWar_S2C, ZhaoMingRoute_GuildWar_S2C } from "../../proxy/proto/GuildWarProto";
import { GetCommonRankR_Ranking_S2C, GetCommonRank_Ranking_C2S, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBaseView } from "../guild/GuildBaseView";
import { GuildModule } from "../guild/GuildModule";
import { GuildModuleEventType } from "../guild/types/GuildModuleEventType";
import { HeroFormationView } from "../hero/HeroFormationView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { PlayerModule } from "../player/PlayerModule";
import { RankModule } from "../rank/RankModule";
import { RankEventType } from "../rank/types/RankEventType";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { ShopMgr } from "../shop/ShopMgr";
import { GuildWarBattleExpressionMgr } from "./GuildWarBattleExpression/GuildWarBattleExpressionMgr";
import { IGuildWarBattleExpression } from "./GuildWarBattleExpression/IGuildWarBattleExpression";
import { GuildWarBattleStartView } from "./GuildWarBattleStartView";
import { GuildWarFightDetailView } from "./GuildWarFightDetailView";
import { GuildWarFightInfoView } from "./GuildWarFightInfoView";
import { GuildWarFormationShowView, IGuildWarFormationShowViewData } from "./GuildWarFormationShowView";
import { GuildWarMemberView } from "./GuildWarMemberView";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarPeakednessView } from "./GuildWarPeakednessView";
import { GuildWarResultView } from "./GuildWarResultView";
import { GuildWarRouteInfoView } from "./GuildWarRouteInfoView";
import { GuildWarScheduleView } from "./GuildWarScheduleView";
import { GuildWarSelectRocketView } from "./GuildWarSelectRocketView";
import { GuildWarEventType } from "./types/GuildWarEventType";
import { GuildWarBattleStatus, GuildWarResultViewCacheType, PhaseNameMap, RouteMap2Name } from "./types/GuildWarType";
import { GuildWarFightDetailViewVo } from "./vos/GuildWarFightDetailViewVo";
import { GuildWarMemberViewVo } from "./vos/GuildWarMemberViewVo";
import { GuildWarResultViewVo } from "./vos/GuildWarResultViewVo";
import { GuildWarRouteInfoViewVo } from "./vos/GuildWarRouteInfoViewVo";
import { GuildWarSelectRocketViewVo } from "./vos/GuildWarSelectRocketViewVo";

const ResMap = {
	gj_img_hongshuijing: { name: "gj_img_hongshuijing", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing" }, // 红魂火
	gj_img_hongshuijing2: { name: "gj_img_hongshuijing2", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing2" }, // 废红魂火
	gj_img_hongshuijing3: { name: "gj_img_hongshuijing3", path: "guild_war/ui/ui_atlas/gj_img_hongshuijing3" }, // 废红塔
	gj_img_hongta: { name: "gj_img_hongta", path: "guild_war/ui/ui_atlas/gj_img_hongta" }, // 红塔
	gj_img_lanshuijing: { name: "gj_img_lanshuijing", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing" }, // 蓝魂火
	gj_img_lanshuijing2: { name: "gj_img_lanshuijing2", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing2" }, // 废蓝魂火
	gj_img_lanshuijing3: { name: "gj_img_lanshuijing3", path: "guild_war/ui/ui_atlas/gj_img_lanshuijing3" }, // 废蓝塔
	gj_img_lanta: { name: "gj_img_lanta", path: "guild_war/ui/ui_atlas/gj_img_lanta" }, // 蓝塔
	// gj_img_hongdian1: { name: "gj_img_hongdian1", path: "guild_war/ui/ui_atlas/gj_img_hongdian1" }, // 分数红亮点
	// gj_img_hongdian2: { name: "gj_img_hongdian2", path: "guild_war/ui/ui_atlas/gj_img_hongdian2" }, // 分数红底
	// gj_img_landian1: { name: "gj_img_landian1", path: "guild_war/ui/ui_atlas/gj_img_landian1" }, // 分数蓝亮点
	// gj_img_landian2: { name: "gj_img_landian2", path: "guild_war/ui/ui_atlas/gj_img_landian2" }, // 分数蓝底
	gj_icon_jiangbei3: { name: "gj_icon_jiangbei3", path: "guild_war/ui/ui_atlas/gj_icon_jiangbei3" }, // 奖杯灰色
	gj_icon_jiangbei1: { name: "gj_icon_jiangbei3", path: "guild_war/ui/ui_atlas/gj_icon_jiangbei1" }, // 奖杯蓝色
	gj_icon_jiangbei2: { name: "gj_icon_jiangbei2", path: "guild_war/ui/ui_atlas/gj_icon_jiangbei2" }, // 奖杯红色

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
export class GuildWarMainView extends GuildBaseView {
	private readonly ModelNum = 6;
	private readonly RouteNum = 3;
	private readonly BattleShowTime = 5;
	private readonly PowerCount = 3;
	private readonly GuildWarResultViewCache = "GuildWarResultViewCache";

	private cur_phase_lb: cc.Label;
	private next_phase_count_down_lb: cc.Label;
	private score_icon_l_01: GameSprite;
	private score_icon_l_02: GameSprite;
	private score_icon_l_03: GameSprite;
	private score_icon_r_01: GameSprite;
	private score_icon_r_02: GameSprite;
	private score_icon_r_03: GameSprite;
	private peace: cc.Node;
	private score_icon_l_01_eff: cc.Node;
	private score_icon_l_02_eff: cc.Node;
	private score_icon_l_03_eff: cc.Node;
	private score_icon_r_01_eff: cc.Node;
	private score_icon_r_02_eff: cc.Node;
	private score_icon_r_03_eff: cc.Node;
	private succ_img_eff: cc.Node;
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

	private model_01: RoleSpine;
	private model_02: RoleSpine;
	private model_03: RoleSpine;
	private model_04: RoleSpine;
	private model_05: RoleSpine;
	private model_06: RoleSpine;

	private ta_shuijin_l: GameSprite;
	private ta_Top_l: GameSprite;
	private ta_Mid_l: GameSprite;
	private ta_Bot_l: GameSprite;
	private ta_shuijin_r: GameSprite;
	private ta_Top_r: GameSprite;
	private ta_Mid_r: GameSprite;
	private ta_Bot_r: GameSprite;
	private ta_shuijin_l_eff: GameSpine;
	private ta_Top_l_eff: GameSpine;
	private ta_Mid_l_eff: GameSpine;
	private ta_Bot_l_eff: GameSpine;
	private ta_shuijin_r_eff: GameSpine;
	private ta_Top_r_eff: GameSpine;
	private ta_Mid_r_eff: GameSpine;
	private ta_Bot_r_eff: GameSpine;
	private jian_Top: cc.Node;
	private jian_Mid: cc.Node;
	private jian_Bot: cc.Node;
	private eff_panel: cc.Node;

	private format_btn_01: GameButton;
	private format_btn_02: GameButton;
	private format_btn_03: GameButton;

	private avatar_bg_l: GameSprite;
	private avatar_l: GameSprite;
	private avatar_bg_r: GameSprite;
	private avatar_r: GameSprite;
	private wenhao_img: cc.Node;
	private guila_nam_l: cc.Label;
	private guila_nam_r: cc.Label;
	private fightcap_l: cc.Label;
	private fightcap_r: cc.Label;

	private score_Top_l: cc.Label;
	private score_Top_r: cc.Label;
	private score_Mid_l: cc.Label;
	private score_Mid_r: cc.Label;
	private score_Bot_l: cc.Label;
	private score_Bot_r: cc.Label;

	private player_Top_l: cc.Node;
	private player_Top_r: cc.Node;
	private player_Mid_l: cc.Node;
	private player_Mid_r: cc.Node;
	private player_Bot_l: cc.Node;
	private player_Bot_r: cc.Node;

	private fighting_res_Top: GameSprite;
	private fighting_res_Mid: GameSprite;
	private fighting_res_Bot: GameSprite;

	private Top_num_lb: cc.Label;
	private Mid_num_lb: cc.Label;
	private Bot_num_lb: cc.Label;

	private Top_My: cc.Node;
	private Mid_My: cc.Node;
	private Bot_My: cc.Node;

	private open_member_node_1: cc.Node;
	private open_member_node_2: cc.Node;

	private lighting_about_Top_gp: cc.Node;
	private lighting_about_Mid_gp: cc.Node;
	private lighting_about_Bot_gp: cc.Node;
	private lighting_num_lb: cc.Label;
	private use_lighting_btn: CommonButtonComponent;

	//////////////////////////////////////////
	public model_layer: cc.Node = undefined;
	public tower_layer: cc.Node = undefined;

	private _module: GuildWarModule = GuildWarModule.Ins;
	// 当前阶段信息
	private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;
	// 倒计时计时器
	private _countdown_timer: number = 0;
	// 魂火爆炸计时器
	private _shuijing_boom_timer: number = 0;
	// 胜利奖杯原位置
	private _originSuccImgEffPos: cc.Vec3 = undefined;

	private _exprStore: List<IGuildWarBattleExpression> = new List<IGuildWarBattleExpression>();

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_main_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.cur_phase_lb = this.ResBase.getComponent("cur_phase_lb", cc.Label);
		this.next_phase_count_down_lb = this.ResBase.getComponent("next_phase_count_down_lb", cc.Label);
		this.peace = this.ResBase.getNode("peace");
		this.succ_img_eff = this.ResBase.getNode("succ_img_eff");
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

		for (let i = 1; i <= this.ModelNum; i++) {
			this[`model_0${i}`] = this.ResBase.getComponent(`model_0${i}`, RoleSpine);
		}

		this.ta_shuijin_l = this.ResBase.getComponent("ta_shuijin_l", GameSprite);
		this.ta_shuijin_l_eff = this.ResBase.getComponent("ta_shuijin_l_eff", GameSpine);
		this.ta_shuijin_r = this.ResBase.getComponent("ta_shuijin_r", GameSprite);
		this.ta_shuijin_r_eff = this.ResBase.getComponent("ta_shuijin_r_eff", GameSpine);
		this.eff_panel = this.ResBase.getNode("eff_panel");

		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };
		for (let routeIndex in routeMap2Name) {
			let routeName = routeMap2Name[routeIndex];
			this[`ta_${routeName}_l`] = this.ResBase.getComponent(`ta_${routeName}_l`, GameSprite);
			this[`ta_${routeName}_l_eff`] = this.ResBase.getComponent(`ta_${routeName}_l_eff`, GameSpine);

			this[`ta_${routeName}_r`] = this.ResBase.getComponent(`ta_${routeName}_r`, GameSprite);
			this[`ta_${routeName}_r_eff`] = this.ResBase.getComponent(`ta_${routeName}_r_eff`, GameSpine);

			this[`player_${routeName}_l`] = this.ResBase.getNode(`player_${routeName}_l`);
			this[`player_${routeName}_r`] = this.ResBase.getNode(`player_${routeName}_r`);

			this[`jian_${routeName}`] = this.ResBase.getNode(`jian_${routeName}`);

			this[`fighting_res_${routeName}`] = this.ResBase.getComponent(`fighting_res_${routeName}`, GameSprite);

			this[`score_${routeName}_l`] = this.ResBase.getComponent(`score_${routeName}_l`, cc.Label);
			this[`score_${routeName}_r`] = this.ResBase.getComponent(`score_${routeName}_r`, cc.Label);

			this[`score_icon_l_0${routeIndex}`] = this.ResBase.getComponent(`score_icon_l_0${routeIndex}`, GameSprite);
			this[`score_icon_l_0${routeIndex}_eff`] = this.ResBase.getNode(`score_icon_l_0${routeIndex}_eff`);

			this[`score_icon_r_0${routeIndex}`] = this.ResBase.getComponent(`score_icon_r_0${routeIndex}`, GameSprite);
			this[`score_icon_r_0${routeIndex}_eff`] = this.ResBase.getNode(`score_icon_r_0${routeIndex}_eff`);

			this[`format_btn_0${routeIndex}`] = this.ResBase.getComponent(`format_btn_0${routeIndex}`, GameButton);

			this[`${routeName}_num_lb`] = this.ResBase.getComponent(`${routeName}_num_lb`, cc.Label);

			this[`${routeName}_My`] = this.ResBase.getNode(`${routeName}_My`);

			this[`lighting_about_${routeName}_gp`] = this.ResBase.getNode(`lighting_about_${routeName}_gp`);
			(<cc.Node>this[`lighting_about_${routeName}_gp`]).opacity = 0;
		}

		this.avatar_bg_l = this.ResBase.getComponent("avatar_bg_l", GameSprite);
		this.avatar_l = this.ResBase.getComponent("avatar_l", GameSprite);
		this.avatar_bg_r = this.ResBase.getComponent("avatar_bg_r", GameSprite);
		this.avatar_r = this.ResBase.getComponent("avatar_r", GameSprite);
		this.wenhao_img = this.ResBase.getNode("wenhao_img");
		this.guila_nam_l = this.ResBase.getComponent("guila_nam_l", cc.Label);
		this.guila_nam_r = this.ResBase.getComponent("guila_nam_r", cc.Label);
		this.fightcap_l = this.ResBase.getComponent("fightcap_l", cc.Label);
		this.fightcap_r = this.ResBase.getComponent("fightcap_r", cc.Label);

		this._originSuccImgEffPos = this.succ_img_eff.position;

		this.model_layer = this.ResBase.getNode("model_layer");
		this.tower_layer = this.ResBase.getNode("tower_layer");

		this.open_member_node_1 = this.ResBase.getNode("open_member_node_1");
		this.open_member_node_2 = this.ResBase.getNode("open_member_node_2");

		this.lighting_num_lb = this.ResBase.getComponent("lighting_num_lb", cc.Label);
		this.use_lighting_btn = this.ResBase.getComponent("use_lighting_btn", CommonButtonComponent);
	}

	public initRunData() {
		super.initRunData();

		this._curPhaseInfo = this._module.getCurPhaseInfo();
		this._clearTimer();
		this._countDownUpdate();
		this._countdown_timer = TimeMgr.Ins.callInterval(1, this._countDownUpdate.bind(this));

		this.peace.opacity = 0;
		this.succ_img_eff.opacity = 0;

		this._updateGuildInfo();
		this._updateRouteMemberNum();
		for (let i = 1; i <= this.RouteNum; i++) {
			this._updateFightingInfo(false, i);
		}

		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };

		// 初始化战斗小兵
		if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle) {
			this._loadModel(() => {
				let expr = GuildWarBattleExpressionMgr.Ins.getExpress(GuildWarBattleStatus.Fighting);
				expr.play(this);
				this._exprStore.add(expr);
			});
		} else {
			for (let i = 1; i <= this.ModelNum; i++) {
				(<RoleSpine>this[`model_0${i}`]).node.setPosition(9999, 0);
			}
		}

		// 魂塔特效以及比分
		if (this._curPhaseInfo.status >= GuildWarStatus_Guild_Enum.Battle) {
			let routes: List<RouteBattleRecord_GuildWar_S2C> = this._module.myRecords;
			let gameOver = true; // 三路是否打完
			routes.forEach((routeInfo: RouteBattleRecord_GuildWar_S2C) => {
				let lastBattleRecord = routeInfo.records?.get(routeInfo.records.length - 1);
				let routeName = routeMap2Name[routeInfo.index];

				let ta_l: GameSprite = this[`ta_${routeName}_l`];
				let ta_r: GameSprite = this[`ta_${routeName}_r`];

				let score_l: GameSprite = this[`score_icon_l_0${routeInfo.index}`];
				let score_r: GameSprite = this[`score_icon_r_0${routeInfo.index}`];

				let score_l_eff: cc.Node = this[`score_icon_l_0${routeInfo.index}_eff`];
				let score_r_eff: cc.Node = this[`score_icon_r_0${routeInfo.index}_eff`];

				if (!lastBattleRecord || TimerManager.Ins.getServerTime() >= lastBattleRecord?.battleDt) {
					// 该路战斗已经结束
					if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
						ta_l.source = ResMap.gj_img_lanta.path;
						ta_r.source = ResMap.gj_img_hongshuijing3.path;

						score_l.source = ResMap.gj_icon_jiangbei1.path;
						score_r.source = ResMap.gj_icon_jiangbei3.path;

						score_l_eff.opacity = 255;
						score_r_eff.opacity = 0;

						let eff_l = this._createEffNode(ResMap.ui_fangyutaguangyun_lang.path, `ta_${routeName}_l_eff`);
						eff_l.play(ResMap.ui_fangyutaguangyun_lang.name, true, true);

						let eff_r = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_${routeName}_r_eff`);
						eff_r.play(ResMap.ui_feixuranshao_1.name, true, true);
					} else if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
						ta_l.source = ResMap.gj_img_lanshuijing3.path;
						ta_r.source = ResMap.gj_img_hongta.path;

						score_l.source = ResMap.gj_icon_jiangbei3.path;
						score_r.source = ResMap.gj_icon_jiangbei2.path;

						score_l_eff.opacity = 0;
						score_r_eff.opacity = 255;

						let eff_l = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_${routeName}_l_eff`);
						eff_l.play(ResMap.ui_feixuranshao_1.name, true, true);

						let eff_r = this._createEffNode(ResMap.ui_fangyutaguangyun_hong.path, `ta_${routeName}_r_eff`);
						eff_r.play(ResMap.ui_fangyutaguangyun_hong.name, true, true);
					} else {
						ta_l.source = ResMap.gj_img_lanta.path;
						ta_r.source = ResMap.gj_img_hongta.path;

						score_l.source = ResMap.gj_icon_jiangbei3.path;
						score_r.source = ResMap.gj_icon_jiangbei3.path;

						score_l_eff.opacity = 0;
						score_r_eff.opacity = 0;

						let eff_l = this._createEffNode(ResMap.ui_fangyutaguangyun_lang.path, `ta_${routeName}_l_eff`);
						eff_l.play(ResMap.ui_fangyutaguangyun_lang.name, true, true);

						let eff_r = this._createEffNode(ResMap.ui_fangyutaguangyun_hong.path, `ta_${routeName}_r_eff`);
						eff_r.play(ResMap.ui_fangyutaguangyun_hong.name, true, true);
					}
				} else {
					// 该路战斗暂未结束
					ta_l.source = ResMap.gj_img_lanta.path;
					ta_r.source = ResMap.gj_img_hongta.path;

					score_l.source = ResMap.gj_icon_jiangbei3.path;
					score_r.source = ResMap.gj_icon_jiangbei3.path;

					score_l_eff.opacity = 0;
					score_r_eff.opacity = 0;

					let eff_l = this._createEffNode(ResMap.ui_fangyutaguangyun_lang.path, `ta_${routeName}_l_eff`);
					eff_l.play(ResMap.ui_fangyutaguangyun_lang.name, true, true);

					let eff_r = this._createEffNode(ResMap.ui_fangyutaguangyun_hong.path, `ta_${routeName}_r_eff`);
					eff_r.play(ResMap.ui_fangyutaguangyun_hong.name, true, true);

					// 三路还没完全打完
					gameOver = false;
				}
			});

			// 三路打完了
			if (gameOver) {
				// 获取自己盟对战信息
				let myGuildBattleInfo: WarBattleInfo_GuildWar_S2C = this._module.getMyGuildBattleInfo();

				if (myGuildBattleInfo) {
					if (myGuildBattleInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
						this.ta_shuijin_l.source = ResMap.gj_img_lanshuijing.path;
						this.ta_shuijin_r.source = ResMap.gj_img_hongshuijing2.path;

						let eff_l = this._createEffNode(ResMap.ui_shuijingguangyun_lang.path, `ta_shuijin_l_eff`);
						eff_l.play(ResMap.ui_shuijingguangyun_lang.name, true, true);
						eff_l.node.y = this.ta_shuijin_l.node.y + this.ta_shuijin_l.node.height * 0.5;

						let eff_r = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_shuijin_r_eff`);
						eff_r.play(ResMap.ui_feixuranshao_1.name, true, true);
						eff_r.node.y = this.ta_shuijin_r.node.y + this.ta_shuijin_r.node.height / 2 + 20;

						this.succ_img_eff.opacity = 255;
						this.succ_img_eff.x = -this._originSuccImgEffPos.x;
					} else if (myGuildBattleInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
						this.ta_shuijin_l.source = ResMap.gj_img_lanshuijing2.path;
						this.ta_shuijin_r.source = ResMap.gj_img_hongshuijing.path;

						let eff_l = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_shuijin_l_eff`);
						eff_l.play(ResMap.ui_feixuranshao_1.name, true, true);
						eff_l.node.y = this.ta_shuijin_l.node.y + this.ta_shuijin_l.node.height / 2 + 20;

						let eff_r = this._createEffNode(ResMap.ui_shuijingguangyun_hong.path, `ta_shuijin_r_eff`);
						eff_r.play(ResMap.ui_shuijingguangyun_hong.name, true, true);
						eff_r.node.y = this.ta_shuijin_r.node.y + this.ta_shuijin_r.node.height * 0.5;

						this.succ_img_eff.opacity = 255;
						this.succ_img_eff.x = this._originSuccImgEffPos.x;
					} else {
						this.ta_shuijin_l.source = ResMap.gj_img_lanshuijing.path;
						this.ta_shuijin_r.source = ResMap.gj_img_hongshuijing.path;

						let eff_l = this._createEffNode(ResMap.ui_shuijingguangyun_lang.path, `ta_shuijin_l_eff`);
						eff_l.play(ResMap.ui_shuijingguangyun_lang.name, true, true);
						eff_l.node.y = this.ta_shuijin_l.node.y + this.ta_shuijin_l.node.height * 0.5;

						let eff_r = this._createEffNode(ResMap.ui_shuijingguangyun_hong.path, `ta_shuijin_r_eff`);
						eff_r.play(ResMap.ui_shuijingguangyun_hong.name, true, true);
						eff_r.node.y = this.ta_shuijin_r.node.y + this.ta_shuijin_r.node.height * 0.5;

						this.succ_img_eff.opacity = 0;

						this.peace.opacity = 255;
					}
				}
			}
		} else {
			/////// 战斗还没开始 ////////
			for (let routeIndex in routeMap2Name) {
				let routeName = routeMap2Name[routeIndex];

				let ta_l: GameSprite = this[`ta_${routeName}_l`];
				let ta_r: GameSprite = this[`ta_${routeName}_r`];

				ta_l.source = ResMap.gj_img_lanta.path;
				ta_r.source = ResMap.gj_img_hongta.path;

				let eff_l = this._createEffNode(ResMap.ui_fangyutaguangyun_lang.path, `ta_${routeName}_l_eff`);
				eff_l.play(ResMap.ui_fangyutaguangyun_lang.name, true, true);

				let eff_r = this._createEffNode(ResMap.ui_fangyutaguangyun_hong.path, `ta_${routeName}_r_eff`);
				eff_r.play(ResMap.ui_fangyutaguangyun_hong.name, true, true);
			}

			this.ta_shuijin_l.source = ResMap.gj_img_lanshuijing.path;
			this.ta_shuijin_r.source = ResMap.gj_img_hongshuijing.path;

			let eff_l = this._createEffNode(ResMap.ui_shuijingguangyun_lang.path, `ta_shuijin_l_eff`);
			eff_l.play(ResMap.ui_shuijingguangyun_lang.name, true, true);
			eff_l.node.y = this.ta_shuijin_l.node.y + this.ta_shuijin_l.node.height * 0.5;

			let eff_r = this._createEffNode(ResMap.ui_shuijingguangyun_hong.path, `ta_shuijin_r_eff`);
			eff_r.play(ResMap.ui_shuijingguangyun_hong.name, true, true);
			eff_r.node.y = this.ta_shuijin_r.node.y + this.ta_shuijin_r.node.height * 0.5;

			for (let i = 1; i <= 3; i++) {
				let score_l: GameSprite = this[`score_icon_l_0${i}`];
				let score_r: GameSprite = this[`score_icon_r_0${i}`];
				score_l.source = ResMap.gj_icon_jiangbei3.path;
				score_r.source = ResMap.gj_icon_jiangbei3.path;

				let score_l_eff: cc.Node = this[`score_icon_l_0${i}_eff`];
				let score_r_eff: cc.Node = this[`score_icon_r_0${i}_eff`];
				score_l_eff.opacity = 0;
				score_r_eff.opacity = 0;
			}

			this.succ_img_eff.opacity = 0;
		}

		// 编辑路线队伍按钮
		for (let i = 1; i <= this.RouteNum; i++) {
			if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Adjust) {
				(<GameButton>this[`format_btn_0${i}`]).node.active = true;
			} else {
				(<GameButton>this[`format_btn_0${i}`]).node.active = false;
			}
		}

		// 弹出奖励界面
		this._openResult();

		// 照明灯
		this._updateLighting();
	}

	private _updateGuildInfo() {
		// 初始化公会信息
		this.avatar_bg_l.source = `guild/ui/guild/${GuildModule.Ins.playerGuildDetail?.guild?.icon}` || "";
		this.avatar_l.source = `guild/ui/guild/${GuildModule.Ins.playerGuildDetail?.guild?.avatar}` || "";
		this.guila_nam_l.string = GuildModule.Ins.playerGuildDetail?.guild?.name;
		let myFightCap = GuildModule.Ins.playerGuildDetail?.guild?.fightCap;
		this.fightcap_l.string = myFightCap ? i18n`战力：${NumberFormatUtils.formatNumStyle1(myFightCap)}` : i18n`战力：？？？？`;
		let enemyFightCap = this._module.opponent?.guild?.fightCap;
		this.fightcap_r.string = enemyFightCap && this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.GuildMatch ? i18n`战力：${NumberFormatUtils.formatNumStyle1(enemyFightCap)}` : i18n`战力：？？？？`;

		switch (this._curPhaseInfo.status) {
			case GuildWarStatus_Guild_Enum.GuildMatch: {
				this.avatar_bg_r.source = "";
				this.avatar_r.source = "";
				this.guila_nam_r.string = i18n("匹配中");

				this.wenhao_img.opacity = 255;
				break;
			}
			case GuildWarStatus_Guild_Enum.Adjust:
			case GuildWarStatus_Guild_Enum.LockTeam:
			case GuildWarStatus_Guild_Enum.Battle:
			case GuildWarStatus_Guild_Enum.Account:
			case GuildWarStatus_Guild_Enum.Relax: {
				if (this._module.opponent) {
					this.avatar_bg_r.source = `guild/ui/guild/${this._module.opponent.guild?.icon}` || "";
					this.avatar_r.source = `guild/ui/guild/${this._module.opponent.guild?.avatar}` || "";

					this.guila_nam_r.string = this._module.opponent.guild?.name;

					this.wenhao_img.opacity = 0;
				} else {
					this.avatar_bg_r.source = "";
					this.avatar_r.source = "";

					this.guila_nam_r.string = i18n("轮空");

					this.wenhao_img.opacity = 255;
				}
				break;
			}
			default: {
			}
		}
	}

	private _updateFightingInfo(isShow: boolean = false, routeIndex: number) {
		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };
		let opacity = isShow ? 255 : 0;

		let routeName = routeMap2Name[routeIndex];

		let jian: cc.Node = this[`jian_${routeName}`];
		jian.opacity = opacity;

		this._updatePlayerHead(routeIndex, null, null);
		this._updateScore(routeIndex, "", "");

		let fight_res: GameSprite = this[`fighting_res_${routeName}`];
		fight_res.node.opacity = opacity;
	}

	private _updatePlayerHead(routeIndex: number, infoL: BaseInfo_GameDef_S2C, infoR: BaseInfo_GameDef_S2C, result: number = EBattleResult_Battle_Enum.EBattleResultDraw) {
		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };
		let routeName = routeMap2Name[routeIndex];

		let player_l: cc.Node = this[`player_${routeName}_l`];
		if (infoL) {
			player_l.active = true;
			player_l.getChildByName("playerHead").getComponent(PlayerHeadDataComponent).data = { baseInfo: infoL };
			player_l.getChildByName("res_icon").active = result == EBattleResult_Battle_Enum.EBattleResultWin;
		} else {
			player_l.active = false;
			player_l.getChildByName("res_icon").active = false;
		}

		let player_r: cc.Node = this[`player_${routeName}_r`];
		if (infoR) {
			player_r.active = true;
			player_r.getChildByName("playerHead").getComponent(PlayerHeadDataComponent).data = { baseInfo: infoR };
			player_r.getChildByName("res_icon").active = result == EBattleResult_Battle_Enum.EBattleResultLose;
		} else {
			player_r.active = false;
			player_r.getChildByName("res_icon").active = false;
		}
	}

	private _updateScore(routeIndex: number, scoreL: string, scoreR: string) {
		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };
		let routeName = routeMap2Name[routeIndex];

		let score_l: cc.Label = this[`score_${routeName}_l`];
		score_l.string = scoreL;

		let score_r: cc.Label = this[`score_${routeName}_r`];
		score_r.string = scoreR;
	}

	private _updateLighting() {
		this.use_lighting_btn.node.active = false;
		if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Adjust) {
			if (this._module.zmInfo?.routeInfo?.length > 0) {
				this._module.zmInfo.routeInfo.forEach((info: ZhaoMingRoute_GuildWar_S2C) => {
					let routeName = RouteMap2Name[info.index];
					let lightingGp: cc.Node = this[`lighting_about_${routeName}_gp`];
					if (lightingGp) {
						lightingGp.opacity = 255;

						let aboutNumLb = lightingGp.getChildByName(`${routeName}_about_num_lb`).getComponent(cc.Label);
						aboutNumLb.string = i18n`大约${this._module.getAboutNum(info.num)}人`;
					}
				});
			} else {
				if (GuildModule.Ins.playerGuild?.position > EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter) {
					this.use_lighting_btn.node.active = true;
					let GuildWarRocketTime = Number(ConstLO.get("GuildWarRocketTime").constValue);
					this.lighting_num_lb.string = `(${GuildWarRocketTime - (this._module.zmInfo?.zmCount ?? 0)}/${GuildWarRocketTime})`;
				}

				for (let routeIndex in RouteMap2Name) {
					let routeName = RouteMap2Name[routeIndex];

					let aboutGp: cc.Node = this[`lighting_about_${routeName}_gp`];
					aboutGp.opacity = 0;
				}
			}
		} else {
			if (UIMgr.Ins.isOpenAndShowed(GuildWarSelectRocketView)) {
				UIMgr.Ins.close(GuildWarSelectRocketView, true);
			}

			for (let routeIndex in RouteMap2Name) {
				let routeName = RouteMap2Name[routeIndex];

				let aboutGp: cc.Node = this[`lighting_about_${routeName}_gp`];
				aboutGp.opacity = 0;
			}
		}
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
		this.open_member_node_1.on(cc.Node.EventType.TOUCH_END, this._openMemberView, this);
		this.open_member_node_2.on(cc.Node.EventType.TOUCH_END, this._openMemberView, this);
		this.use_lighting_btn.addListener(BtnEventType.OnTouchEnd, this._onUseLightingBtnTouchEndHandler, this);

		for (let i = 1; i <= this.RouteNum; i++) {
			let btn: GameButton = this[`format_btn_0${i}`];
			btn.addListener(BtnEventType.OnTouchEnd, this._onFormatBtnClickHandler, this);
		}

		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildWarApply, this.apply_btn.node, { scale: 0.75, x: 62, y: 26 });
		GuildWarModule.Ins.addListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
		GuildWarModule.Ins.addListener(GuildWarEventType.ZmInfoUpdate, this._onZmInfoUpdateHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdateHandler, this);
		RankModule.Ins.addListener(RankEventType.GetRankList, this._onGetRankListHandler, this);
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
		this.open_member_node_1.off(cc.Node.EventType.TOUCH_END, this._openMemberView, this);
		this.open_member_node_2.off(cc.Node.EventType.TOUCH_END, this._openMemberView, this);
		this.use_lighting_btn.removeListener(BtnEventType.OnTouchEnd, this._onUseLightingBtnTouchEndHandler, this);

		for (let i = 1; i <= this.RouteNum; i++) {
			let btn: GameButton = this[`format_btn_0${i}`];
			btn.removeListener(BtnEventType.OnTouchEnd, this._onFormatBtnClickHandler, this);
		}
		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildWarApply);
		GuildWarModule.Ins.removeListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
		GuildWarModule.Ins.removeListener(GuildWarEventType.ZmInfoUpdate, this._onZmInfoUpdateHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdateHandler, this);
		RankModule.Ins.removeListener(RankEventType.GetRankList, this._onGetRankListHandler, this);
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

	/**
	 * 使用照明灯
	 */
	private _onUseLightingBtnTouchEndHandler() {
		if (this._curPhaseInfo.status != GuildWarStatus_Guild_Enum.Adjust) {
			return;
		}

		let towerPos = new List<cc.Vec3>();
		for (let routeIndex in RouteMap2Name) {
			let routeName = RouteMap2Name[routeIndex];
			let tower: GameSprite = this[`ta_${routeName}_r`];
			towerPos.add(tower.node.convertToWorldSpaceAR(cc.Vec3.ZERO));
		}

		let vo = new GuildWarSelectRocketViewVo();
		vo.towerPos = towerPos;
		UIMgr.Ins.open(GuildWarSelectRocketView, UILayerType.View, vo);
	}

	private _onFormatBtnClickHandler(target: GameButton, args: [cc.Event.EventTouch]) {
		// 取节点名最后一个字符表示路线
		let routeIndex = Number(target.node.name[target.node.name.length - 1]);

		let routeInfo = null;
		for (let i = 0, len = this._module.self.routes.length; i < len; i++) {
			let routeInfoTmp = this._module.self.routes.get(i);
			if (routeInfoTmp.index == routeIndex) {
				routeInfo = routeInfoTmp;
				break;
			}
		}

		if (!routeInfo) {
			PopMgr.Ins.show(i18n("暂无路线信息"));
			return;
		}

		let viewVo = new GuildWarRouteInfoViewVo();
		viewVo.routeInfo = routeInfo;
		UIMgr.Ins.open(GuildWarRouteInfoView, UILayerType.View, viewVo);
	}

	private _onSelfGuildInfoUpdateHandler() {
		this._updateInfo();
		this._updateRouteMemberNum();
	}

	private _updateInfo() {
		if (this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.GuildMatch) {
			this.apply_btn.node.active = true;
			UIUtils.setGrey(this.apply_btn.node, false);
			// 报名按钮
			if (this._module.self?.selfEnrolled) {
				this.apply_btn.color = BTN_COLOR.BLUE;
				this.apply_btn.label.string = i18n("已报名");
			} else {
				if (this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.Adjust) {
					this.apply_btn.color = BTN_COLOR.GRAY;
					this.apply_btn.label.string = i18n("未报名");
				} else {
					this.apply_btn.color = BTN_COLOR.YELLOW;
					this.apply_btn.label.string = i18n("报名");
				}

				if (this._module.lastEnroll.guildId && this._module.lastEnroll.guildId != GuildModule.Ins.playerGuildDetail?.guild?.id) {
					this.apply_btn.label.string = i18n("报名");
					UIUtils.setGrey(this.apply_btn.node, true);
				}

				UIUtils.setGrey(this.apply_btn.node, false);
			}
		} else {
			this.apply_btn.node.active = false;
		}

		this.cur_round_lb.string = i18n`第${this._module.curRoundPhaseTiemInfo.roundNum}轮`;
		this.cur_phase_lb.string = i18n`当前${PhaseNameMap[this._curPhaseInfo.status]}进行中`;

		let nextPhaseInfo: StatusInfo_GuildWar_S2C = this._module.getCurPhaseInfoByTime(this._curPhaseInfo.endDt + 10);
		this.next_phase_count_down_lb.string = i18n`${TimerManager.Ins.getFormatBySecond1(nextPhaseInfo.startDt - TimerManager.Ins.getServerTime())}进入${PhaseNameMap[nextPhaseInfo.status]}`;
	}

	/**
	 * 更新路线人数显示
	 */
	private _updateRouteMemberNum() {
		// 自己所处哪一路
		let myRouteIndex = 0;

		for (let i = 1; i <= this.RouteNum; i++) {
			let routeInfo: RouteInfo_GuildWar_S2C = null;
			for (let j = 0, len = this._module.self.routes?.length || 0; j < len; j++) {
				if (this._module.self.routes.get(j).index == i) {
					routeInfo = this._module.self.routes.get(j);
					break;
				}
			}

			let routeName = RouteMap2Name[i];
			if (routeInfo) {
				this[`${routeName}_num_lb`].string = `${routeInfo.entities?.length || 0}` + i18n("人");
				// 找到自己在哪一路
				if (myRouteIndex == 0) {
					for (let k = 0, len = routeInfo.entities?.length; k < len; k++) {
						let entityInfo = routeInfo.entities.get(k);
						if (entityInfo.baseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
							myRouteIndex = i;
							break;
						}
					}
				}
			} else {
				this[`${routeName}_num_lb`].string = i18n("0人");
			}

			// 隐藏”自己“图标
			this[`${routeName}_My`].opacity = 0;
		}

		if (myRouteIndex != 0) {
			this[`${RouteMap2Name[myRouteIndex]}_My`].opacity = 255;
		}
	}

	/**
	 * 照明火箭数据更新
	 */
	private _onZmInfoUpdateHandler() {
		this._updateLighting();
	}

	/**
	 * 职级啥的数据更新
	 */
	private _onGuildPlayerGuildUpdateHandler() {
		this._updateLighting();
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


	/**
	 * 倒计时
	 * 跨阶段拉数据
	 */
	private _countDownUpdate() {
		let curPhaseInfo: StatusInfo_GuildWar_S2C = this._module.getCurPhaseInfoByTime(TimerManager.Ins.getServerTime());

		///// 跨阶段 /////
		if (curPhaseInfo.status != this._curPhaseInfo.status) {
			GuildWarProxy.Ins.GetAllRoundStatusDtRequest([]);
			GuildWarProxy.Ins.GetGuildWarInfoRequest([]);
			this._curPhaseInfo = curPhaseInfo;

			this._updateGuildInfo();
			this._updateLighting();

			if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle) {
				GuildWarProxy.Ins.GetBattleRecordRequest([]);
				GuildWarProxy.Ins.GetBattleListRequest([]);
				// 更新路线状态
				for (let i = 1; i <= this.RouteNum; i++) {
					console.log("更新战斗状态  " + i + "  GuildWarBattleStatus.Start");
					this._module.battleStatus.setValue(i, GuildWarBattleStatus.Start);
				}
				this.log("公会战斗开始");

				this._loadModel(() => {
					for (let routeIndex = 1; routeIndex <= this.RouteNum; routeIndex++) {
						let expr = GuildWarBattleExpressionMgr.Ins.getExpress(GuildWarBattleStatus.Start);
						expr.play(this, routeIndex);
						this._exprStore.add(expr);
					}
				});

				// 弹出战斗开始提示框
				UIMgr.Ins.open(GuildWarBattleStartView, UILayerType.View);
			} else if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Adjust || curPhaseInfo.status == GuildWarStatus_Guild_Enum.GuildMatch) {
				GuildWarProxy.Ins.GetBattleListRequest([
					() => {
						this.initRunData();
					},
				]);
			} else if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Close) {
				this.close();
			}

			// 编辑路线队伍按钮
			for (let i = 1; i <= this.RouteNum; i++) {
				if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Adjust) {
					(<GameButton>this[`format_btn_0${i}`]).node.active = true;
				} else {
					(<GameButton>this[`format_btn_0${i}`]).node.active = false;
					if (UIMgr.Ins.isOpenAndShowed(GuildWarRouteInfoView)) {
						UIMgr.Ins.close(GuildWarRouteInfoView);
					}
				}
			}
		}

		/////// 战斗期间战场表现 ///////
		if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle) {
			let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };
			let routes: List<RouteBattleRecord_GuildWar_S2C> = this._module.myRecords;

			routes?.forEach((routeInfo: RouteBattleRecord_GuildWar_S2C) => {
				let lastBattleRecord = routeInfo.records?.get(routeInfo.records.length - 1);
				let routeName = routeMap2Name[routeInfo.index];
				let routeStatus: GuildWarBattleStatus = this._module.battleStatus.getValue(routeInfo.index);

				if (routeStatus == GuildWarBattleStatus.Fighting && (!lastBattleRecord || TimerManager.Ins.getServerTime() >= lastBattleRecord?.battleDt)) {
					this.log(routeInfo.index + "路战斗结束");
					// 该路战斗已经结束
					let expr = GuildWarBattleExpressionMgr.Ins.getExpress(GuildWarBattleStatus.FightEnd);
					expr.play(this, routeInfo.index);
					this._exprStore.add(expr);

					// 更新路线状态
					console.log("更新战斗状态  " + routeInfo.index + "  GuildWarBattleStatus.FightEnd");
					this._module.battleStatus.setValue(routeInfo.index, GuildWarBattleStatus.FightEnd);

					////// 战斗表现 ///////
					this._updatePlayerHead(routeInfo.index, null, null);
					this._updateScore(routeInfo.index, "", "");

					(<cc.Node>this[`jian_${routeName}`]).opacity = 0;

					(<GameSprite>this[`fighting_res_${routeName}`]).node.opacity = 0;
					/////////////////////

					let ta_l: GameSprite = this[`ta_${routeName}_l`];
					let ta_r: GameSprite = this[`ta_${routeName}_r`];

					let score_l: GameSprite = this[`score_icon_l_0${routeInfo.index}`];
					let score_r: GameSprite = this[`score_icon_r_0${routeInfo.index}`];

					let score_l_eff: cc.Node = this[`score_icon_l_0${routeInfo.index}_eff`];
					let score_r_eff: cc.Node = this[`score_icon_r_0${routeInfo.index}_eff`];

					if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
						ta_r.source = ResMap.gj_img_hongshuijing3.path;

						score_l.source = ResMap.gj_icon_jiangbei1.path;
						score_r.source = ResMap.gj_icon_jiangbei3.path;

						score_l_eff.opacity = 255;
						score_r_eff.opacity = 0;

						let eff_r = this._createEffNode(ResMap.ui_fangyutabaoza_hong.path, `ta_${routeName}_r_eff`);
						eff_r.play(ResMap.ui_fangyutabaoza_hong.name, false, true);
						eff_r.setCompleteListener(() => {
							eff_r.setCompleteListener(null);
							eff_r = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_${routeName}_r_eff`);
							eff_r.play(ResMap.ui_feixuranshao_1.name, true, true);
						});
					} else if (routeInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
						ta_l.source = ResMap.gj_img_lanshuijing3.path;

						score_l.source = ResMap.gj_icon_jiangbei3.path;
						score_r.source = ResMap.gj_icon_jiangbei2.path;

						score_l_eff.opacity = 0;
						score_r_eff.opacity = 255;

						let eff_l = this._createEffNode(ResMap.ui_fangyutabaoza_lang.path, `ta_${routeName}_l_eff`);
						eff_l.play(ResMap.ui_fangyutabaoza_lang.name, false, true);
						eff_l.setCompleteListener(() => {
							eff_l.setCompleteListener(null);
							eff_l = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_${routeName}_l_eff`);
							eff_l.play(ResMap.ui_feixuranshao_1.name, true, true);
						});
					} else {
						ta_l.source = ResMap.gj_img_lanta.path;
						ta_r.source = ResMap.gj_img_hongta.path;

						score_l.source = ResMap.gj_icon_jiangbei3.path;
						score_r.source = ResMap.gj_icon_jiangbei3.path;

						score_l_eff.opacity = 0;
						score_r_eff.opacity = 0;
					}
				}
			});

			// 三路是否打完
			let gameOver = false;
			let overStatusNum = 0;
			let waitingStatusNum = 0;
			let boomDelay = 0;
			for (let i = 1; i <= this.RouteNum; i++) {
				if (this._module.battleStatus.getValue(i) == GuildWarBattleStatus.Over) {
					overStatusNum++;
				} else if (this._module.battleStatus.getValue(i) == GuildWarBattleStatus.Waiting) {
					waitingStatusNum++;
				}
			}

			if (overStatusNum == this.RouteNum) {
				boomDelay = 0;
				gameOver = true;
			} else if (waitingStatusNum > 0 && waitingStatusNum < this.RouteNum && waitingStatusNum + overStatusNum == this.RouteNum) {
				boomDelay = 4;
				gameOver = true;
			}

			if (routes?.length > 0 && gameOver && this._shuijing_boom_timer == 0) {
				this._shuijing_boom_timer = TimeMgr.Ins.callLater(boomDelay, () => {
					this._shuijing_boom_timer = 0;
					this._allRouteOver();
				});
			}

			/////// 比分、头像表现 ///////
			if (this._module.self && this._module.opponent) {
				let curServerTime = TimerManager.Ins.getServerTime();

				let myRouteStore = new Dictionary<number, RouteInfo_GuildWar_S2C>();
				let enemyRouteStore = new Dictionary<number, RouteInfo_GuildWar_S2C>();
				this._module.self.routes.forEach((routeInfo: RouteInfo_GuildWar_S2C) => {
					myRouteStore.add(routeInfo.index, routeInfo);
				});
				this._module.opponent.routes.forEach((routeInfo: RouteInfo_GuildWar_S2C) => {
					enemyRouteStore.add(routeInfo.index, routeInfo);
				});

				this._module.myRecords?.forEach((routeInfo: RouteBattleRecord_GuildWar_S2C) => {
					let lastBattleRecord = routeInfo.records?.get(routeInfo.records.length - 1);
					let routeName = routeMap2Name[routeInfo.index];
					let routeStatus: GuildWarBattleStatus = this._module.battleStatus.getValue(routeInfo.index);

					if (routeStatus == GuildWarBattleStatus.Fighting || TimerManager.Ins.getServerTime() < lastBattleRecord?.battleDt) {
						let myPower = (myRouteStore.getValue(routeInfo.index).entities?.length || 0) * this.PowerCount;
						let enemyPower = (enemyRouteStore.getValue(routeInfo.index).entities?.length || 0) * this.PowerCount;

						let count_l = this.PowerCount;
						let count_r = this.PowerCount;

						for (let i = 0, len = routeInfo.records?.length || 0; i < len; i++) {
							let recordInfo = routeInfo.records.get(i);
							if (recordInfo.battleDt < curServerTime) {
								if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultDraw) {
									myPower--;
									count_l--;

									enemyPower--;
									count_r--;
								} else {
									let isWin = false;
									if (GuildModule.Ins.getMemberByPlayerId(recordInfo.challenger)) {
										if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
											// 我赢了
											isWin = true;
										} else {
											// 我输了
											isWin = false;
										}
									} else {
										if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
											// 我输了
											isWin = false;
										} else {
											// 我赢了
											isWin = true;
										}
									}

									if (isWin) {
										myPower--;
										count_l--;

										enemyPower -= count_r;
										count_r = this.PowerCount;
									} else {
										myPower -= count_l;
										count_l = this.PowerCount;

										enemyPower--;
										count_r--;
									}
								}
							}

							if (recordInfo.battleDt + this.BattleShowTime >= curServerTime) {
								let myBaseInfo = null;
								let enemyBaseInfo = null;
								if (GuildModule.Ins.getMemberByPlayerId(recordInfo.challenger)) {
									myBaseInfo = this._module.getBaseInfo(recordInfo.challenger);
									enemyBaseInfo = this._module.getBaseInfo(recordInfo.beChallenger);
								} else {
									myBaseInfo = this._module.getBaseInfo(recordInfo.beChallenger);
									enemyBaseInfo = this._module.getBaseInfo(recordInfo.challenger);
								}

								this._updatePlayerHead(routeInfo.index, myBaseInfo, enemyBaseInfo, -1);
								(<GameSprite>this[`fighting_res_${routeName}`]).node.opacity = 0;

								if (curServerTime >= recordInfo.battleDt) {
									(<GameSprite>this[`fighting_res_${routeName}`]).node.opacity = 255;
									if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultDraw) {
										(<GameSprite>this[`fighting_res_${routeName}`]).source = "guild_war/ui/ui_atlas/gj_img_ping";
										this._updatePlayerHead(routeInfo.index, myBaseInfo, enemyBaseInfo, EBattleResult_Battle_Enum.EBattleResultDraw);
									} else if (GuildModule.Ins.getMemberByPlayerId(recordInfo.challenger)) {
										if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
											(<GameSprite>this[`fighting_res_${routeName}`]).source = "guild_war/ui/ui_atlas/gj_img_shengli";
											this._updatePlayerHead(routeInfo.index, myBaseInfo, enemyBaseInfo, EBattleResult_Battle_Enum.EBattleResultWin);
										} else {
											(<GameSprite>this[`fighting_res_${routeName}`]).source = "guild_war/ui/ui_atlas/gj_img_shibai";
											this._updatePlayerHead(routeInfo.index, myBaseInfo, enemyBaseInfo, EBattleResult_Battle_Enum.EBattleResultLose);
										}
									} else {
										if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
											(<GameSprite>this[`fighting_res_${routeName}`]).source = "guild_war/ui/ui_atlas/gj_img_shibai";
											this._updatePlayerHead(routeInfo.index, myBaseInfo, enemyBaseInfo, EBattleResult_Battle_Enum.EBattleResultLose);
										} else {
											(<GameSprite>this[`fighting_res_${routeName}`]).source = "guild_war/ui/ui_atlas/gj_img_shengli";
											this._updatePlayerHead(routeInfo.index, myBaseInfo, enemyBaseInfo, EBattleResult_Battle_Enum.EBattleResultWin);
										}
									}
								}
								break;
							}
						}

						this._updateScore(routeInfo.index, myPower + "", enemyPower + "");

						(<cc.Node>this[`jian_${routeName}`]).opacity = 255;
					} else {
						this._updateScore(routeInfo.index, "", "");
						this._updatePlayerHead(routeInfo.index, null, null);

						(<cc.Node>this[`jian_${routeName}`]).opacity = 0;
						(<GameSprite>this[`fighting_res_${routeName}`]).node.opacity = 0;
					}
				});
			}
		}

		this._updateInfo();
	}

	private _allRouteOver() {
		// 获取自己盟对战信息
		let myGuildBattleInfo: WarBattleInfo_GuildWar_S2C = this._module.getMyGuildBattleInfo();

		if (!myGuildBattleInfo) {
			return;
		}

		let ta_l: GameSprite = this.ta_shuijin_l;
		let ta_r: GameSprite = this.ta_shuijin_r;

		if (myGuildBattleInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
			ta_l.source = ResMap.gj_img_lanshuijing.path;
			ta_r.source = ResMap.gj_img_hongshuijing2.path;

			let eff_l = this._createEffNode(ResMap.ui_shuijingguangyun_lang.path, `ta_shuijin_l_eff`);
			eff_l.play(ResMap.ui_shuijingguangyun_lang.name);
			eff_l.node.y = ta_l.node.y + ta_l.node.height * 0.5;

			let eff_r = this._createEffNode(ResMap.ui_shuijingbaoza_hong.path, `ta_shuijin_r_eff`);
			eff_r.play(ResMap.ui_shuijingbaoza_hong.name, false, true);
			eff_r.setCompleteListener(() => {
				eff_r.setCompleteListener(null);
				eff_r = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_shuijin_r_eff`);
				eff_r.play(ResMap.ui_feixuranshao_1.name, true, true);
				eff_r.node.y = ta_r.node.y + ta_r.node.height / 2 + 20;
			});

			this.succ_img_eff.opacity = 255;
			this.succ_img_eff.x = -this._originSuccImgEffPos.x;
		} else if (myGuildBattleInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
			ta_l.source = ResMap.gj_img_lanshuijing2.path;
			ta_r.source = ResMap.gj_img_hongshuijing.path;

			let eff_l = this._createEffNode(ResMap.ui_shuijingbaoza_lang.path, `ta_shuijin_l_eff`);
			eff_l.play(ResMap.ui_shuijingbaoza_lang.name, false, true);
			eff_l.setCompleteListener(() => {
				eff_l.setCompleteListener(null);
				eff_l = this._createEffNode(ResMap.ui_feixuranshao_1.path, `ta_shuijin_l_eff`);
				eff_l.play(ResMap.ui_feixuranshao_1.name, true, true);
				eff_l.node.y = ta_l.node.y + ta_l.node.height / 2 + 20;
			});

			let eff_r = this._createEffNode(ResMap.ui_shuijingguangyun_hong.path, `ta_shuijin_r_eff`);
			eff_r.play(ResMap.ui_shuijingguangyun_hong.name, true, true);
			eff_r.node.y = ta_r.node.y + ta_r.node.height * 0.5;

			this.succ_img_eff.opacity = 255;
			this.succ_img_eff.x = this._originSuccImgEffPos.x;
		} else {
			ta_l.source = ResMap.gj_img_lanshuijing.path;
			ta_r.source = ResMap.gj_img_hongshuijing.path;

			this.peace.opacity = 255;
		}

		// 初始化路线状态
		for (let i = 1; i <= this.RouteNum; i++) {
			console.log("更新战斗状态  " + i + "  GuildWarBattleStatus.Waiting");
			this._module.battleStatus.setValue(i, GuildWarBattleStatus.Waiting);
		}

		this._openResult();
	}

	private _clearTimer() {
		if (this._countdown_timer) {
			TimeMgr.Ins.remove(this._countdown_timer);
			this._countdown_timer = 0;
		}
	}

	private _clearShuijingBoomTimer() {
		if (this._shuijing_boom_timer > 0) {
			TimeMgr.Ins.remove(this._shuijing_boom_timer);
			this._shuijing_boom_timer = 0;
		}
	}

	protected onClose() {
		this._clearTimer();
		this._clearShuijingBoomTimer();

		let routeMap2Name = { 1: "Top", 2: "Mid", 3: "Bot" };
		for (let routeIndex in routeMap2Name) {
			let routeName = routeMap2Name[routeIndex];

			let effComp_l = this.ResBase.getComponent(`ta_${routeName}_l_eff`, GameSpine);
			if (effComp_l) {
				effComp_l.setCompleteListener(null);
			}

			let effComp_r = this.ResBase.getComponent(`ta_${routeName}_r_eff`, GameSpine);
			if (effComp_r) {
				effComp_r.setCompleteListener(null);
			}
		}

		while (this._exprStore.length > 0) {
			this._exprStore.shift().clear();
		}

		super.onClose();
	}

	/**
	 * 加载模型
	 * @param CompletedHandle 加载完成回调
	 */
	private _loadModel(CompletedHandle: () => void) {
		let loadNum = 0;
		for (let i = 1; i <= this.ModelNum; i++) {
			let model: RoleSpine = this[`model_0${i}`];
			let modelRes = ResPathUtils.getModelPath(`XB_0${i}/XB_0${i}`);
			if (model.source == modelRes) {
				loadNum++;
				if (loadNum == this.ModelNum) {
					CompletedHandle();
				}
			} else {
				model.source = modelRes;
				model.setLoadCompletedHandle(() => {
					loadNum++;
					if (loadNum == this.ModelNum) {
						CompletedHandle();
					}

					model.setLoadCompletedHandle(null);
				});
			}
		}
	}

	/**
	 * 获取特效
	 * @param res
	 * @returns
	 */
	private _createEffNode(res: string, nodeName: string): GameSpine {
		let gs: GameSpine = this[nodeName];
		gs.source = res;
		return gs;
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
				if (lastRoundDts.sInfos.get(0).startDt ==  GuildWarResultViewCache.startDt) {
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
			if (!UIMgr.Ins.isOpenAndShowed(GuildWarMainView)) {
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
		});
	}
}
