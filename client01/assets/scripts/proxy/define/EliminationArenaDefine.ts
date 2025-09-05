// 此代码自动生成,不要手动修改.
import { SBasePet_GameDef_S2C, BaseInfo_GameDef_S2C, CommonRankItem_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { TeamInfo_EliminationArena_S2C, TeamBattleRecord_EliminationArena_S2C, TeamHeroList_EliminationArena_S2C, BattleRecord_EliminationArena_S2C, RoundBattleInfo_EliminationArena_S2C, RoundBattleInfo2_EliminationArena_S2C, BattleScheduleInfo_EliminationArena_S2C, ThumbsUpRecords_EliminationArena_S2C, FightPlayerInfo_EliminationArena_S2C, BattleRecordForBet_EliminationArena_S2C, BattleBetInfo_EliminationArena_S2C, HistoryBetInfo_EliminationArena_S2C, PlayerBetInfo_EliminationArena_S2C, TopDataInfo_EliminationArena_S2C, HistoryTopData_EliminationArena_S2C } from "../proto/EliminationArenaProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class EliminationArenaDefine {
	
	public static TeamInfo_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"attackTeam", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBasePet_GameDef_S2C});
		return dic;
	}
	
	public static TeamBattleRecord_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"challengerHurt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(5, {n:"beChallengerHurt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static TeamHeroList_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"challengerTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_EliminationArena_S2C});
		dic.add(3, {n:"beChallengerTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamInfo_EliminationArena_S2C});
		dic.add(4, {n:"challengerHidden", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(5, {n:"beChallengerHidden", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static BattleRecord_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"challenger", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"beChallenger", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"battleDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"teamBattleRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamBattleRecord_EliminationArena_S2C});
		dic.add(5, {n:"round", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"groupId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"teamHeroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamHeroList_EliminationArena_S2C});
		return dic;
	}
	
	public static RoundBattleInfo_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"stage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecord_EliminationArena_S2C});
		return dic;
	}
	
	public static GetBattleList_EliminationArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"stage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetBattleListR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(3, {n:"roundBattleInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RoundBattleInfo_EliminationArena_S2C});
		dic.add(4, {n:"playerRankMap", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint32});
		return dic;
	}
	
	public static RoundBattleInfo2_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"stage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecord_EliminationArena_S2C});
		return dic;
	}
	
	public static BattleScheduleInfo_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"roundBattleInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RoundBattleInfo2_EliminationArena_S2C});
		return dic;
	}
	
	public static GetBattleScheduleListR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(3, {n:"battleScheduleInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleScheduleInfo_EliminationArena_S2C});
		return dic;
	}
	
	public static GetRanks_EliminationArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"groupId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetRanksR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"selfRank", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		dic.add(3, {n:"ranks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		return dic;
	}
	
	public static ThumbsUpRecords_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"season", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"thumbsUpRecord", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint32});
		return dic;
	}
	
	public static GetEliminationArenaInfoR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"stage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"selfStage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"groupId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"score", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"ext", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(7, {n:"thumbsUpRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ThumbsUpRecords_EliminationArena_S2C});
		dic.add(8, {n:"season", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(9, {n:"teamIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static FightPlayerInfo_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heatDegree", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"betRate", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattleRecordForBet_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"challenger", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"beChallenger", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(3, {n:"battleDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"teamBattleRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamBattleRecord_EliminationArena_S2C});
		dic.add(5, {n:"round", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"groupId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamHeroList_EliminationArena_S2C});
		return dic;
	}
	
	public static BattleBetInfo_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"fightPlayers", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:FightPlayerInfo_EliminationArena_S2C});
		dic.add(3, {n:"battleUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecordForBet_EliminationArena_S2C});
		return dic;
	}
	
	public static HistoryBetInfo_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"betPlayerId", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint32});
		dic.add(2, {n:"betInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BattleBetInfo_EliminationArena_S2C});
		dic.add(3, {n:"stage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"betResult", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PlayerBetInfo_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"betChip", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"betPlayerId", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint32});
		dic.add(3, {n:"historyInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HistoryBetInfo_EliminationArena_S2C});
		return dic;
	}
	
	public static GetBetInfoR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerBetInfo_EliminationArena_S2C});
		dic.add(3, {n:"betInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleBetInfo_EliminationArena_S2C});
		dic.add(4, {n:"stage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RewardBetChipP_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"clientRewards", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static EliminationArenaBet_EliminationArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"betPlayerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"chip", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static EliminationArenaBetR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"betChip", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static TopDataInfo_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"thumbsUpTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static HistoryTopData_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"season", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"topDataInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TopDataInfo_EliminationArena_S2C});
		return dic;
	}
	
	public static GetHistoryTopDataR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"historyTopData", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HistoryTopData_EliminationArena_S2C});
		dic.add(3, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static EliminationArenaThumbsUp_EliminationArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"times", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"season", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static EliminationArenaThumbsUpR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"rankThumbsUpRecordMap", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint32});
		dic.add(3, {n:"thumbsUpRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ThumbsUpRecords_EliminationArena_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static GetServerArenaHistoryRanksR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"selfRank", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		dic.add(3, {n:"ranks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		return dic;
	}
	
	public static GetRedPacketDataR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"curStage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(3, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int64});
		dic.add(4, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static ReceiveRedPacket_EliminationArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ReceiveRedPacketR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"playerIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int64});
		dic.add(4, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static HiddenTeam_EliminationArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static HiddenTeamR_EliminationArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"teamIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}

}