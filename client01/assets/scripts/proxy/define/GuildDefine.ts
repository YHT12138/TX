// 此代码自动生成,不要手动修改.
import { BaseInfo_GameDef_S2C, GuildBaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, GuildRequireInfo_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { GuildAvatarIconEx_Guild_S2C, PlayerGuild_Guild_S2C, GuildDetail_Guild_S2C, GuildMember_Guild_S2C, Apply_Guild_S2C, SGuildActionLog_Guild_S2C } from "../proto/GuildProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class GuildDefine {
	
	public static Apply_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"applyDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static GuildDetail_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guild", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		dic.add(2, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"lModifyDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(4, {n:"dailyActNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"weekActNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"fund", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"lSeventAct", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(8, {n:"exIcons", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildAvatarIconEx_Guild_S2C});
		dic.add(9, {n:"exAvatars", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildAvatarIconEx_Guild_S2C});
		dic.add(10, {n:"weekDevotes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PlayerGuild_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"lastQuitGuildDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(3, {n:"position", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"hDevoteTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"skill", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(8, {n:"dailyActNumTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(9, {n:"weekActNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GuildMember_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"position", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"weekActNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPlayerGuildR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"playerGuild", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerGuild_Guild_S2C});
		dic.add(3, {n:"guildDetail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildDetail_Guild_S2C});
		return dic;
	}
	
	public static GetGuildListR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"guildList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static SetNotice_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"notice", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SetNoticeR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"guildDetail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildDetail_Guild_S2C});
		return dic;
	}
	
	public static GuildOperation_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"operationType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static GuildOperationR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"playerGuild", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerGuild_Guild_S2C});
		dic.add(3, {n:"guildDetail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildDetail_Guild_S2C});
		return dic;
	}
	
	public static GuildDevoteR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"playerGuild", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerGuild_Guild_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static SearchGuild_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"key", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SearchGuildR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"guildList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static CreateGuild_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"icon", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"requireInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildRequireInfo_GameDef_S2C});
		dic.add(5, {n:"notice", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"inviteContent", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static CreateGuildR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"playerGuild", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerGuild_Guild_S2C});
		dic.add(3, {n:"guildDetail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildDetail_Guild_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetMemberListR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"memberList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildMember_Guild_S2C});
		return dic;
	}
	
	public static GetApplyGuildR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"guildList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static GetApplyListR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"applyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Apply_Guild_S2C});
		return dic;
	}
	
	public static ChangeAvatar_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"icon", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ChangeAvatarR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"guildDetail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildDetail_Guild_S2C});
		return dic;
	}
	
	public static GuildUpdateP_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"updateType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SendJoinGuildInvitationR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static GetGuildBaseInfo_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetGuildBaseInfoR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static ChangeName_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ChangeNameR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"guildDetail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildDetail_Guild_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetMultiGuildBaseInfos_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static GetMultiGuildBaseInfosR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static ModifyRequire_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"requireInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildRequireInfo_GameDef_S2C});
		dic.add(2, {n:"inviteContent", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ModifyRequireR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"guildDetail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildDetail_Guild_S2C});
		return dic;
	}
	
	public static GetDailyActNumReward_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetDailyActNumRewardR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"playerGuild", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerGuild_Guild_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static SGuildActionLog_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"logType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"args", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetGuildActionLogLR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"logL", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SGuildActionLog_Guild_S2C});
		return dic;
	}
	
	public static GuildActionLogP_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"log", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SGuildActionLog_Guild_S2C});
		return dic;
	}
	
	public static GetGuildMemberList_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetGuildMemberListR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"memberList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildMember_Guild_S2C});
		return dic;
	}
	
	public static GuildAvatarIconEx_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetGuildBaseAndMembers_Guild_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetGuildBaseAndMembersR_Guild_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		dic.add(3, {n:"memberList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildMember_Guild_S2C});
		return dic;
	}

}