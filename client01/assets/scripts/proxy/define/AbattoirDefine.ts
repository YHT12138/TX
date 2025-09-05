// 此代码自动生成,不要手动修改.
import { HeroSkill_GameDef_S2C, BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, BattleRecord_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { AbattoirHero_Abattoir_S2C, ChoseHeroList_Abattoir_S2C, CountInfo_Abattoir_S2C, ChallengeInfo_Abattoir_S2C, PlayerEntytyInfo_Abattoir_S2C, AbattoirInfo_Abattoir_S2C, SHero_Abattoir_S2C } from "../proto/AbattoirProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class AbattoirDefine {
	
	public static AbattoirHero_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"attr", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"skillList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroSkill_GameDef_S2C});
		dic.add(6, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static PlayerEntytyInfo_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbattoirHero_Abattoir_S2C});
		dic.add(2, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(3, {n:"destinySlot", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint64});
		return dic;
	}
	
	public static ChoseHeroList_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroCodes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"refreshCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChallengeInfo_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"winCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"loseCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"cWinCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"choseHeroList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChoseHeroList_Abattoir_S2C});
		dic.add(5, {n:"matchDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static CountInfo_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"count", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"buyCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"hCWinCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"score", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static AbattoirInfo_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"countInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CountInfo_Abattoir_S2C});
		dic.add(2, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_Abattoir_S2C});
		dic.add(3, {n:"selfInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerEntytyInfo_Abattoir_S2C});
		dic.add(4, {n:"targetInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerEntytyInfo_Abattoir_S2C});
		return dic;
	}
	
	public static GetAbattoirInfo_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetAbattoirInfoR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"abattoirInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AbattoirInfo_Abattoir_S2C});
		return dic;
	}
	
	public static StartAbattoir_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static StartAbattoirR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"abattoirInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AbattoirInfo_Abattoir_S2C});
		return dic;
	}
	
	public static ChoseHero_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"indexes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static ChoseHeroR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbattoirHero_Abattoir_S2C});
		dic.add(3, {n:"choseHeroList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChoseHeroList_Abattoir_S2C});
		return dic;
	}
	
	public static SHero_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChangeHeroList_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heros", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SHero_Abattoir_S2C});
		return dic;
	}
	
	public static ChangeHeroListR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AbattoirHero_Abattoir_S2C});
		return dic;
	}
	
	public static MatchPlayer_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static MatchPlayerR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"targetInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerEntytyInfo_Abattoir_S2C});
		dic.add(3, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_Abattoir_S2C});
		return dic;
	}
	
	public static Challenge_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChallengeR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static ChallengeEndP_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"countInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CountInfo_Abattoir_S2C});
		dic.add(3, {n:"challengeInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChallengeInfo_Abattoir_S2C});
		dic.add(4, {n:"targetInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerEntytyInfo_Abattoir_S2C});
		return dic;
	}
	
	public static AccountAbattoir_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static AccountAbattoirR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"abattoirInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AbattoirInfo_Abattoir_S2C});
		dic.add(3, {n:"selfInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PlayerEntytyInfo_Abattoir_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static RefreshChoseHeroList_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RefreshChoseHeroListR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"choseHeroList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ChoseHeroList_Abattoir_S2C});
		return dic;
	}
	
	public static BuyChallengeCount_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"count", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyChallengeCountR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"countInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CountInfo_Abattoir_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetBattleRecord_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetBattleRecordR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleRecord_GameDef_S2C});
		return dic;
	}
	
	public static GetHeroDetail_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetHeroDetailR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"hero", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:AbattoirHero_Abattoir_S2C});
		return dic;
	}
	
	public static ChangeDestinyList_Abattoir_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"list", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint64});
		return dic;
	}
	
	public static ChangeDestinyListR_Abattoir_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"destinySlot", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint64});
		return dic;
	}

}