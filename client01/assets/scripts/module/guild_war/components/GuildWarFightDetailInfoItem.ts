import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { List } from "../../../extension/basecore/List";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BattlePlayBack_Battle_C2S, EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleProxy } from "../../../proxy/proxy/BattleProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildModule } from "../../guild/GuildModule";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { GuildWarFightDetailInfoItemVo } from "../vos/GuildWarFightDetailInfoItemVo";
import { TimerManager } from "../../../core/manager/TimerManager";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildWarFightDetailInfoItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(cc.Label)
	date_lb: cc.Label = undefined;

	@property(CommonButtonComponent)
	detail_Btn: CommonButtonComponent = undefined;

	@property(cc.Node)
	playerHead_l_node: cc.Node = undefined;

	@property(GameSprite)
	res_icon_l: GameSprite = undefined;

	@property(cc.Label)
	name_lb_l: cc.Label = undefined;

	@property(cc.Label)
	server_lb_l: cc.Label = undefined;

	@property(cc.Label)
	fightcap_lb_l: cc.Label = undefined;

	@property(cc.ProgressBar)
	progressBar_l: cc.ProgressBar = undefined;

	@property(cc.Node)
	playerHead_r_node: cc.Node = undefined;

	@property(GameSprite)
	res_icon_r: GameSprite = undefined;

	@property(cc.Label)
	name_lb_r: cc.Label = undefined;

	@property(cc.Label)
	server_lb_r: cc.Label = undefined;

	@property(cc.Label)
	fightcap_lb_r: cc.Label = undefined;

	@property(cc.ProgressBar)
	progressBar_r: cc.ProgressBar = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildWarFightDetailInfoItemVo;
	public get data(): GuildWarFightDetailInfoItemVo {
		return this._data;
	}
	public set data(data: GuildWarFightDetailInfoItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private playerHeadL: PlayerHeadDataComponent;
	private playerHeadR: PlayerHeadDataComponent;

	onLoad() {
		this.playerHeadL = this.playerHead_l_node.getComponent(PlayerHeadDataComponent);
		this.playerHeadR = this.playerHead_r_node.getComponent(PlayerHeadDataComponent);
	}

	onEnable() {
		this.detail_Btn.addListener(BtnEventType.OnTouchEnd, this._onDetailBtnTouchEndHandler, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			const maxPower = 100;

			let isChallengerAreMy = false;
			let isBeChallengerAreMy = false;

			if (GuildModule.Ins.getMemberByPlayerId(this.data.info.challenger)) {
				isChallengerAreMy = true;
			} else if (GuildModule.Ins.getMemberByPlayerId(this.data.info.beChallenger)) {
				isBeChallengerAreMy = true;
			}

			let challengerBaseInfo = this.data.challengerBaseInfo;
			let beChallengerBaseInfo = this.data.beChallengerBaseInfo;
			if (isChallengerAreMy) {
				this.playerHeadL.data = { baseInfo: challengerBaseInfo };
				this.playerHeadR.data = { baseInfo: beChallengerBaseInfo };
				this.name_lb_l.string = challengerBaseInfo.name;
				this.name_lb_r.string = beChallengerBaseInfo.name;
				this.server_lb_l.string = `【${challengerBaseInfo.serverName}】`;
				this.server_lb_r.string = `【${beChallengerBaseInfo.serverName}】`;
				this.fightcap_lb_l.string = i18n`战力值：${NumberFormatUtils.formatNumStyle1(challengerBaseInfo.fightCap)}`;
				this.fightcap_lb_r.string = i18n`战力值：${NumberFormatUtils.formatNumStyle1(beChallengerBaseInfo.fightCap)}`;
				if (EBattleResult_Battle_Enum.EBattleResultWin == this._data.info.result) {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_shengli";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_shibai";
				} else if (EBattleResult_Battle_Enum.EBattleResultLose == this._data.info.result) {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_shibai";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_shengli";
				} else {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_ping";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_ping";
				}
				if (this.data.info.challengerCostPower) {
					this.progressBar_l.node.parent.active = true;
					this.progressBar_r.node.parent.active = true;
					this.progressBar_l.progress = (this.data.info.challengerPower ?? 0) / maxPower;
					this.progressBar_r.progress = (this.data.info.beChallengerPower ?? 0) / maxPower;
				} else {
					this.progressBar_l.node.parent.active = false;
					this.progressBar_r.node.parent.active = false;
				}
			} else if (isBeChallengerAreMy) {
				this.playerHeadL.data = { baseInfo: beChallengerBaseInfo };
				this.playerHeadR.data = { baseInfo: challengerBaseInfo };
				this.name_lb_l.string = beChallengerBaseInfo.name;
				this.name_lb_r.string = challengerBaseInfo.name;
				this.server_lb_l.string = `【${beChallengerBaseInfo.serverName}】`;
				this.server_lb_r.string = `【${challengerBaseInfo.serverName}】`;
				this.fightcap_lb_l.string = i18n`战力值：${NumberFormatUtils.formatNumStyle1(beChallengerBaseInfo.fightCap)}`;
				this.fightcap_lb_r.string = i18n`战力值：${NumberFormatUtils.formatNumStyle1(challengerBaseInfo.fightCap)}`;
				if (EBattleResult_Battle_Enum.EBattleResultWin == this._data.info.result) {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_shibai";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_shengli";
				} else if (EBattleResult_Battle_Enum.EBattleResultLose == this._data.info.result) {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_shengli";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_shibai";
				} else {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_ping";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_ping";
				}
				if (this.data.info.challengerCostPower) {
					this.progressBar_l.node.parent.active = true;
					this.progressBar_r.node.parent.active = true;
					this.progressBar_l.progress = (this.data.info.beChallengerPower ?? 0) / maxPower;
					this.progressBar_r.progress = (this.data.info.challengerPower ?? 0) / maxPower;
				} else {
					this.progressBar_l.node.parent.active = false;
					this.progressBar_r.node.parent.active = false;
				}
			} else {
				this.playerHeadL.data = { baseInfo: challengerBaseInfo };
				this.playerHeadR.data = { baseInfo: beChallengerBaseInfo };
				this.name_lb_l.string = challengerBaseInfo.name;
				this.name_lb_r.string = beChallengerBaseInfo.name;
				this.server_lb_l.string = `【${challengerBaseInfo.serverName}】`;
				this.server_lb_r.string = `【${beChallengerBaseInfo.serverName}】`;
				this.fightcap_lb_l.string = i18n`战力值：${NumberFormatUtils.formatNumStyle1(challengerBaseInfo.fightCap)}`;
				this.fightcap_lb_r.string = i18n`战力值：${NumberFormatUtils.formatNumStyle1(beChallengerBaseInfo.fightCap)}`;
				if (EBattleResult_Battle_Enum.EBattleResultWin == this._data.info.result) {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_shengli";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_shibai";
				} else if (EBattleResult_Battle_Enum.EBattleResultLose == this._data.info.result) {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_shibai";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_shengli";
				} else {
					this.res_icon_l.source = "guild_war/ui/ui_atlas/gj_img_ping";
					this.res_icon_r.source = "guild_war/ui/ui_atlas/gj_img_ping";
				}
				if (this.data.info.challengerCostPower) {
					this.progressBar_l.node.parent.active = true;
					this.progressBar_r.node.parent.active = true;
					this.progressBar_l.progress = (this.data.info.challengerPower ?? 0) / maxPower;
					this.progressBar_r.progress = (this.data.info.beChallengerPower ?? 0) / maxPower;
				} else {
					this.progressBar_l.node.parent.active = false;
					this.progressBar_r.node.parent.active = false;
				}
			}

			this.date_lb.string = TimerManager.Ins.getFormatBySecond5(this._data.info.battleDt);
		}
	}

	private _onDetailBtnTouchEndHandler() {
		let c2s: BattlePlayBack_Battle_C2S = new BattlePlayBack_Battle_C2S();
		c2s.uuids = new List<string>().add(this._data.info.battleUuid);
		BattleProxy.Ins.BattlePlayBackRequest(c2s, []);
	}

	onDisable() {
		this.detail_Btn.removeListener(BtnEventType.OnTouchEnd, this._onDetailBtnTouchEndHandler, this);
	}
}
