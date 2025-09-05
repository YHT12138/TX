// 此代码自动生成,只允许修改处理方法. @version:24;
import { DispatchCmdP_TeamExpedition_S2C, DispatchCmdR_TeamExpedition_S2C, DispatchCmd_TeamExpedition_C2S, BattleInfo_TeamExpedition_S2C, BattleRound_TeamExpedition_S2C, BattleRes_TeamExpedition_S2C, ScopeInfo_TeamExpedition_S2C, TeamExpeditionBattleRecordInfoP_TeamExpedition_S2C, TeamExpeditionBattleRecordInfo_TeamExpedition_S2C, TeamExpeditionBattleRecordHeroInfo_TeamExpedition_S2C, TeamExpeditionBattleInfoP_TeamExpedition_S2C, AttackCreepR_TeamExpedition_S2C, AttackCreep_TeamExpedition_C2S, ApplyLeaderR_TeamExpedition_S2C, ApplyLeader_TeamExpedition_C2S, ModifyTeamR_TeamExpedition_S2C, ModifyTeam_TeamExpedition_C2S, GetInviteFriendIdsR_TeamExpedition_S2C, GetInviteFriendIds_TeamExpedition_C2S, GetPlayerTeamExpeditionInfoR_TeamExpedition_S2C, GetPlayerTeamExpeditionInfo_TeamExpedition_C2S, TeamExpeditionTeamListP_TeamExpedition_S2C, ClearApplyRecordP_TeamExpedition_S2C, GetTeamExpeditionRewardsR_TeamExpedition_S2C, GetTeamExpeditionRewards_TeamExpedition_C2S, TeamExpeditionAssistInfoP_TeamExpedition_S2C, ChallengeR_TeamExpedition_S2C, Challenge_TeamExpedition_C2S, TeamExpeditionInfoP_TeamExpedition_S2C, ApplyRecordP_TeamExpedition_S2C, SearchTeamR_TeamExpedition_S2C, SearchTeam_TeamExpedition_C2S, TransferLeaderR_TeamExpedition_S2C, TransferLeader_TeamExpedition_C2S, ChangeFormationR_TeamExpedition_S2C, ChangeFormation_TeamExpedition_C2S, TickMemberR_TeamExpedition_S2C, TickMember_TeamExpedition_C2S, QuitTeamR_TeamExpedition_S2C, QuitTeam_TeamExpedition_C2S, RefuseMemberR_TeamExpedition_S2C, RefuseMember_TeamExpedition_C2S, AgreeMemberR_TeamExpedition_S2C, AgreeMember_TeamExpedition_C2S, GetApplyRecordR_TeamExpedition_S2C, GetApplyRecord_TeamExpedition_C2S, ApplyRecord_TeamExpedition_S2C, ApplyTeamR_TeamExpedition_S2C, ApplyTeam_TeamExpedition_C2S, DissolveTeamR_TeamExpedition_S2C, DissolveTeam_TeamExpedition_C2S, CreateTeamR_TeamExpedition_S2C, CreateTeam_TeamExpedition_C2S, GetTeamListR_TeamExpedition_S2C, GetTeamList_TeamExpedition_C2S, GetTeamExpeditionInfoR_TeamExpedition_S2C, GetTeamExpeditionInfo_TeamExpedition_C2S, TeamExpeditionInfo_TeamExpedition_S2C, TeamExpeditionChallengeInfo_TeamExpedition_S2C, TeamInfo_TeamExpedition_S2C, TeamExpeditionPartTeamListP_TeamExpedition_S2C, TeamExpeditionBattleEntityInfo_TeamExpedition_S2C, TeamExpeditionBattleInfo_TeamExpedition_S2C, BattleInfoP_TeamExpedition_S2C, Recruit_TeamExpedition_C2S, RecruitR_TeamExpedition_S2C, InviteFriend_TeamExpedition_C2S, InviteFriendR_TeamExpedition_S2C, BeInviteFriendP_TeamExpedition_S2C, ApplyRecords_TeamExpedition_S2C, BeInviteList_TeamExpedition_S2C, BeInviteLists_TeamExpedition_S2C, RefuseInvite_TeamExpedition_C2S, RefuseInviteR_TeamExpedition_S2C, PlayerApplyListInfoP_TeamExpedition_S2C, PlayerBeInviteInfoP_TeamExpedition_S2C, PlayerRemoveBeInviteTeamIdP_TeamExpedition_S2C, GetInviteGuildPlayerIds_TeamExpedition_C2S, GetInviteGuildPlayerIdsR_TeamExpedition_S2C } from "../proto/TeamExpeditionProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { TeamExpeditionDefine } from "../define/TeamExpeditionDefine";
import { TeamExpeditionModule } from "../../module/TeamExpeditionModule/TeamExpeditionModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";


export class TeamExpeditionProxy {
	private static m_Ins:TeamExpeditionProxy;
	public static get Ins():TeamExpeditionProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new TeamExpeditionProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 48;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "TeamExpeditionProxy");
		this._s.register(this._m, 1, "TeamInfo", TeamInfo_TeamExpedition_S2C, TeamExpeditionDefine.TeamInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 2, "TeamExpeditionChallengeInfo", TeamExpeditionChallengeInfo_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionChallengeInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 3, "TeamExpeditionInfo", TeamExpeditionInfo_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 4, "ApplyRecords", ApplyRecords_TeamExpedition_S2C, TeamExpeditionDefine.ApplyRecords_TeamExpedition_S2C_Def);
		this._s.register(this._m, 5, "GetTeamExpeditionInfo", GetTeamExpeditionInfo_TeamExpedition_C2S, TeamExpeditionDefine.GetTeamExpeditionInfo_TeamExpedition_C2S_Def);
		this._s.register(this._m, 6, "GetTeamExpeditionInfoR", GetTeamExpeditionInfoR_TeamExpedition_S2C, TeamExpeditionDefine.GetTeamExpeditionInfoR_TeamExpedition_S2C_Def, this.GetTeamExpeditionInfoRResponse.bind(this));
		this._s.register(this._m, 7, "GetTeamList", GetTeamList_TeamExpedition_C2S, TeamExpeditionDefine.GetTeamList_TeamExpedition_C2S_Def);
		this._s.register(this._m, 8, "GetTeamListR", GetTeamListR_TeamExpedition_S2C, TeamExpeditionDefine.GetTeamListR_TeamExpedition_S2C_Def, this.GetTeamListRResponse.bind(this));
		this._s.register(this._m, 9, "CreateTeam", CreateTeam_TeamExpedition_C2S, TeamExpeditionDefine.CreateTeam_TeamExpedition_C2S_Def);
		this._s.register(this._m, 10, "CreateTeamR", CreateTeamR_TeamExpedition_S2C, TeamExpeditionDefine.CreateTeamR_TeamExpedition_S2C_Def, this.CreateTeamRResponse.bind(this));
		this._s.register(this._m, 11, "DissolveTeam", DissolveTeam_TeamExpedition_C2S, TeamExpeditionDefine.DissolveTeam_TeamExpedition_C2S_Def);
		this._s.register(this._m, 12, "DissolveTeamR", DissolveTeamR_TeamExpedition_S2C, TeamExpeditionDefine.DissolveTeamR_TeamExpedition_S2C_Def, this.DissolveTeamRResponse.bind(this));
		this._s.register(this._m, 13, "ApplyTeam", ApplyTeam_TeamExpedition_C2S, TeamExpeditionDefine.ApplyTeam_TeamExpedition_C2S_Def);
		this._s.register(this._m, 14, "ApplyTeamR", ApplyTeamR_TeamExpedition_S2C, TeamExpeditionDefine.ApplyTeamR_TeamExpedition_S2C_Def, this.ApplyTeamRResponse.bind(this));
		this._s.register(this._m, 15, "ApplyRecord", ApplyRecord_TeamExpedition_S2C, TeamExpeditionDefine.ApplyRecord_TeamExpedition_S2C_Def);
		this._s.register(this._m, 16, "GetApplyRecord", GetApplyRecord_TeamExpedition_C2S, TeamExpeditionDefine.GetApplyRecord_TeamExpedition_C2S_Def);
		this._s.register(this._m, 17, "GetApplyRecordR", GetApplyRecordR_TeamExpedition_S2C, TeamExpeditionDefine.GetApplyRecordR_TeamExpedition_S2C_Def, this.GetApplyRecordRResponse.bind(this));
		this._s.register(this._m, 18, "AgreeMember", AgreeMember_TeamExpedition_C2S, TeamExpeditionDefine.AgreeMember_TeamExpedition_C2S_Def);
		this._s.register(this._m, 19, "AgreeMemberR", AgreeMemberR_TeamExpedition_S2C, TeamExpeditionDefine.AgreeMemberR_TeamExpedition_S2C_Def, this.AgreeMemberRResponse.bind(this));
		this._s.register(this._m, 20, "RefuseMember", RefuseMember_TeamExpedition_C2S, TeamExpeditionDefine.RefuseMember_TeamExpedition_C2S_Def);
		this._s.register(this._m, 21, "RefuseMemberR", RefuseMemberR_TeamExpedition_S2C, TeamExpeditionDefine.RefuseMemberR_TeamExpedition_S2C_Def, this.RefuseMemberRResponse.bind(this));
		this._s.register(this._m, 22, "QuitTeam", QuitTeam_TeamExpedition_C2S, TeamExpeditionDefine.QuitTeam_TeamExpedition_C2S_Def);
		this._s.register(this._m, 23, "QuitTeamR", QuitTeamR_TeamExpedition_S2C, TeamExpeditionDefine.QuitTeamR_TeamExpedition_S2C_Def, this.QuitTeamRResponse.bind(this));
		this._s.register(this._m, 24, "TickMember", TickMember_TeamExpedition_C2S, TeamExpeditionDefine.TickMember_TeamExpedition_C2S_Def);
		this._s.register(this._m, 25, "TickMemberR", TickMemberR_TeamExpedition_S2C, TeamExpeditionDefine.TickMemberR_TeamExpedition_S2C_Def, this.TickMemberRResponse.bind(this));
		this._s.register(this._m, 26, "RefuseInvite", RefuseInvite_TeamExpedition_C2S, TeamExpeditionDefine.RefuseInvite_TeamExpedition_C2S_Def);
		this._s.register(this._m, 27, "RefuseInviteR", RefuseInviteR_TeamExpedition_S2C, TeamExpeditionDefine.RefuseInviteR_TeamExpedition_S2C_Def, this.RefuseInviteRResponse.bind(this));
		this._s.register(this._m, 28, "ChangeFormation", ChangeFormation_TeamExpedition_C2S, TeamExpeditionDefine.ChangeFormation_TeamExpedition_C2S_Def);
		this._s.register(this._m, 29, "ChangeFormationR", ChangeFormationR_TeamExpedition_S2C, TeamExpeditionDefine.ChangeFormationR_TeamExpedition_S2C_Def, this.ChangeFormationRResponse.bind(this));
		this._s.register(this._m, 30, "TransferLeader", TransferLeader_TeamExpedition_C2S, TeamExpeditionDefine.TransferLeader_TeamExpedition_C2S_Def);
		this._s.register(this._m, 31, "TransferLeaderR", TransferLeaderR_TeamExpedition_S2C, TeamExpeditionDefine.TransferLeaderR_TeamExpedition_S2C_Def, this.TransferLeaderRResponse.bind(this));
		this._s.register(this._m, 32, "SearchTeam", SearchTeam_TeamExpedition_C2S, TeamExpeditionDefine.SearchTeam_TeamExpedition_C2S_Def);
		this._s.register(this._m, 33, "SearchTeamR", SearchTeamR_TeamExpedition_S2C, TeamExpeditionDefine.SearchTeamR_TeamExpedition_S2C_Def, this.SearchTeamRResponse.bind(this));
		this._s.register(this._m, 34, "ApplyRecordP", ApplyRecordP_TeamExpedition_S2C, TeamExpeditionDefine.ApplyRecordP_TeamExpedition_S2C_Def, this.ApplyRecordPPush.bind(this));
		this._s.register(this._m, 35, "TeamExpeditionInfoP", TeamExpeditionInfoP_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionInfoP_TeamExpedition_S2C_Def, this.TeamExpeditionInfoPPush.bind(this));
		this._s.register(this._m, 36, "Challenge", Challenge_TeamExpedition_C2S, TeamExpeditionDefine.Challenge_TeamExpedition_C2S_Def);
		this._s.register(this._m, 37, "ChallengeR", ChallengeR_TeamExpedition_S2C, TeamExpeditionDefine.ChallengeR_TeamExpedition_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 38, "TeamExpeditionAssistInfoP", TeamExpeditionAssistInfoP_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionAssistInfoP_TeamExpedition_S2C_Def, this.TeamExpeditionAssistInfoPPush.bind(this));
		this._s.register(this._m, 39, "GetTeamExpeditionRewards", GetTeamExpeditionRewards_TeamExpedition_C2S, TeamExpeditionDefine.GetTeamExpeditionRewards_TeamExpedition_C2S_Def);
		this._s.register(this._m, 40, "GetTeamExpeditionRewardsR", GetTeamExpeditionRewardsR_TeamExpedition_S2C, TeamExpeditionDefine.GetTeamExpeditionRewardsR_TeamExpedition_S2C_Def, this.GetTeamExpeditionRewardsRResponse.bind(this));
		this._s.register(this._m, 41, "ClearApplyRecordP", ClearApplyRecordP_TeamExpedition_S2C, TeamExpeditionDefine.ClearApplyRecordP_TeamExpedition_S2C_Def, this.ClearApplyRecordPPush.bind(this));
		this._s.register(this._m, 42, "TeamExpeditionTeamListP", TeamExpeditionTeamListP_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionTeamListP_TeamExpedition_S2C_Def, this.TeamExpeditionTeamListPPush.bind(this));
		this._s.register(this._m, 43, "GetPlayerTeamExpeditionInfo", GetPlayerTeamExpeditionInfo_TeamExpedition_C2S, TeamExpeditionDefine.GetPlayerTeamExpeditionInfo_TeamExpedition_C2S_Def);
		this._s.register(this._m, 44, "GetPlayerTeamExpeditionInfoR", GetPlayerTeamExpeditionInfoR_TeamExpedition_S2C, TeamExpeditionDefine.GetPlayerTeamExpeditionInfoR_TeamExpedition_S2C_Def, this.GetPlayerTeamExpeditionInfoRResponse.bind(this));
		this._s.register(this._m, 45, "GetInviteFriendIds", GetInviteFriendIds_TeamExpedition_C2S, TeamExpeditionDefine.GetInviteFriendIds_TeamExpedition_C2S_Def);
		this._s.register(this._m, 46, "GetInviteFriendIdsR", GetInviteFriendIdsR_TeamExpedition_S2C, TeamExpeditionDefine.GetInviteFriendIdsR_TeamExpedition_S2C_Def, this.GetInviteFriendIdsRResponse.bind(this));
		this._s.register(this._m, 47, "GetInviteGuildPlayerIds", GetInviteGuildPlayerIds_TeamExpedition_C2S, TeamExpeditionDefine.GetInviteGuildPlayerIds_TeamExpedition_C2S_Def);
		this._s.register(this._m, 48, "GetInviteGuildPlayerIdsR", GetInviteGuildPlayerIdsR_TeamExpedition_S2C, TeamExpeditionDefine.GetInviteGuildPlayerIdsR_TeamExpedition_S2C_Def, this.GetInviteGuildPlayerIdsRResponse.bind(this));
		this._s.register(this._m, 49, "ModifyTeam", ModifyTeam_TeamExpedition_C2S, TeamExpeditionDefine.ModifyTeam_TeamExpedition_C2S_Def);
		this._s.register(this._m, 50, "ModifyTeamR", ModifyTeamR_TeamExpedition_S2C, TeamExpeditionDefine.ModifyTeamR_TeamExpedition_S2C_Def, this.ModifyTeamRResponse.bind(this));
		this._s.register(this._m, 51, "InviteFriend", InviteFriend_TeamExpedition_C2S, TeamExpeditionDefine.InviteFriend_TeamExpedition_C2S_Def);
		this._s.register(this._m, 52, "InviteFriendR", InviteFriendR_TeamExpedition_S2C, TeamExpeditionDefine.InviteFriendR_TeamExpedition_S2C_Def, this.InviteFriendRResponse.bind(this));
		this._s.register(this._m, 53, "BeInviteFriendP", BeInviteFriendP_TeamExpedition_S2C, TeamExpeditionDefine.BeInviteFriendP_TeamExpedition_S2C_Def, this.BeInviteFriendPPush.bind(this));
		this._s.register(this._m, 54, "ApplyLeader", ApplyLeader_TeamExpedition_C2S, TeamExpeditionDefine.ApplyLeader_TeamExpedition_C2S_Def);
		this._s.register(this._m, 55, "ApplyLeaderR", ApplyLeaderR_TeamExpedition_S2C, TeamExpeditionDefine.ApplyLeaderR_TeamExpedition_S2C_Def, this.ApplyLeaderRResponse.bind(this));
		this._s.register(this._m, 56, "TeamExpeditionPartTeamListP", TeamExpeditionPartTeamListP_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionPartTeamListP_TeamExpedition_S2C_Def, this.TeamExpeditionPartTeamListPPush.bind(this));
		this._s.register(this._m, 57, "TeamExpeditionBattleEntityInfo", TeamExpeditionBattleEntityInfo_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionBattleEntityInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 58, "TeamExpeditionBattleInfo", TeamExpeditionBattleInfo_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionBattleInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 59, "BattleInfoP", BattleInfoP_TeamExpedition_S2C, TeamExpeditionDefine.BattleInfoP_TeamExpedition_S2C_Def, this.BattleInfoPPush.bind(this));
		this._s.register(this._m, 60, "AttackCreep", AttackCreep_TeamExpedition_C2S, null);
		this._s.register(this._m, 61, "AttackCreepR", AttackCreepR_TeamExpedition_S2C, TeamExpeditionDefine.AttackCreepR_TeamExpedition_S2C_Def, this.AttackCreepRResponse.bind(this), false, true);
		this._s.register(this._m, 62, "TeamExpeditionBattleInfoP", TeamExpeditionBattleInfoP_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionBattleInfoP_TeamExpedition_S2C_Def, this.TeamExpeditionBattleInfoPPush.bind(this));
		this._s.register(this._m, 63, "TeamExpeditionBattleRecordHeroInfo", TeamExpeditionBattleRecordHeroInfo_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionBattleRecordHeroInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 64, "TeamExpeditionBattleRecordInfo", TeamExpeditionBattleRecordInfo_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionBattleRecordInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 65, "TeamExpeditionBattleRecordInfoP", TeamExpeditionBattleRecordInfoP_TeamExpedition_S2C, TeamExpeditionDefine.TeamExpeditionBattleRecordInfoP_TeamExpedition_S2C_Def, this.TeamExpeditionBattleRecordInfoPPush.bind(this));
		this._s.register(this._m, 66, "ScopeInfo", ScopeInfo_TeamExpedition_S2C, TeamExpeditionDefine.ScopeInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 67, "BattleRes", BattleRes_TeamExpedition_S2C, TeamExpeditionDefine.BattleRes_TeamExpedition_S2C_Def);
		this._s.register(this._m, 68, "BattleRound", BattleRound_TeamExpedition_S2C, TeamExpeditionDefine.BattleRound_TeamExpedition_S2C_Def);
		this._s.register(this._m, 69, "BattleInfo", BattleInfo_TeamExpedition_S2C, TeamExpeditionDefine.BattleInfo_TeamExpedition_S2C_Def);
		this._s.register(this._m, 70, "DispatchCmd", DispatchCmd_TeamExpedition_C2S, TeamExpeditionDefine.DispatchCmd_TeamExpedition_C2S_Def);
		this._s.register(this._m, 71, "DispatchCmdR", DispatchCmdR_TeamExpedition_S2C, TeamExpeditionDefine.DispatchCmdR_TeamExpedition_S2C_Def, this.DispatchCmdRResponse.bind(this));
		this._s.register(this._m, 72, "DispatchCmdP", DispatchCmdP_TeamExpedition_S2C, TeamExpeditionDefine.DispatchCmdP_TeamExpedition_S2C_Def, this.DispatchCmdPPush.bind(this));
		this._s.register(this._m, 73, "Recruit", Recruit_TeamExpedition_C2S, null);
		this._s.register(this._m, 74, "RecruitR", RecruitR_TeamExpedition_S2C, TeamExpeditionDefine.RecruitR_TeamExpedition_S2C_Def, this.RecruitRResponse.bind(this));
		this._s.register(this._m, 75, "PlayerApplyListInfoP", PlayerApplyListInfoP_TeamExpedition_S2C, TeamExpeditionDefine.PlayerApplyListInfoP_TeamExpedition_S2C_Def, this.PlayerApplyListInfoPPush.bind(this));
		this._s.register(this._m, 76, "PlayerRemoveBeInviteTeamIdP", PlayerRemoveBeInviteTeamIdP_TeamExpedition_S2C, TeamExpeditionDefine.PlayerRemoveBeInviteTeamIdP_TeamExpedition_S2C_Def, this.PlayerRemoveBeInviteTeamIdPPush.bind(this));
	}
	public GetTeamExpeditionInfoRequest(c2s:GetTeamExpeditionInfo_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 获取队伍列表		
	public GetTeamListRequest(c2s:GetTeamList_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 队伍相关		 创建队伍		
	public CreateTeamRequest(c2s:CreateTeam_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 解散队伍		
	public DissolveTeamRequest(c2s:DissolveTeam_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 申请加入		
	public ApplyTeamRequest(c2s:ApplyTeam_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	// 拉取申请记录		
	public GetApplyRecordRequest(c2s:GetApplyRecord_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 16, c2s, args);
	}

	// 同意		
	public AgreeMemberRequest(c2s:AgreeMember_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	// 拒绝加入		
	public RefuseMemberRequest(c2s:RefuseMember_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 20, c2s, args);
	}

	// 退出队伍		
	public QuitTeamRequest(c2s:QuitTeam_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 22, c2s, args);
	}

	// 踢人		
	public TickMemberRequest(c2s:TickMember_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 24, c2s, args);
	}

	// 拒绝邀请		
	public RefuseInviteRequest(c2s:RefuseInvite_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 26, c2s, args);
	}

	// 修改阵容		
	public ChangeFormationRequest(c2s:ChangeFormation_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 28, c2s, args);
	}

	// 转移队长		
	public TransferLeaderRequest(c2s:TransferLeader_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 30, c2s, args);
	}

	// 根据id搜索队伍		
	public SearchTeamRequest(c2s:SearchTeam_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 32, c2s, args);
	}

	// 预留sectionId, 目前只让打组建队伍时队长需要打的关卡		
	public ChallengeRequest(c2s:Challenge_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 36, c2s, args);
	}

	// 领取成就奖励		
	public GetTeamExpeditionRewardsRequest(c2s:GetTeamExpeditionRewards_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 39, c2s, args);
	}

	// 对方进度暂时不能挑战此关卡		
	public GetPlayerTeamExpeditionInfoRequest(c2s:GetPlayerTeamExpeditionInfo_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 43, c2s, args);
	}

	public GetInviteFriendIdsRequest(c2s:GetInviteFriendIds_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 45, c2s, args);
	}

	public GetInviteGuildPlayerIdsRequest(c2s:GetInviteGuildPlayerIds_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 47, c2s, args);
	}

	public ModifyTeamRequest(c2s:ModifyTeam_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 49, c2s, args);
	}

	public InviteFriendRequest(c2s:InviteFriend_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 51, c2s, args);
	}

	// 申请成为队长		
	public ApplyLeaderRequest(c2s:ApplyLeader_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 54, c2s, args);
	}

	// 玩家攻击		
	public AttackCreepRequest(args?:any[]) {
		this._s.send(this._m, 60, null, args);
	}

	// 分发客户端命令		
	public DispatchCmdRequest(c2s:DispatchCmd_TeamExpedition_C2S, args?:any[]) {
		this._s.send(this._m, 70, c2s, args);
	}

	// 招募		
	public RecruitRequest(args?:any[]) {
		this._s.send(this._m, 73, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推个人被邀请记录		
	private PlayerRemoveBeInviteTeamIdPPush(s2c:PlayerRemoveBeInviteTeamIdP_TeamExpedition_S2C, args:any[]) {
		TeamExpeditionModule.Ins.updateUnTeamBeInviteList(s2c.teamType,s2c.beInviteTeamId)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推个人被邀请记录		
	private PlayerBeInviteInfoPPush(s2c:PlayerBeInviteInfoP_TeamExpedition_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推个人申请记录		
	private PlayerApplyListInfoPPush(s2c:PlayerApplyListInfoP_TeamExpedition_S2C, args:any[]) {
		TeamExpeditionModule.Ins.updteSelfApplyListOne(s2c)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BeInviteFriendPPush(s2c:BeInviteFriendP_TeamExpedition_S2C, args:any[]) {
		TeamExpeditionModule.Ins.updateUnTeamInviteOne(s2c.team)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RecruitRResponse(s2c:RecruitR_TeamExpedition_S2C, args:any[], cmd:number = 74) {

		// TeamExpeditionModule.Ins.onRecruitRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DispatchCmdRResponse(s2c:DispatchCmdR_TeamExpedition_S2C, args:any[], cmd:number = 71) {

		// TeamExpeditionModule.Ins.onDispatchCmdRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 客户端分发命令下推		
	private DispatchCmdPPush(s2c:DispatchCmdP_TeamExpedition_S2C, args:any[]) {
		// TeamExpeditionModule.Ins.onDispatchCmdPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AttackCreepRResponse(s2c:AttackCreepR_TeamExpedition_S2C, args:any[], cmd:number = 61) {
		// if (s2c.err > 0) {
		// 	this._s.showError(this._m, cmd, s2c.err);
		// 	TeamExpeditionModule.Ins.onAttackCreepRResponseErr(s2c);
		// 	return;
		// }
		// TeamExpeditionModule.Ins.onAttackCreepRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 战斗信息下推		
	private TeamExpeditionBattleInfoPPush(s2c:TeamExpeditionBattleInfoP_TeamExpedition_S2C, args:any[]) {
		// TeamExpeditionModule.Ins.onTeamExpeditionBattleInfoPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 战斗统计		
	private TeamExpeditionBattleRecordInfoPPush(s2c:TeamExpeditionBattleRecordInfoP_TeamExpedition_S2C, args:any[]) {
		// TeamExpeditionModule.Ins.onTeamExpeditionBattleRecordInfoPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 战斗下推		
	private BattleInfoPPush(s2c:BattleInfoP_TeamExpedition_S2C, args:any[]) {
		// TeamExpeditionModule.Ins.onBattleInfoPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 队伍增量同步		
	private TeamExpeditionPartTeamListPPush(s2c:TeamExpeditionPartTeamListP_TeamExpedition_S2C, args:any[]) {
		// TeamExpeditionModule.Ins.onTeamExpeditionPartTeamListPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTeamExpeditionInfoRResponse(s2c:GetTeamExpeditionInfoR_TeamExpedition_S2C, args:any[], cmd:number = 6) {
		///进入游戏获取全部数据更新
		TeamExpeditionModule.Ins.updateAllTeamInfo(s2c.infos)
		TeamExpeditionModule.Ins.updateUnTeamInviteList(s2c.beInviteTeams)
		TeamExpeditionModule.Ins.updateSelfApplyList(s2c.applyRecords)


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTeamListRResponse(s2c:GetTeamListR_TeamExpedition_S2C, args:any[], cmd:number = 8) {
		//组队大厅列表
		TeamExpeditionModule.Ins.getTeamListRResponse(s2c.teams)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CreateTeamRResponse(s2c:CreateTeamR_TeamExpedition_S2C, args:any[], cmd:number = 10) {
		//创建队伍回调
		TeamExpeditionModule.Ins.createTeamRResponse(s2c.team)	

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DissolveTeamRResponse(s2c:DissolveTeamR_TeamExpedition_S2C, args:any[], cmd:number = 12) {

		// TeamExpeditionModule.Ins.onDissolveTeamRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ApplyTeamRResponse(s2c:ApplyTeamR_TeamExpedition_S2C, args:any[], cmd:number = 14) {

		TeamExpeditionModule.Ins.onApplyTeamRResponse(args);
	
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetApplyRecordRResponse(s2c:GetApplyRecordR_TeamExpedition_S2C, args:any[], cmd:number = 17) {

		 TeamExpeditionModule.Ins.refreshApplyListFun(s2c?.records,args[0]);
	
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AgreeMemberRResponse(s2c:AgreeMemberR_TeamExpedition_S2C, args:any[], cmd:number = 19) {
		 TeamExpeditionModule.Ins.refreshApplyListFun(s2c.records,args[0]);
		 TeamExpeditionModule.Ins.updateOneTeamInfo(s2c.team);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefuseMemberRResponse(s2c:RefuseMemberR_TeamExpedition_S2C, args:any[], cmd:number = 21) {
		TeamExpeditionModule.Ins.refreshApplyListFun(s2c.records,args[0]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private QuitTeamRResponse(s2c:QuitTeamR_TeamExpedition_S2C, args:any[], cmd:number = 23) {
		if(args){
			let type=args[0];
			let teamInfo:TeamInfo_TeamExpedition_S2C={
				teamType:type
			}
			TeamExpeditionModule.Ins.updateOneTeamInfo(teamInfo);

		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TickMemberRResponse(s2c:TickMemberR_TeamExpedition_S2C, args:any[], cmd:number = 25) {

		// TeamExpeditionModule.Ins.TickMemberRResponse(s2c.team);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeFormationRResponse(s2c:ChangeFormationR_TeamExpedition_S2C, args:any[], cmd:number = 29) {

		// TeamExpeditionModule.Ins.onChangeFormationRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TransferLeaderRResponse(s2c:TransferLeaderR_TeamExpedition_S2C, args:any[], cmd:number = 31) {

		 TeamExpeditionModule.Ins.updateOneTeamInfo(s2c.team);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SearchTeamRResponse(s2c:SearchTeamR_TeamExpedition_S2C, args:any[], cmd:number = 33) {

		// TeamExpeditionModule.Ins.onSearchTeamRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ApplyRecordPPush(s2c:ApplyRecordP_TeamExpedition_S2C, args:any[]) {
		 TeamExpeditionModule.Ins.onApplyRecordPPush(s2c.record,s2c.record.teamType);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TeamExpeditionInfoPPush(s2c:TeamExpeditionInfoP_TeamExpedition_S2C, args:any[]) {
		 TeamExpeditionModule.Ins.onTeamExpeditionInfoPPush(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_TeamExpedition_S2C, args:any[], cmd:number = 37) {

		// TeamExpeditionModule.Ins.onChallengeRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// clientReward 预留，奖励走邮件		
	private TeamExpeditionAssistInfoPPush(s2c:TeamExpeditionAssistInfoP_TeamExpedition_S2C, args:any[]) {
		// TeamExpeditionModule.Ins.onTeamExpeditionAssistInfoPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTeamExpeditionRewardsRResponse(s2c:GetTeamExpeditionRewardsR_TeamExpedition_S2C, args:any[], cmd:number = 40) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		TeamExpeditionModule.Ins.onTeamExpeditionInfoPPush(s2c.info);
		// if (args[0] instanceof Function) args[0](s2c);
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null)
				callback(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ClearApplyRecordPPush(s2c:ClearApplyRecordP_TeamExpedition_S2C, args:any[]) {
		 TeamExpeditionModule.Ins.onClearApplyRecordPPush(s2c.teamType,s2c.playerId);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TeamExpeditionTeamListPPush(s2c:TeamExpeditionTeamListP_TeamExpedition_S2C, args:any[]) {
		// TeamExpeditionModule.Ins.onTeamExpeditionTeamListPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPlayerTeamExpeditionInfoRResponse(s2c:GetPlayerTeamExpeditionInfoR_TeamExpedition_S2C, args:any[], cmd:number = 44) {

		// TeamExpeditionModule.Ins.onGetPlayerTeamExpeditionInfoRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetInviteFriendIdsRResponse(s2c:GetInviteFriendIdsR_TeamExpedition_S2C, args:any[], cmd:number = 46) {

		 TeamExpeditionModule.Ins.getFriendListRResponse(s2c.canInviteList,args[0]);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ModifyTeamRResponse(s2c:ModifyTeamR_TeamExpedition_S2C, args:any[], cmd:number = 50) {

		// TeamExpeditionModule.Ins.onModifyTeamRResponse(s2c, args[1]);
		// if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ApplyLeaderRResponse(s2c:ApplyLeaderR_TeamExpedition_S2C, args:any[], cmd:number = 55) {

		// TeamExpeditionModule.Ins.onApplyLeaderRResponse(s2c);
		// if (args[0] instanceof Function) args[0](s2c);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 当阵型未变化时只返回err，无heroList		
	private HeroChangeFormationRResponse(s2c:HeroChangeFormationR_TeamExpedition_S2C, args:any[], cmd:number = 29) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnHeroRResponse(s2c:PutOnHeroR_TeamExpedition_S2C, args:any[], cmd:number = 31) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutDownHeroRResponse(s2c:PutDownHeroR_TeamExpedition_S2C, args:any[], cmd:number = 33) {


	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private InviteFriendRResponse(s2c:InviteFriendR_TeamExpedition_S2C, args:any[], cmd:number = 52) {
		TeamExpeditionModule.Ins.onInviteFriendRResponse(args)	
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefuseInviteRResponse(s2c:RefuseInviteR_TeamExpedition_S2C, args:any[], cmd:number = 27) {

		TeamExpeditionModule.Ins.refuseInviteRResponse(args)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetInviteGuildPlayerIdsRResponse(s2c:GetInviteGuildPlayerIdsR_TeamExpedition_S2C, args:any[], cmd:number = 48) {

		TeamExpeditionModule.Ins.getGuildListRResponse(s2c.canInviteList,args[0])
	}
}