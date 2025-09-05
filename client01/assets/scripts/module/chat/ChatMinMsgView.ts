import { RefClass } from "../../extension/basecore/RefDecorator";
import { SubView } from "../../core/view/compoment/SubView";
import { ChatModule } from "./ChatModule";
import { ChatModuleEventType } from "./types/ChatModuleEventType";
import { HangUpModule } from "../hangup/HangUpModule";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { EChatChannelType_Chat_Enum } from "../../proxy/proto/ChatProto";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { GameButton } from "../../extension/game/GameButton";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ChatView } from "./ChatView";

@RefClass
export class ChatMinMsgView extends SubView {
	private static readonly ScaleTime: number = 0.3;

	private richText?: cc.RichText;
	private bg: cc.Node;
	private broadcast_msg: GameButton;
	private _scaleTween: cc.Tween<cc.Node>;

	private allow : boolean = true;

	public constructor() {
		super();
	}

	public init(root: cc.Node) {
		super.init(root);
		this.bg = this.ResBase.getNode("bg");
		this.richText = this.ResBase.getComponent("rich_txt", cc.RichText);
		this.broadcast_msg = this.ResBase.getComponent("broadcast_msg", GameButton);

		this.allow = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ChatWorld, false).allow;
		this._root.active = this.allow;
	}

	public addEvents() {

		if(!this.allow){
			HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.updateView, this);
		}
		ChatModule.Ins.addListener(ChatModuleEventType.UpdateMessageList, this.receiveMsg, this)
		ChatModule.Ins.addListener(ChatModuleEventType.NewMsg, this.receiveMsg, this)

		this.broadcast_msg.addListener(BtnEventType.OnTouchTap, this.onClick, this);
		
		this.receiveMsg();
	}

	public removeEvents() {
		
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.updateView, this);
		ChatModule.Ins.removeListener(ChatModuleEventType.NewMsg, this.receiveMsg, this)
		ChatModule.Ins.removeListener(ChatModuleEventType.UpdateMessageList, this.receiveMsg, this)

		this.broadcast_msg.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
	}

	public updateView() {
		let t = true;//UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ChatWorld, false).allow;

		if(this.allow != t){
			this.allow = t;
			this._root.active = t;
			this.receiveMsg();
		}
	}

	private onClick(){
		UIMgr.Ins.open(ChatView, UILayerType.View);

	}

	private receiveMsg(){
		let newMsg = ChatModule.Ins.GetMessageList(EChatChannelType_Chat_Enum.EChatChannelTypeWorld);
		console.log("聊天消息", newMsg);
		if(newMsg.length > 0){
			let lastMsg = newMsg[newMsg.length - 1];

			let str = ""
			if(lastMsg.info && lastMsg.info.fromPlayer){
				str = `<color=#e76721>${lastMsg.info.fromPlayer.name}：</color>`
			}

			this.richText.string = str + lastMsg.textFlow;
		}else{
			this.richText.string = i18n("<color=#e0bc66>倡导绿色正能量聊天，严禁发送任何违规行为~~</color>")
		}
	}



	public clearAll() {}


	public hide() {
		super.hide();
	}

	// onClose() {
	// 	super.onClose();
	// 	this._clearTw();
	// 	this.bg.scaleX = 0;
	// }
}
