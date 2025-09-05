// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { TransformHero_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { TransformInfo_TransformHero_S2C } from "../proto/TransformHeroProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class TransformHeroDefine {
	
	public static TransformInfo_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"transformProGress", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"transformTotalProGress", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"transformTaskKey", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"transFormingUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"transformUpdateDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(6, {n:"adReduceProgressTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"adReduceProgressDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTransformHeroInfoR_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TransformHero_GameDef_S2C});
		dic.add(3, {n:"transformInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformInfo_TransformHero_S2C});
		return dic;
	}
	
	public static TransformHero_TransformHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static TransformHeroR_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TransformHero_GameDef_S2C});
		dic.add(4, {n:"transformInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformInfo_TransformHero_S2C});
		return dic;
	}
	
	public static ChooseTransformBuff_TransformHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"choice", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint64});
		return dic;
	}
	
	public static ChooseTransformBuffR_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"hero", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformHero_GameDef_S2C});
		return dic;
	}
	
	public static FinishTransformHero_TransformHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static FinishTransformHeroR_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"hero", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformHero_GameDef_S2C});
		dic.add(4, {n:"transformInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformInfo_TransformHero_S2C});
		return dic;
	}
	
	public static ResetTransformHeroBuff_TransformHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ResetTransformHeroBuffR_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"hero", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformHero_GameDef_S2C});
		return dic;
	}
	
	public static TransformHeroP_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, {n:"transformInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformInfo_TransformHero_S2C});
		return dic;
	}
	
	public static TransformHeroSecondP_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TransformHero_GameDef_S2C});
		dic.add(2, {n:"transformInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformInfo_TransformHero_S2C});
		return dic;
	}
	
	public static GetTransformingHeroInfoR_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"transformInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformInfo_TransformHero_S2C});
		return dic;
	}
	
	public static ReduceTransformingTimeByADR_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"transformInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformInfo_TransformHero_S2C});
		return dic;
	}
	
	public static ReduceTransformingTimeByItem_TransformHero_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ReduceTransformingTimeByItemR_TransformHero_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"transformInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TransformInfo_TransformHero_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}

}