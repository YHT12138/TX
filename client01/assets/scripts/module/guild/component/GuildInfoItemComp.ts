import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GuildLevelUpgradeLO } from "../../../config/GuildLevelUpgradeLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildModule } from "../GuildModule";
import { PlayerModule } from "../../player/PlayerModule";
import { GuildModuleEventType } from "../types/GuildModuleEventType";
import { GuildProxy } from "../../../proxy/proxy/GuildProxy";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { GuildBaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GuildOperation_Guild_C2S, EGuildOperationType_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { ConstLO } from "../../../config/ConstLO";
import { TimerManager } from "../../../core/manager/TimerManager";

export interface GuildInfoItemCompData {
	// 蝶屋 PB
	guildInfo: GuildBaseInfo_GameDef_S2C;
	// 是否已经申请
	applied: boolean;
	// 选中状态
	selectStatus: boolean;
	//
	index: number;
}

enum ApplyBtnStatus {
	CANCLE = "取消",
	JOIN = "加入",
	APPLY = "申请",
	FULL = "人数已满",
}

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildInfoItemComp extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(GameSprite)
	bgImg: GameSprite = undefined;

	@property(GameSprite)
	avatarImg: GameSprite = undefined;

	@property(cc.Label)
	nameLb: cc.Label = undefined;

	@property(cc.Label)
	playerCountLb: cc.Label = undefined;

	@property(cc.Label)
	fightCapLb: cc.Label = undefined;

	@property(CommonButtonComponent)
	applyBtn: CommonButtonComponent = undefined;

	@property(ColorCostBtnComponent)
	requireBtn: ColorCostBtnComponent = undefined;

	@property(cc.Node)
	selectImg: cc.Node = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildInfoItemCompData;
	public get data(): GuildInfoItemCompData {
		return this._data;
	}
	public set data(data: GuildInfoItemCompData) {
		this._data = data;
		this.select = this._data.selectStatus;
		this._dirty = true;
	}

	private _selectDirty: boolean;
	public set select(select: boolean) {
		this._data.selectStatus = select;
		this._selectDirty = true;
	}
	public get select() {
		return this._data.selectStatus;
	}

	onLoad() {}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this._onTouchEndHandle, this);
		this.applyBtn.addListener(BtnEventType.OnTouchEnd, this._onApplyBtnTouchEndHandle, this);
		this.requireBtn.addListener(BtnEventType.OnTouchEnd, this._onApplyBtnTouchEndHandle, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this._dataChange();
		}
		if (this._selectDirty) {
			this._selectDirty = false;
			this.selectImg.active = this._data.selectStatus;
		}
	}

	private _dataChange() {
		this.selectImg.active = this._data.selectStatus;
		let guildUpgradeConf: GuildLevelUpgradeLO = GuildLevelUpgradeLO.get(this._data.guildInfo.level);
		this.bgImg.source = this._data.guildInfo.icon ? `guild/ui/guild/${this._data.guildInfo.icon}` : "guild/ui/guild/gonghui_img_qizi1";
		this.avatarImg.source = this._data.guildInfo.avatar ? `guild/ui/guild/${this._data.guildInfo.avatar}` : "guild/ui/guild/gonghui_img_tuan1";
		this.nameLb.string = this._data.guildInfo.name;
		this.playerCountLb.string = `${this._data.guildInfo.num}/${guildUpgradeConf.mLimit}`;
		this.fightCapLb.string = NumberFormatUtils.formatNumStyle1(this._data.guildInfo.fightCap);

		// if (this._data.index % 2 == 0) {
		// 	this.node.getComponent(GameSprite).enabled = true;
		// } else {
		// 	this.node.getComponent(GameSprite).enabled = false;
		// }

		this.applyBtn.node.active = false;
		this.requireBtn.node.active = false;
		UIUtils.setGrey(this.applyBtn.node, false);
		if (this._data.applied) {
			this.applyBtn.node.active = true;
			this.applyBtn.color = BTN_COLOR.GRAY;
			this.applyBtn.label.string = i18n(ApplyBtnStatus.CANCLE);
		} else if (this._data.guildInfo.num >= guildUpgradeConf.mLimit) {
			this.applyBtn.node.active = true;
			this.applyBtn.color = BTN_COLOR.YELLOW;
			this.applyBtn.label.string = i18n(ApplyBtnStatus.FULL);
			UIUtils.setGrey(this.applyBtn.node, true);
		} else if (this._data.guildInfo.requireInfo.requireFightCap > 0) {
			this.requireBtn.node.active = true;
			this.requireBtn.color = BTN_COLOR.PURPLE;
			this.requireBtn.costNum.string = i18n`要求战力${NumberFormatUtils.formatNumStyle1(this._data.guildInfo.requireInfo.requireFightCap)}`;
			this.requireBtn.label.string = i18n(ApplyBtnStatus.JOIN);
			if (this._data.guildInfo.requireInfo.requireFightCap > PlayerModule.Ins.playerInfo.fightCap) {
				UIUtils.setGrey(this.applyBtn.node, true);
			}
		} else {
			this.applyBtn.node.active = true;
			this.applyBtn.color = BTN_COLOR.YELLOW;
			this.applyBtn.label.string = i18n(ApplyBtnStatus.JOIN);
		}
	}

	private _onTouchEndHandle() {
		GuildModule.Ins.dispatchEvent(GuildModuleEventType.SelectGuildInfoItem, this);
	}

	private _onApplyBtnTouchEndHandle() {
		if (this._data.applied) {
			let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
			c2s.id = this._data.guildInfo.id;
			c2s.operationType = EGuildOperationType_Guild_Enum.CancelJoin;
			GuildProxy.Ins.GuildOperationRequest(c2s, [c2s, this._data.guildInfo]);
			return;
		}

		let QuitGuildTimeLimit = Number(ConstLO.get("QuitGuildTimeLimit").constValue);
		if (TimerManager.Ins.getServerTime() <= GuildModule.Ins.playerGuild.lastQuitGuildDt + QuitGuildTimeLimit) {
			PopMgr.Ins.show(i18n`退出蝶屋后${TimerManager.Ins.getFormatBySecond2(QuitGuildTimeLimit)}内无法加入其他蝶屋`);
			return;
		}

		let guildUpgradeConf: GuildLevelUpgradeLO = GuildLevelUpgradeLO.get(this._data.guildInfo.level);
		if (this._data.guildInfo.num >= guildUpgradeConf.mLimit) {
			PopMgr.Ins.show(i18n("人数已满"));
			return;
		}

		if (this._data.guildInfo.requireInfo.requireFightCap > PlayerModule.Ins.playerInfo.fightCap) {
			PopMgr.Ins.show(i18n("您的战力不符合需求"));
			return;
		}

		let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
		c2s.id = this._data.guildInfo.id;
		c2s.operationType = EGuildOperationType_Guild_Enum.Join;
		GuildProxy.Ins.GuildOperationRequest(c2s, [c2s, this._data.guildInfo]);
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onTouchEndHandle, this);
		this.applyBtn.removeListener(BtnEventType.OnTouchEnd, this._onApplyBtnTouchEndHandle, this);
		this.requireBtn.removeListener(BtnEventType.OnTouchEnd, this._onApplyBtnTouchEndHandle, this);
	}

	onDestroy() {}
}
