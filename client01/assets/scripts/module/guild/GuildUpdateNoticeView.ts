import { ConstLO } from "../../config/ConstLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { SetNotice_Guild_C2S } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { ChatModule } from "../chat/ChatModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { PlayerModule } from "../player/PlayerModule";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";

@RefClass
export class GuildUpdateNoticeView extends GuildBasePanel {
	private _noticeEdt: cc.EditBox;
	private _confirmBtn: CommonButtonComponent;
	private _btn_close: CommonButtonComponent;

	private _module: GuildModule = GuildModule.Ins;
	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildUpdateNoticeView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._noticeEdt = this.ResBase.getComponent("noticeEdt", cc.EditBox);
		this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);

		this._module.addListener(GuildModuleEventType.SetNoticeRResponse, this._onSetNoticeRResponseHandle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);

		this._module.removeListener(GuildModuleEventType.SetNoticeRResponse, this._onSetNoticeRResponseHandle, this);
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onConfirmBtnTouchEndHandle() {
		let wordCoutLimit = JSON.parse(ConstLO.get("GuildNoticeWordCoutLimit").constValue);
		if (this._noticeEdt.string.length > wordCoutLimit) {
			PopMgr.Ins.show(i18n`字数不得超过${wordCoutLimit}个`);
			return;
		}

		if ("" == this._noticeEdt.string) {
			PopMgr.Ins.show(i18n("请输入蝶屋公告"));
			return;
		}

		// 设置公告
		let c2s: SetNotice_Guild_C2S = new SetNotice_Guild_C2S();
		c2s.notice = this._noticeEdt.string;

		PlayerModule.Ins.checkTextVaild(c2s.notice, () => {
			if (SDKMgr.Ins.getPerformConfig(PerformType.ChatDetect, false)) {
				ChatModule.Ins.sensitiveCheck(c2s.notice, this._checkComplete.bind(this), [c2s]);
			} else {
				GuildProxy.Ins.SetNoticeRequest(c2s, []);
			}
		}, PerformType.CheckTextValid)


	}

	/**
	 * 敏感词检测回调
	 * @param err
	 * @param context
	 * @param args
	 * @returns
	 */
	private _checkComplete(err: Error, context: string, args?: [SetNotice_Guild_C2S]) {
		if (err) {
			PopMgr.Ins.show(i18n("请求失败，请重试"));
			return;
		}

		let info: { code: number; msg: string; data: { content: string; evil_type: number; app_ext: string } } = JSON.parse(context);
		if (info?.code == 200 && info?.data?.evil_type == 100) {
			let c2s: SetNotice_Guild_C2S = args[0];
			GuildProxy.Ins.SetNoticeRequest(c2s, []);
		} else {
			PopMgr.Ins.show(i18n("存在敏感词汇，修改失败"));
		}
	}

	/**
	 * 设置公告回调
	 */
	private _onSetNoticeRResponseHandle() {
		PopMgr.Ins.show(i18n`修改成功`);
		this.close();
	}

	public updateView(args?: any) {
		super.updateView(args);
		if(this._module.playerGuildDetail?.guild?.notice){
			this._noticeEdt.string = this._module.playerGuildDetail?.guild?.notice;
		}
		
		let wordCoutLimit = JSON.parse(ConstLO.get("GuildNoticeWordCoutLimit").constValue);
		this._noticeEdt.maxLength = wordCoutLimit;
	}
}
