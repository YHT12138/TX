import { UIMgr } from "../../core/manager/UIMgr";
import { SubView } from "../../core/view/compoment/SubView";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EChatChannelType_Chat_Enum, EChatSendCheckType_Chat_Enum, GetChatList_Chat_C2S, SendMessage_Chat_C2S } from "../../proxy/proto/ChatProto";
import { ChatDataInfo, ChatModule } from "../chat/ChatModule";
import { ChatView } from "../chat/ChatView";
import { ChatModuleEventType } from "../chat/types/ChatModuleEventType";
import { ChatViewVo } from "../chat/vos/ChatViewVo";
import { NoticeMgr, NoticeParams } from "../notice/NoticeMgr";
import { GuildMiniChatItemComp } from "./component/GuildMiniChatItemComp";
import { GuildChatViewVo } from "./vos/GuildChatViewVo";
import { GuildMiniChatItemCompVo } from "./vos/GuildMiniChatItemCompVo";

@RefClass
export class GuildChatView extends SubView {
	private readonly ChatMoveTime: number = 0.2;
	private readonly SendCDTime: number = 5;
	private readonly maxMsgShow: number = 10;

	private chat_mini_scr: cc.ScrollView;
	private chat_mini_list: cc.Node;
	private chat_mini_info_item: cc.Node;
	private rpParent: cc.Node;

	private _newMsgTiemr: number = 0;
	private _scrollTimer: number = 0;
	private _sendCDTimer: number = 0;
	private _maxChatItemLoadTimer: List<number> = new List<number>();
	private _minChatItemLoadTimer: List<number> = new List<number>();


	private _channel: EChatChannelType_Chat_Enum = EChatChannelType_Chat_Enum.EChatChannelTypeGuild
	private params: GuildChatViewVo = null;

	public setChannel(channel: EChatChannelType_Chat_Enum) {
		this._channel = channel

		if (!this.isInit) {
			return;
		}

		this.updateContent();
	}

	public init(root: cc.Node) {
		super.init(root);

		this.chat_mini_scr = this.ResBase.getComponent("chat_mini_scr", cc.ScrollView);
		this.chat_mini_list = this.ResBase.getNode("chat_mini_list");
		this.chat_mini_info_item = this.ResBase.getNode("chat_mini_info_item");


		this.rpParent = this.ResBase.getNode("rpParent");

	}

	protected addEvents() {
		super.addEvents();
		this.chat_mini_scr.node.on(cc.Node.EventType.TOUCH_END, this._onMiniChatTouchEndHandler, this);
		ChatModule.Ins.addListener(ChatModuleEventType.NewMsg, this._onNewMsgHandler, this);
		ChatModule.Ins.addListener(ChatModuleEventType.UpdateMessageList, this._onUpdateMessageListHandler, this);
		ChatModule.Ins.addListener(ChatModuleEventType.SelectEmoji, this._onSelectEmojiHandler, this);


		ChatModule.Ins.addListener(ChatModuleEventType.CurChatTypeChanged, this._onCurChatTypeChangedHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.chat_mini_scr.node.off(cc.Node.EventType.TOUCH_END, this._onMiniChatTouchEndHandler, this);
		ChatModule.Ins.removeListener(ChatModuleEventType.NewMsg, this._onNewMsgHandler, this);
		ChatModule.Ins.removeListener(ChatModuleEventType.UpdateMessageList, this._onUpdateMessageListHandler, this);
		ChatModule.Ins.removeListener(ChatModuleEventType.SelectEmoji, this._onSelectEmojiHandler, this);

		ChatModule.Ins.removeListener(ChatModuleEventType.CurChatTypeChanged, this._onCurChatTypeChangedHandler, this);
	}

	/**
	 * 收起聊天
	 */
	private closeChatBtnTouchEndHandler() {

	}

	private _isFetch: boolean = false;
	private lastFetchId = 0;

	private _onMiniChatTouchEndHandler() {

		let vo: ChatViewVo = {
			channelType: this._channel,
			isCacheCurChannelType: this.params.isCacheCurChannelType,
		}
		UIMgr.Ins.open(ChatView, UILayerType.View, vo);

	}

	/**
	 * 接收到新消息
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onNewMsgHandler(target: ChatModule, args: [ChatDataInfo]) {
		let chatDataInfo: ChatDataInfo = args[0];

		if (chatDataInfo.info.channelType != this._channel) {
			return;
		}

		// 迷你聊天框
		let chatInfo: List<ChatDataInfo> = ChatModule.Ins.GetMessageList(this._channel);
		if (chatInfo.length > 10) {
			let oldNode = this.chat_mini_list.children[0];
			if (oldNode) {
				this._miniItemPool.add(oldNode);
				oldNode.removeFromParent();
			}
		}

		this._addNewMiniChatItem(chatDataInfo, this.chat_mini_list.children.length);

		// this._scrollTimer = TimeMgr.Ins.callFew(() => {
		// 	if (this.chat_mini_list.height > this.chat_mini_scr.node.height) {
		// 		this.chat_mini_scr.scrollToBottom(0.2);
		// 	}
		// });

		this.chat_mini_scr.stopAutoScroll();
		this.chat_mini_scr.scrollToBottom(0.2);
	}

	/**
	 * 拉取消息成功回调
	 */
	private _onUpdateMessageListHandler(target: ChatModule, args: [GetChatList_Chat_C2S, List<ChatDataInfo>]) {
		let c2sInfo: GetChatList_Chat_C2S = args[0];
		if (c2sInfo?.channelType != this._channel) {
			return;
		}

		this.updateContent();
	}

	/**
	 * 选中表情
	 * @param target
	 * @param args
	 */
	private _onSelectEmojiHandler(target: ChatModule, args: [string]) {
		let emojiNumber = args[0];
	}

	public initRunData(args: GuildChatViewVo) {
		super.initRunData(args);
		this.params = args;

		this._channel = args.channel || EChatChannelType_Chat_Enum.SameServer;

		let isNeedRp = args.isNeedRp;
		if (isNeedRp) {
			this.rpParent.active = true;
			let noticeParams: NoticeParams = args.noticeParams;
			let noticeType = args.noticeType;
			NoticeMgr.Ins.addNoticeListener(noticeType, this.rpParent, noticeParams);
		} else {
			this.rpParent.active = false;
		}

		if (!this._isInitList) {
			this._isInitList = true;
			this.updateContent();
		}
	}

	private _onCurChatTypeChangedHandler() {
		if (!this.params.isCacheCurChannelType) {
			return;
		}

		let channel = ChatModule.Ins.curChannel;
		this.setChannel(channel);

		if (!this.params.isNeedRp || channel == EChatChannelType_Chat_Enum.EChatChannelTypeGuild) {
			this.rpParent.active = false;
		} else {
			this.rpParent.active = true;
		}
	}

	private _isInitList: boolean = false;

	private updateContent() {
		this.chat_mini_info_item.removeFromParent();

		let chls = [];
		this.chat_mini_list.children.forEach((chl: cc.Node) => {
			chls.push(chl);
		});

		this.chat_mini_list.removeAllChildren();

		while (chls.length > 0) {
			let chl = chls.pop();
			this._miniItemPool.add(chl);
		}

		// 大聊天框
		let chatInfo: List<ChatDataInfo> = ChatModule.Ins.GetMessageList(this._channel);
		// 小聊天框
		// for (let i = chatInfo.length - 1, len = chatInfo.length; i >= 0; i--) {
		// 	let info = chatInfo.get(i);
		// 	if (!info || len - i > 10) {
		// 		break;
		// 	}

		// 	this._addNewMiniChatItem(info, this.chat_mini_list.children.length);
		// 	this.chat_mini_scr.stopAutoScroll();
		// 	this.chat_mini_scr.scrollToBottom();
		// }

		let newData: List<ChatDataInfo> = null;
		//只展示最新10条
		if (chatInfo.length > this.maxMsgShow) {
			newData = new List<ChatDataInfo>();
			for (let i = chatInfo.length - this.maxMsgShow; i < chatInfo.length; i++) {
				newData.add(chatInfo[i]);
			}
		} else {
			newData = chatInfo;
		}

		// newData = newData?.reverse();

		newData?.forEach((chatDataTmp: ChatDataInfo, index: number) => {
			this._addNewMiniChatItem(chatDataTmp, this.chat_mini_list.children.length);
		});

		TimeMgr.Ins.callLater(0.2, () => {
			this.chat_mini_scr.stopAutoScroll();
			this.chat_mini_scr.scrollToBottom();
		});
	}

	private _miniItemPool: List<cc.Node> = new List<cc.Node>();
	private _addNewMiniChatItem(chatDataTmp: ChatDataInfo, siblingIndex: number) {
		let vo: GuildMiniChatItemCompVo = new GuildMiniChatItemCompVo();
		vo.chatData = chatDataTmp;

		let chatItemTmp = this._miniItemPool.pop();
		if (!chatItemTmp) {
			chatItemTmp = cc.instantiate(this.chat_mini_info_item);
		}
		chatItemTmp.getComponent(GuildMiniChatItemComp).data = vo;

		this.chat_mini_list.insertChild(chatItemTmp, siblingIndex);
	}

	private _clearSendTimer() {
		if (this._sendCDTimer > 0) {
			TimeMgr.Ins.remove(this._sendCDTimer);
			this._sendCDTimer = 0;
		}
	}

	public hide() {
		if (this._newMsgTiemr > 0) {
			TimeMgr.Ins.remove(this._newMsgTiemr);
			this._newMsgTiemr = 0;
		}
		if (this._scrollTimer > 0) {
			TimeMgr.Ins.remove(this._scrollTimer);
			this._scrollTimer = 0;
		}
		super.hide();
	}

	public dispose() {
		super.dispose();

		if (this.chat_mini_info_item) {
			this.chat_mini_info_item.destroy();
		}

		while (this._miniItemPool.length > 0) {
			this._miniItemPool.pop().destroy();
		}

		if (this.params.isNeedRp) {
			let noticeType = this.params.noticeType;
			NoticeMgr.Ins.removeNoticeListener(noticeType);
		}

		this._clearSendTimer();

		this._isInitList = false;
	}
}
