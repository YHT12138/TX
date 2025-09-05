import { ConstLO } from "../../config/ConstLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GuildWarStatus_Guild_Enum } from "../../proxy/proto/GuildProto";
import { RoundStatusInfo_GuildWar_S2C, StatusInfo_GuildWar_S2C } from "../../proxy/proto/GuildWarProto";
import { GetCommonRankR_Ranking_S2C, GetCommonRank_Ranking_C2S, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBasePanel } from "../guild/GuildBasePanel";
import { GuildModule } from "../guild/GuildModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { RankModule } from "../rank/RankModule";
import { RankEventType } from "../rank/types/RankEventType";
import { GuildWarMainView } from "./GuildWarMainView";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarPeakednessView } from "./GuildWarPeakednessView";
import { GuildWarEventType } from "./types/GuildWarEventType";
import { PhaseNameMap } from "./types/GuildWarType";

@RefClass
export class GuildWarAdvNoticeView extends GuildBasePanel {
	private status_btn: CommonButtonComponent;
	private help_btn: CommonButtonComponent;
	private gou_cond_01: cc.Node;
	private gou_cond_02: cc.Node;
	private gou_cond_03: cc.Node;
	private war_zone_lb: cc.Label;
	private game_start_lb: cc.Label;
	private phase_name_lb: cc.Label;
	private matching_date_lb: cc.Label;
	private achieve_cond_lb_01: cc.Label;
	private achieve_cond_lb_02: cc.Label;
	private achieve_cond_lb_03: cc.Label;
	private phase_count_down_lb_01: cc.Label;
	private phase_count_down_lb_02: cc.Label;
	private di_01: cc.Node;
	private peakedness_icon: cc.Node;
	private _noConditionImg: GameSprite;
	private back_btn: CommonButtonComponent;

	private _module: GuildWarModule = GuildWarModule.Ins;
	// 倒计时
	private _countdown_timer: number = 0;
	// 当前阶段信息
	private _curPhaseInfo: StatusInfo_GuildWar_S2C = undefined;
	// 公会战报名人数门槛
	private GuildWarEnrollMemberNum = 0;
	// 公会战报名战力门槛
	private GuildWarEnrollFightCapNum = 0;
	// 公会战报名活跃门槛
	private GuildWarEnrollActiveNum = 0;
	// 下一大轮次开启报名的时间
	private _nextBigRoundDate: Date = undefined;

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_adv_notice_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.status_btn = this.ResBase.getComponent("status_btn", CommonButtonComponent);
		this.gou_cond_01 = this.ResBase.getNode("gou_cond_01");
		this.gou_cond_02 = this.ResBase.getNode("gou_cond_02");
		this.gou_cond_03 = this.ResBase.getNode("gou_cond_03");
		this.war_zone_lb = this.ResBase.getComponent("war_zone_lb", cc.Label);
		this.game_start_lb = this.ResBase.getComponent("game_start_lb", cc.Label);
		this.phase_name_lb = this.ResBase.getComponent("phase_name_lb", cc.Label);
		this.matching_date_lb = this.ResBase.getComponent("matching_date_lb", cc.Label);
		this.achieve_cond_lb_01 = this.ResBase.getComponent("achieve_cond_lb_01", cc.Label);
		this.achieve_cond_lb_02 = this.ResBase.getComponent("achieve_cond_lb_02", cc.Label);
		this.achieve_cond_lb_03 = this.ResBase.getComponent("achieve_cond_lb_03", cc.Label);
		this.phase_count_down_lb_01 = this.ResBase.getComponent("phase_count_down_lb_01", cc.Label);
		this.phase_count_down_lb_02 = this.ResBase.getComponent("phase_count_down_lb_02", cc.Label);
		this.di_01 = this.ResBase.getNode("di_01");
		this.peakedness_icon = this.ResBase.getNode("peakedness_icon");
		this._noConditionImg = this.ResBase.getComponent("noConditionImg", GameSprite);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);

		this.GuildWarEnrollMemberNum = Number(ConstLO.get("GuildWarEnrollMemberNum").constValue);
		this.GuildWarEnrollFightCapNum = Number(ConstLO.get("GuildWarEnrollFightCapNum").constValue);
		this.GuildWarEnrollActiveNum = Number(ConstLO.get("GuildWarEnrollActiveNum").constValue);
	}

	public initRunData() {
		super.initRunData();

		this._curPhaseInfo = this._module.getCurPhaseInfo();
		this._clearTimer();
		this._updateInfo();
		this._countDownUpdate();
		this._countdown_timer = TimeMgr.Ins.callInterval(1, this._countDownUpdate.bind(this));

		// GuildWarProxy.Ins.GetGuildWarInfoRequest([]);
		// GuildWarProxy.Ins.GetAllRoundStatusDtRequest([]);
		// if (this._module.isGameStart() && this._module.isAchieve() && this._curPhaseInfo.status > GuildWarStatus_Guild_Enum.ZoneMatch) {
		// 	GuildWarProxy.Ins.GetBattleListRequest([]);
		// 	GuildWarProxy.Ins.GetBattleRecordRequest([]);
		// }
	}

	protected addEvents() {
		super.addEvents();
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.status_btn.addListener(BtnEventType.OnTouchEnd, this._onStatusBtnTouchEndHandler, this);
		this.peakedness_icon.on(cc.Node.EventType.TOUCH_END, this.onPeakednessIconTouchEndHandler, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this.close, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.GuildWarEntrance, this.status_btn.node, { x: 95, y: 40 });

		GuildWarModule.Ins.addListener(GuildWarEventType.GetGuildWarInfoRResponse, this._onGetGuildWarInfoRResponseHandler, this);
		RankModule.Ins.addListener(RankEventType.GetRankList, this._onGetRankListHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.status_btn.removeListener(BtnEventType.OnTouchEnd, this._onStatusBtnTouchEndHandler, this);
		this.peakedness_icon.off(cc.Node.EventType.TOUCH_END, this.onPeakednessIconTouchEndHandler, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this.close, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.GuildWarEntrance);

		GuildWarModule.Ins.removeListener(GuildWarEventType.GetGuildWarInfoRResponse, this._onGetGuildWarInfoRResponseHandler, this);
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

	private _onStatusBtnTouchEndHandler() {
		///// 联赛未开始 /////
		if (!this._module.isGameStart()) {
			if (this._isEligible()) {
				PopMgr.Ins.show(i18n("已符合联赛准入条件，截止时间前保持准入条件即可"));
			} else {
				PopMgr.Ins.show(i18n("您的蝶屋不符合条件，无法加入到联赛中"));
			}
			return;
		}

		if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Close) {
			// 蝶屋未报名
			if (this._isEligible()) {
				PopMgr.Ins.show(i18n("您的蝶屋已符合联赛准入条件，请等待联赛开启。"));
			} else {
				PopMgr.Ins.show(i18n("您的蝶屋不符合联赛准入条件，请等待联赛并且达成相关条件。"));
			}

			return;
		} else if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.ZoneMatch) {
			// 蝶屋已报名
			if (this._module.isAchieve()) {
				PopMgr.Ins.show(i18n("已符合联赛准入条件，截止时间前保持准入条件即可"));
			} else {
				// PopMgr.Ins.show("您的蝶屋不符合条件，无法加入到联赛中");
				// 蝶屋未报名
				if (this._isEligible()) {
					PopMgr.Ins.show(i18n("您的蝶屋已符合联赛准入条件，请等待下一周期联赛开启。"));
				} else {
					PopMgr.Ins.show(i18n("您的蝶屋不符合联赛准入条件，请等待下一周期联赛并且达成相关条件。"));
				}
			}

			return;
		} else {
			if (!this._module.isAchieve()) {
				if (this._isEligible()) {
					PopMgr.Ins.show(i18n("您的蝶屋已符合联赛准入条件，请等待下一周期联赛开启。"));
				} else {
					PopMgr.Ins.show(i18n("您的蝶屋不符合联赛准入条件，请等待下一周期联赛并且达成相关条件。"));
				}
			}

			return;
		}
	}

	private onPeakednessIconTouchEndHandler() {
		if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Close || this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.ZoneMatch) {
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

	private _onGetGuildWarInfoRResponseHandler() {
		this._updateInfo();
	}

	private _updateInfo() {
		this.war_zone_lb.string = this._module?.zoneInfo?.id > 0 ? i18n`第${NumberFormatUtils.formatToCNNum(this._module.zoneInfo.id)}赛区` : i18n("暂无赛区");

		if (this._module.isGameStart()) {
			this.game_start_lb.string = i18n("已开始");
			this.game_start_lb.node.color = ColorUtils.hexToCCColor(0xffe690);
		} else {
			this.game_start_lb.string = i18n("未开始");
			this.game_start_lb.node.color = ColorUtils.hexToCCColor(0xb0b1b1);
		}

		let guildMemberNum = GuildModule.Ins.memberList.length;
		let guildFightCap = GuildModule.Ins.playerGuildDetail?.guild?.fightCap;
		let guildActiveNum = GuildModule.Ins.playerGuildDetail?.lSeventAct;

		// 公会战报名人数门槛
		this.achieve_cond_lb_01.string = i18n`蝶屋人数达到（${guildMemberNum}/${this.GuildWarEnrollMemberNum}）`;
		if (guildMemberNum >= this.GuildWarEnrollMemberNum) {
			this.gou_cond_01.opacity = 255;
		} else {
			this.gou_cond_01.opacity = 0;
		}

		// 公会战报名战力门槛
		this.achieve_cond_lb_02.string = i18n`蝶屋总战力达到（${NumberFormatUtils.formatNumStyle1(guildFightCap)}/${NumberFormatUtils.formatNumStyle1(this.GuildWarEnrollFightCapNum)}）`;
		if (guildFightCap >= this.GuildWarEnrollFightCapNum) {
			this.gou_cond_02.opacity = 255;
		} else {
			this.gou_cond_02.opacity = 0;
		}

		// 公会战报名活跃门槛
		this.achieve_cond_lb_03.string = i18n`蝶屋周累积活跃达到（${guildActiveNum}/${this.GuildWarEnrollActiveNum}）`;
		if (guildActiveNum >= this.GuildWarEnrollActiveNum) {
			this.gou_cond_03.opacity = 255;
		} else {
			this.gou_cond_03.opacity = 0;
		}

		this._setConditionVisible(true);
		this.status_btn.node.active = true;
		this._noConditionImg.node.active = false;
		if (this._module.isGameStart()) {
			if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.Close) {
				if (this._isEligible()) {
					this.status_btn.color = BTN_COLOR.YELLOW;
					this.status_btn.label.string = i18n("条件符合");
				} else {
					this.status_btn.color = BTN_COLOR.GRAY;
					this.status_btn.label.string = i18n("条件不符");
				}

				let dateTmp = new Date();
				dateTmp.setTime(GameMgr.Ins.changeLocalTime(this._curPhaseInfo.startDt) * 1000);
				this.phase_name_lb.string = i18n(PhaseNameMap[this._curPhaseInfo.status]) + "：";
				this.phase_count_down_lb_01.string = i18n`${PhaseNameMap[this._curPhaseInfo.status]}倒计时：`;
				this.matching_date_lb.string = i18n`${dateTmp.getMonth() + 1}月${dateTmp.getDate()}日`;
				this.di_01.width = 357;
			} else if (this._curPhaseInfo.status == GuildWarStatus_Guild_Enum.ZoneMatch) {
				if (this._module.isAchieve()) {
					this.status_btn.color = BTN_COLOR.YELLOW;
					this.status_btn.label.string = i18n("条件符合");

					let dateTmp = new Date();
					dateTmp.setTime(GameMgr.Ins.changeLocalTime(this._curPhaseInfo.startDt) * 1000);
					this.phase_name_lb.string = i18n(PhaseNameMap[this._curPhaseInfo.status]) + "：";
					this.phase_count_down_lb_01.string = i18n`${PhaseNameMap[this._curPhaseInfo.status]}倒计时：`;
					this.matching_date_lb.string = i18n`${dateTmp.getMonth() + 1}月${dateTmp.getDate()}日`;
					this.di_01.width = 357;
				} else {
					this.status_btn.color = BTN_COLOR.GRAY;
					this.status_btn.label.string = i18n("条件不符");

					let dateTmp = new Date(this._module.zoneInfo.endDt * 1000);
					this.phase_name_lb.string = i18n("下一周期联赛报名时间：");
					this.phase_count_down_lb_01.string = i18n`下一周期联赛报名倒计时：`;
					this.matching_date_lb.string = i18n`${dateTmp.getMonth() + 1}月${dateTmp.getDate()}日`;
					this.di_01.width = 557;
				}
			} else {
				if (this._module.isAchieve() && this._module.zoneInfo.id > 0) {
					this.phase_name_lb.string = i18n(PhaseNameMap[this._curPhaseInfo.status]) + "：";

					let dateTmp = new Date();
					dateTmp.setTime(GameMgr.Ins.changeLocalTime(this._curPhaseInfo.startDt) * 1000);
					this.phase_count_down_lb_01.string = i18n`第${NumberFormatUtils.formatToCNNum(this._module.curRoundPhaseTiemInfo.roundNum)}轮${PhaseNameMap[this._curPhaseInfo.status]}倒计时：`;
					this.matching_date_lb.string = i18n`${dateTmp.getMonth() + 1}月${dateTmp.getDate()}日`;
					this.di_01.width = 357;

					this.status_btn.color = BTN_COLOR.YELLOW;
					this.status_btn.label.string = i18n("匹配中");
				} else {
					let dateTmp = new Date(this._module.zoneInfo.endDt * 1000);
					this.phase_name_lb.string = i18n("下一周期联赛报名时间：");
					this.phase_count_down_lb_01.string = i18n`下一周期联赛报名倒计时：`;
					this.matching_date_lb.string = i18n`${dateTmp.getMonth() + 1}月${dateTmp.getDate()}日`;
					this.di_01.width = 557;

					if (this._isEligible()) {
						this.status_btn.color = BTN_COLOR.YELLOW;
						this.status_btn.label.string = i18n("条件符合");
					} else {
						this.status_btn.color = BTN_COLOR.GRAY;
						this.status_btn.label.string = i18n("条件不符");
					}

					this._setConditionVisible(false);
					this.status_btn.node.active = false;
					// this._noConditionImg.node.active = true;
				}
			}
		} else {
			let dateTmp = new Date(this._module.zoneInfo.startDt * 1000);
			this.phase_name_lb.string = i18n("下一周期联赛报名时间：");
			this.phase_count_down_lb_01.string = i18n`下一周期联赛报名倒计时：`;
			this.matching_date_lb.string = i18n`${dateTmp.getMonth() + 1}月${dateTmp.getDate()}日`;
			this.di_01.width = 557;

			if (this._isEligible()) {
				this.status_btn.color = BTN_COLOR.YELLOW;
				this.status_btn.label.string = i18n("条件符合");
			} else {
				this.status_btn.color = BTN_COLOR.GRAY;
				this.status_btn.label.string = i18n("条件不符");
			}

			this._setConditionVisible(false);
			this.status_btn.node.active = false;
			// this._noConditionImg.node.active = true;
		}
	}

	private _setConditionVisible(visible: boolean): void {
		this.gou_cond_01.parent.active = visible;
		this.gou_cond_02.parent.active = visible;
		this.gou_cond_03.parent.active = visible;
		this.achieve_cond_lb_01.node.active = visible;
		this.achieve_cond_lb_02.node.active = visible;
		this.achieve_cond_lb_03.node.active = visible;
		if(visible){
			this.phase_count_down_lb_01.node.parent.y=-319;
		}else{
			this.phase_count_down_lb_01.node.parent.y=-200;
		}
	}

	/**
	 * 公会未报名的情况下，当前公会情况是否满足条件
	 * @returns
	 */
	private _isEligible() {
		let guildMemberNum = GuildModule.Ins.memberList.length;
		let guildFightCap = GuildModule.Ins.playerGuildDetail?.guild?.fightCap;
		let guildActiveNum = GuildModule.Ins.playerGuildDetail?.lSeventAct;

		return guildMemberNum >= this.GuildWarEnrollMemberNum && guildFightCap >= this.GuildWarEnrollFightCapNum && guildActiveNum >= this.GuildWarEnrollActiveNum;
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
		let serverTime = TimerManager.Ins.getServerTime();
		let curPhaseInfo: StatusInfo_GuildWar_S2C = this._module.getCurPhaseInfoByTime(serverTime);

		if (this._module.isGameStart()) {
			if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Close) {
				this.phase_count_down_lb_02.string = TimerManager.Ins.getFormatBySecond1(curPhaseInfo.endDt - serverTime);
			} else if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.ZoneMatch) {
				if (this._module.isAchieve()) {
					this.phase_count_down_lb_02.string = TimerManager.Ins.getFormatBySecond1(curPhaseInfo.endDt - serverTime);
				} else {
					this.phase_count_down_lb_02.string = TimerManager.Ins.getFormatBySecond1(this._module.zoneInfo.endDt - serverTime);
				}
			} else {
				if (this._module.zoneInfo.id == 0) {
					this.phase_count_down_lb_02.string = TimerManager.Ins.getFormatBySecond1(this._module.zoneInfo.endDt - serverTime);
				} else {
					if (this._module.isAchieve()) {
						this.phase_count_down_lb_02.string = TimerManager.Ins.getFormatBySecond1(curPhaseInfo.endDt - serverTime);
					} else {
						this.phase_count_down_lb_02.string = TimerManager.Ins.getFormatBySecond1(this._module.zoneInfo.endDt - serverTime);
					}
				}
			}
		} else {
			this.phase_count_down_lb_02.string = TimerManager.Ins.getFormatBySecond1(this._module.zoneInfo.startDt - serverTime);
		}

		if (curPhaseInfo && this._curPhaseInfo && curPhaseInfo.status != this._curPhaseInfo.status) {
			GuildWarProxy.Ins.GetGuildWarInfoRequest([]);
			GuildWarProxy.Ins.GetAllRoundStatusDtRequest([]);
			this._curPhaseInfo = curPhaseInfo;
		}
	}

	private _clearTimer() {
		if (this._countdown_timer) {
			TimeMgr.Ins.remove(this._countdown_timer);
			this._countdown_timer = 0;
		}
	}

	protected onClose() {
		this._clearTimer();
		super.onClose();
	}
}

/**
 * GuildWarStatusDt [-3600,86400,118800,158400,160200,163800]  以小轮开始时间[赛区匹配时间,报名时间,匹配时间,布阵时间,锁定时间,战斗时间]
 */
