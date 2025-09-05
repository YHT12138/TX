import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GuildProxy } from "../../../proxy/proxy/GuildProxy";
import { TimerManager } from "../../../core/manager/TimerManager";
import { Apply_Guild_S2C, GuildOperation_Guild_C2S, EGuildOperationType_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";

export type ApplyItemCompData = Apply_Guild_S2C;

const { ccclass, property } = cc._decorator;
@ccclass
export class ApplyItemComp extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(cc.Node)
	playerHeadNode: cc.Node = undefined;

	@property(cc.Label)
	nameLb: cc.Label = undefined;

	@property(cc.Label)
	fightCapLb: cc.Label = undefined;

	@property(cc.Label)
	playerStateLb: cc.Label = undefined;

	@property(CommonButtonComponent)
	rejectBtn: CommonButtonComponent = undefined;

	@property(CommonButtonComponent)
	acceptBtn: CommonButtonComponent = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: ApplyItemCompData;
	public get data(): ApplyItemCompData {
		return this._data;
	}
	public set data(data: ApplyItemCompData) {
		this._data = data;
		this._dirty = true;
	}

	private playerHead: PlayerHeadDataComponent = undefined;

	onLoad() {
		this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this._dataChange();
		}
	}

	private _dataChange() {
		let data = new PublicPlayerInfo_PlayerInfo_S2C();
		data.baseInfo = this.data.baseInfo;
		this.playerHead.data = data;

		this.nameLb.string = this.data.baseInfo.name;
		this.fightCapLb.string = NumberFormatUtils.formatNumStyle1(this.data.baseInfo.fightCap);
		let offLineStr = TimerManager.Ins.getTimeLeftDescBySecond(this.data.baseInfo.offlineTime > 0 ? TimerManager.Ins.getServerTime() - this.data.baseInfo.offlineTime : 0);
		offLineStr = offLineStr.indexOf(i18n("月")) != -1 ? i18n("1个月前") : offLineStr;
		this.playerStateLb.string = offLineStr;
		if (offLineStr.indexOf(i18n("在线")) != -1) {
			this.playerStateLb.node.color = ColorUtils.hexToCCColor(0x414e1b);
		} else {
			this.playerStateLb.node.color = ColorUtils.hexToCCColor(0x74736a);
		}
	}

	/**
	 * 拒绝申请
	 */
	private _onRejectBtnTouchEndHandle() {
		let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
		c2s.operationType = EGuildOperationType_Guild_Enum.RejectJoin;
		c2s.id = this._data.baseInfo.playerId;
		GuildProxy.Ins.GuildOperationRequest(c2s, [c2s, this.data]);
	}

	private _onAcceptBtnTouchEndHandle() {
		let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
		c2s.operationType = EGuildOperationType_Guild_Enum.AgreeJoin;
		c2s.id = this._data.baseInfo.playerId;
		GuildProxy.Ins.GuildOperationRequest(c2s, [c2s, this.data]);
	}

	onEnable() {
		this.rejectBtn.addListener(BtnEventType.OnTouchEnd, this._onRejectBtnTouchEndHandle, this);
		this.acceptBtn.addListener(BtnEventType.OnTouchEnd, this._onAcceptBtnTouchEndHandle, this);
	}

	onDisable() {
		this.rejectBtn.removeListener(BtnEventType.OnTouchEnd, this._onRejectBtnTouchEndHandle, this);
		this.acceptBtn.removeListener(BtnEventType.OnTouchEnd, this._onAcceptBtnTouchEndHandle, this);
	}

	onDestroy() {}
}
