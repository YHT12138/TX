// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { GuildModule } from "../../module/guild/GuildModule";
import { GuildModuleEventType } from "../../module/guild/types/GuildModuleEventType";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { GetDailyActNumRewardR_Guild_S2C, GetDailyActNumReward_Guild_C2S, ModifyRequireR_Guild_S2C, ModifyRequire_Guild_C2S, GetMultiGuildBaseInfosR_Guild_S2C, GetMultiGuildBaseInfos_Guild_C2S, ChangeNameR_Guild_S2C, ChangeName_Guild_C2S, GetGuildBaseInfoR_Guild_S2C, GetGuildBaseInfo_Guild_C2S, SendJoinGuildInvitationR_Guild_S2C, SendJoinGuildInvitation_Guild_C2S, GuildUpdateP_Guild_S2C, ChangeAvatarR_Guild_S2C, ChangeAvatar_Guild_C2S, GetApplyListR_Guild_S2C, GetApplyList_Guild_C2S, GetApplyGuildR_Guild_S2C, GetApplyGuild_Guild_C2S, GetMemberListR_Guild_S2C, GetMemberList_Guild_C2S, CreateGuildR_Guild_S2C, CreateGuild_Guild_C2S, SearchGuildR_Guild_S2C, SearchGuild_Guild_C2S, GuildDevoteR_Guild_S2C, GuildDevote_Guild_C2S, GuildOperationR_Guild_S2C, GuildOperation_Guild_C2S, SetNoticeR_Guild_S2C, SetNotice_Guild_C2S, GetGuildListR_Guild_S2C, GetGuildList_Guild_C2S, GetPlayerGuildR_Guild_S2C, GetPlayerGuild_Guild_C2S, GuildMember_Guild_S2C, PlayerGuild_Guild_S2C, GuildDetail_Guild_S2C, Apply_Guild_S2C, SGuildActionLog_Guild_S2C, GetGuildActionLogL_Guild_C2S, GetGuildActionLogLR_Guild_S2C, GuildActionLogP_Guild_S2C, GetGuildMemberList_Guild_C2S, GetGuildMemberListR_Guild_S2C, GuildAvatarIconEx_Guild_S2C, GetGuildBaseAndMembers_Guild_C2S, GetGuildBaseAndMembersR_Guild_S2C } from "../proto/GuildProto";
import { GuildDefine } from "../define/GuildDefine";


export class GuildProxy {
	private static m_Ins:GuildProxy;
	public static get Ins():GuildProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new GuildProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 12;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "GuildProxy");
		this._s.register(this._m, 1, "Apply", Apply_Guild_S2C, GuildDefine.Apply_Guild_S2C_Def);
		this._s.register(this._m, 2, "GuildDetail", GuildDetail_Guild_S2C, GuildDefine.GuildDetail_Guild_S2C_Def);
		this._s.register(this._m, 3, "PlayerGuild", PlayerGuild_Guild_S2C, GuildDefine.PlayerGuild_Guild_S2C_Def);
		this._s.register(this._m, 4, "GuildMember", GuildMember_Guild_S2C, GuildDefine.GuildMember_Guild_S2C_Def);
		this._s.register(this._m, 5, "GetPlayerGuild", GetPlayerGuild_Guild_C2S, null);
		this._s.register(this._m, 6, "GetPlayerGuildR", GetPlayerGuildR_Guild_S2C, GuildDefine.GetPlayerGuildR_Guild_S2C_Def, this.GetPlayerGuildRResponse.bind(this));
		this._s.register(this._m, 7, "GetGuildList", GetGuildList_Guild_C2S, null);
		this._s.register(this._m, 8, "GetGuildListR", GetGuildListR_Guild_S2C, GuildDefine.GetGuildListR_Guild_S2C_Def, this.GetGuildListRResponse.bind(this));
		this._s.register(this._m, 9, "SetNotice", SetNotice_Guild_C2S, GuildDefine.SetNotice_Guild_C2S_Def);
		this._s.register(this._m, 10, "SetNoticeR", SetNoticeR_Guild_S2C, GuildDefine.SetNoticeR_Guild_S2C_Def, this.SetNoticeRResponse.bind(this));
		this._s.register(this._m, 11, "GuildOperation", GuildOperation_Guild_C2S, GuildDefine.GuildOperation_Guild_C2S_Def);
		this._s.register(this._m, 12, "GuildOperationR", GuildOperationR_Guild_S2C, GuildDefine.GuildOperationR_Guild_S2C_Def, this.GuildOperationRResponse.bind(this));
		this._s.register(this._m, 13, "GuildDevote", GuildDevote_Guild_C2S, null);
		this._s.register(this._m, 14, "GuildDevoteR", GuildDevoteR_Guild_S2C, GuildDefine.GuildDevoteR_Guild_S2C_Def, this.GuildDevoteRResponse.bind(this));
		this._s.register(this._m, 15, "SearchGuild", SearchGuild_Guild_C2S, GuildDefine.SearchGuild_Guild_C2S_Def);
		this._s.register(this._m, 16, "SearchGuildR", SearchGuildR_Guild_S2C, GuildDefine.SearchGuildR_Guild_S2C_Def, this.SearchGuildRResponse.bind(this));
		this._s.register(this._m, 17, "CreateGuild", CreateGuild_Guild_C2S, GuildDefine.CreateGuild_Guild_C2S_Def);
		this._s.register(this._m, 18, "CreateGuildR", CreateGuildR_Guild_S2C, GuildDefine.CreateGuildR_Guild_S2C_Def, this.CreateGuildRResponse.bind(this));
		this._s.register(this._m, 19, "GetMemberList", GetMemberList_Guild_C2S, null);
		this._s.register(this._m, 20, "GetMemberListR", GetMemberListR_Guild_S2C, GuildDefine.GetMemberListR_Guild_S2C_Def, this.GetMemberListRResponse.bind(this));
		this._s.register(this._m, 21, "GetApplyGuild", GetApplyGuild_Guild_C2S, null);
		this._s.register(this._m, 22, "GetApplyGuildR", GetApplyGuildR_Guild_S2C, GuildDefine.GetApplyGuildR_Guild_S2C_Def, this.GetApplyGuildRResponse.bind(this));
		this._s.register(this._m, 23, "GetApplyList", GetApplyList_Guild_C2S, null);
		this._s.register(this._m, 24, "GetApplyListR", GetApplyListR_Guild_S2C, GuildDefine.GetApplyListR_Guild_S2C_Def, this.GetApplyListRResponse.bind(this));
		this._s.register(this._m, 25, "ChangeAvatar", ChangeAvatar_Guild_C2S, GuildDefine.ChangeAvatar_Guild_C2S_Def);
		this._s.register(this._m, 26, "ChangeAvatarR", ChangeAvatarR_Guild_S2C, GuildDefine.ChangeAvatarR_Guild_S2C_Def, this.ChangeAvatarRResponse.bind(this));
		this._s.register(this._m, 27, "GuildUpdateP", GuildUpdateP_Guild_S2C, GuildDefine.GuildUpdateP_Guild_S2C_Def, this.GuildUpdatePPush.bind(this));
		this._s.register(this._m, 28, "SendJoinGuildInvitation", SendJoinGuildInvitation_Guild_C2S, null);
		this._s.register(this._m, 29, "SendJoinGuildInvitationR", SendJoinGuildInvitationR_Guild_S2C, GuildDefine.SendJoinGuildInvitationR_Guild_S2C_Def, this.SendJoinGuildInvitationRResponse.bind(this));
		this._s.register(this._m, 30, "GetGuildBaseInfo", GetGuildBaseInfo_Guild_C2S, GuildDefine.GetGuildBaseInfo_Guild_C2S_Def);
		this._s.register(this._m, 31, "GetGuildBaseInfoR", GetGuildBaseInfoR_Guild_S2C, GuildDefine.GetGuildBaseInfoR_Guild_S2C_Def, this.GetGuildBaseInfoRResponse.bind(this));
		this._s.register(this._m, 32, "ChangeName", ChangeName_Guild_C2S, GuildDefine.ChangeName_Guild_C2S_Def);
		this._s.register(this._m, 33, "ChangeNameR", ChangeNameR_Guild_S2C, GuildDefine.ChangeNameR_Guild_S2C_Def, this.ChangeNameRResponse.bind(this));
		this._s.register(this._m, 34, "GetMultiGuildBaseInfos", GetMultiGuildBaseInfos_Guild_C2S, GuildDefine.GetMultiGuildBaseInfos_Guild_C2S_Def);
		this._s.register(this._m, 35, "GetMultiGuildBaseInfosR", GetMultiGuildBaseInfosR_Guild_S2C, GuildDefine.GetMultiGuildBaseInfosR_Guild_S2C_Def, this.GetMultiGuildBaseInfosRResponse.bind(this));
		this._s.register(this._m, 36, "ModifyRequire", ModifyRequire_Guild_C2S, GuildDefine.ModifyRequire_Guild_C2S_Def);
		this._s.register(this._m, 37, "ModifyRequireR", ModifyRequireR_Guild_S2C, GuildDefine.ModifyRequireR_Guild_S2C_Def, this.ModifyRequireRResponse.bind(this));
		this._s.register(this._m, 38, "GetDailyActNumReward", GetDailyActNumReward_Guild_C2S, GuildDefine.GetDailyActNumReward_Guild_C2S_Def);
		this._s.register(this._m, 39, "GetDailyActNumRewardR", GetDailyActNumRewardR_Guild_S2C, GuildDefine.GetDailyActNumRewardR_Guild_S2C_Def, this.GetDailyActNumRewardRResponse.bind(this));
		this._s.register(this._m, 40, "SGuildActionLog", SGuildActionLog_Guild_S2C, GuildDefine.SGuildActionLog_Guild_S2C_Def);
		this._s.register(this._m, 41, "GetGuildActionLogL", GetGuildActionLogL_Guild_C2S, null);
		this._s.register(this._m, 42, "GetGuildActionLogLR", GetGuildActionLogLR_Guild_S2C, GuildDefine.GetGuildActionLogLR_Guild_S2C_Def, this.GetGuildActionLogLRResponse.bind(this));
		this._s.register(this._m, 43, "GuildActionLogP", GuildActionLogP_Guild_S2C, GuildDefine.GuildActionLogP_Guild_S2C_Def, this.GuildActionLogPPush.bind(this));
		this._s.register(this._m, 44, "GetGuildMemberList", GetGuildMemberList_Guild_C2S, GuildDefine.GetGuildMemberList_Guild_C2S_Def);
		this._s.register(this._m, 45, "GetGuildMemberListR", GetGuildMemberListR_Guild_S2C, GuildDefine.GetGuildMemberListR_Guild_S2C_Def, this.GetGuildMemberListRResponse.bind(this));
		this._s.register(this._m, 46, "GuildAvatarIconEx", GuildAvatarIconEx_Guild_S2C, GuildDefine.GuildAvatarIconEx_Guild_S2C_Def);
		this._s.register(this._m, 47, "GetGuildBaseAndMembers", GetGuildBaseAndMembers_Guild_C2S, GuildDefine.GetGuildBaseAndMembers_Guild_C2S_Def);
		this._s.register(this._m, 48, "GetGuildBaseAndMembersR", GetGuildBaseAndMembersR_Guild_S2C, GuildDefine.GetGuildBaseAndMembersR_Guild_S2C_Def, this.GetGuildBaseAndMembersRResponse.bind(this));
	}
	//获取公会信息		
	public GetPlayerGuildRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	//获取公会列表列表		
	public GetGuildListRequest(args?:any[]) {
		this._s.send(this._m, 7, null, args);
	}

	//设置公告		
	public SetNoticeRequest(c2s:SetNotice_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	//公会操作		
	public GuildOperationRequest(c2s:GuildOperation_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	//捐献		
	public GuildDevoteRequest(args?:any[]) {
		this._s.send(this._m, 13, null, args);
	}

	//搜索		
	public SearchGuildRequest(c2s:SearchGuild_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	//创建公会		
	public CreateGuildRequest(c2s:CreateGuild_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 17, c2s, args);
	}

	//获取成员列表		
	public GetMemberListRequest(args?:any[]) {
		this._s.send(this._m, 19, null, args);
	}

	//获取申请的公会列表		
	public GetApplyGuildRequest(args?:any[]) {
		this._s.send(this._m, 21, null, args);
	}

	//获取申请的玩家列表		
	public GetApplyListRequest(args?:any[]) {
		this._s.send(this._m, 23, null, args);
	}

	// 修改公会头像		
	public ChangeAvatarRequest(c2s:ChangeAvatar_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	public SendJoinGuildInvitationRequest(args?:any[]) {
		this._s.send(this._m, 28, null, args);
	}

	public GetGuildBaseInfoRequest(c2s:GetGuildBaseInfo_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 30, c2s, args);
	}

	// 改名		
	public ChangeNameRequest(c2s:ChangeName_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 32, c2s, args);
	}

	public GetMultiGuildBaseInfosRequest(c2s:GetMultiGuildBaseInfos_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 34, c2s, args);
	}

	// 更改加入要求(todo: 要求结构整合)		
	public ModifyRequireRequest(c2s:ModifyRequire_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 36, c2s, args);
	}

	//公会操作		
	public GetDailyActNumRewardRequest(c2s:GetDailyActNumReward_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 38, c2s, args);
	}

	// 获取公会动态日志		
	public GetGuildActionLogLRequest(args?:any[]) {
		this._s.send(this._m, 41, null, args);
	}

	public GetGuildMemberListRequest(c2s:GetGuildMemberList_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 44, c2s, args);
	}

	public GetGuildBaseAndMembersRequest(c2s:GetGuildBaseAndMembers_Guild_C2S, args?:any[]) {
		this._s.send(this._m, 47, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	// 蝶屋动态日志下推（增量）
	private GuildActionLogPPush(s2c:GuildActionLogP_Guild_S2C, args:any[]) {
		let module = GuildModule.Ins;
		module.logL.add(s2c.log);
		module.dispatchEvent(GuildModuleEventType.GuildLogUpdate);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetDailyActNumRewardRResponse(s2c:GetDailyActNumRewardR_Guild_S2C, args:any[], cmd:number = 39) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);

		let module: GuildModule = GuildModule.Ins;
		module.playerGuild = s2c.playerGuild;
		module.dispatchEvent(GuildModuleEventType.GetDailyActNumRewardRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPlayerGuildRResponse(s2c:GetPlayerGuildR_Guild_S2C, args:any[], cmd:number = 6) {
		let module: GuildModule = GuildModule.Ins;
		module.playerGuild = s2c.playerGuild ? s2c.playerGuild : undefined;
		module.playerGuildDetail = s2c.guildDetail ? s2c.guildDetail : undefined;
		module.dispatchEvent(GuildModuleEventType.GetPlayerGuildRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildListRResponse(s2c:GetGuildListR_Guild_S2C, args:any[], cmd:number = 8) {
		let module = GuildModule.Ins;
		module.guildInfo = s2c.guildList;
		module.dispatchEvent(GuildModuleEventType.GetGuildListRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SetNoticeRResponse(s2c:SetNoticeR_Guild_S2C, args:any[], cmd:number = 10) {
		let module = GuildModule.Ins;
		module.playerGuildDetail = s2c.guildDetail;
		module.dispatchEvent(GuildModuleEventType.SetNoticeRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GuildOperationRResponse(s2c:GuildOperationR_Guild_S2C, args:any[], cmd:number = 12) {
		let module = GuildModule.Ins;
		module.operationHandle(s2c, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GuildDevoteRResponse(s2c:GuildDevoteR_Guild_S2C, args:any[], cmd:number = 14) {
		let module = GuildModule.Ins;
		module.playerGuild = s2c.playerGuild;

		module.dispatchEvent(GuildModuleEventType.GuildDevoteRResponse);

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SearchGuildRResponse(s2c:SearchGuildR_Guild_S2C, args:any[], cmd:number = 16) {
		let module: GuildModule = GuildModule.Ins;
		module.dispatchEvent(GuildModuleEventType.SearchGuildRResponse, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CreateGuildRResponse(s2c:CreateGuildR_Guild_S2C, args:any[], cmd:number = 18) {
		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, null);

		let module: GuildModule = GuildModule.Ins;
		module.playerGuild = s2c.playerGuild;
		module.playerGuildDetail = s2c.guildDetail;
		module.dispatchEvent(GuildModuleEventType.CreateGuildRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMemberListRResponse(s2c:GetMemberListR_Guild_S2C, args:any[], cmd:number = 20) {
		let module: GuildModule = GuildModule.Ins;
		module.memberList = s2c.memberList;
		module.dispatchEvent(GuildModuleEventType.GetMemberListRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetApplyGuildRResponse(s2c:GetApplyGuildR_Guild_S2C, args:any[], cmd:number = 22) {
		let module: GuildModule = GuildModule.Ins;
		module.myselfApplicationList = s2c.guildList;
		module.dispatchEvent(GuildModuleEventType.GetApplyGuildRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetApplyListRResponse(s2c:GetApplyListR_Guild_S2C, args:any[], cmd:number = 24) {
		let module: GuildModule = GuildModule.Ins;
		module.applyList = s2c.applyList;
		module.dispatchEvent(GuildModuleEventType.GetApplyListRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeAvatarRResponse(s2c:ChangeAvatarR_Guild_S2C, args:any[], cmd:number = 26) {
		let module: GuildModule = GuildModule.Ins;
		module.playerGuildDetail = s2c.guildDetail;
		module.dispatchEvent(GuildModuleEventType.ChangeAvatarRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//下推蝶屋更新类型
	private GuildUpdatePPush(s2c:GuildUpdateP_Guild_S2C, args:any[]) {
		let module: GuildModule = GuildModule.Ins;
		module.guildUpdate(s2c, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SendJoinGuildInvitationRResponse(s2c:SendJoinGuildInvitationR_Guild_S2C, args:any[], cmd:number = 29) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildBaseInfoRResponse(s2c:GetGuildBaseInfoR_Guild_S2C, args:any[], cmd:number = 31) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeNameRResponse(s2c:ChangeNameR_Guild_S2C, args:any[], cmd:number = 33) {
		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);

		let module = GuildModule.Ins;
		module.playerGuildDetail = s2c.guildDetail;
		module.dispatchEvent(GuildModuleEventType.ChangeNameRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMultiGuildBaseInfosRResponse(s2c:GetMultiGuildBaseInfosR_Guild_S2C, args:any[], cmd:number = 35) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ModifyRequireRResponse(s2c:ModifyRequireR_Guild_S2C, args:any[], cmd:number = 37) {
		let module = GuildModule.Ins;
		module.playerGuildDetail = s2c.guildDetail;
		module.dispatchEvent(GuildModuleEventType.ModifyRequireRResponse);
	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildActionLogLRResponse(s2c:GetGuildActionLogLR_Guild_S2C, args:any[], cmd:number = 42) {
		let module = GuildModule.Ins;
		if (s2c.logL) {
			module.logL = s2c.logL;
			module.dispatchEvent(GuildModuleEventType.GuildLogUpdate);
		}
	} /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildMemberListRResponse(s2c:GetGuildMemberListR_Guild_S2C, args:any[], cmd:number = 45) {
		let module = GuildModule.Ins;
		module.dispatchEvent(GuildModuleEventType.GetGuildMemberListRResponse, s2c.memberList);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildBaseAndMembersRResponse(s2c:GetGuildBaseAndMembersR_Guild_S2C, args:any[], cmd:number = 48) {


		GuildModule.Ins.dispatchEvent(GuildModuleEventType.GetGuildBaseAndMembersRResponse, s2c);

	}
}