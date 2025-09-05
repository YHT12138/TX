import { ConstLO } from "../../config/ConstLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EGuildOperationType_Guild_Enum, GuildOperation_Guild_C2S } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { MainView } from "../main/MainView";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";

@RefClass
export class GuildLeaveView extends GuildBasePanel {
	private _confirmBtn: CommonButtonComponent;
	private _cancelBtn: CommonButtonComponent;
	private _btn_close: CommonButtonComponent;
	private leave_tip_2: cc.Label;

	private _module: GuildModule = GuildModule.Ins;
	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildLeaveView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
		this._cancelBtn = this.ResBase.getComponent("cancelBtn", CommonButtonComponent);
		this.leave_tip_2 = this.ResBase.getComponent("leave_tip_2", cc.Label);
	}

	public initRunData(args?: any) {
		super.initRunData(args);
		let QuitGuildTimeLimit = Number(ConstLO.get("QuitGuildTimeLimit").constValue);
		this.leave_tip_2.string = i18n`2.退出蝶屋后${TimerManager.Ins.getFormatBySecond2(QuitGuildTimeLimit)}内无法加入其他蝶屋，新创建蝶屋不受影响`;
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this._cancelBtn.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);

		this._module.addListener(GuildModuleEventType.GuildOperationQuit, this._onGuildOperationQuitHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this._cancelBtn.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);

		this._module.removeListener(GuildModuleEventType.GuildOperationQuit, this._onGuildOperationQuitHandler, this);
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onConfirmBtnTouchEndHandle() {
		let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
		c2s.operationType = EGuildOperationType_Guild_Enum.Quit;
		c2s.id = this._module.playerGuildDetail.guild.id;
		GuildProxy.Ins.GuildOperationRequest(c2s, [c2s]);
	}

	/**
	 * 退出蝶屋
	 */
	private _onGuildOperationQuitHandler() {
		this.closeAllView();

		this._module.clearGuildCache();
		this._module.getGuildBaseInfo();
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
		UIMgr.Ins.open(MainView, UILayerType.Menu);
	}
}
