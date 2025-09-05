// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { BaseInfo_GameDef_S2C, SimpleHero_GameDef_S2C, GuildBaseInfo_GameDef_S2C } from "../proto/GameDefProto";
import { WarPlayerEntity_GuildWar_S2C, RouteInfo_GuildWar_S2C, BattleRecord_GuildWar_S2C, WarGuildEntity_GuildWar_S2C, WarZoneInfo_GuildWar_S2C, WarEnrollInfo_GuildWar_S2C, PlayerEnrollInfo_GuildWar_S2C, ZhaoMingInfo_GuildWar_S2C, RouteBattleRecord_GuildWar_S2C, GuildBattleInfo_GuildWar_S2C, WarBattleInfo_GuildWar_S2C, RoundBattleInfo_GuildWar_S2C, StatusInfo_GuildWar_S2C, RoundStatusInfo_GuildWar_S2C, ZhaoMingRoute_GuildWar_S2C } from "../proto/GuildWarProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class GuildWarDefine {
	
	public static WarZoneInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"startDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"endDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"warType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static WarEnrollInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"memberNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"weekActNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static WarPlayerEntity_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SimpleHero_GameDef_S2C});
		return dic;
	}
	
	public static RouteInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"entities", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:WarPlayerEntity_GuildWar_S2C});
		return dic;
	}
	
	public static WarGuildEntity_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guild", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		dic.add(2, {n:"routes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RouteInfo_GuildWar_S2C});
		dic.add(3, {n:"score", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"selfEnrolled", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(5, {n:"leftNums", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static BattleRecord_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"challenger", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"beChallenger", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"battleDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"challengerPower", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"challengerCostPower", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(8, {n:"beChallengerPower", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(9, {n:"beChallengerCostPower", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RouteBattleRecord_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecord_GuildWar_S2C});
		dic.add(3, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetGuildWarInfoR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"self", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarGuildEntity_GuildWar_S2C});
		dic.add(3, {n:"opponent", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarGuildEntity_GuildWar_S2C});
		dic.add(4, {n:"zoneInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarZoneInfo_GuildWar_S2C});
		dic.add(5, {n:"enrollInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarEnrollInfo_GuildWar_S2C});
		dic.add(6, {n:"lastEnroll", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerEnrollInfo_GuildWar_S2C});
		dic.add(7, {n:"zmInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ZhaoMingInfo_GuildWar_S2C});
		return dic;
	}
	
	public static EnrollR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"self", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarGuildEntity_GuildWar_S2C});
		dic.add(3, {n:"lastEnroll", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerEnrollInfo_GuildWar_S2C});
		return dic;
	}
	
	public static ChangeRoute_GuildWar_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChangeRouteR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"self", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarGuildEntity_GuildWar_S2C});
		return dic;
	}
	
	public static ChangePosition_GuildWar_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"position", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChangePositionR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"self", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarGuildEntity_GuildWar_S2C});
		return dic;
	}
	
	public static GetBattleRecordR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RouteBattleRecord_GuildWar_S2C});
		dic.add(3, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static BattleRecordP_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RouteBattleRecord_GuildWar_S2C});
		return dic;
	}
	
	public static GuildBattleInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"score", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"rank", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"wScore", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static WarBattleInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"left", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildBattleInfo_GuildWar_S2C});
		dic.add(2, {n:"right", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildBattleInfo_GuildWar_S2C});
		dic.add(3, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RoundBattleInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"round", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battleInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:WarBattleInfo_GuildWar_S2C});
		return dic;
	}
	
	public static GetBattleListR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"guildInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildBaseInfo_GameDef_S2C});
		dic.add(3, {n:"roundBattleInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RoundBattleInfo_GuildWar_S2C});
		return dic;
	}
	
	public static GetBattleDetail_GuildWar_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"round", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetBattleDetailR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"left", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarGuildEntity_GuildWar_S2C});
		dic.add(3, {n:"right", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarGuildEntity_GuildWar_S2C});
		dic.add(4, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RouteBattleRecord_GuildWar_S2C});
		dic.add(5, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static GuildWarInfoP_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"self", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:WarGuildEntity_GuildWar_S2C});
		return dic;
	}
	
	public static PlayerEnrollInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static StatusInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"startDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"endDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static RoundStatusInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"roundNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"sInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:StatusInfo_GuildWar_S2C});
		return dic;
	}
	
	public static GetAllRoundStatusDtR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"roundDts", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RoundStatusInfo_GuildWar_S2C});
		return dic;
	}
	
	public static GetMvpInfo_GuildWar_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"round", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"guildId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetMvpInfoR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"baseInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static ZhaoMingRoute_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ZhaoMingInfo_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"zmCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"routeInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ZhaoMingRoute_GuildWar_S2C});
		return dic;
	}
	
	public static ZhaoMing_GuildWar_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ZhaoMingR_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"zmInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ZhaoMingInfo_GuildWar_S2C});
		return dic;
	}
	
	public static GuildZhaoMingInfoP_GuildWar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"zmInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ZhaoMingInfo_GuildWar_S2C});
		return dic;
	}

}