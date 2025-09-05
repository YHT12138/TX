import { ConstLO } from "../../config/ConstLO";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EnumUtils } from "../../extension/utils/EnumUtils";
import { GuildWarStatus_Guild_Enum } from "../../proxy/proto/GuildProto";
import { StatusInfo_GuildWar_S2C } from "../../proxy/proto/GuildWarProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBasePanel } from "../guild/GuildBasePanel";
import { GuildWarModule } from "./GuildWarModule";
import { GuildWarEventType } from "./types/GuildWarEventType";

const DateMapStatus = {
	[GuildWarStatus_Guild_Enum.GuildMatch]: 1,
	[GuildWarStatus_Guild_Enum.Adjust]: 2,
	[GuildWarStatus_Guild_Enum.LockTeam]: 3,
	[GuildWarStatus_Guild_Enum.Battle]: 4,
};

@RefClass
export class GuildWarScheduleView extends GuildBasePanel {
	private readonly TipLbNum = 5;

	private date_lb_01: cc.Label;
	private doing_lb_01: cc.Node;
	private date_lb_02: cc.Label;
	private doing_lb_02: cc.Node;
	private date_lb_03: cc.Label;
	private doing_lb_03: cc.Node;
	private date_lb_04: cc.Label;
	private doing_lb_04: cc.Node;
	private date_lb_05: cc.Label;
	private phase_lb_05: cc.Label;
	private doing_lb_05: cc.Node;
	private cur_date_lb: cc.Label;
	private cur_time_lb: cc.Label;
	private back_btn: CommonButtonComponent;

	private _module: GuildWarModule = GuildWarModule.Ins;
	// 倒计时
	private _countdown_timer: number = 0;
	//
	private _date: Date = new Date();

	constructor() {
		super();
		this.skinName = "guild_war/prefabs/view/guild_war_schedule_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		for (let i = 1; i <= this.TipLbNum; i++) {
			this[`date_lb_0${i}`] = this.ResBase.getComponent(`date_lb_0${i}`, cc.Label);
			this[`doing_lb_0${i}`] = this.ResBase.getNode(`doing_lb_0${i}`);
		}
		this.phase_lb_05 = this.ResBase.getComponent("phase_lb_05", cc.Label);
		this.cur_date_lb = this.ResBase.getComponent("cur_date_lb", cc.Label);
		this.cur_time_lb = this.ResBase.getComponent("cur_time_lb", cc.Label);
	}

	public initRunData() {
		super.initRunData();

		for (let i = 1; i <= this.TipLbNum; i++) {
			(<cc.Node>this[`doing_lb_0${i}`]).opacity = 0;
		}

		if (this._module.isGameStart()) {
			let curServerTime = TimerManager.Ins.getServerTime();
			let curPhaseInfo: StatusInfo_GuildWar_S2C = this._module.getCurPhaseInfoByTime(curServerTime);
			if (curPhaseInfo.status - 1 < this.TipLbNum) {
				(<cc.Node>this[`doing_lb_0${curPhaseInfo.status - 1}`]).opacity = 255;
			}
		}

		this._updateInfo();
		this._clearTimer();
		this._countdown_timer = TimeMgr.Ins.callInterval(1, this._updateInfo.bind(this));

		let date = new Date();

		let curRoundPhaseTiemInfo = this._module.curRoundPhaseTiemInfo;
		curRoundPhaseTiemInfo.sInfos.forEach((info: StatusInfo_GuildWar_S2C) => {
			if (DateMapStatus[info.status] > 0) {
				date.setTime(GameMgr.Ins.changeLocalTime(info.startDt) * 1000);
				(<cc.Label>this[`date_lb_0${DateMapStatus[info.status]}`]).string = i18n`${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours() > 9 ? date.getHours() : "0" + date.getHours()}:${date.getMinutes() > 9 ? date.getMinutes() : "0" + date.getMinutes()}`;
			}
		});

		let curStatusLb = DateMapStatus[this._module.getCurPhaseInfo().status];
		if (curStatusLb > 0) {
			(<cc.Node>this[`doing_lb_0${curStatusLb}`]).opacity = 255;
		}

		let GuildWarRoundNum = Number(ConstLO.get("GuildWarRoundNum").constValue);
		if (curRoundPhaseTiemInfo.roundNum == GuildWarRoundNum) {
			this.phase_lb_05.string = i18n("下一联赛周期开启");
		} else {
			this.phase_lb_05.string = i18n("下一轮匹配阶段");
		}
		let lastPhase: StatusInfo_GuildWar_S2C = curRoundPhaseTiemInfo.sInfos.get(curRoundPhaseTiemInfo.sInfos.length - 1);
		date.setTime(GameMgr.Ins.changeLocalTime(lastPhase.startDt) * 1000);
		this.date_lb_05.string = i18n`${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours() > 9 ? date.getHours() : "0" + date.getHours()}:${date.getMinutes() > 9 ? date.getMinutes() : "0" + date.getMinutes()}`;
	}

	private _updateInfo() {
		this._date.setTime(TimerManager.Ins.getServerTime(false) * 1000);
		this.cur_date_lb.string = this._date.toLocaleDateString();
		this.cur_time_lb.string = this._date.toLocaleTimeString();
	}

	protected addEvents() {
		super.addEvents();
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		GuildWarModule.Ins.addListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		GuildWarModule.Ins.removeListener(GuildWarEventType.SelfGuildInfoUpdate, this._onSelfGuildInfoUpdateHandler, this);
	}

	/**点击返回 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	private _onSelfGuildInfoUpdateHandler() {
		this.initRunData();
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
