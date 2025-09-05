import { ListView } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EChatChannelType_Chat_Enum, EChatSendCheckType_Chat_Enum, GetChatList_Chat_C2S, SendMessage_Chat_C2S } from "../../proxy/proto/ChatProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ChatProxy } from "../../proxy/proxy/ChatProxy";
import { ChatDataInfo, ChatModule } from "./ChatModule";
import { ChatEmojiItem } from "./components/ChatEmojiItem";
import { ChatModuleEventType } from "./types/ChatModuleEventType";
import { ChatEmojiItemVo } from "./vos/ChatEmojiItemVo";
import { PlayerModule } from "../player/PlayerModule";
import { GuildChatItemComp } from "../guild/component/GuildChatItemComp";
import { GuildChatItemCompVo } from "../guild/vos/GuildChatItemCompVo";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { GameMgr } from "../../core/manager/GameMgr";
import { GuildModule } from "../guild/GuildModule";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { AgentConfig, HostType } from "../../AgentConfig";
import { MailModule } from "../mail/MailModule";
import { NoticeType } from "../notice/NoticeType";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonModule } from "../common/CommonModule";
import { EmailEventType } from "../mail/types/EmailEventType";
import { IChatTipsData } from "./components/chatTips";

type ChatSrcConfig = {
	channel: EChatChannelType_Chat_Enum,
	scroll: cc.ScrollView,
	list: cc.Node,
}

type ChatConfig = {
	[index: number]: ChatSrcConfig
}


@RefClass
export class ChatView extends BaseView {
	private readonly ChatMoveTime: number = 0.2;
	private readonly SendCDTime: number = 5;
	private readonly maxMsgShow: number = 20;
	private readonly EmojiNum: number = 20;
	private _tabBar!: TabBarComponent;

	private chat_gp: cc.Node;
	// private chat_scr: cc.ScrollView;
	private _chatupdate: cc.Node;
	private chat_scr_zone: cc.ScrollView;
	private chat_scr_sameserver: cc.ScrollView;
	private chat_scr_guild: cc.ScrollView;
	private chat_list_zone: cc.Node;
	private chat_list_sameserver: cc.Node;
	private chat_list_guild: cc.Node;
	private chat_list: cc.Node;
	private chat_info_item: cc.Node;
	private input_edt: cc.EditBox;
	private emoji_btn: GameButton;
	private send_btn: GameButton;
	private new_msg_tip: GameButton;
	private refresh_tip_lb: cc.Label;
	private chat_emoji_gp: cc.Node;
	private chat_emoji_list: ListView;
	private black_bg: cc.Node;

	private close_btn: GameButton;

	private _newMsgTiemr: number = 0;
	private _scrollTimer: number = 0;
	private _curSendCDTime: number = 0;
	private _maxChatItemLoadTimer: List<number> = new List<number>();
	private _minChatItemLoadTimer: List<number> = new List<number>();

	private _curIndex: number;
	private consthasnum: number;
	private constname: string;
	private costnum: number;

	private itemcode: number;
	private itemtype: number;
	private _openWorldChat: Boolean = true;

	public constructor() {
		super();
		this.skinName = `chat/prefabs/view/ChatView`;
		this.ignoreWidgetBottomAdjust = true;
		this.ignoreWidgetTopAdjust = true;
	}

	public init(root: cc.Node) {
		super.init(root);

		this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent) as TabBarComponent;

		this.chat_gp = this.ResBase.getNode("chat_gp");
		// this.chat_gp.x = -695;
		this.chat_scr_zone = this.ResBase.getComponent("chat_scr_zone", cc.ScrollView);
		this.chat_scr_sameserver = this.ResBase.getComponent("chat_scr_sameserver", cc.ScrollView);
		this.chat_scr_guild = this.ResBase.getComponent("chat_scr_guild", cc.ScrollView);
		this.chat_list_zone = this.ResBase.getNode("chat_list_zone");
		this.chat_list_sameserver = this.ResBase.getNode("chat_list_sameserver");
		this.chat_list_guild = this.ResBase.getNode("chat_list_guild");
		this.chat_info_item = this.ResBase.getNode("chat_info_item");
		this.chat_info_item.removeFromParent();

		let maxLen = Number(ConstLO.get("contentLengthLimit").constValue);
		this.input_edt = this.ResBase.getComponent("input_edt", cc.EditBox);
		this.input_edt.maxLength = maxLen ? maxLen : 24;

		this._chatupdate = this.ResBase.getNode("chatupdate");

		this.emoji_btn = this.ResBase.getComponent("emoji_btn", GameButton);
		this.send_btn = this.ResBase.getComponent("send_btn", GameButton);
		this.new_msg_tip = this.ResBase.getComponent("new_msg_tip", GameButton);

		this.refresh_tip_lb = this.ResBase.getComponent("refresh_tip_lb", cc.Label);

		this.chat_emoji_gp = this.ResBase.getNode("chat_emoji_gp");
		this.chat_emoji_gp.active = false;
		this.chat_emoji_list = this.ResBase.getComponent("chat_emoji_list", ListView);
		this.chat_emoji_list.setItemComponent(ChatEmojiItem);

		this.black_bg = this.ResBase.getNode("black_bg");

		this.close_btn = this.ResBase.getComponent("close_btn", GameButton);

		this._curSendCDTime = 0;

		// this.black_bg.active = false;
		// this.black_bg.opacity = 0;

		// 隐藏新消息提示
		this.new_msg_tip.node.x = 9999;

		// 表情
		let emojiData: ChatEmojiItemVo[] = [];
		for (let i = 1; i <= this.EmojiNum; i++) {
			let element = i + "";
			if (i < 10) {
				element = "0" + element;
			}
			if (i < 100) {
				element = "0" + element;
			}

			let vo = new ChatEmojiItemVo();
			vo.emojiNumber = element;

			emojiData.push(vo);
		}
		this.chat_emoji_list.dataProvider = emojiData;

		this._openWorldChat = SDKMgr.Ins.getPerformConfig(PerformType.OpenWorldChat, 0) == 1;

		let guildCfg: ChatSrcConfig = {
			channel: EChatChannelType_Chat_Enum.EChatChannelTypeGuild,
			scroll: this.chat_scr_guild,
			list: this.chat_list_guild,
		}

		let zoneCfg: ChatSrcConfig = {
			channel: EChatChannelType_Chat_Enum.EChatChannelTypeZone,
			scroll: this.chat_scr_zone,
			list: this.chat_list_zone,
		}

		let sameServerCfg: ChatSrcConfig = {
			channel: EChatChannelType_Chat_Enum.SameServer,
			scroll: this.chat_scr_sameserver,
			list: this.chat_list_sameserver,
		}

		if (!this._openWorldChat) {
			this._tabBar.node.active = false
			this.types = {
				1: guildCfg,
			};
			this.modules = {
				[EChatChannelType_Chat_Enum.EChatChannelTypeGuild]: MODULE_Common_Enum.Guild,
			};
		} else {
			this._tabBar.node.active = true
			this.types = {
				0: sameServerCfg,
				1: guildCfg,
				2: zoneCfg,
			};
			this.modules = {
				[EChatChannelType_Chat_Enum.SameServer]: MODULE_Common_Enum.ChatServer,
				[EChatChannelType_Chat_Enum.EChatChannelTypeGuild]: MODULE_Common_Enum.Guild,
				[EChatChannelType_Chat_Enum.EChatChannelTypeZone]: 0,
			};
		}


		if (this._openWorldChat) {
			this.initTabbar();
		} else {
		}


		// 故意这样做的，为了让界面关闭且未销毁时可以接收到新消息
		ChatModule.Ins.addListener(ChatModuleEventType.NewMsg, this._onNewMsgHandler, this);

	}

	private types: ChatConfig = {};
	private modules = {};
	/**
	 * 初始化分类器
	 */
	private initTabbar() {
		let tabbarData: ITabBarItemData[] = [];

		if (this._openWorldChat) {
			if (TimerManager.Ins.getServerOpenDays() >= ChatModule.Ins.ServerChatOpenLimint) {
				tabbarData.push({
					index: 2, text: i18n("跨服"),
					background: "chat/ui/mengchong_btn_wxz",
					backgroundSelected: "chat/ui/mengchong_btn_dq",
					notice: NoticeType.ChatZoneChannel,
					noticeParams: { showNum: true }
				})
			}
			tabbarData.push({
				index: 0, text: i18n("世界"),
				background: "chat/ui/mengchong_btn_wxz",
				backgroundSelected: "chat/ui/mengchong_btn_dq",
				notice: NoticeType.ChatSamserverChannel,
				noticeParams: { showNum: true }
			})
		}


		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Guild, false).allow && this._openWorldChat) {
			tabbarData.push({
				index: 1, text: i18n("蝶屋"),
				background: "chat/ui/mengchong_btn_wxz",
				backgroundSelected: "chat/ui/mengchong_btn_dq",
				notice: NoticeType.ChatGuildChannel,
				noticeParams: { showNum: true }
			})
		}
		this._tabBar.setData(tabbarData);
		this._tabBar.onItemSelectCallback = this.updateTab.bind(this);
	}

	private initList() {
		for (let index in this.types) {
			let chatCfgTmp = this.types[index];
			this.updateList(chatCfgTmp.channel);
			chatCfgTmp.scroll.node.x = 99999;
		}
	}


	private updateTab(index: number) {
		let chatCfg = this.types[index];
		let channelType = chatCfg.channel;
		let chatSrc = chatCfg.scroll;
		let chatList = chatCfg.list;

		if (ChatModule.Ins.curChannel != channelType) {
			if (channelType == EChatChannelType_Chat_Enum.EChatChannelTypeGuild) {
				if (!GuildModule.Ins.isJoinGuild()) {
					MsgUtils.Ins.addMidMsg("您尚未加入蝶屋");
					this._tabBar.setIndex(this._curIndex || 0);
					return;
				}
			} else if (channelType == EChatChannelType_Chat_Enum.EChatChannelTypeZone && TimerManager.Ins.getServerOpenDays() < ChatModule.Ins.ServerChatOpenLimint) {
				MsgUtils.Ins.addMidMsg("跨服聊天尚未开启");
				this._tabBar.setIndex(this._curIndex || 0);
				return;
			}
			ChatModule.Ins.curChannel = channelType;
			this._curIndex = index;
			this._showListByChannel(channelType);
		} else {
			this._scrollToBottom(chatSrc, 0.2);

			ChatModule.Ins.updateChatNotice();
		}
	}

	private updateList(channelType: EChatChannelType_Chat_Enum) {
		let chatCfg: ChatSrcConfig = this._getChatCfgByChannel(channelType)
		let chatSrc = chatCfg.scroll;
		let chatList = chatCfg.list;


		chatList.removeAllChildren();
		// 大聊天框
		let chatInfo: List<ChatDataInfo> = ChatModule.Ins.GetMessageList(channelType);

		let newData;
		//只展示最新20条
		if (chatInfo.length > this.maxMsgShow) {
			newData = new List<ChatDataInfo>();
			for (let i = chatInfo.length - this.maxMsgShow; i < chatInfo.length; i++) {
				newData.add(chatInfo[i]);
			}
		} else {
			newData = chatInfo;
		}

		newData?.forEach((chatDataTmp: ChatDataInfo, index: number) => {
			this._addNewChatItem(chatDataTmp, chatList);
		});



		this._scrollToBottom(chatSrc, 0.2, 0);
	}


	protected addEvents() {
		super.addEvents();
		this.send_btn.addListener(BtnEventType.OnTouchEnd, this.sendBtnTouchEndHandler, this);
		this.new_msg_tip.addListener(BtnEventType.OnTouchEnd, this.newMsgBtnTouchEndHandler, this);
		for (let index in this.types) {
			let chatCfgTmp = this.types[index];
			let chatSrc = chatCfgTmp.scroll;
			chatSrc.node.on("scrolling", this.onScrollerChange, this);
			chatSrc.node.on(cc.Node.EventType.TOUCH_END, this._onScrTouchEndHandler, this);
		}
		this.emoji_btn.addListener(BtnEventType.OnTouchEnd, this._onEmojiBtnTouchEndHandler, this);
		this.chat_emoji_gp.on(cc.Node.EventType.TOUCH_END, this._onChatEmojiGpTouchEndHandler, this);
		this.black_bg.on(cc.Node.EventType.TOUCH_END, this.closeChatBtnTouchEndHandler, this);

		this.close_btn.addListener(BtnEventType.OnTouchEnd, this.closeChatBtnTouchEndHandler, this);

		ChatModule.Ins.addListener(ChatModuleEventType.NewMsg, this._onNewMsgHandler, this);
		ChatModule.Ins.addListener(ChatModuleEventType.UpdateMessageList, this._onUpdateMessageListHandler, this);
		ChatModule.Ins.addListener(ChatModuleEventType.SelectEmoji, this._onSelectEmojiHandler, this);


		MailModule.Ins.addListener(EmailEventType.BlackListUpdate, this._updateBlack, this)

	}

	protected removeEvents() {
		super.removeEvents();
		this.send_btn.removeListener(BtnEventType.OnTouchEnd, this.sendBtnTouchEndHandler, this);
		this.new_msg_tip.removeListener(BtnEventType.OnTouchEnd, this.newMsgBtnTouchEndHandler, this);
		for (let index in this.types) {
			let chatCfgTmp = this.types[index];
			let chatSrc = chatCfgTmp.scroll;
			chatSrc.node.off("scrolling", this.onScrollerChange, this);
			chatSrc.node.off(cc.Node.EventType.TOUCH_END, this._onScrTouchEndHandler, this);
		}
		this.emoji_btn.removeListener(BtnEventType.OnTouchEnd, this._onEmojiBtnTouchEndHandler, this);
		this.chat_emoji_gp.off(cc.Node.EventType.TOUCH_END, this._onChatEmojiGpTouchEndHandler, this);
		this.black_bg.off(cc.Node.EventType.TOUCH_END, this.closeChatBtnTouchEndHandler, this);

		this.close_btn.removeListener(BtnEventType.OnTouchEnd, this.closeChatBtnTouchEndHandler, this);

		ChatModule.Ins.removeListener(ChatModuleEventType.NewMsg, this._onNewMsgHandler, this);
		ChatModule.Ins.removeListener(ChatModuleEventType.UpdateMessageList, this._onUpdateMessageListHandler, this);
		ChatModule.Ins.removeListener(ChatModuleEventType.SelectEmoji, this._onSelectEmojiHandler, this);


		MailModule.Ins.removeListener(EmailEventType.BlackListUpdate, this._updateBlack, this)

	}

	private sendBtnTouchEndHandler() {
		let sendDt = GameMgr.Ins.serverTime();

		if (this._curSendCDTime > 0 && sendDt - this._curSendCDTime <= this.SendCDTime) {
			PopMgr.Ins.show(`口舌干燥的，请休息${Math.ceil(this._curSendCDTime + this.SendCDTime - sendDt)}秒`);
			return;
		}

		let content = this.input_edt.string;

		if (!content) {
			PopMgr.Ins.show("不能发送空消息");
			return;
		}
		let a = ConstLO.get("ChatSendMessageCosts").constValue
		let constInfo = JSON.parse(a);
		this.itemtype = constInfo[0][1][0][0]
		this.itemcode = constInfo[0][1][0][1]
		if (ChatModule.Ins.curChannel == constInfo[0][0]) {
			let data: IEntityData = {
				type: this.itemtype,
				code: this.itemcode
			}
			let loader = EntityDataLoader.Ins.getDataLoader(data)
			this.consthasnum = loader.hasNum;
			this.constname = loader.name
			this.costnum = constInfo[0][1][0][2]
		}


		PlayerModule.Ins.checkTextVaild(content, () => {
			let c2s: SendMessage_Chat_C2S = new SendMessage_Chat_C2S();
			c2s.channelType = ChatModule.Ins.curChannel;
			c2s.checkType = EChatSendCheckType_Chat_Enum.Length;
			c2s.content = content;
			c2s.moduleId = this.modules[ChatModule.Ins.curChannel];
			c2s.params = "";
			c2s.playerId = 0;
			c2s.teamId = 0;

			if (SDKMgr.Ins.getPerformConfig(PerformType.ChatDetect, false)) {
				ChatModule.Ins.sensitiveCheck(c2s.content, this._checkComplete.bind(this), [c2s]);
			} else {

				if (ChatModule.Ins.curChannel == EChatChannelType_Chat_Enum.EChatChannelTypeZone) {
					let param: IChatTipsData = {
						commonTips: `发言需消耗${this.constname}${this.costnum}个，确定使用吗？`,
						cb: true,
						source: "Chatviewtips",
						itemshow: true,
						itemdata: {
							costcode: this.itemcode,
							costtype: this.itemtype
						},
						clickCB: (ret: { type: number }) => {
							if (ret && ret.type) {
								if (this.consthasnum < this.costnum) {
									PopMgr.Ins.show("数量不足")
								} else {
									let sendDt = GameMgr.Ins.serverTime();
									this._sendMsg(c2s, sendDt);
								}
							}
						},
					}
					ChatModule.Ins.showCommonTip(param);
				} else {
					this._sendMsg(c2s, sendDt);
				}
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
	private _checkComplete(err: Error, context: string, args?: [SendMessage_Chat_C2S]) {
		if (err) {
			PopMgr.Ins.show("请求失败，请重试");
			return;
		}

		let info: { code: number; msg: string; data: { content: string; evil_type: number; app_ext: string } } = JSON.parse(context);
		if (info?.code == 200 && info?.data?.evil_type == 100) {
			let c2s: SendMessage_Chat_C2S = args[0];

			if (ChatModule.Ins.curChannel == EChatChannelType_Chat_Enum.EChatChannelTypeZone) {
				let param: IChatTipsData = {
					commonTips: `发言需消耗${this.constname}${this.costnum}个，确定使用吗？`,
					cb: true,
					source: "Chatviewtips",
					itemshow: true,
					itemdata: {
						costcode: this.itemcode,
						costtype: this.itemtype
					},
					clickCB: (ret: { type: number }) => {
						if (ret && ret.type) {
							if (this.consthasnum < this.costnum) {
								PopMgr.Ins.show("数量不足")
							} else {
								let sendDt = GameMgr.Ins.serverTime();
								this._sendMsg(c2s, sendDt);
							}
						}
					},
				}

				ChatModule.Ins.showCommonTip(param);
			} else {
				let sendDt = GameMgr.Ins.serverTime();
				this._sendMsg(c2s, sendDt);
			}


		} else {
			PopMgr.Ins.show("存在敏感词汇，发送失败");
		}
	}

	private _updateBlack() {
		this.initList();
		this._showListByChannel(ChatModule.Ins.curChannel);
	}


	/**
	 * 发送消息
	 * @param c2s
	 * @param sendDt
	 */
	private _sendMsg(c2s: SendMessage_Chat_C2S, sendDt: number) {
		ChatProxy.Ins.SendMessageRequest(c2s, []);

		this.input_edt.string = "";

		this._curSendCDTime = sendDt;
	}

	/**
	 * 收起聊天
	 */
	private closeChatBtnTouchEndHandler() {
		this.chat_gp.stopAllActions();
		this.black_bg.stopAllActions();
		// cc.tween(this.chat_gp).to(this.ChatMoveTime, { x: -695 }).start();
		// cc.tween(this.black_bg)
		// 	.to(this.ChatMoveTime, { opacity: 0 })
		// 	.call(() => {
		// 		this.black_bg.active = false;
		// 	})
		// 	.start();

		this.close();
	}

	/**
	 * 新消息
	 */
	private newMsgBtnTouchEndHandler() {
		let chatCfg: ChatSrcConfig = this._getChatCfgByChannel(ChatModule.Ins.curChannel);
		let chatSrc = chatCfg.scroll;
		let chatList = chatCfg.list;

		this._scrollToBottom(chatSrc, 0, 0.2);
		this.new_msg_tip.node.x = 9999;
	}

	private _isFetch: boolean = false;
	/**
	 * 列表滚动时触发
	 */
	private onScrollerChange() {
		let chatCfg: ChatSrcConfig = this._getChatCfgByChannel(ChatModule.Ins.curChannel);
		let chatSrc = chatCfg.scroll;
		let chatList = chatCfg.list;

		this.refresh_tip_lb.node.y = chatList.y + 5;

		if (chatList.y < -30) {
			this._isFetch = true;
		} else {
			this._isFetch = false;
		}

		if (chatList.y >= chatSrc.getMaxScrollOffset().y) {
			// 隐藏新消息提示
			this.new_msg_tip.node.x = 9999;
		}
	}

	private lastFetchId = 0;
	/**
	 * 点击列表松手
	 */
	private _onScrTouchEndHandler() {
		if (this._isFetch) {
			let chatCfg: ChatSrcConfig = this._getChatCfgByChannel(ChatModule.Ins.curChannel);
			let chatSrc = chatCfg.scroll;
			let chatList = chatCfg.list;

			let chatInfo: List<ChatDataInfo> = ChatModule.Ins.GetMessageList(ChatModule.Ins.curChannel);

			let curViewListMsgId = chatList.children[0].getComponent(GuildChatItemComp).data.chatData.info.msgId;
			let historyInfo = new List<ChatDataInfo>();
			for (let i = 0, len = chatInfo.length; i < len; i++) {
				let infoTmp = chatInfo.get(i);
				if (infoTmp.info.msgId == curViewListMsgId) {
					break;
				}
				historyInfo.add(infoTmp);
			}

			if (historyInfo.length > this.maxMsgShow) {
				historyInfo = historyInfo.getValues(historyInfo.length - this.maxMsgShow, historyInfo.length);
			}

			if (historyInfo.length > 0) {
				this._onUpdateMessageListHandler(ChatModule.Ins, [{ channelType: ChatModule.Ins.curChannel, msgId: curViewListMsgId }, historyInfo]);
				return;
			}

			let c2s = new GetChatList_Chat_C2S();
			c2s.channelType = ChatModule.Ins.curChannel;
			c2s.msgId = chatInfo.get(0).info.msgId;

			if (this.lastFetchId == c2s.msgId) {
				PopMgr.Ins.show("没有历史记录");
			} else {
				ChatProxy.Ins.GetChatListRequest(c2s, [c2s]);
				this.lastFetchId = c2s.msgId;
			}
		}
	}

	private _onEmojiBtnTouchEndHandler() {
		this.chat_emoji_gp.active = !this.chat_emoji_gp.active;
	}

	private _onChatEmojiGpTouchEndHandler() {
		if (this.chat_emoji_gp.active) {
			this.chat_emoji_gp.active = false;
		}
	}

	/**
	 * 接收到新消息
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onNewMsgHandler(target: ChatModule, args: [ChatDataInfo]) {
		let chatDataInfo: ChatDataInfo = args[0];

		// if (chatDataInfo.info.channelType != ChatModule.Ins.curChannel) {
		// 	return;
		// }


		let chatCfg: ChatSrcConfig = this._getChatCfgByChannel(chatDataInfo.info.channelType)
		if (!chatCfg) {
			return;
		}
		let chatSrc = chatCfg.scroll;
		let chatList = chatCfg.list;

		// 大聊天框
		this._addNewChatItem(chatDataInfo, chatList);
		this._clearNewMsgTimer();

		// this._newMsgTiemr = TimeMgr.Ins.callFew(() => {
		chatSrc.enabled = true;
		if (chatDataInfo.info.fromPlayer.playerId == PlayerModule.Ins.playerInfo.playerId) {
			this._scrollToBottom(chatSrc, 0, 0.2);
		} else {
			if (chatSrc.getMaxScrollOffset().y - chatSrc.content.y > 8 && chatList.children.length > 5) {
				// 显示新消息提示
				this.new_msg_tip.node.x = 0;
			} else {
				this._scrollToBottom(chatSrc, 0, 0.2);
			}
		}
		this._newMsgTiemr = 0;
		// });
	}

	/**
	 * 拉取消息成功回调
	 */
	private _onUpdateMessageListHandler(target: ChatModule, args: [GetChatList_Chat_C2S, List<ChatDataInfo>]) {
		let c2sInfo: GetChatList_Chat_C2S = args[0];
		if (!c2sInfo) {
			return;
		}

		let chatCfg: ChatSrcConfig = this._getChatCfgByChannel(c2sInfo.channelType)
		let chatSrc = chatCfg.scroll;
		let chatList = chatCfg.list;

		let originOffsetY = chatSrc.getMaxScrollOffset().y;

		let chatInfo: List<ChatDataInfo> = args[1];
		if (chatInfo) {
			chatInfo = chatInfo.reverse();
		} else {
			chatInfo = null;
		}
		// 大聊天框
		chatInfo?.forEach((chatDataTmp: ChatDataInfo) => {
			if (chatDataTmp.info.msgId != c2sInfo.msgId) {
				this._addNewChatItem(chatDataTmp, chatList, 0);
			}
		});

		chatSrc.stopAutoScroll();
		this.refresh_tip_lb.node.y = 99999;

		TimeMgr.Ins.callLater(0.3, () => {
			// this.chat_scr.scrollToOffset(cc.v2(0, this.chat_scr.getMaxScrollOffset().y - originOffsetY));
			// console.log("chat  this.chat_scr.getMaxScrollOffset().y " + this.chat_scr.getMaxScrollOffset().y)
			chatSrc.content.y = chatSrc.getMaxScrollOffset().y - originOffsetY;
		});
	}

	/**
	 * 选中表情
	 * @param target
	 * @param args
	 */
	private _onSelectEmojiHandler(target: ChatModule, args: [string]) {
		let emojiNumber = args[0];
		this.input_edt.string += `/${emojiNumber}`;
	}

	public initRunData(args: any) {
		super.initRunData(args);

		this.initList();
		if (this._tabBar.data) {
			if (args && args.channelType) {
				if (args.channelType == EChatChannelType_Chat_Enum.SameServer) {
					this._tabBar.setIndex(0);
				} else if (args.channelType == EChatChannelType_Chat_Enum.EChatChannelTypeGuild) {
					this._tabBar.setIndex(1);

				} else {
					this._tabBar.setIndex(2);
				}
			} else {

				this._tabBar.setIndex(0);
			}


		}


		ChatModule.Ins.updateChatNotice();
		this._showListByChannel(ChatModule.Ins.curChannel);
	}

	/**
	 * 在列表中添加聊天内容
	 * @param chatDataTmp 聊天内容
	 * @param siblingIndex 插入到列表指定的位置
	 */
	private _addNewChatItem(chatDataTmp: ChatDataInfo, chatList: cc.Node, siblingIndex: number = -1) {
		let isInBlackList = MailModule.Ins.isInBlackList(chatDataTmp.info.fromPlayer.playerId)
		if (isInBlackList) {
			return
		}

		let vo: GuildChatItemCompVo = new GuildChatItemCompVo();
		vo.chatData = chatDataTmp;

		let chatItemTmp = cc.instantiate(this.chat_info_item);
		chatItemTmp.getComponent(GuildChatItemComp).data = vo;

		if (siblingIndex == -1) {
			siblingIndex = chatList.children.length;
		}

		chatList.insertChild(chatItemTmp, siblingIndex);
	}


	/**
	 * 通过频道获取配置信息
	 * @param channel 
	 * @returns 
	 */
	private _getChatCfgByChannel(channel: EChatChannelType_Chat_Enum): ChatSrcConfig {
		let chatCfg = null;
		for (let index in this.types) {
			let chatCfgTmp = this.types[index];
			if (chatCfgTmp.channel == channel) {
				chatCfg = chatCfgTmp;
			}
		}
		return chatCfg;
	}

	private _showListByChannel(channel: EChatChannelType_Chat_Enum) {
		for (let index in this.types) {
			let chatCfgTmp = this.types[index];
			let chatSrc = chatCfgTmp.scroll;
			if (chatCfgTmp.channel == channel) {
				chatSrc.node.x = 0;
				this.refresh_tip_lb.node.removeFromParent();
				chatSrc.node.getChildByName("view").addChild(this.refresh_tip_lb.node);
				this.refresh_tip_lb.node.y = 99999;

				this._scrollToBottom(chatSrc);
			} else {
				chatSrc.node.x = 99999;
			}
		}
	}

	private _timerIds: List<number> = new List<number>();

	private _clearNewMsgTimer() {
		if (this._newMsgTiemr == 0) {
			return;
		}

		TimeMgr.Ins.remove(this._newMsgTiemr);
		this._newMsgTiemr = 0;
	}

	private _scrollToBottom(chatSrc: cc.ScrollView, delay: number = 0, timeInSecond: number = 0) {
		let timerId = TimeMgr.Ins.callLater(delay, () => {
			if (chatSrc?.node?.active) {
				chatSrc.stopAutoScroll();
				chatSrc.scrollToBottom(timeInSecond);
			}

			TimeMgr.Ins.remove(timerId);
		})
		this._timerIds.add(timerId);
	}

	public hide() {

		this._clearNewMsgTimer();
		super.hide();
	}

	public onClose() {
		for (let index in this.types) {
			let chatCfgTmp = this.types[index];
			let chatSrc = chatCfgTmp.scroll;
			chatSrc.node.stopAllActions();
		}

		if (this.black_bg) {
			this.black_bg.stopAllActions();
		}

		if (this.chat_gp) {
			this.chat_gp.stopAllActions();
		}

		while (this._timerIds.length > 0) {
			TimeMgr.Ins.remove(this._timerIds.pop());
		}

		this.lastFetchId = 0;



		super.onClose();
	}

	public destroy() {
		// if (this.chat_info_item) {
		// 	this.chat_info_item.destroy();
		// }
		// 故意这样做的，为了让界面关闭且未销毁时可以接收到新消息
		ChatModule.Ins.removeListener(ChatModuleEventType.NewMsg, this._onNewMsgHandler, this);
		super.destroy();
	}


	private _isBlockChat(id: number): boolean {
		let isInBlackList = MailModule.Ins.isInBlackList(id)
		return isInBlackList
	}
}
