// 此代码自动生成,只允许修改处理方法. @version:24;
import { ChatTeamInfoP_Chat_S2C, ServerBlackListP_Chat_S2C, GetServerBlackListR_Chat_S2C, GetServerBlackList_Chat_C2S, DeleteChatMsgP_Chat_S2C, RemoveChatListR_Chat_S2C, RemoveChatList_Chat_C2S, AddChatListR_Chat_S2C, AddChatList_Chat_C2S, ReadMsgR_Chat_S2C, ReadMsg_Chat_C2S, BroadcastP_Chat_S2C, NewMessageP_Chat_S2C, SendMessageR_Chat_S2C, SendMessage_Chat_C2S, GetChatListR_Chat_S2C, GetChatList_Chat_C2S, ChatListInfo_Chat_S2C, SChatMsg_Chat_S2C } from "../proto/ChatProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { List } from "../../extension/basecore/List";
import { ChatModule } from "../../module/chat/ChatModule";
import { ChatDefine } from "../define/ChatDefine";
import { PlayerModule } from "../../module/player/PlayerModule";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { ChatTypeMap, PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";


export class ChatProxy {
	private static m_Ins:ChatProxy;
	public static get Ins():ChatProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ChatProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 10;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ChatProxy");
		this._s.register(this._m, 1, "SChatMsg", SChatMsg_Chat_S2C, ChatDefine.SChatMsg_Chat_S2C_Def);
		this._s.register(this._m, 2, "ChatListInfo", ChatListInfo_Chat_S2C, ChatDefine.ChatListInfo_Chat_S2C_Def);
		this._s.register(this._m, 3, "GetChatList", GetChatList_Chat_C2S, ChatDefine.GetChatList_Chat_C2S_Def);
		this._s.register(this._m, 4, "GetChatListR", GetChatListR_Chat_S2C, ChatDefine.GetChatListR_Chat_S2C_Def, this.GetChatListRResponse.bind(this));
		this._s.register(this._m, 5, "SendMessage", SendMessage_Chat_C2S, ChatDefine.SendMessage_Chat_C2S_Def);
		this._s.register(this._m, 6, "SendMessageR", SendMessageR_Chat_S2C, ChatDefine.SendMessageR_Chat_S2C_Def, this.SendMessageRResponse.bind(this));
		this._s.register(this._m, 7, "NewMessageP", NewMessageP_Chat_S2C, ChatDefine.NewMessageP_Chat_S2C_Def, this.NewMessagePPush.bind(this));
		this._s.register(this._m, 8, "BroadcastP", BroadcastP_Chat_S2C, ChatDefine.BroadcastP_Chat_S2C_Def, this.BroadcastPPush.bind(this));
		this._s.register(this._m, 9, "ReadMsg", ReadMsg_Chat_C2S, ChatDefine.ReadMsg_Chat_C2S_Def);
		this._s.register(this._m, 10, "ReadMsgR", ReadMsgR_Chat_S2C, ChatDefine.ReadMsgR_Chat_S2C_Def, this.ReadMsgRResponse.bind(this));
		this._s.register(this._m, 11, "AddChatList", AddChatList_Chat_C2S, ChatDefine.AddChatList_Chat_C2S_Def);
		this._s.register(this._m, 12, "AddChatListR", AddChatListR_Chat_S2C, ChatDefine.AddChatListR_Chat_S2C_Def, this.AddChatListRResponse.bind(this));
		this._s.register(this._m, 13, "RemoveChatList", RemoveChatList_Chat_C2S, ChatDefine.RemoveChatList_Chat_C2S_Def);
		this._s.register(this._m, 14, "RemoveChatListR", RemoveChatListR_Chat_S2C, ChatDefine.RemoveChatListR_Chat_S2C_Def, this.RemoveChatListRResponse.bind(this));
		this._s.register(this._m, 15, "DeleteChatMsgP", DeleteChatMsgP_Chat_S2C, ChatDefine.DeleteChatMsgP_Chat_S2C_Def, this.DeleteChatMsgPPush.bind(this));
		this._s.register(this._m, 16, "GetServerBlackList", GetServerBlackList_Chat_C2S, null);
		this._s.register(this._m, 17, "GetServerBlackListR", GetServerBlackListR_Chat_S2C, ChatDefine.GetServerBlackListR_Chat_S2C_Def, this.GetServerBlackListRResponse.bind(this));
		this._s.register(this._m, 18, "ServerBlackListP", ServerBlackListP_Chat_S2C, ChatDefine.ServerBlackListP_Chat_S2C_Def, this.ServerBlackListPPush.bind(this));
		this._s.register(this._m, 19, "ChatTeamInfoP", ChatTeamInfoP_Chat_S2C, ChatDefine.ChatTeamInfoP_Chat_S2C_Def, this.ChatTeamInfoPPush.bind(this));
	}
	public GetChatListRequest(c2s:GetChatList_Chat_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 发送消息		
	public SendMessageRequest(c2s:SendMessage_Chat_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 私聊消息已读		
	public ReadMsgRequest(c2s:ReadMsg_Chat_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	public AddChatListRequest(c2s:AddChatList_Chat_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	public RemoveChatListRequest(c2s:RemoveChatList_Chat_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	public GetServerBlackListRequest(args?:any[]) {
		this._s.send(this._m, 16, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetChatListRResponse(s2c:GetChatListR_Chat_S2C, args:any[], cmd:number = 4) {
		if (s2c.messageList) ChatModule.Ins.SetMessageList(args[0], s2c.messageList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SendMessageRResponse(s2c:SendMessageR_Chat_S2C, args:any[], cmd:number = 6) {
		// ChatModule.Ins.dispatchEvent(ChatModuleEventType.SendMessageRResponse);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推新消息
	private NewMessagePPush(s2c:NewMessageP_Chat_S2C, args:any[]) {
		if (!s2c || !s2c.message) {
			return;
		}

		ChatModule.Ins.AddNewMsg(s2c.message);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 广播
	private BroadcastPPush(s2c:BroadcastP_Chat_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReadMsgRResponse(s2c:ReadMsgR_Chat_S2C, args:any[], cmd:number = 10) {
		
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AddChatListRResponse(s2c:AddChatListR_Chat_S2C, args:any[], cmd:number = 12) {
		// ChatModule.Ins.SetPrivateChatList(s2c.chatList);
		// if (args[0] && typeof args[0] == "function") {
		// 	args[0]();
		// }
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RemoveChatListRResponse(s2c:RemoveChatListR_Chat_S2C, args:any[], cmd:number = 14) {
		// ChatModule.Ins.SetPrivateChatList(s2c.chatList || new List());
		// ChatModule.Ins.dispatchEvent(ChatModuleEventType.RemovePrivateTalk);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DeleteChatMsgPPush(s2c:DeleteChatMsgP_Chat_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetServerBlackListRResponse(s2c:GetServerBlackListR_Chat_S2C, args:any[], cmd:number = 17) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ServerBlackListPPush(s2c:ServerBlackListP_Chat_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//组队聊天状态下推
	private ChatTeamInfoPPush(s2c:ChatTeamInfoP_Chat_S2C, args:any[]) {}
}