// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { GuildBaseInfo_GameDef_S2C, SClientCost_GameDef_S2C, Hero_GameDef_S2C, Equip_GameDef_S2C, Rune_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, Fish_GameDef_S2C, VehicleInfo_GameDef_S2C } from "../proto/GameDefProto";
import { GuildMemberInfo_GuildFortress_S2C, StateInfo_GuildFortress_S2C, RoundInfo_GuildFortress_S2C, GridInfo_GuildFortress_S2C, AOIMemberInfo_GuildFortress_S2C, WarfieldGuildInfo_GuildFortress_S2C, RankInfo_GuildFortress_S2C, MemberRecord_GuildFortress_S2C, PersonalFightRecord_GuildFortress_S2C, GuildWinner_GuildFortress_S2C, GuildFortressHeroInfo_GuildFortress_S2C } from "../proto/GuildFortressProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class GuildFortressDefine {
	
	public static CheckInInfo_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"isMonth", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static CheckInInfoR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		dic.add(3, {n:"isCheckIn", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(4, {n:"warfieldId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"isOpen", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(6, {n:"isAutoCheckIn", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GuildMemberInfo_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetGuildMembers_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"isMonth", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GetGuildMembersR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"infos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static CheckInR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"isCheckIn", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static StateInfo_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"state", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"startDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"endDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RoundInfo_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"gameId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"startZeroTime", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"isMonth", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GetRoundTimeR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"stateInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:StateInfo_GuildFortress_S2C});
		dic.add(3, {n:"roundInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RoundInfo_GuildFortress_S2C});
		dic.add(4, {n:"gameId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static WarfieldGuildInfo_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"crystalGridId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"killerGuild", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetWarFieldsInfoR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GridInfo_GuildFortress_S2C});
		dic.add(3, {n:"protectEndDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"allMemberInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		dic.add(5, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		dic.add(6, {n:"guildInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:WarfieldGuildInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static AOIMemberInfo_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"state", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"stateEndDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(7, {n:"gridId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(8, {n:"originalGridId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(9, {n:"serverId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(10, {n:"fightTargetId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(11, {n:"power", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(12, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(13, {n:"guildName", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(14, {n:"stateStartDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(15, {n:"moveGridNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(16, {n:"lifes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(17, {n:"speedUpEndDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(18, {n:"continueKillCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(19, {n:"isAttacker", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GridInfo_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"ownerGuildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"member", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		dic.add(4, {n:"hp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RecoverNLockTeam_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"formation", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.string});
		return dic;
	}
	
	public static RecoverNLockTeamR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static Move_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"gridIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static MoveR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static Fight_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"targetId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FightR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		dic.add(3, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static MemberStateBroadcastP_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"member", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static GetGridInfo_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"gridId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetGridInfoR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GridInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static BroadcastGridInfoP_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GridInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static RecoverNowR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static MoveSpeedUpR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static ContinueKillBroadcastP_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"continueKillCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ShutdownBroadcastP_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"winnerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"winnerName", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"winnerAvatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"loserId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"loserName", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"loserAvatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SuicideR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static GuildDefeatedP_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"members", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(3, {n:"killerGuildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"gridInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GridInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static DieEndP_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static RankInfo_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"score", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"serverId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"icon", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(8, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetRankInfo_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rankType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"gameId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetRankInfoR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"warfieldId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"rankType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"ranks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RankInfo_GuildFortress_S2C});
		dic.add(4, {n:"myRanks", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:RankInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static WarfieldActivityEndP_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildRank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"guildScore", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"totalKillCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static MemberRecord_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildMemberInfo_GuildFortress_S2C});
		dic.add(2, {n:"totalKillCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"totalCaptureCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GuildMemberFightRecordR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:MemberRecord_GuildFortress_S2C});
		return dic;
	}
	
	public static HistoryGuildMemberFightRecord_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"gameId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static HistoryGuildMemberFightRecordR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:MemberRecord_GuildFortress_S2C});
		return dic;
	}
	
	public static PersonalFightRecord_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"attacker", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		dic.add(2, {n:"defender", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		dic.add(3, {n:"fightResult", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"fightUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPersonalFightRecord_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"gameId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPersonalFightRecordR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PersonalFightRecord_GuildFortress_S2C});
		return dic;
	}
	
	public static GuildWinner_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"gameId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"wafieldId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"serverId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetHistoryWinners_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"isMonth", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GetHistoryWinnersR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"winners", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildWinner_GuildFortress_S2C});
		return dic;
	}
	
	public static GuildFortressHeroInfo_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"hero", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		dic.add(2, {n:"equipList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Equip_GameDef_S2C});
		dic.add(3, {n:"runeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Rune_GameDef_S2C});
		dic.add(4, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(5, {n:"isAlive", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(6, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(7, {n:"fishList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Fish_GameDef_S2C});
		dic.add(8, {n:"nowHp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(9, {n:"vehicle", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:VehicleInfo_GameDef_S2C});
		return dic;
	}
	
	public static GetGuildFortressHeroInfo_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetGuildFortressHeroInfoR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildFortressHeroInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static GetWarfieldMembers_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static GetWarfieldMembersR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"infos", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:AOIMemberInfo_GuildFortress_S2C});
		return dic;
	}
	
	public static SetAutoCheckIn_GuildFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"set", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static SetAutoCheckInR_GuildFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"isAutoCheckIn", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}

}