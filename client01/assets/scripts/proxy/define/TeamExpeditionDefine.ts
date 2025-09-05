// 此代码自动生成,不要手动修改.
import { Team_GameDef_S2C, TeamMember_GameDef_S2C, BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { TeamInfo_TeamExpedition_S2C, TeamExpeditionChallengeInfo_TeamExpedition_S2C, TeamExpeditionBattleInfo_TeamExpedition_S2C, TeamExpeditionInfo_TeamExpedition_S2C, ApplyRecords_TeamExpedition_S2C, ApplyRecord_TeamExpedition_S2C, TeamExpeditionBattleEntityInfo_TeamExpedition_S2C, BattleInfo_TeamExpedition_S2C, TeamExpeditionBattleRecordHeroInfo_TeamExpedition_S2C, TeamExpeditionBattleRecordInfo_TeamExpedition_S2C, ScopeInfo_TeamExpedition_S2C, BattleRes_TeamExpedition_S2C, BattleRound_TeamExpedition_S2C } from "../proto/TeamExpeditionProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class TeamExpeditionDefine {
	
	public static TeamInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Team_GameDef_S2C});
		dic.add(2, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"lastRecruitDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static TeamExpeditionChallengeInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static TeamExpeditionInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		dic.add(3, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"hangUpStartDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(5, {n:"challengeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionChallengeInfo_TeamExpedition_S2C});
		dic.add(6, {n:"targeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(7, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionBattleInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static ApplyRecords_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"list", ft:PFType.Map, wt:PWType.Auto, bt:PBType.int64, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.int64});
		return dic;
	}
	
	public static GetTeamExpeditionInfo_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTeamExpeditionInfoR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"infos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionInfo_TeamExpedition_S2C});
		dic.add(3, {n:"applyRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ApplyRecords_TeamExpedition_S2C});
		dic.add(4, {n:"beInviteTeams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static GetTeamList_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTeamListR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static CreateTeam_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"hangUpSectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(5, {n:"password", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"isAutoAgree", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(7, {n:"isPublic", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static CreateTeamR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static DissolveTeam_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static DissolveTeamR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static ApplyTeam_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"isInvite", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(4, {n:"password", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ApplyTeamR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"applyTime", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static ApplyRecord_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"member", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamMember_GameDef_S2C});
		dic.add(2, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(3, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetApplyRecord_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetApplyRecordR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ApplyRecord_TeamExpedition_S2C});
		return dic;
	}
	
	public static AgreeMember_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static AgreeMemberR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		dic.add(3, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ApplyRecord_TeamExpedition_S2C});
		return dic;
	}
	
	public static RefuseMember_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RefuseMemberR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		dic.add(3, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ApplyRecord_TeamExpedition_S2C});
		return dic;
	}
	
	public static QuitTeam_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static QuitTeamR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static TickMember_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static TickMemberR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static RefuseInvite_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static RefuseInviteR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static ChangeFormation_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int64});
		dic.add(2, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChangeFormationR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static TransferLeader_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static TransferLeaderR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static SearchTeam_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SearchTeamR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static ApplyRecordP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"record", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ApplyRecord_TeamExpedition_S2C});
		return dic;
	}
	
	public static TeamExpeditionInfoP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionInfo_TeamExpedition_S2C});
		dic.add(2, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int64});
		return dic;
	}
	
	public static Challenge_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChallengeR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"players", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static TeamExpeditionAssistInfoP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionInfo_TeamExpedition_S2C});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static GetTeamExpeditionRewards_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTeamExpeditionRewardsR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionInfo_TeamExpedition_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static ClearApplyRecordP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static TeamExpeditionTeamListP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static GetPlayerTeamExpeditionInfo_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPlayerTeamExpeditionInfoR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static GetInviteFriendIds_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetInviteFriendIdsR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"canInviteList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int64});
		return dic;
	}
	
	public static GetInviteGuildPlayerIds_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetInviteGuildPlayerIdsR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"canInviteList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int64});
		return dic;
	}
	
	public static ModifyTeam_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"hangUpSectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"password", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"isAutoAgree", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static ModifyTeamR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static InviteFriend_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"invitePlayerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static InviteFriendR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BeInviteFriendP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"team", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static ApplyLeader_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ApplyLeaderR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static TeamExpeditionPartTeamListP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		dic.add(2, {n:"removeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int64});
		return dic;
	}
	
	public static TeamExpeditionBattleEntityInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"entityType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"life", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(4, {n:"lastAttackDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(5, {n:"typ", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"maxLife", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static TeamExpeditionBattleInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entityList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionBattleEntityInfo_TeamExpedition_S2C});
		dic.add(2, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"beginDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BattleInfo_TeamExpedition_S2C});
		dic.add(5, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattleInfoP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BattleInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static AttackCreepR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionBattleInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static TeamExpeditionBattleInfoP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionBattleInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static TeamExpeditionBattleRecordHeroInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"attrList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		return dic;
	}
	
	public static TeamExpeditionBattleRecordInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionBattleRecordHeroInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static TeamExpeditionBattleRecordInfoP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"recordList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamExpeditionBattleRecordInfo_TeamExpedition_S2C});
		dic.add(2, {n:"win", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static ScopeInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(2, {n:"typ", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattleRes_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entityId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"sourceId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"value", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(4, {n:"life", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(5, {n:"skillId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(6, {n:"scopeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ScopeInfo_TeamExpedition_S2C});
		dic.add(7, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattleRound_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"roundNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"resNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"roundRes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleRes_TeamExpedition_S2C});
		return dic;
	}
	
	public static BattleInfo_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"battleDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"rounds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleRound_TeamExpedition_S2C});
		dic.add(3, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static DispatchCmd_TeamExpedition_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"cmdArgs", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static DispatchCmdR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"cmdArgs", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static DispatchCmdP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"cmdArgs", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static RecruitR_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_TeamExpedition_S2C});
		return dic;
	}
	
	public static PlayerApplyListInfoP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"applyRecord", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ApplyRecords_TeamExpedition_S2C});
		return dic;
	}
	
	public static PlayerRemoveBeInviteTeamIdP_TeamExpedition_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"beInviteTeamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}

}