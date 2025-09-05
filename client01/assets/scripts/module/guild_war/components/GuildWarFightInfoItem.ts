import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { GuildBaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GuildWarStatus_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { GetBattleDetailR_GuildWar_S2C, GetBattleDetail_GuildWar_C2S, GetMvpInfo_GuildWar_C2S, StatusInfo_GuildWar_S2C } from "../../../proxy/proto/GuildWarProto";
import { GuildWarProxy } from "../../../proxy/proxy/GuildWarProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildModule } from "../../guild/GuildModule";
import { GuildWarFightDetailView } from "../GuildWarFightDetailView";
import { GuildWarModule } from "../GuildWarModule";
import { GuildWarEventType } from "../types/GuildWarEventType";
import { GuildWarStatusMap2Color } from "../types/GuildWarType";
import { GuildWarFightDetailViewVo } from "../vos/GuildWarFightDetailViewVo";
import { GuildWarFightInfoItemVo } from "../vos/GuildWarFightInfoItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildWarFightInfoItem extends BaseComponent implements IListItem {
	private static readonly RouteNum = 3;

	index: number;
	isSelect?: boolean;

	@property(GameSprite)
	result_icon_l: GameSprite = undefined;

	@property(GameSprite)
	result_icon_r: GameSprite = undefined;

	@property(cc.Label)
	status_lb: cc.Label = undefined;

	@property(cc.Label)
	score_lb: cc.Label = undefined;

	@property(cc.Label)
	detail_lb: cc.Label = undefined;

	@property(cc.Label)
	guild_name_lb_l: cc.Label = undefined;

	@property(cc.Label)
	server_lb_l: cc.Label = undefined;

	@property(GameSprite)
	avatar_bg_l: GameSprite = undefined;

	@property(GameSprite)
	avatar_l: GameSprite = undefined;

	@property(GameSprite)
	avatar_bg_r: GameSprite = undefined;

	@property(GameSprite)
	avatar_r: GameSprite = undefined;

	@property(cc.Label)
	guild_name_lb_r: cc.Label = undefined;

	@property(cc.Label)
	server_lb_r: cc.Label = undefined;

	@property(cc.Label)
	add_score_lb_l: cc.Label = undefined;

	@property(cc.Label)
	add_score_lb_r: cc.Label = undefined;

	@property(cc.Node)
	vs_img: cc.Node = undefined;

	@property(cc.Node)
	wenhao_img: cc.Node = undefined;

	@property(cc.Node)
	win_tip_bg_l: cc.Node = undefined;

	@property(cc.Label)
	win_tip_lb_l: cc.Label = undefined;

	@property(GameSprite)
	bottom_bg: cc.Label = undefined;

	@property(cc.Node)
	win_tip_bg_r: cc.Node = undefined;

	@property(cc.Label)
	win_tip_lb_r: cc.Label = undefined;

	@property(CommonButtonComponent)
	mvp_btn_l: CommonButtonComponent = undefined;

	@property(CommonButtonComponent)
	mvp_btn_r: CommonButtonComponent = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildWarFightInfoItemVo;
	public get data(): GuildWarFightInfoItemVo {
		return this._data;
	}
	public set data(data: GuildWarFightInfoItemVo) {
		this._data = data;
		this._dirty = true;
	}

	onLoad() { }

	onEnable() {
		this.detail_lb.node.on(cc.Node.EventType.TOUCH_END, this._onDetailClickHandler, this);
		this.mvp_btn_l.addListener(BtnEventType.OnTouchEnd, this._onMvpBtnLTouchEndHandler, this);
		this.mvp_btn_r.addListener(BtnEventType.OnTouchEnd, this._onMvpBtnRTouchEndHandler, this);
	}

	private _leftGuildInfo: GuildBaseInfo_GameDef_S2C = undefined;
	private _rightGuildInfo: GuildBaseInfo_GameDef_S2C = undefined;

	update() {
		if (this._dirty) {
			this._dirty = false;

			this._leftGuildInfo = GuildWarModule.Ins.getGuildInfo(this._data.info.left?.guildId);
			this._rightGuildInfo = GuildWarModule.Ins.getGuildInfo(this._data.info.right?.guildId);

			this.avatar_bg_l.source = `guild/ui/guild/${this._leftGuildInfo?.icon}` || "";
			this.avatar_l.source = `guild/ui/guild/${this._leftGuildInfo?.avatar}` || "";

			this.avatar_bg_r.source = `guild/ui/guild/${this._rightGuildInfo?.icon}` || "";
			this.avatar_r.source = `guild/ui/guild/${this._rightGuildInfo?.avatar}` || "";

			let result_icon_l_res = "";
			let result_icon_r_res = "";
			if (this._data.info.result == EBattleResult_Battle_Enum.EBattleResultWin) {
				result_icon_l_res = "gj_img_shengli";
				result_icon_r_res = "gj_img_shibai";
			} else if (this._data.info.result == EBattleResult_Battle_Enum.EBattleResultDraw) {
				result_icon_l_res = "gj_img_ping";
				result_icon_r_res = "gj_img_ping";
			} else {
				result_icon_l_res = "gj_img_shibai";
				result_icon_r_res = "gj_img_shengli";
			}

			this.result_icon_l.source = `guild_war/ui/ui_atlas/${result_icon_l_res}`;
			this.result_icon_r.source = `guild_war/ui/ui_atlas/${result_icon_r_res}`;

			this.score_lb.string = this._data.info.left?.score + "：" + (this._data.info.right?.score || 0);

			this.guild_name_lb_l.string = this._leftGuildInfo.name;

			// this.server_lb_l.string = `【${leftGuildInfo.serverName}】`;
			// 改成显示战力
			this.server_lb_l.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(this._leftGuildInfo.fightCap)}`;

			if (this._rightGuildInfo) {
				this.guild_name_lb_r.string = this._rightGuildInfo.name;
				// this.server_lb_r.string = `【${rightGuildInfo.serverName}】`;
				// 改成显示战力
				this.server_lb_r.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(this._rightGuildInfo.fightCap)}`;
				this.wenhao_img.opacity = 0;
				this.avatar_bg_r.node.opacity = 255;
			} else {
				this.guild_name_lb_r.string = i18n("空");
				this.server_lb_r.string = "";
				this.wenhao_img.opacity = 255;
				this.avatar_bg_r.node.opacity = 0;
			}

			let curPhaseInfo: StatusInfo_GuildWar_S2C = GuildWarModule.Ins.getCurPhaseInfo();
			this.detail_lb.node.active = false;
			this.score_lb.node.active = false;

			this.add_score_lb_l.string = "";
			this.add_score_lb_r.string = "";

			this.result_icon_l.node.opacity = 0;
			this.result_icon_r.node.opacity = 0;

			this.vs_img.opacity = 0;

			if (this._data.round == GuildWarModule.Ins.curRoundPhaseTiemInfo.roundNum) {
				this.bottom_bg.node.active = true;
				if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Adjust) {
					this.status_lb.node.color = ColorUtils.hexToCCColor(GuildWarStatusMap2Color[GuildWarStatus_Guild_Enum.Adjust]);
					this.status_lb.string = i18n("布阵中");
					this.status_lb.node.color = ColorUtils.hexToCCColor(0x94f39d);
				} else if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.LockTeam) {
					this.status_lb.node.color = ColorUtils.hexToCCColor(GuildWarStatusMap2Color[GuildWarStatus_Guild_Enum.Adjust]);
					this.status_lb.string = i18n("锁阵中");
					this.status_lb.node.color = ColorUtils.hexToCCColor(0xea6464);
				} else if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle) {
					this.status_lb.node.color = ColorUtils.hexToCCColor(GuildWarStatusMap2Color[GuildWarStatus_Guild_Enum.Battle]);
					this.status_lb.string = i18n("战斗中");
					this.status_lb.node.color = ColorUtils.hexToCCColor(0xea6464);
				} else if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.GuildMatch) {
					this.status_lb.string = "";
				} else {
					this.add_score_lb_l.string = i18n`+${this._data.info.left?.wScore || 0}分`;
					this.add_score_lb_r.string = i18n`+${this._data.info.right?.wScore || 0}分`;
					this.bottom_bg.node.active = false;
					this.status_lb.node.color = ColorUtils.hexToCCColor(0x817568);
					this.status_lb.string = i18n("已结束");
					this.detail_lb.node.active = true;
					this.score_lb.node.active = true;
				}

				if (curPhaseInfo.status < GuildWarStatus_Guild_Enum.Account) {
					this.vs_img.opacity = 255;
				} else {
					this.result_icon_l.node.opacity = 255;
					this.result_icon_r.node.opacity = 255;
				}
			} else {
				this.add_score_lb_l.string = i18n`+${this._data.info.left?.wScore || 0}分`;
				this.add_score_lb_r.string = i18n`+${this._data.info.right?.wScore || 0}分`;
				this.bottom_bg.node.active = false;
				this.status_lb.node.color = ColorUtils.hexToCCColor(0x817568);
				this.status_lb.string = i18n("已结束");
				this.detail_lb.node.active = true;
				this.score_lb.node.active = true;

				this.result_icon_l.node.opacity = 255;
				this.result_icon_r.node.opacity = 255;
			}

			if (this.add_score_lb_l.string == i18n("+0分")) {
				this.add_score_lb_l.node.color = ColorUtils.hexToCCColor(0x7e2a21);
			} else {
				this.add_score_lb_l.node.color = ColorUtils.hexToCCColor(0x606f84);
			}

			if (this.add_score_lb_r.string == i18n("+0分")) {
				this.add_score_lb_r.node.color = ColorUtils.hexToCCColor(0x7e2a21);
			} else {
				this.add_score_lb_r.node.color = ColorUtils.hexToCCColor(0x606f84);
			}

			///////////////////////// 胜利额外描述 ///////////////////////////
			this.win_tip_bg_l.opacity = 0;
			this.win_tip_lb_l.string = "";

			this.win_tip_bg_r.opacity = 0;
			this.win_tip_lb_r.string = "";

			let isShowWinTip = false;
			if (curPhaseInfo.status < GuildWarStatus_Guild_Enum.Account) {
				if (this._data.round == GuildWarModule.Ins.curRoundPhaseTiemInfo.roundNum) {
					isShowWinTip = false;
				} else {
					isShowWinTip = true;
				}
			} else {
				isShowWinTip = true;
			}

			if (this._leftGuildInfo && this._rightGuildInfo && isShowWinTip) {
				let percentage = Number(ConstLO.get("GuildWarFightCapDifferencePercentage").constValue);
				if (this._leftGuildInfo.fightCap < this._rightGuildInfo.fightCap && this._data.info.result == EBattleResult_Battle_Enum.EBattleResultWin) {
					let diffPerc = ((this._rightGuildInfo.fightCap - this._leftGuildInfo.fightCap) / this._rightGuildInfo.fightCap) * 100;
					if (diffPerc > percentage) {
						this.win_tip_bg_l.opacity = 255;
						this.win_tip_bg_l.getComponent(GameSprite).source = "guild_war/ui/ui_atlas/gj_btn_yrsq";
						// this.win_tip_lb_l.string = i18n("以弱胜强");
						this.win_tip_lb_l.node.color = ColorUtils.hexToCCColor(0x6be3b4);
					}
				} else if (this._rightGuildInfo.fightCap < this._leftGuildInfo.fightCap && this._data.info.result == EBattleResult_Battle_Enum.EBattleResultLose) {
					let diffPerc = ((this._leftGuildInfo.fightCap - this._rightGuildInfo.fightCap) / this._leftGuildInfo.fightCap) * 100;
					if (diffPerc > percentage) {
						this.win_tip_bg_r.opacity = 255;
						this.win_tip_bg_l.getComponent(GameSprite).source = "guild_war/ui/ui_atlas/gj_btn_yrsq";
						// this.win_tip_lb_r.string = i18n("以弱胜强");
						this.win_tip_lb_r.node.color = ColorUtils.hexToCCColor(0x6be3b4);
					}
				}

				if (this._data.info.result == EBattleResult_Battle_Enum.EBattleResultWin && this._data.info.left.score == GuildWarFightInfoItem.RouteNum) {
					this.win_tip_bg_l.opacity = 255;
					this.win_tip_bg_l.getComponent(GameSprite).source = "guild_war/ui/ui_atlas/gj_btn_dhqs";
					// this.win_tip_lb_l.string = i18n("大获全胜");
					this.win_tip_lb_l.node.color = ColorUtils.hexToCCColor(0xecff6c);
				} else if (this._data.info.result == EBattleResult_Battle_Enum.EBattleResultLose && this._data.info.right.score == GuildWarFightInfoItem.RouteNum) {
					this.win_tip_bg_r.opacity = 255;
					this.win_tip_bg_r.getComponent(GameSprite).source = "guild_war/ui/ui_atlas/gj_btn_dhqs";
					// this.win_tip_lb_r.string = i18n("大获全胜");
					this.win_tip_lb_r.node.color = ColorUtils.hexToCCColor(0xecff6c);
				}
			}

			///////////////////////// mvp按钮 ///////////////////////////
			this.mvp_btn_l.node.active = false;
			this.mvp_btn_r.node.active = false;

			if (this._leftGuildInfo.id == GuildModule.Ins.playerGuildDetail?.guild?.id) {
				let isShowMvpBtn = false;
				if (curPhaseInfo.status < GuildWarStatus_Guild_Enum.Account) {
					if (this._data.round == GuildWarModule.Ins.curRoundPhaseTiemInfo.roundNum) {
						isShowMvpBtn = false;
					} else {
						isShowMvpBtn = true;
					}
				} else {
					isShowMvpBtn = true;
				}

				this.mvp_btn_l.node.active = isShowMvpBtn;
				this.mvp_btn_r.node.active = isShowMvpBtn;
			}
		}
	}

	private _onDetailClickHandler() {
		// let c2s: GetBattleDetail_GuildWar_C2S = new GetBattleDetail_GuildWar_C2S();
		// c2s.guildId = this._data.info.left.guildId;
		// c2s.round = this._data.round;
		// GuildWarProxy.Ins.GetBattleDetailRequest(c2s, [this._onGetBattleDetailHandler.bind(this)]);

		GuildWarModule.Ins.getBattleDetailByRound(this._data.info.left.guildId, this._data.round, this._onGetBattleDetailHandler.bind(this));
	}

	private _onGetBattleDetailHandler(s2c: GetBattleDetailR_GuildWar_S2C) {
		let viewVo: GuildWarFightDetailViewVo = new GuildWarFightDetailViewVo();
		viewVo.records = s2c.records;
		viewVo.leftGuildId = this._data.info.left?.guildId;
		viewVo.rightGuildId = this._data.info.right?.guildId;
		viewVo.leftNums_l = s2c.left?.leftNums;
		viewVo.leftNums_r = s2c.right?.leftNums;
		viewVo.isNeedCal = false;
		viewVo.isShowLeftNum = true;
		viewVo.round = this._data.round;
		UIMgr.Ins.open(GuildWarFightDetailView, UILayerType.View, viewVo);
	}

	private _onMvpBtnLTouchEndHandler() {
		if (!this._leftGuildInfo) {
			return;
		}

		let c2s: GetMvpInfo_GuildWar_C2S = new GetMvpInfo_GuildWar_C2S();
		c2s.guildId = this._leftGuildInfo.id;
		c2s.round = this._data.round;

		GuildWarModule.Ins.dispatchEvent(GuildWarEventType.LookMvpBtn, this.mvp_btn_l.node.convertToWorldSpaceAR(cc.Vec3.ZERO), c2s);
	}

	private _onMvpBtnRTouchEndHandler() {
		if (!this._rightGuildInfo) {
			return;
		}

		let c2s: GetMvpInfo_GuildWar_C2S = new GetMvpInfo_GuildWar_C2S();
		c2s.guildId = this._rightGuildInfo.id;
		c2s.round = this._data.round;

		GuildWarModule.Ins.dispatchEvent(GuildWarEventType.LookMvpBtn, this.mvp_btn_r.node.convertToWorldSpaceAR(cc.Vec3.ZERO), c2s);
	}

	onDisable() {
		this.detail_lb.node.off(cc.Node.EventType.TOUCH_END, this._onDetailClickHandler, this);
		this.mvp_btn_l.removeListener(BtnEventType.OnTouchEnd, this._onMvpBtnLTouchEndHandler, this);
		this.mvp_btn_r.removeListener(BtnEventType.OnTouchEnd, this._onMvpBtnRTouchEndHandler, this);
	}
}
