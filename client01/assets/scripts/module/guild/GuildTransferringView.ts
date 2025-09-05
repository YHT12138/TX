import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GuildOperation_Guild_C2S, GuildMember_Guild_S2C, EGuildOperationType_Guild_Enum } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";

@RefClass
export class GuildTransferringView extends GuildBasePanel {
	private _confirmBtn: CommonButtonComponent;
	private _cancelBtn: CommonButtonComponent;
	private _tipLb: cc.Label;
	private _btn_close: CommonButtonComponent;

	private _module: GuildModule = GuildModule.Ins;
	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildTransferringView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
		this._cancelBtn = this.ResBase.getComponent("cancelBtn", CommonButtonComponent);
		this._tipLb = this.ResBase.getComponent("tipLb", cc.Label);
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this._cancelBtn.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this._cancelBtn.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onConfirmBtnTouchEndHandle() {
		let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
		c2s.operationType = EGuildOperationType_Guild_Enum.Transfer;
		c2s.id = this._data.baseInfo.playerId;
		GuildProxy.Ins.GuildOperationRequest(c2s, [c2s, this._data]);
		this.close();
	}

	private _data: GuildMember_Guild_S2C;
	public updateView(args: GuildMember_Guild_S2C) {
		super.updateView(args);

		this._data = args;
		this._tipLb.string = i18n`确定将蝶屋转让给${this._data.baseInfo.name}吗？`;
	}
}
