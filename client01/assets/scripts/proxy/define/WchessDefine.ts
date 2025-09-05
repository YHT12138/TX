// 此代码自动生成,不要手动修改.
import { HeroSkill_GameDef_S2C, CommonRankItem_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { BattleRecordInfo_Wchess_S2C, SWchessPlayer_Wchess_S2C, SOpponentInfo_Wchess_S2C, SWchessRoom_Wchess_S2C, SWchessHero_Wchess_S2C, SWchessCard_Wchess_S2C, BarrageInfo_Wchess_S2C, BattleDetailInfo_Wchess_S2C, SWchessResultLog_Wchess_S2C, SPlayerCount_Wchess_S2C, SHeroCount_Wchess_S2C, ReceivedAchieveLevel_Wchess_S2C, WchessAchieveTask_Wchess_S2C, AllCompleteTask_Wchess_S2C } from "../proto/WchessProto";
import { SWchessBattleTeam_BattleDef_S2C, SEntityResult_BattleDef_S2C, SBattleInfo_BattleDef_S2C } from "../proto/BattleDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class WchessDefine {
	
	public static SWchessHero_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"attr", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"starLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"skillList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroSkill_GameDef_S2C});
		dic.add(7, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static SWchessPlayer_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"avatar", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"life", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(5, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"gold", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(8, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(9, {n:"isAutoRefresh", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(10, {n:"winLoseStreak", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(11, {n:"battleRecordList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecordInfo_Wchess_S2C});
		dic.add(12, {n:"isExited", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(13, {n:"stationList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(14, {n:"winNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(15, {n:"loseNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(16, {n:"killNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(17, {n:"grade", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(18, {n:"hGrade", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(19, {n:"starLevelTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(20, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(21, {n:"maxRank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(22, {n:"oppUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(23, {n:"frame", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SWchessRoom_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"players", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessPlayer_Wchess_S2C});
		dic.add(3, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(5, {n:"leader", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(7, {n:"sysDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(8, {n:"opponentList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SOpponentInfo_Wchess_S2C});
		dic.add(9, {n:"endDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static SWchessCard_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetWchessRoomInfoR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessRoom_Wchess_S2C});
		return dic;
	}
	
	public static CreateRoomR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessRoom_Wchess_S2C});
		return dic;
	}
	
	public static JoinRoom_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static JoinRoomR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessRoom_Wchess_S2C});
		return dic;
	}
	
	public static StartMatchR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessRoom_Wchess_S2C});
		return dic;
	}
	
	public static EndMatchR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessRoom_Wchess_S2C});
		return dic;
	}
	
	public static LeaveRoomR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessRoom_Wchess_S2C});
		return dic;
	}
	
	public static GetHeroListR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessHero_Wchess_S2C});
		dic.add(3, {n:"cards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessCard_Wchess_S2C});
		return dic;
	}
	
	public static ChangeCardR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"player", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessPlayer_Wchess_S2C});
		dic.add(3, {n:"cards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessCard_Wchess_S2C});
		return dic;
	}
	
	public static BuyCard_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyCardR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"player", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessPlayer_Wchess_S2C});
		dic.add(3, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessHero_Wchess_S2C});
		dic.add(4, {n:"cards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessCard_Wchess_S2C});
		return dic;
	}
	
	public static PutOnHero_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"oPos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"tPos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PutOnHeroR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessHero_Wchess_S2C});
		return dic;
	}
	
	public static ChangeFormation_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"oPos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"tPos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChangeFormationR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessHero_Wchess_S2C});
		return dic;
	}
	
	public static WchessRoomInfoP_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessRoom_Wchess_S2C});
		return dic;
	}
	
	public static BattleResultP_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessBattleTeam_BattleDef_S2C});
		dic.add(3, {n:"entityResults", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SEntityResult_BattleDef_S2C});
		dic.add(4, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SBattleInfo_BattleDef_S2C});
		dic.add(5, {n:"isSelf", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static HeroListP_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessHero_Wchess_S2C});
		return dic;
	}
	
	public static SellCard_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SellCardR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"player", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessPlayer_Wchess_S2C});
		dic.add(3, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessHero_Wchess_S2C});
		return dic;
	}
	
	public static GetCardListR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"cards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessCard_Wchess_S2C});
		return dic;
	}
	
	public static LockAutoRefreshCardsR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"player", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessPlayer_Wchess_S2C});
		return dic;
	}
	
	public static BarrageInfo_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static BarrageListP_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"barrageList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BarrageInfo_Wchess_S2C});
		return dic;
	}
	
	public static BuyExp_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyExpR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"player", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessPlayer_Wchess_S2C});
		return dic;
	}
	
	public static BattleRecordInfo_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"attackUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"defenceUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"win", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattlePlayerBack_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static BattlePlayerBackR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ExitChessR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattleDetailInfo_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"attackUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"defenceUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"win", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"round", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"attackNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"defenceNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattleDetailListP_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"detailList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleDetailInfo_Wchess_S2C});
		return dic;
	}
	
	public static GetRankR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"selfRank", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		dic.add(3, {n:"ranks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		return dic;
	}
	
	public static GetStarLevelReward_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"starLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetStarLevelRewardR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessRoom_Wchess_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static BattleInfoP_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SBattleInfo_BattleDef_S2C});
		dic.add(2, {n:"isSelf", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static SOpponentInfo_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"attackUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"defenceUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SWchessResultLog_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"resultUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"players", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SWchessPlayer_Wchess_S2C});
		return dic;
	}
	
	public static GetWchessResultLog_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"resultUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetWchessResultLogR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SWchessResultLog_Wchess_S2C});
		return dic;
	}
	
	public static SPlayerCount_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"grade", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"hGrade", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"rankTimes", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"records", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetWchessPlayerCountR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SPlayerCount_Wchess_S2C});
		return dic;
	}
	
	public static SHeroCount_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"subType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"appearTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"rankTimes", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"successTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetWchessHeroCountR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SHeroCount_Wchess_S2C});
		dic.add(3, {n:"times", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetReservedPlayerCountR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SPlayerCount_Wchess_S2C});
		return dic;
	}
	
	public static ReceivedAchieveLevel_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetAchieveLevelR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"exp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(4, {n:"received", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ReceivedAchieveLevel_Wchess_S2C});
		dic.add(5, {n:"completeNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(6, {n:"taskCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static WchessAchieveTask_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"key", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"isTarget", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(4, {n:"isTargetDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetAchieveTaskProgressR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"task", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:WchessAchieveTask_Wchess_S2C});
		return dic;
	}
	
	public static GetAchieveRewards_Wchess_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static GetAchieveRewardsR_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static AllCompleteTask_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"key", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"isTarget", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static WchessTaskP_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"allTask", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AllCompleteTask_Wchess_S2C});
		return dic;
	}
	
	public static AchieveLevelP_Wchess_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}

}