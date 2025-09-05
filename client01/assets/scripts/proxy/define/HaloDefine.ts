// 此代码自动生成,不要手动修改.
import { Halo_GameDef_S2C, SClientCost_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class HaloDefine {
	
	public static GetHaloInfoR_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"haloList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		return dic;
	}
	
	public static PutOnHalo_Halo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"haloUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static PutOnHaloR_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"halo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		return dic;
	}
	
	public static PutDownHalo_Halo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"haloUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static PutDownHaloR_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"halo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		return dic;
	}
	
	public static UpGradeHalo_Halo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"haloUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"targetLv", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static UpGradeHaloR_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"halo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static UpStarHalo_Halo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"haloUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"uuidInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		return dic;
	}
	
	public static UpStarHaloR_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"haloList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static ExchangeAttrSkill_Halo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"haloUuidA", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"haloUuidB", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ExchangeAttrSkillR_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"haloList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static UpGradeBless_Halo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"haloUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"uuidList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static UpGradeBlessR_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"haloList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static ExtendHalo_Halo_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"haloUuidA", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"haloUuidB", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"extendType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ExtendHaloR_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"haloList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static PushHaloListP_Halo_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"haloList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		return dic;
	}

}