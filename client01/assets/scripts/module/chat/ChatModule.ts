import { AgentConfig, HostType } from "../../AgentConfig";
import { AvatarLO } from "../../config/AvatarLO";
import { BroadcastLO } from "../../config/BroadcastLO";
import { ConstLO } from "../../config/ConstLO";
import { HeroLO } from "../../config/HeroLO";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { COLOR_2_FONT_COLOR, PerformType } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ChatListInfo_Chat_S2C, EChatChannelType_Chat_Enum, EChatJumpType_Chat_Enum, GetChatList_Chat_C2S, SChatMsg_Chat_S2C } from "../../proxy/proto/ChatProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum, SystemMessageShow_Common_Enum } from "../../proxy/proto/CommonProto";
import { BaseInfo_GameDef_S2C, GuildBaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EGuildOperationType_Guild_Enum, EGuildPositionType_Guild_Enum, GuildOperation_Guild_C2S } from "../../proxy/proto/GuildProto";
import { ChatProxy } from "../../proxy/proxy/ChatProxy";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { IEntityData } from "../common/entites/base/IEntityData";
import { ItemDetailView } from "../common/entites/detail/ItemDetailView";
import { EntityActionType } from "../common/entites/types/EntityActionType";
import { FriendModule } from "../friend/FriendModule";
import { GuildModule } from "../guild/GuildModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { OtherPlayerInfoPanel } from "../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../player/PlayerInfoPanel";
import { PlayerModule } from "../player/PlayerModule";
import { ChatBroadcastMsgView } from "./ChatBroadcastMsgView";
import { ChatMainPanel } from "./ChatMainPanel";
import { ChatView } from "./ChatView";
import { IChatTipsData, chatTips } from "./components/chatTips";
import { ChatModuleEventType } from "./types/ChatModuleEventType";
import { ChatBroadcastPopInfoVo } from "./vos/ChatBroadcastPopInfoVo";

export interface ChatDataInfo {
	info: SChatMsg_Chat_S2C;
	textFlow: string;
	type: number;
}

@MVCRegister
export class ChatModule extends BaseModule<ChatModuleEventType> {
	onLoad(): void { }
	onUpdateData(): void { }
	private maxPrivatePlayerNum = 20;
	public readonly ServerChatOpenLimint: number = 8;
	public readonly ChatNewMsgCache: string = "ChatNewMsgCache";

	private static m_Ins: ChatModule;
	public static get Ins(): ChatModule {
		if (!this.m_Ins) {
			this.m_Ins = new ChatModule();
		}
		return this.m_Ins;
	}

	private constructor() {
		super();
	}

	private m_MessageList: List<List<ChatDataInfo>> = new List();
	private m_PrivatePlayerList: List<ChatListInfo_Chat_S2C> = new List();
	private m_serverBlackList: List<number> = new List();
	public broadcastPopInfoQueue: List<ChatBroadcastPopInfoVo> = new List<ChatBroadcastPopInfoVo>();
	private _newMsgNum: Dictionary<number, number> = null;

	private _curChannel: EChatChannelType_Chat_Enum = EChatChannelType_Chat_Enum.SameServer;

	public set curChannel(curChannel: EChatChannelType_Chat_Enum) {
		this._curChannel = curChannel;
		this.dispatchEvent(ChatModuleEventType.CurChatTypeChanged, this._curChannel);

		let num = this._newMsgNum.getValue(curChannel) || 0;
		this._addNewMsgNum(curChannel, -num);
		this.updateChatNotice();
	}
	public get curChannel(): EChatChannelType_Chat_Enum {
		return this._curChannel;
	}

	onEnterGame() {
		let keys = Object.keys(EChatChannelType_Chat_Enum);
		for (let index = 0; index < keys.length / 2; index++) {
			this.m_MessageList.add(new List());
		}
		if (SDKMgr.Ins.getPerformConfig(PerformType.OpenWorldChat, 0) == 1) {
			this._curChannel = EChatChannelType_Chat_Enum.SameServer
		} else {
			this._curChannel = EChatChannelType_Chat_Enum.EChatChannelTypeGuild
		}

		// let channels = [EChatChannelType_Chat_Enum.EChatChannelTypeWorld, EChatChannelType_Chat_Enum.EChatChannelTypeGuild, EChatChannelType_Chat_Enum.EChatChannelTypeSystem, EChatChannelType_Chat_Enum.EChatChannelTypePrivate, EChatChannelType_Chat_Enum.SameServer, EChatChannelType_Chat_Enum.EChatChannelNewZone];

		let channels = [];
		// if (!SDKMgr.Ins.getPerformConfig(PerformType.CloseWorldChat, true)) {
		// 	channels.push(EChatChannelType_Chat_Enum.EChatChannelTypeWorld);
		// }
		channels.push(EChatChannelType_Chat_Enum.SameServer);
		channels.push(EChatChannelType_Chat_Enum.EChatChannelTypeGuild);
		if (TimerManager.Ins.getServerOpenDays() >= this.ServerChatOpenLimint) {
			channels.push(EChatChannelType_Chat_Enum.EChatChannelTypeZone);
		}
		for (let index = 0; index < channels.length; index++) {
			let key = channels[index];
			if (key > 0) {
				let c2s = new GetChatList_Chat_C2S();
				c2s.channelType = key;
				c2s.msgId = 0;
				ChatProxy.Ins.GetChatListRequest(c2s, [c2s]);
			}
		}

		NoticeMgr.Ins.registerCB(NoticeType.ChatHangupView, this.checkChatHangupView, this);
		NoticeMgr.Ins.registerCB(NoticeType.ChatSamserverChannel, this.checkSamserverChannel, this);
		NoticeMgr.Ins.registerCB(NoticeType.ChatGuildChannel, this.checkGuildChannel, this);
		NoticeMgr.Ins.registerCB(NoticeType.ChatZoneChannel, this.checkChatZoneChannel, this);

		this._newMsgNum = UserCacheMgr.Ins.getData(this.ChatNewMsgCache) || new Dictionary<number, number>();
		this.updateChatNotice();

		// ChatProxy.Ins.GetServerBlackListRequest([]);
	}

	onExitGame() {
		this.m_MessageList.clear();
		this.m_PrivatePlayerList.clear();
		this.m_serverBlackList.clear();
		this.broadcastPopInfoQueue.clear();


		NoticeMgr.Ins.removeCB(NoticeType.ChatHangupView);
		NoticeMgr.Ins.removeCB(NoticeType.ChatSamserverChannel);
		NoticeMgr.Ins.removeCB(NoticeType.ChatGuildChannel);
		NoticeMgr.Ins.removeCB(NoticeType.ChatZoneChannel);
	}

	public SetMessageList(c2sInfo: GetChatList_Chat_C2S, messageList: List<SChatMsg_Chat_S2C>) {
		let channel = c2sInfo.channelType;
		let haveMagId = new List<number>();
		this.m_MessageList.get(channel).forEach((msg: ChatDataInfo) => {
			haveMagId.push(msg.info.msgId);
		});


		let list: List<ChatDataInfo> = new List<ChatDataInfo>();
		messageList.forEach((s2c: SChatMsg_Chat_S2C) => {
			if (!haveMagId.contains(s2c.msgId)) {
				list.push({
					info: s2c,
					textFlow: this.getTextFlow(s2c),
					type: 0,
				});
			}
		});

		let newList = this.m_MessageList.get(channel).concat(list);

		// list = list.sort((pre: ChatDataInfo, next: ChatDataInfo) => {
		// 	return pre.info.msgId - next.info.msgId;
		// });
		newList.sort((pre: ChatDataInfo, next: ChatDataInfo) => {
			return pre.info.msgId - next.info.msgId;
		});
		// let chatMsgNew = this.m_MessageList.get(channel).concat(list);

		// chatMsgNew.sort((pre: ChatDataInfo, next: ChatDataInfo) => {
		// 	return pre.info.msgId - next.info.msgId;
		// });

		this.m_MessageList.set(channel, newList);
		// if (channel == EChatChannelType_Chat_Enum.EChatChannelTypePrivate) {
		// 	let selfId = PlayerModule.Ins.playerInfo.playerId;
		// 	let playerList = messageList.map((e) => {
		// 		if (e.fromPlayer && e.fromPlayer.playerId != selfId) {
		// 			let i = new ChatListInfo_Chat_S2C();
		// 			i.playerId = e.fromPlayer.playerId;
		// 			return i;
		// 		}
		// 		if (e.toPlayer && e.toPlayer.playerId != selfId)
		// 			return {
		// 				playerId: e.toPlayer.playerId,
		// 				dt: 0,
		// 			};
		// 		return {
		// 			playerId: 0,
		// 			dt: 0,
		// 		};
		// 	});
		// 	playerList = playerList.filter((e) => {
		// 		return !!e?.playerId;
		// 	});
		// 	this.SetPrivateChatList(playerList);
		// }
		this.dispatchEvent(ChatModuleEventType.UpdateMessageList, c2sInfo, list);
	}

	public getTextFlow(msg: SChatMsg_Chat_S2C) {
		let configParams: number[] = [];
		let colorOffect: number[] = [];
		if (!msg.content) msg.content = "";
		if (msg.broadcastId) {
			let c = BroadcastLO.get(msg.broadcastId);
			if (c) {
				// msg.sendDt += c.delay;
				if (msg.broadcastId != 1) msg.content = c.content;
			} else return msg.content;

			configParams = JSON.parse(c.param);
			// msg.ShowType = c.show
			colorOffect = JSON.parse(c.colorOffect);
		} else {
			// msg.ShowType = SystemMessageShow_Common_Enum.ChatChannel
		}
		/**
		 * params:[[jumpType 内容  参数1 参数2...]]
		 */
		let params = JSON.parse(msg.params || "[]");
		let contents = msg.content.split("%s");
		let textFlow: any[] = [];
		let count = 0;

		contents.forEach((content: string, index: number) => {
			textFlow.push({
				text: content,
			});
			if (params[index]) {
				let trueParams = <any>this.getTrueParams(params[index], msg.broadcastId || 0, configParams[index], msg.channelType || 0);
				textFlow.push({
					text: trueParams.text,
					color: trueParams.color,
					params: trueParams.params,
					colorOffect: colorOffect[count++],
				});
			}
		});
		textFlow.forEach((value, index) => {
			if (value.colorOffect && (value.colorOffect[0] || value.colorOffect[1])) {
				//大多数不需要
				if (value.colorOffect[0] && textFlow[index - 1]) {
					textFlow[index - 1].selfOffect2 = { offect: value.colorOffect[0], color: value.color };
				}
				if (value.colorOffect[1] && textFlow[index + 1]) {
					textFlow[index + 1].selfOffect1 = { offect: value.colorOffect[1], color: value.color };
				}
			}
		});

		let finalTextFlow: {
			text: string;
			color: string;
			params: any;
		}[] = [];
		textFlow.forEach((value, index) => {
			if (value.selfOffect1 || value.selfOffect2) {
				let text = value.text;
				if (value.selfOffect1) {
					let text1 = text.slice(0, value.selfOffect1.offect);
					text = text.slice(value.selfOffect1.offect, text.length);
					finalTextFlow.push(this.makeTextStyle(text1, value.selfOffect1.color, value.params));
				}
				if (value.selfOffect2) {
					let text2 = value.text.slice(value.text.length - value.selfOffect2.offect, value.text.length);
					text = text.slice(0, text.length - value.selfOffect2.offect);
					finalTextFlow.push(this.makeTextStyle(text, value.color, value.params));
					finalTextFlow.push(this.makeTextStyle(text2, value.selfOffect2.color, value.params));
				} else {
					finalTextFlow.push(this.makeTextStyle(text, value.color, value.params));
				}
			} else {
				finalTextFlow.push(this.makeTextStyle(value.text, value.color, value.params));
			}
		});

		finalTextFlow = finalTextFlow.filter((v) => {
			return !!v.text;
		}, this);

		if (msg.broadcastId == 29) {
			for (let i = 0; i < 2; i++) {
				for (let index in finalTextFlow) {
					let item = finalTextFlow[index];
					if (item.text == "、" && finalTextFlow[parseInt(index) + 1].text == "0") {
						finalTextFlow.splice(parseInt(index), 2);
						break;
					}
				}
			}
		}
		return this.textFlow2BBCode(finalTextFlow);
	}

	//跳转类型 内容 id 模块枚举
	public getTrueParams(params: any, broadcastId: number, configParams: any, channel: number) {
		let trueParams = [];
		//广播的jumpCode在配置里给 聊天的客户端给
		if (broadcastId && configParams) {
			for (let i = 0; i < configParams.length; i++) {
				trueParams.push(configParams[i]);
			}
			for (let i = 0; i < params.length; i++) {
				if (!trueParams[i + 1]) trueParams[i + 1] = params[i];
			}
		} else {
			for (let i = 0; i < params.length; i++) {
				trueParams.push(params[i]);
			}
		}

		let color = undefined;
		if (!trueParams[1] || trueParams[1] == "") {
			let id = trueParams[2];
			let type = Math.floor(Number(id) / 10000000);
			let config = GeneralConfig.getEntityConfigByCode(undefined, id);
			let _COLOR_2_FONT_COLOR = COLOR_2_FONT_COLOR as any;
			if (config) {
				trueParams[1] = config.name;
				if (type != EEntityType_Common_Enum.EEntityTypeHero) {
					color = _COLOR_2_FONT_COLOR[config.color || config.initStar];
				} else {
					let avatarCfg: AvatarLO = AvatarLO.get((<HeroLO>config).avatarCode);
					trueParams[1] = avatarCfg ? avatarCfg.name : "---";

					let star = config.initStar;
					let stair = [
						[1, 6],
						[7, 12],
						[13, 19],
						[20, 26],
						[27, 32],
						[33, 40],
					];
					stair.forEach((e, index) => {
						if (star >= e[0] && star <= e[1]) {
							if (index == 0) {
								color = _COLOR_2_FONT_COLOR[index + 2];
							} else {
								color = _COLOR_2_FONT_COLOR[index + 1];
							}
						}
					});
				}
			}
		} else {
			if (trueParams[0] == EChatJumpType_Chat_Enum.JumpModule) {
				if (channel == EChatChannelType_Chat_Enum.EChatChannelTypePrivate || channel == EChatChannelType_Chat_Enum.EChatChannelNewZone) color = "20c2da";
				else color = "20c2da";
			} else if (trueParams[0] == EChatJumpType_Chat_Enum.ShowInfo) {
				if (trueParams[3] == EEntityType_Common_Enum.EEntityTypePlayer || trueParams[3] == EEntityType_Common_Enum.EEntityTypeGuild) {
					color = "E76721";
				}
			} else if (trueParams[0] == 998) {
				// 组队房间的战力、密码需求
				let fightCap = trueParams[2];
				let passward = trueParams[3];
				// trueParams[1] = TeamExpeditionUtils.getBroadcastRequireTxt(fightCap, !!passward);
			} else if (trueParams[0] == 999) {
				// 新组队房间的战力、密码需求
				let fightCap = trueParams[2];
				let passward = trueParams[3];
				// trueParams[1] = NewTeamExpeditionUtils.getBroadcastRequireTxt(fightCap, !!passward);
			}
		}

		if (!trueParams[2] && !trueParams[3]) {
			//不带跳转的纯内容  如 第  X  关  的  X
			return {
				text: trueParams[1] + "",
				params: [],
				color: channel == EChatChannelType_Chat_Enum.EChatChannelTypePrivate ? "767883" : "767883",
			};
		} else {
			return {
				text: trueParams[1] + "",
				params: [trueParams[0]].concat(trueParams.slice(2)),
				color: color,
			};
		}
	}

	public makeTextStyle(text = "", color = "2a2a36", href: any[] = []) {
		return {
			text: text,
			color: color,
			params: href,
		};
	}

	textFlow2BBCode(
		textFlow: {
			text: string;
			color: string;
			params: any;
		}[]
	) {
		let ret = "";
		textFlow.forEach((e) => {
			let str = "";
			//001-100
			let regexp = new RegExp(/\/(00[1-9]|0[1-9][0-9]|100)/g);
			let tem = regexp.exec(e.text);
			let text = e.text;
			while (tem && tem[0]) {
				//记录索引
				text = text.replace(tem[0], `<img src="chat/ui/emoji/bq_icon_expression${tem[0].slice(1)}" width=26 height=26 />`);
				tem = regexp.exec(e.text);
			}
			if (e.params && e.params.length > 0) {
				str = `<u><on click="onLinkJump" param="${JSON.stringify(e.params)}"><color=${e.color}>${text}</color></on></u>`;
			} else {
				str = `<color=${e.color}>${text}</color>`;
			}
			ret += str;
		});
		return ret;
	}

	// public getPlayerBaseInfo(playerId: number): BaseInfo_GameDef_S2C | undefined {
	// 	let list = this.m_MessageList.get(EChatChannelType_Chat_Enum.EChatChannelTypePrivate);
	// 	let info: BaseInfo_GameDef_S2C | undefined = undefined;
	// 	list.forEach((e) => {
	// 		if (e.info.fromPlayer?.playerId == playerId) info = e.info.fromPlayer;
	// 		else if (e.info.toPlayer?.playerId == playerId) info = e.info.toPlayer;
	// 	});
	// 	if (!info) {
	// 		let infos = PlayerModule.Ins.publicPlayerData;
	// 		let key = PlayerModule.Ins.getPlayerDataKey(playerId);
	// 		info = infos.get(key)?.info.baseInfo;
	// 	}
	// 	return info;
	// }

	public deletePrivateChatPlayer(playerId: number) {
		this.m_PrivatePlayerList.forEach((e, index) => {
			if (e.playerId == playerId) {
				this.m_PrivatePlayerList.removeAt(index);
			}
		});
	}

	public SetPrivateChatList(chatList: List<ChatListInfo_Chat_S2C>) {
		if (!chatList) return;
		this.m_PrivatePlayerList.clear();
		chatList.forEach((e) => {
			if (e.playerId) {
				let index = this.m_PrivatePlayerList.getIndexByFunc((t) => {
					return e.playerId == t.playerId;
				});
				if (index < 0) {
					this.m_PrivatePlayerList.add(e);
				}
			}
		});
		this.m_PrivatePlayerList.sort((a, b) => {
			if (a.dt && b.dt) return b.dt - a.dt;
			return 0;
		});
		if (this.m_PrivatePlayerList.length > this.maxPrivatePlayerNum) {
			this.m_PrivatePlayerList.removeRange(this.maxPrivatePlayerNum);
		}
		let infos = PlayerModule.Ins.publicPlayerData;
		let list = new List<number>();
		this.m_PrivatePlayerList.forEach((e) => {
			if (e.playerId) {
				let key = PlayerModule.Ins.getPlayerDataKey(e.playerId);
				if (!infos.get(key)) {
					list.add(e.playerId);
				}
			}
		});
		if (list.length > 0) PlayerInfoProxy.Ins.GetMultiBasePlayerInfosRequest({ playerIds: list }, []);
		this.dispatchEvent(ChatModuleEventType.UpdateChatList);
	}

	public GetMessageList(channel: number): List<ChatDataInfo> {
		return this.m_MessageList.get(channel);
	}

	public getDataProvider(channel: number, curPrivateId?: number) {
		let data = new Array<ChatDataInfo>();
		let config = BroadcastLO;
		if (channel == EChatChannelType_Chat_Enum.SameServer) {
			//本服 = 本服+系统
			{
				let arr = this.GetMessageList(EChatChannelType_Chat_Enum.EChatChannelTypeSystem);
				arr.forEach((value: ChatDataInfo) => {
					let c = config.get(value.info.broadcastId);
					if (c) {
						let channel = JSON.parse(c.channel);
						if (channel.indexOf(EChatChannelType_Chat_Enum.EChatChannelTypeSystem) >= 0) {
							data.push(value);
						}
					} else {
						data.push(value);
					}
				});
			}
			{
				let arr = this.GetMessageList(channel);
				arr.forEach((value) => {
					data.push(value);
				});
			}
		} else if (channel == EChatChannelType_Chat_Enum.EChatChannelTypePrivate) {
			let arr = this.GetMessageList(EChatChannelType_Chat_Enum.EChatChannelTypePrivate);
			arr.forEach((value) => {
				if ((value.info.fromPlayer && value.info.fromPlayer.playerId == curPrivateId) || (value.info.toPlayer && value.info.toPlayer.playerId == curPrivateId)) data.push(value);
			});
		} else {
			let arr = this.GetMessageList(EChatChannelType_Chat_Enum.EChatChannelTypeSystem);
			arr.forEach((value: ChatDataInfo) => {
				let c = config.get(value.info.broadcastId);
				if (c) {
					let channels = JSON.parse(c.channel);
					if (channels.indexOf(channel) >= 0) {
						data.push(value);
					}
				}
			});
			{
				let arr = this.GetMessageList(channel);
				arr.forEach((value) => {
					data.push(value);
				});
			}
		}

		let finalData = new Array<ChatDataInfo>();
		let friendModule = FriendModule.Ins;
		let chatModule = this;
		for (let index in data) {
			let item = data[index];
			if (item.info.fromPlayer && (friendModule.isInBlackList(item.info.fromPlayer.playerId || 0) || chatModule.isInServerBlackList(item.info.fromPlayer.playerId || 0))) {
				continue;
			} else {
				finalData.push(item);
			}
		}

		finalData.sort((a: ChatDataInfo, b: ChatDataInfo) => {
			return (a.info.sendDt || 0) - (b.info.sendDt || 0);
		});
		let maxMsgShow = parseInt(ConstLO.get("SystemMessageShowMax")?.constValue || "1");
		if (finalData.length > maxMsgShow) {
			finalData = finalData.slice(finalData.length - maxMsgShow);
		}
		return finalData;
	}

	public GetPrivatePlayerList(): List<ChatListInfo_Chat_S2C> {
		return this.m_PrivatePlayerList;
	}

	/**
	 * @description: 带今日不再提示的相关代码
	 * @param {IChatTipsData} params
	 */
	public showCommonTip(params: IChatTipsData) {
		if (params.cb && params.source) {
			let info = UserCacheMgr.Ins.getTodayData(params.source) as { isSkip: boolean };
			if (info && info.isSkip) {
				params.clickCB({ type: 1 });
				return;
			}
		}
		UIMgr.Ins.open(chatTips, UILayerType.View, params);
	}

	public AddNewMsg(newMsg: SChatMsg_Chat_S2C) {
		if (!newMsg.channelType) return;
		let list = this.m_MessageList.get(newMsg.channelType);
		let info: ChatDataInfo = {
			info: newMsg,
			textFlow: this.getTextFlow(newMsg),
			type: 0,
		};
		list.add(info);
		let id = newMsg.fromPlayer?.playerId;
		if (id && id != PlayerModule.Ins.playerInfo.playerId) {
			let index = this.m_PrivatePlayerList.getIndexByFunc((e) => {
				return e.playerId == id;
			});
			if (index < 0)
				this.m_PrivatePlayerList.add({
					playerId: id,
					dt: newMsg.sendDt,
				});
			else this.m_PrivatePlayerList.set(index, { playerId: id, dt: newMsg.sendDt });
		}

		let broadcastCfg = BroadcastLO.get(newMsg.broadcastId);
		if (broadcastCfg && broadcastCfg.show != SystemMessageShow_Common_Enum.ChatChannel) {
			let broadcastVo = new ChatBroadcastPopInfoVo();
			broadcastVo.info = info;
			this.broadcastPopInfoQueue.add(broadcastVo);

			this.showBroadcastMsg();
		}

		this.dispatchEvent(ChatModuleEventType.NewMsg, info);

		this._addNewMsgNum(newMsg.channelType, 1);

		this.updateChatNotice();
		// let s2cInfo: SChatMsg_Chat_S2C = new SChatMsg_Chat_S2C();
		// s2cInfo.broadcastId = 44;
		// s2cInfo.channelType = 3;
		// s2cInfo.content = "";
		// s2cInfo.msgId = 4545;
		// s2cInfo.params = '[["马虎的卢克丽霞",173556,5],["狂野的啤酒",133567,5]]';
		// s2cInfo.sendDt = 1679593336;

		// let ChatDataInfo: ChatDataInfo = {
		// 	info: s2cInfo,
		// 	// textFlow: '<color=767883>恭喜</color><u><on click="onLinkJump" param="[2,133553,5]"><color=c78365>怪异的西比尔</color></on></u><color=767883>在高级召唤中获得</color><u><on click="onLinkJump" param="[2,41050110,4]"><color=#335a96>浩亦</color></on></u><color=767883>，真是鸿运当头！</color>',
		// 	textFlow: this.getTextFlow(s2cInfo),
		// 	type: 0,
		// };

		// let broadcastVo = new ChatBroadcastPopInfoVo();
		// broadcastVo.info = ChatDataInfo;
		// this.broadcastPopInfoQueue.add(broadcastVo);
		// this.showBroadcastMsg();
	}

	public isInServerBlackList(playerId: number) {
		return this.m_serverBlackList.indexOf(playerId) >= 0;
	}

	public chatLinkJump(item: any) {
		// 0=EChatJumpType 跳转模块还是弹窗 1=id视情况而定  2=type 一般是模块枚举
		try {
			switch (item[0]) {
				case EChatJumpType_Chat_Enum.JumpModule:
					this.jumpModule(item);
					break;
				case EChatJumpType_Chat_Enum.ShowInfo:
					this.showInfo(item);
					break;
				default:
					break;
			}
		} catch (e) {
			console.log(e);
		}
	}
	private showInfo(item: any) {
		// if (this.fightPy.isInFight) {
		//     this.log("战斗中无法跳转")
		//     return
		// }

		let id = item[1];
		let type = item[2];
		switch (type) {
			case EEntityType_Common_Enum.EEntityTypePlayer:
				this.showPlayerDetail(id);
				break;
			case EEntityType_Common_Enum.EEntityTypeHero:
				// JumpMgr.Ins.jumpTo(HeroDetailPanel, { code: id });
				break;
			case EEntityType_Common_Enum.EEntityTypeGuild:
				PopMgr.Ins.show(i18n("公会详情"));
				break;
			case EEntityType_Common_Enum.EEntityTypeMoney:
			case EEntityType_Common_Enum.EEntityTypeItem:
				let data: IEntityData = {
					code: id,
					type: type,
				};
				JumpMgr.Ins.jumpTo(ItemDetailView, { data: data, action: EntityActionType.Detial });
				break;

			default:
				return;
		}
	}

	private jumpModule(item: Array<number>) {
		// if (BattleModule.Ins.isInFight) {
		//     this.log("战斗中无法跳转")
		//     return
		// }

		let id = item[1];
		let moduleType = item[2];
		if (moduleType == MODULE_Common_Enum.GuildHall) {
			if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Guild, true).allow) {
				return;
			}
		} else {
			if (!UnlockMgr.Ins.checkPass(moduleType, true).allow) {
				return;
			}
		}
		switch (moduleType) {
			case MODULE_Common_Enum.GuildHall: {
				if (GuildModule.Ins.playerGuild.position != EGuildPositionType_Guild_Enum.EGuildPositionTypeNone) {
					PopMgr.Ins.show(i18n("您已经加入卡修团"));
					return;
				}

				for (let i = 0, len = GuildModule.Ins.myselfApplicationList.length; i < len; i++) {
					let guildInfoTemp = GuildModule.Ins.myselfApplicationList.get(i);
					if (guildInfoTemp.id == id) {
						PopMgr.Ins.show(i18n("已经申请加入该卡修团"));
						return;
					}
				}

				let guildInfo: GuildBaseInfo_GameDef_S2C = null;
				for (let i = 0, len = GuildModule.Ins.guildInfo.length; i < len; i++) {
					let guildInfoTemp = GuildModule.Ins.guildInfo.get(i);
					if (guildInfoTemp.id == id) {
						guildInfo = guildInfoTemp;
						break;
					}
				}
				let c2s: GuildOperation_Guild_C2S = new GuildOperation_Guild_C2S();
				c2s.id = id;
				c2s.operationType = EGuildOperationType_Guild_Enum.Join;

				if (null == guildInfo) {
					PopMgr.Ins.show(i18n("找不到该公会"));
					return;
				}
				GuildProxy.Ins.GuildOperationRequest(c2s, [c2s, guildInfo, true]);
				return;
			}
			case MODULE_Common_Enum.TeamExpedition:
				// TeamExpeditionModule.Ins.handleChatLink(item);
				return;
			case MODULE_Common_Enum.Mimesis:
				// NewTeamExpeditionModule.Ins.handleChatLink(item);
				return;
			default: {
				JumpMgr.Ins.jumpTo(moduleType);
			}
		}
		UIMgr.Ins.close(ChatMainPanel);
	}

	public showBroadcastMsg() {
		if (this.broadcastPopInfoQueue.length <= 0) {
			return;
		}

		ChatModule.Ins.dispatchEvent(ChatModuleEventType.ShowBroadcastMsg);
		UIMgr.Ins.open(ChatBroadcastMsgView, UILayerType.Post);
	}

	showPlayerDetail(playerId: number) {
		if (playerId) {
			if (playerId != PlayerModule.Ins.playerInfo.playerId) {
				JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: playerId });
			} else {
				JumpMgr.Ins.jumpTo(PlayerInfoPanel);
			}
		}
	}

	/**
	 * 敏感词检测
	 * @param content
	 * @param handler
	 */
	public sensitiveCheck(content: string, handler: (err: Error, context: string, args?: any[]) => void, args?: any[]) {
		// 聊天监控
		let argsDic = new Dictionary<string, string>();
		argsDic.add("tm", TimerManager.Ins.getServerTime() * 1000 + "");
		argsDic.add("role_id", PlayerModule.Ins.playerInfo.playerId + "");
		argsDic.add("role_name", PlayerModule.Ins.playerInfo.name);
		argsDic.add("server_id", AgentMgr.Ins.selectServer.s_id + "");
		argsDic.add("server_name", AgentMgr.Ins.serverName);
		argsDic.add("where", "1");
		argsDic.add("role_level", PlayerModule.Ins.playerInfo.level + "");
		argsDic.add("openid", AgentMgr.Ins.account);
		argsDic.add("content", content);
		argsDic.add("vip_level", PlayerModule.Ins.playerVip.vipLevel + "");
		argsDic.add("amt", PlayerModule.Ins.playerVip.rechargeInfo.totalMoney + "");
		argsDic.add("app_id", AgentMgr.Ins.app_id);
		argsDic.add("cch_id", AgentMgr.Ins.cch_id);
		argsDic.add("device_id", AgentMgr.Ins.package_id);
		argsDic.add("platform", AgentMgr.Ins.platform);
		// argsDic.add("device_id", "com.flamingo.xxl.x7.feiqu");
		// argsDic.add("app_id", 102004 + "");
		// argsDic.add("cch_id", 219 + "");
		// HttpMgr.Ins.get("https://api-wzlr.digitalzn.cn/sy_api/xh_reportChatApi.php", handler, argsDic, args);

		let host = AgentConfig.Ins.getHost(HostType.GameCenter).replace("game_api", "xh_reportChatApi");
		HttpMgr.Ins.get(host, handler, argsDic, args);
	}

	public updateChatNotice() {
		NoticeMgr.Ins.updateNotice(NoticeType.ChatHangupView);
		NoticeMgr.Ins.updateNotice(NoticeType.ChatSamserverChannel);
		NoticeMgr.Ins.updateNotice(NoticeType.ChatGuildChannel);
		NoticeMgr.Ins.updateNotice(NoticeType.ChatZoneChannel);
	}

	private _addNewMsgNum(channelType: EChatChannelType_Chat_Enum, value: number = 1) {
		if (this._newMsgNum.contains(channelType)) {
			let num = this._newMsgNum.getValue(channelType);
			this._newMsgNum.setValue(channelType, num + value);
		} else {
			value = value < 0 ? 0 : value;
			this._newMsgNum.add(channelType, value);
		}

		UserCacheMgr.Ins.saveData(this.ChatNewMsgCache, this._newMsgNum);
	}

	private checkChatHangupView() {
		return this._newMsgNum.getValue(EChatChannelType_Chat_Enum.EChatChannelTypeGuild) || false;
	}

	private checkSamserverChannel() {
		if (UIMgr.Ins.isOpen(ChatView) && this._curChannel == EChatChannelType_Chat_Enum.SameServer) {
			let num = this._newMsgNum.getValue(EChatChannelType_Chat_Enum.SameServer) || 0;
			this._addNewMsgNum(EChatChannelType_Chat_Enum.SameServer, -num);
			return false;
		}

		return this._newMsgNum.getValue(EChatChannelType_Chat_Enum.SameServer) || false;
	}

	private checkGuildChannel() {
		if (UIMgr.Ins.isOpen(ChatView) && this._curChannel == EChatChannelType_Chat_Enum.EChatChannelTypeGuild) {
			let num = this._newMsgNum.getValue(EChatChannelType_Chat_Enum.EChatChannelTypeGuild) || 0;
			this._addNewMsgNum(EChatChannelType_Chat_Enum.EChatChannelTypeGuild, -num);
			return false;
		}

		return this._newMsgNum.getValue(EChatChannelType_Chat_Enum.EChatChannelTypeGuild) || false;
	}

	private checkChatZoneChannel() {
		if (UIMgr.Ins.isOpen(ChatView) && this._curChannel == EChatChannelType_Chat_Enum.EChatChannelTypeZone) {
			let num = this._newMsgNum.getValue(EChatChannelType_Chat_Enum.EChatChannelTypeZone) || 0;
			this._addNewMsgNum(EChatChannelType_Chat_Enum.EChatChannelTypeZone, -num);
			return false;
		}

		return this._newMsgNum.getValue(EChatChannelType_Chat_Enum.EChatChannelTypeZone) || false;
	}
}
