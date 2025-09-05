import { PerformType } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { MailProxy } from "../../../proxy/proxy/MailProxy";
import { ChatModule } from "../../chat/ChatModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { FriendModule } from "../../friend/FriendModule";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";

@RefClass
export class MailPrivateSendPanel extends BasePanel {
	private _playerHead: PlayerHeadDataComponent;
	private _lb_name: cc.Label;
	private _btn_send: CommonButtonComponent;
	private _et_input: cc.EditBox;
	private back_btn: CommonButtonComponent;

	private _playerInfo: BaseInfo_GameDef_S2C;
	private _playerId = 0
	public constructor() {
		super();
		this.skinName = `mail/prefabs/mailPrivateSendPanel`;
	}

	public init(root: cc.Node) {
		super.init(root);

		this._playerHead = this.ResBase.getComponent("playerHead", PlayerHeadDataComponent);
		this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
		this._btn_send = this.ResBase.getComponent("btn_send", CommonButtonComponent);
		this._et_input = this.ResBase.getComponent("et_input", cc.EditBox);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
	}

	public initRunData(params: any) {
		if (params) {
			this._playerInfo = params.info;
			this._playerId = params.playerId;
		}
		if (this._playerInfo) {
			this._updateInfo()
		}
		this._et_input.string = ``;
	}


	private _updateInfo() {
		this._playerHead.data = {
			baseInfo: this._playerInfo,
		};
		this._lb_name.string = this._playerInfo.name;
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	public updateView(params?: any) { }

	onBtnSendTap() {
		let find = false
		let list = FriendModule.Ins.friendList
		let id = this._playerId ?? this._playerInfo.playerId
		if (list && list.length > 0) {
			for (let i = 0; i < list.length; i++) {
				let one = list.get(i)
				if (one.baseInfo.playerId == id) {
					find = true
					break
				}
			}
		}

		if (!find) {
			PopMgr.Ins.show(i18n("您不是对方好友"))
			return
		}


		if (this._et_input.string.length > 0) {
			PlayerModule.Ins.checkTextVaild(this._et_input.string, () => {

				let c2s = {
					playerId: this._playerInfo.playerId,
					content: JSON.stringify([this._et_input.string]),
				}
				if (SDKMgr.Ins.getPerformConfig(PerformType.ChatDetect, false)) {
					ChatModule.Ins.sensitiveCheck(c2s.content, () => {
						MailProxy.Ins.AddPersonalMailRequest(c2s, []);
					});
				} else {
					MailProxy.Ins.AddPersonalMailRequest(c2s, []);
				}

				this._et_input.string = "";
				this.close();
			}, PerformType.CheckTextValid)
		} else {
			PopMgr.Ins.show(i18n`请输入内容`);
		}
	}

	addEvents() {
		this._btn_send.addListener(BtnEventType.OnTouchTap, this.onBtnSendTap, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);

		PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerInfoR, this)
		//先加监听再拉数据
		if (this._playerId) {
			PlayerModule.Ins.getPublicPlayerData(this._playerId, 0, 60, { playerId: this._playerId })
		}
	}
	removeEvents() {
		this._btn_send.removeListener(BtnEventType.OnTouchTap, this.onBtnSendTap, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerInfoR, this)
	}


	onPublicPlayerInfoR(source: PlayerModule, args: any[]) {
		let c2s = args[1]
		if (c2s.playerId == this._playerId) {
			let info = args[0] as PublicPlayerInfo_PlayerInfo_S2C
			this._playerInfo = info.baseInfo

			this._updateInfo()
		}
	}
}
