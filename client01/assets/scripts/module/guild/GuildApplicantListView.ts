import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { UIUtils } from "../../core/utils/UIUtils";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GuildOperation_Guild_C2S, EGuildOperationType_Guild_Enum, Apply_Guild_S2C } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ApplyItemComp, ApplyItemCompData } from "./component/ApplyItemComp";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";

@RefClass
export class GuildApplicantListView extends GuildBasePanel {
	private _delAllBtn: CommonButtonComponent;
	private _quickPassBtn: CommonButtonComponent;
	private _applyNumLb: cc.Label;
	private _applyListView: ScrollerListComponent<ApplyItemCompData>;
	private _btn_close: CommonButtonComponent;

	private _module: GuildModule = GuildModule.Ins;
	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildApplicantListView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._delAllBtn = this.ResBase.getComponent("delAllBtn", CommonButtonComponent);
		this._quickPassBtn = this.ResBase.getComponent("quickPassBtn", CommonButtonComponent);
		this._applyNumLb = this.ResBase.getComponent("applyNumLb", cc.Label);
		this._applyListView = this.ResBase.getComponent("applyListView", ScrollerListComponent);
		this._applyListView.setItemComponent(ApplyItemComp);
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._delAllBtn.addListener(BtnEventType.OnTouchEnd, this._onDelAllBtnTouchEndHandle, this);
		this._quickPassBtn.addListener(BtnEventType.OnTouchEnd, this._onQuickPassBtnTouchEndHandle, this);

		this._module.addListener(GuildModuleEventType.GetApplyListRResponse, this._onGetApplyListRResponseHandle, this);
		this._module.addListener(GuildModuleEventType.GuildOperationAgreeJoin, this.updateView, this);
		this._module.addListener(GuildModuleEventType.GuildOperationRejectJoin, this.updateView, this);
		this._module.addListener(GuildModuleEventType.GuildOperationRejectAll, this.updateView, this);
		this._module.addListener(GuildModuleEventType.GuildOperationAgreeAll, this.updateView, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._delAllBtn.removeListener(BtnEventType.OnTouchEnd, this._onDelAllBtnTouchEndHandle, this);
		this._quickPassBtn.removeListener(BtnEventType.OnTouchEnd, this._onQuickPassBtnTouchEndHandle, this);

		this._module.removeListener(GuildModuleEventType.GetApplyListRResponse, this._onGetApplyListRResponseHandle, this);
		this._module.removeListener(GuildModuleEventType.GuildOperationAgreeJoin, this.updateView, this);
		this._module.removeListener(GuildModuleEventType.GuildOperationRejectJoin, this.updateView, this);
		this._module.removeListener(GuildModuleEventType.GuildOperationRejectAll, this.updateView, this);
		this._module.removeListener(GuildModuleEventType.GuildOperationAgreeAll, this.updateView, this);
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onGetApplyListRResponseHandle() {
		this.updateView();
	}

	/**
	 * 全部拒绝
	 */
	private _onDelAllBtnTouchEndHandle() {
		if (this._applyListView.dataProvider.length <= 0) {
			return;
		}
		let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
		c2s.operationType = EGuildOperationType_Guild_Enum.RejectAll;
		GuildProxy.Ins.GuildOperationRequest(c2s, [c2s]);
	}

	/**
	 * 全部接受
	 */
	private _onQuickPassBtnTouchEndHandle() {
		if (this._applyListView.dataProvider.length <= 0) {
			return;
		}
		let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
		c2s.operationType = EGuildOperationType_Guild_Enum.AgreeAll;
		GuildProxy.Ins.GuildOperationRequest(c2s, [c2s]);
	}

	public updateView(args?: any) {
		super.updateView(args);
		this._applyNumLb.string = this._module.applyList.length + "";

		this._applyListView.dataProvider = this._module.applyList
			.sort((applyGuild01: Apply_Guild_S2C, applyGuild02: Apply_Guild_S2C) => {
				return applyGuild01.applyDt - applyGuild02.applyDt;
			})
			.getArray();

		UIUtils.setGrey(this._delAllBtn.node, false);
		UIUtils.setGrey(this._quickPassBtn.node, false);
		if (this._applyListView.dataProvider.length <= 0) {
			UIUtils.setGrey(this._delAllBtn.node, true);
			UIUtils.setGrey(this._quickPassBtn.node, true);
		}
	}
}
