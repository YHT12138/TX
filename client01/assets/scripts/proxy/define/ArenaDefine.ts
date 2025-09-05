// 此代码自动生成,不要手动修改.
import { ChallengeInfo_GameDef_S2C, BattleRecord_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, MopUpRecord_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { ArenaInfo_Arena_S2C, ArenaPlayerInfo_Arena_S2C } from "../proto/ArenaProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class ArenaDefine {
	
	public static ArenaInfo_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"hRank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_GameDef_S2C});
		dic.add(4, {n:"hRankTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(5, {n:"challengeTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"challengeTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static ArenaPlayerInfo_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"vLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(8, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetArenaInfoR_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"arenaInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ArenaInfo_Arena_S2C});
		return dic;
	}
	
	public static ChangeOpponentR_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"opponents", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ArenaPlayerInfo_Arena_S2C});
		return dic;
	}
	
	public static Challenge_Arena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static ChallengeR_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"opponentInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ArenaPlayerInfo_Arena_S2C});
		dic.add(3, {n:"battleRecord", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecord_GameDef_S2C});
		return dic;
	}
	
	public static GetArenaRecordR_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"arenaRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecord_GameDef_S2C});
		return dic;
	}
	
	public static BuyChallengeCount_Arena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyChallengeCountR_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_GameDef_S2C});
		return dic;
	}
	
	public static ArenaInfoP_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"arenaInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ArenaInfo_Arena_S2C});
		return dic;
	}
	
	public static NewArenaRecordP_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"arenaRecord", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecord_GameDef_S2C});
		return dic;
	}
	
	public static ReceiveHRankReward_Arena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ReceiveHRankRewardR_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"arenaInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ArenaInfo_Arena_S2C});
		return dic;
	}
	
	public static ArenaRankRewardP_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"preHRank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static MopUp_Arena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"count", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static MopUpR_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:MopUpRecord_GameDef_S2C});
		dic.add(4, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_GameDef_S2C});
		return dic;
	}
	
	public static GetChallengeReward_Arena_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetChallengeRewardR_Arena_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"arenaInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ArenaInfo_Arena_S2C});
		return dic;
	}

}