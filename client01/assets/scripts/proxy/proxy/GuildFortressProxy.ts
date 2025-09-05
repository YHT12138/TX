// 此代码自动生成,只允许修改处理方法. @version:24;
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataLoader } from "../../module/common/entites/EntityDataLoader";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { GuildFortressModule } from "../../module/guildFortress/GuildFortressModule";
import { GuildFortressBattleMgr } from "../../module/guildFortress/battle/GuildFortressBattleMgr";
import { GuildFortressFightType } from "../../module/guildFortress/types/GuildFortressModuleEnum";
import { GuildFortressModuleEventType } from "../../module/guildFortress/types/GuildFortressModuleEventType";
import { GuildFortressDefine } from "../define/GuildFortressDefine";
import { CheckInInfo_GuildFortress_C2S, CheckInInfoR_GuildFortress_S2C, GuildMemberInfo_GuildFortress_S2C, GetGuildMembers_GuildFortress_C2S, GetGuildMembersR_GuildFortress_S2C, CheckIn_GuildFortress_C2S, CheckInR_GuildFortress_S2C, StateInfo_GuildFortress_S2C, RoundInfo_GuildFortress_S2C, GetRoundTime_GuildFortress_C2S, GetRoundTimeR_GuildFortress_S2C, GetWarFieldsInfo_GuildFortress_C2S, GetWarFieldsInfoR_GuildFortress_S2C, AOIMemberInfo_GuildFortress_S2C, GridInfo_GuildFortress_S2C, RecoverNLockTeam_GuildFortress_C2S, RecoverNLockTeamR_GuildFortress_S2C, Move_GuildFortress_C2S, MoveR_GuildFortress_S2C, Fight_GuildFortress_C2S, FightR_GuildFortress_S2C, MemberStateBroadcastP_GuildFortress_S2C, GetGridInfo_GuildFortress_C2S, GetGridInfoR_GuildFortress_S2C, BroadcastGridInfoP_GuildFortress_S2C, RecoverNow_GuildFortress_C2S, RecoverNowR_GuildFortress_S2C, MoveSpeedUp_GuildFortress_C2S, MoveSpeedUpR_GuildFortress_S2C, ContinueKillBroadcastP_GuildFortress_S2C, ShutdownBroadcastP_GuildFortress_S2C, Suicide_GuildFortress_C2S, SuicideR_GuildFortress_S2C, GuildDefeatedP_GuildFortress_S2C, DieEndP_GuildFortress_S2C, RankInfo_GuildFortress_S2C, GetRankInfo_GuildFortress_C2S, GetRankInfoR_GuildFortress_S2C, WarfieldActivityEndP_GuildFortress_S2C, EActivityState_GuildFortress_Enum, WarfieldGuildInfo_GuildFortress_S2C, GetGuildFortressHeroInfo_GuildFortress_C2S, GetGuildFortressHeroInfoR_GuildFortress_S2C, GuildFortressHeroInfo_GuildFortress_S2C, MemberRecord_GuildFortress_S2C, GuildMemberFightRecord_GuildFortress_C2S, GuildMemberFightRecordR_GuildFortress_S2C, HistoryGuildMemberFightRecord_GuildFortress_C2S, HistoryGuildMemberFightRecordR_GuildFortress_S2C, PersonalFightRecord_GuildFortress_S2C, GetPersonalFightRecord_GuildFortress_C2S, GetPersonalFightRecordR_GuildFortress_S2C, GuildWinner_GuildFortress_S2C, GetHistoryWinners_GuildFortress_C2S, GetHistoryWinnersR_GuildFortress_S2C, GetWarfieldMembers_GuildFortress_C2S, GetWarfieldMembersR_GuildFortress_S2C, SetAutoCheckIn_GuildFortress_C2S, SetAutoCheckInR_GuildFortress_S2C } from "../proto/GuildFortressProto";


export class GuildFortressProxy {
	private static m_Ins:GuildFortressProxy;
	public static get Ins():GuildFortressProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new GuildFortressProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 89;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "GuildFortressProxy");
		this._s.register(this._m, 1, "CheckInInfo", CheckInInfo_GuildFortress_C2S, GuildFortressDefine.CheckInInfo_GuildFortress_C2S_Def);
		this._s.register(this._m, 2, "CheckInInfoR", CheckInInfoR_GuildFortress_S2C, GuildFortressDefine.CheckInInfoR_GuildFortress_S2C_Def, this.CheckInInfoRResponse.bind(this));
		this._s.register(this._m, 3, "GuildMemberInfo", GuildMemberInfo_GuildFortress_S2C, GuildFortressDefine.GuildMemberInfo_GuildFortress_S2C_Def);
		this._s.register(this._m, 4, "GetGuildMembers", GetGuildMembers_GuildFortress_C2S, GuildFortressDefine.GetGuildMembers_GuildFortress_C2S_Def);
		this._s.register(this._m, 5, "GetGuildMembersR", GetGuildMembersR_GuildFortress_S2C, GuildFortressDefine.GetGuildMembersR_GuildFortress_S2C_Def, this.GetGuildMembersRResponse.bind(this));
		this._s.register(this._m, 6, "CheckIn", CheckIn_GuildFortress_C2S, null);
		this._s.register(this._m, 7, "CheckInR", CheckInR_GuildFortress_S2C, GuildFortressDefine.CheckInR_GuildFortress_S2C_Def, this.CheckInRResponse.bind(this), false, true);
		this._s.register(this._m, 8, "StateInfo", StateInfo_GuildFortress_S2C, GuildFortressDefine.StateInfo_GuildFortress_S2C_Def);
		this._s.register(this._m, 9, "RoundInfo", RoundInfo_GuildFortress_S2C, GuildFortressDefine.RoundInfo_GuildFortress_S2C_Def);
		this._s.register(this._m, 10, "GetRoundTime", GetRoundTime_GuildFortress_C2S, null);
		this._s.register(this._m, 11, "GetRoundTimeR", GetRoundTimeR_GuildFortress_S2C, GuildFortressDefine.GetRoundTimeR_GuildFortress_S2C_Def, this.GetRoundTimeRResponse.bind(this));
		this._s.register(this._m, 12, "WarfieldGuildInfo", WarfieldGuildInfo_GuildFortress_S2C, GuildFortressDefine.WarfieldGuildInfo_GuildFortress_S2C_Def);
		this._s.register(this._m, 13, "GetWarFieldsInfo", GetWarFieldsInfo_GuildFortress_C2S, null);
		this._s.register(this._m, 14, "GetWarFieldsInfoR", GetWarFieldsInfoR_GuildFortress_S2C, GuildFortressDefine.GetWarFieldsInfoR_GuildFortress_S2C_Def, this.GetWarFieldsInfoRResponse.bind(this));
		this._s.register(this._m, 15, "AOIMemberInfo", AOIMemberInfo_GuildFortress_S2C, GuildFortressDefine.AOIMemberInfo_GuildFortress_S2C_Def);
		this._s.register(this._m, 16, "GridInfo", GridInfo_GuildFortress_S2C, GuildFortressDefine.GridInfo_GuildFortress_S2C_Def);
		this._s.register(this._m, 17, "RecoverNLockTeam", RecoverNLockTeam_GuildFortress_C2S, GuildFortressDefine.RecoverNLockTeam_GuildFortress_C2S_Def);
		this._s.register(this._m, 18, "RecoverNLockTeamR", RecoverNLockTeamR_GuildFortress_S2C, GuildFortressDefine.RecoverNLockTeamR_GuildFortress_S2C_Def, this.RecoverNLockTeamRResponse.bind(this), false, true);
		this._s.register(this._m, 19, "Move", Move_GuildFortress_C2S, GuildFortressDefine.Move_GuildFortress_C2S_Def);
		this._s.register(this._m, 20, "MoveR", MoveR_GuildFortress_S2C, GuildFortressDefine.MoveR_GuildFortress_S2C_Def, this.MoveRResponse.bind(this), false, true);
		this._s.register(this._m, 21, "Fight", Fight_GuildFortress_C2S, GuildFortressDefine.Fight_GuildFortress_C2S_Def);
		this._s.register(this._m, 22, "FightR", FightR_GuildFortress_S2C, GuildFortressDefine.FightR_GuildFortress_S2C_Def, this.FightRResponse.bind(this), false, true);
		this._s.register(this._m, 23, "MemberStateBroadcastP", MemberStateBroadcastP_GuildFortress_S2C, GuildFortressDefine.MemberStateBroadcastP_GuildFortress_S2C_Def, this.MemberStateBroadcastPPush.bind(this));
		this._s.register(this._m, 24, "GetGridInfo", GetGridInfo_GuildFortress_C2S, GuildFortressDefine.GetGridInfo_GuildFortress_C2S_Def);
		this._s.register(this._m, 25, "GetGridInfoR", GetGridInfoR_GuildFortress_S2C, GuildFortressDefine.GetGridInfoR_GuildFortress_S2C_Def, this.GetGridInfoRResponse.bind(this));
		this._s.register(this._m, 26, "BroadcastGridInfoP", BroadcastGridInfoP_GuildFortress_S2C, GuildFortressDefine.BroadcastGridInfoP_GuildFortress_S2C_Def, this.BroadcastGridInfoPPush.bind(this));
		this._s.register(this._m, 27, "RecoverNow", RecoverNow_GuildFortress_C2S, null);
		this._s.register(this._m, 28, "RecoverNowR", RecoverNowR_GuildFortress_S2C, GuildFortressDefine.RecoverNowR_GuildFortress_S2C_Def, this.RecoverNowRResponse.bind(this));
		this._s.register(this._m, 29, "MoveSpeedUp", MoveSpeedUp_GuildFortress_C2S, null);
		this._s.register(this._m, 30, "MoveSpeedUpR", MoveSpeedUpR_GuildFortress_S2C, GuildFortressDefine.MoveSpeedUpR_GuildFortress_S2C_Def, this.MoveSpeedUpRResponse.bind(this));
		this._s.register(this._m, 31, "ContinueKillBroadcastP", ContinueKillBroadcastP_GuildFortress_S2C, GuildFortressDefine.ContinueKillBroadcastP_GuildFortress_S2C_Def, this.ContinueKillBroadcastPPush.bind(this));
		this._s.register(this._m, 32, "ShutdownBroadcastP", ShutdownBroadcastP_GuildFortress_S2C, GuildFortressDefine.ShutdownBroadcastP_GuildFortress_S2C_Def, this.ShutdownBroadcastPPush.bind(this));
		this._s.register(this._m, 33, "Suicide", Suicide_GuildFortress_C2S, null);
		this._s.register(this._m, 34, "SuicideR", SuicideR_GuildFortress_S2C, GuildFortressDefine.SuicideR_GuildFortress_S2C_Def, this.SuicideRResponse.bind(this));
		this._s.register(this._m, 35, "GuildDefeatedP", GuildDefeatedP_GuildFortress_S2C, GuildFortressDefine.GuildDefeatedP_GuildFortress_S2C_Def, this.GuildDefeatedPPush.bind(this));
		this._s.register(this._m, 36, "DieEndP", DieEndP_GuildFortress_S2C, GuildFortressDefine.DieEndP_GuildFortress_S2C_Def, this.DieEndPPush.bind(this));
		this._s.register(this._m, 37, "RankInfo", RankInfo_GuildFortress_S2C, GuildFortressDefine.RankInfo_GuildFortress_S2C_Def);
		this._s.register(this._m, 38, "GetRankInfo", GetRankInfo_GuildFortress_C2S, GuildFortressDefine.GetRankInfo_GuildFortress_C2S_Def);
		this._s.register(this._m, 39, "GetRankInfoR", GetRankInfoR_GuildFortress_S2C, GuildFortressDefine.GetRankInfoR_GuildFortress_S2C_Def, this.GetRankInfoRResponse.bind(this));
		this._s.register(this._m, 40, "WarfieldActivityEndP", WarfieldActivityEndP_GuildFortress_S2C, GuildFortressDefine.WarfieldActivityEndP_GuildFortress_S2C_Def, this.WarfieldActivityEndPPush.bind(this));
		this._s.register(this._m, 41, "MemberRecord", MemberRecord_GuildFortress_S2C, GuildFortressDefine.MemberRecord_GuildFortress_S2C_Def);
		this._s.register(this._m, 42, "GuildMemberFightRecord", GuildMemberFightRecord_GuildFortress_C2S, null);
		this._s.register(this._m, 43, "GuildMemberFightRecordR", GuildMemberFightRecordR_GuildFortress_S2C, GuildFortressDefine.GuildMemberFightRecordR_GuildFortress_S2C_Def, this.GuildMemberFightRecordRResponse.bind(this));
		this._s.register(this._m, 44, "HistoryGuildMemberFightRecord", HistoryGuildMemberFightRecord_GuildFortress_C2S, GuildFortressDefine.HistoryGuildMemberFightRecord_GuildFortress_C2S_Def);
		this._s.register(this._m, 45, "HistoryGuildMemberFightRecordR", HistoryGuildMemberFightRecordR_GuildFortress_S2C, GuildFortressDefine.HistoryGuildMemberFightRecordR_GuildFortress_S2C_Def, this.HistoryGuildMemberFightRecordRResponse.bind(this));
		this._s.register(this._m, 46, "PersonalFightRecord", PersonalFightRecord_GuildFortress_S2C, GuildFortressDefine.PersonalFightRecord_GuildFortress_S2C_Def);
		this._s.register(this._m, 47, "GetPersonalFightRecord", GetPersonalFightRecord_GuildFortress_C2S, GuildFortressDefine.GetPersonalFightRecord_GuildFortress_C2S_Def);
		this._s.register(this._m, 48, "GetPersonalFightRecordR", GetPersonalFightRecordR_GuildFortress_S2C, GuildFortressDefine.GetPersonalFightRecordR_GuildFortress_S2C_Def, this.GetPersonalFightRecordRResponse.bind(this));
		this._s.register(this._m, 49, "GuildWinner", GuildWinner_GuildFortress_S2C, GuildFortressDefine.GuildWinner_GuildFortress_S2C_Def);
		this._s.register(this._m, 50, "GetHistoryWinners", GetHistoryWinners_GuildFortress_C2S, GuildFortressDefine.GetHistoryWinners_GuildFortress_C2S_Def);
		this._s.register(this._m, 51, "GetHistoryWinnersR", GetHistoryWinnersR_GuildFortress_S2C, GuildFortressDefine.GetHistoryWinnersR_GuildFortress_S2C_Def, this.GetHistoryWinnersRResponse.bind(this));
		this._s.register(this._m, 52, "GuildFortressHeroInfo", GuildFortressHeroInfo_GuildFortress_S2C, GuildFortressDefine.GuildFortressHeroInfo_GuildFortress_S2C_Def);
		this._s.register(this._m, 53, "GetGuildFortressHeroInfo", GetGuildFortressHeroInfo_GuildFortress_C2S, GuildFortressDefine.GetGuildFortressHeroInfo_GuildFortress_C2S_Def);
		this._s.register(this._m, 54, "GetGuildFortressHeroInfoR", GetGuildFortressHeroInfoR_GuildFortress_S2C, GuildFortressDefine.GetGuildFortressHeroInfoR_GuildFortress_S2C_Def, this.GetGuildFortressHeroInfoRResponse.bind(this));
		this._s.register(this._m, 55, "GetWarfieldMembers", GetWarfieldMembers_GuildFortress_C2S, GuildFortressDefine.GetWarfieldMembers_GuildFortress_C2S_Def);
		this._s.register(this._m, 56, "GetWarfieldMembersR", GetWarfieldMembersR_GuildFortress_S2C, GuildFortressDefine.GetWarfieldMembersR_GuildFortress_S2C_Def, this.GetWarfieldMembersRResponse.bind(this));
		this._s.register(this._m, 57, "SetAutoCheckIn", SetAutoCheckIn_GuildFortress_C2S, GuildFortressDefine.SetAutoCheckIn_GuildFortress_C2S_Def);
		this._s.register(this._m, 58, "SetAutoCheckInR", SetAutoCheckInR_GuildFortress_S2C, GuildFortressDefine.SetAutoCheckInR_GuildFortress_S2C_Def, this.SetAutoCheckInRResponse.bind(this));
	}
	// 其他公会的签到信息 以及自己的战场id 		
	public CheckInInfoRequest(c2s:CheckInInfo_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 1, c2s, args);
	}

	// 查看报名蝶屋详情		
	public GetGuildMembersRequest(c2s:GetGuildMembers_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 报名 月赛不用报名		
	public CheckInRequest(args?:any[]) {
		this._s.send(this._m, 6, null, args);
	}

	public GetRoundTimeRequest(args?:any[]) {
		this._s.send(this._m, 10, null, args);
	}

	// 战场信息		
	public GetWarFieldsInfoRequest(args?:any[]) {
		this._s.send(this._m, 13, null, args);
	}

	// 复活且锁定阵容		
	public RecoverNLockTeamRequest(c2s:RecoverNLockTeam_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 17, c2s, args);
	}

	// 移动		
	public MoveRequest(c2s:Move_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 19, c2s, args);
	}

	// 发起挑战		
	public FightRequest(c2s:Fight_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 21, c2s, args);
	}

	public GetGridInfoRequest(c2s:GetGridInfo_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 24, c2s, args);
	}

	// 立即复活 只是请cd 实际复活还是要RecoverNLockTeam接口		
	public RecoverNowRequest(args?:any[]) {
		this._s.send(this._m, 27, null, args);
	}

	public MoveSpeedUpRequest(args?:any[]) {
		this._s.send(this._m, 29, null, args);
	}

	// 自杀		
	public SuicideRequest(args?:any[]) {
		this._s.send(this._m, 33, null, args);
	}

	// 查看排行榜		
	public GetRankInfoRequest(c2s:GetRankInfo_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 38, c2s, args);
	}

	// 蝶屋战况		
	public GuildMemberFightRecordRequest(args?:any[]) {
		this._s.send(this._m, 42, null, args);
	}

	// 历史蝶屋战况		
	public HistoryGuildMemberFightRecordRequest(c2s:HistoryGuildMemberFightRecord_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 44, c2s, args);
	}

	// 查看个人相关的战斗记录		
	public GetPersonalFightRecordRequest(c2s:GetPersonalFightRecord_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 47, c2s, args);
	}

	// 周赛获得历史各个战场胜利公会 月赛获取历史晋级公会(第一战场里晋级的公会)		
	public GetHistoryWinnersRequest(c2s:GetHistoryWinners_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 50, c2s, args);
	}

	public GetGuildFortressHeroInfoRequest(c2s:GetGuildFortressHeroInfo_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 53, c2s, args);
	}

	// 获取战场玩家信息		
	public GetWarfieldMembersRequest(c2s:GetWarfieldMembers_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 55, c2s, args);
	}

	// 勾选自动报名		
	public SetAutoCheckInRequest(c2s:SetAutoCheckIn_GuildFortress_C2S, args?:any[]) {
		this._s.send(this._m, 57, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CheckInInfoRResponse(s2c:CheckInInfoR_GuildFortress_S2C, args:any[], cmd:number = 2) {
		let fightType = args?.[0] ?? GuildFortressFightType.None;
		GuildFortressModule.Ins.updateCheckInInfo(s2c, fightType);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildMembersRResponse(s2c:GetGuildMembersR_GuildFortress_S2C, args:any[], cmd:number = 5) {
		GuildFortressModule.Ins.dispatchEvent(GuildFortressModuleEventType.GetGuildMembersRResponse, s2c, args);

		if (args && args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CheckInRResponse(s2c:CheckInR_GuildFortress_S2C, args:any[], cmd:number = 7) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
		}
		
		let register = !!s2c?.isCheckIn;
		GuildFortressModule.Ins.isGuildRegister = register;
		if (register) {
			PopMgr.Ins.show('报名成功');
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRoundTimeRResponse(s2c:GetRoundTimeR_GuildFortress_S2C, args:any[], cmd:number = 11) {
		GuildFortressModule.Ins.updateRoundInfo(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetWarFieldsInfoRResponse(s2c:GetWarFieldsInfoR_GuildFortress_S2C, args:any[], cmd:number = 14) {
		GuildFortressModule.Ins.updateWarFieldInfo(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RecoverNLockTeamRResponse(s2c:RecoverNLockTeamR_GuildFortress_S2C, args:any[], cmd:number = 18) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
		}

		GuildFortressModule.Ins.updatePlayerInfo(s2c?.playerInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private MoveRResponse(s2c:MoveR_GuildFortress_S2C, args:any[], cmd:number = 20) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
		}

		GuildFortressModule.Ins.updatePlayerInfo(s2c?.playerInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FightRResponse(s2c:FightR_GuildFortress_S2C, args:any[], cmd:number = 22) {
		if (s2c.err > 0) {
			if (s2c.err == 11612) {
				PopMgr.Ins.show('当前建筑已被您的蝶屋占领，无法攻击');
				let buildId: number = args[0];
				GuildFortressBattleMgr.Ins.forceUpdateBuildHp(buildId);
			} else {
				this._s.showError(this._m, cmd, s2c.err);
			}
		}

		GuildFortressBattleMgr.Ins.callFight = false;
		GuildFortressModule.Ins.updatePlayerInfo(s2c?.playerInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 玩家状态广播		 某人在攻打某个点则需要配合 fightTargetId和gridId进行展示		
	private MemberStateBroadcastPPush(s2c:MemberStateBroadcastP_GuildFortress_S2C, args:any[]) {
		GuildFortressModule.Ins.updatePlayerInfo(s2c?.member);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGridInfoRResponse(s2c:GetGridInfoR_GuildFortress_S2C, args:any[], cmd:number = 25) {
		GuildFortressModule.Ins.updateGridInfo(s2c?.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 广播格子 被攻占时广播		
	private BroadcastGridInfoPPush(s2c:BroadcastGridInfoP_GuildFortress_S2C, args:any[]) {
		// 建筑血量变化，所属变化时推送，这里是延时推送，当战斗实际结束以后才推送
		// 推送前重新登录游戏，服务端血量实时变化，所属等战斗结束后才变化
		GuildFortressModule.Ins.updateGridInfo(s2c?.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RecoverNowRResponse(s2c:RecoverNowR_GuildFortress_S2C, args:any[], cmd:number = 28) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		GuildFortressModule.Ins.updatePlayerInfo(s2c?.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private MoveSpeedUpRResponse(s2c:MoveSpeedUpR_GuildFortress_S2C, args:any[], cmd:number = 30) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		GuildFortressModule.Ins.updatePlayerInfo(s2c?.info);

		let cost = GuildFortressModule.Ins.speedUpCost;
		if (cost && cost[0]) {
			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0][0], cost[0][1]);
			loader && PopMgr.Ins.show(`加速成功，消耗${loader.name}*${cost[0][2]}`);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 连杀		
	private ContinueKillBroadcastPPush(s2c:ContinueKillBroadcastP_GuildFortress_S2C, args:any[]) {
		GuildFortressModule.Ins.onContinueKillBroadcastPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 终结连杀		
	private ShutdownBroadcastPPush(s2c:ShutdownBroadcastP_GuildFortress_S2C, args:any[]) {
		GuildFortressModule.Ins.onShutdownBroadcastPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SuicideRResponse(s2c:SuicideR_GuildFortress_S2C, args:any[], cmd:number = 34) {
		GuildFortressModule.Ins.updatePlayerInfo(s2c?.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 公会被淘汰，广播 前端检查遍历members如果有自己的playerid就是被淘汰了		
	private GuildDefeatedPPush(s2c:GuildDefeatedP_GuildFortress_S2C, args:any[]) {
		GuildFortressModule.Ins.onGuildDefeatedPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 死亡cd结束下推		
	private DieEndPPush(s2c:DieEndP_GuildFortress_S2C, args:any[]) {
		GuildFortressModule.Ins.updatePlayerInfo(s2c?.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRankInfoRResponse(s2c:GetRankInfoR_GuildFortress_S2C, args:any[], cmd:number = 39) {
		let gameId = args[0];
		let rankType = args[1];
		let doneCb = args[2];
		GuildFortressModule.Ins.updateRankData(gameId, rankType, s2c, doneCb);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 战场活动结束下推		
	private WarfieldActivityEndPPush(s2c:WarfieldActivityEndP_GuildFortress_S2C, args:any[]) {
		GuildFortressModule.Ins.onWarfieldActivityEndPPush(s2c);
	}
	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//		
	private GetGuildFortressHeroInfoRResponse(s2c:GetGuildFortressHeroInfoR_GuildFortress_S2C, args:any[], cmd:number = 54) {
		if (args && args[0] instanceof Function) args[0](s2c);
	}
	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GuildMemberFightRecordRResponse(s2c:GuildMemberFightRecordR_GuildFortress_S2C, args:any[], cmd:number = 43) {
		GuildFortressModule.Ins.dispatchEvent(GuildFortressModuleEventType.GetWarReportInfoList,s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HistoryGuildMemberFightRecordRResponse(s2c:HistoryGuildMemberFightRecordR_GuildFortress_S2C, args:any[], cmd:number = 45) {
		GuildFortressModule.Ins.dispatchEvent(GuildFortressModuleEventType.GetWarReportInfoListHistory,s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPersonalFightRecordRResponse(s2c:GetPersonalFightRecordR_GuildFortress_S2C, args:any[], cmd:number = 48) {
		GuildFortressModule.Ins.dispatchEvent(GuildFortressModuleEventType.GetWarReportInfoPerson,s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHistoryWinnersRResponse(s2c:GetHistoryWinnersR_GuildFortress_S2C, args:any[], cmd:number = 51) {
		let isMonth: boolean = !!args?.[0]?.isMonth;
		GuildFortressModule.Ins.dispatchEvent(GuildFortressModuleEventType.GetPreViewInfo, s2c, { isMonth: isMonth });
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetWarfieldMembersRResponse(s2c:GetWarfieldMembersR_GuildFortress_S2C, args:any[], cmd:number = 56) {
		s2c?.infos?.foreach((id, info) => {
			GuildFortressModule.Ins.updatePlayerInfo(info);
		})
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SetAutoCheckInRResponse(s2c:SetAutoCheckInR_GuildFortress_S2C, args:any[], cmd:number = 58) {
		let state = s2c.isAutoCheckIn;
		GuildFortressModule.Ins.autoCheckInState = state;

		if (state) {
			PopMgr.Ins.show(i18n('报名开始时将自动为您的蝶屋报名'));
		}
	}
}