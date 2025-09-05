// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { ChallengeInfo_ProfPagoda_S2C, ProfPagodaInfo_ProfPagoda_S2C, ProfPagodaBattleRecord_ProfPagoda_S2C, PassInfo_ProfPagoda_S2C } from "../proto/ProfPagodaProto";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, Hero_GameDef_S2C, HeroArtifact_GameDef_S2C, Equip_GameDef_S2C, Rune_GameDef_S2C } from "../proto/GameDefProto";
import { SEntityResult_BattleDef_S2C, SBattleTeam_BattleDef_S2C } from "../proto/BattleDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class ProfPagodaDefine {
	
	public static ChallengeInfo_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"count", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"buyCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"lRCD", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static ProfPagodaInfo_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"targeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(3, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_ProfPagoda_S2C});
		return dic;
	}
	
	public static ProfPagodaR_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:ProfPagodaInfo_ProfPagoda_S2C});
		return dic;
	}
	
	public static ProfPagodaAchievement_ProfPagoda_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ProfPagodaAchievementR_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ProfPagodaInfo_ProfPagoda_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ProfPagodaBattle_ProfPagoda_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ProfPagodaBattleR_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PushProfPagodaInfoP_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ProfPagodaInfo_ProfPagoda_S2C});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyChallengeCount_ProfPagoda_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyChallengeCountR_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_ProfPagoda_S2C});
		dic.add(4, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ProfPagodaBattleRecord_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battleType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"entityResults", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SEntityResult_BattleDef_S2C});
		dic.add(4, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleTeam_BattleDef_S2C});
		return dic;
	}
	
	public static PassInfo_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		dic.add(3, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(4, {n:"equipList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Equip_GameDef_S2C});
		dic.add(5, {n:"runeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Rune_GameDef_S2C});
		dic.add(6, {n:"battleRecord", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ProfPagodaBattleRecord_ProfPagoda_S2C});
		dic.add(7, {n:"battleDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetPassStageInfo_ProfPagoda_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetPassStageInfoR_ProfPagoda_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"passList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PassInfo_ProfPagoda_S2C});
		dic.add(3, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}

}