// 此代码自动生成,不要手动修改.
import { SimpleHero_GameDef_S2C, Equip_GameDef_S2C, BaseInfo_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { EliteArenaBattleTeam_EliteArena_S2C, EliteArenaPlayer_EliteArena_S2C, SimpleBattle_EliteArena_S2C, EliteArenaBattle_EliteArena_S2C, StageInfo_EliteArena_S2C, ZoneInfo_EliteArena_S2C, EliteArenaGroup_EliteArena_S2C, VoteRecord_EliteArena_S2C, TaskProgress_EliteArena_S2C, TaskInfo_EliteArena_S2C, AchieveInfo_EliteArena_S2C } from "../proto/EliteArenaProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class EliteArenaDefine {
	
	public static EliteArenaBattleTeam_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SimpleHero_GameDef_S2C});
		dic.add(2, {n:"equipList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Equip_GameDef_S2C});
		dic.add(3, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static EliteArenaPlayer_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"votePlayerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"coin", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"battleTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaBattleTeam_EliteArena_S2C});
		return dic;
	}
	
	public static SimpleBattle_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"leftId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"rightId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static EliteArenaGroup_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"groupId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"players", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaPlayer_EliteArena_S2C});
		dic.add(4, {n:"battles", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SimpleBattle_EliteArena_S2C});
		return dic;
	}
	
	public static EliteArenaBattle_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"left", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaPlayer_EliteArena_S2C});
		dic.add(4, {n:"right", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaPlayer_EliteArena_S2C});
		dic.add(5, {n:"leftVoteNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"rightVoteNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(8, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(9, {n:"roundNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(10, {n:"lGetScore", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(11, {n:"rGetScore", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static StageInfo_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"startDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"endDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"curStage", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"roundNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ZoneInfo_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"minServerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"maxServerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"isSingleZone", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(4, {n:"requireRank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetEliteArenaInfoR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaPlayer_EliteArena_S2C});
		dic.add(3, {n:"selfBattle", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaBattle_EliteArena_S2C});
		dic.add(4, {n:"showBattle", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaBattle_EliteArena_S2C});
		dic.add(5, {n:"stageInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:StageInfo_EliteArena_S2C});
		dic.add(6, {n:"lTop3", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaPlayer_EliteArena_S2C});
		dic.add(7, {n:"zoneInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ZoneInfo_EliteArena_S2C});
		return dic;
	}
	
	public static GetEliteArenaGroupInfoR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"groups", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaGroup_EliteArena_S2C});
		return dic;
	}
	
	public static Vote_EliteArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static VoteR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaPlayer_EliteArena_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetRankBattleRecord_EliteArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetRankBattleRecordR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battle", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaBattle_EliteArena_S2C});
		return dic;
	}
	
	public static GetSelfBattlesR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battles", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaBattle_EliteArena_S2C});
		return dic;
	}
	
	public static VoteRecord_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"battle", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaBattle_EliteArena_S2C});
		return dic;
	}
	
	public static GetVoteRecordsR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:VoteRecord_EliteArena_S2C});
		return dic;
	}
	
	public static EliteArenaStageInfoP_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"stageInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:StageInfo_EliteArena_S2C});
		return dic;
	}
	
	public static EliteArenaBattleP_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"selfBattle", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaBattle_EliteArena_S2C});
		dic.add(2, {n:"showBattle", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaBattle_EliteArena_S2C});
		return dic;
	}
	
	public static EliteArenaPlayerInfoP_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EliteArenaPlayer_EliteArena_S2C});
		return dic;
	}
	
	public static EliteArenaVoteNumP_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"leftVoteNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"rightVoteNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static TaskProgress_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"taskSubType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"taskKey", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static TaskInfo_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"progress", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TaskProgress_EliteArena_S2C});
		dic.add(2, {n:"targeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static AchieveInfo_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"targeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTaskInfoR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"taskInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TaskInfo_EliteArena_S2C});
		dic.add(3, {n:"achieveInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AchieveInfo_EliteArena_S2C});
		return dic;
	}
	
	public static GetTaskReward_EliteArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTaskRewardR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"taskInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TaskInfo_EliteArena_S2C});
		return dic;
	}
	
	public static GetAchieveReward_EliteArena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetAchieveRewardR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"achieveInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AchieveInfo_EliteArena_S2C});
		return dic;
	}
	
	public static EliteArenaTaskInfoP_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, {n:"taskInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TaskInfo_EliteArena_S2C});
		dic.add(3, {n:"achieveInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AchieveInfo_EliteArena_S2C});
		return dic;
	}
	
	public static EnterR_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static CoinRewardP_EliteArena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}

}