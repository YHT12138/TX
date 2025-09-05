// 此代码自动生成,不要手动修改.
import { SoulJade_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class SoulJadeDefine {
	
	public static GetSoulJadeInfoR_SoulJade_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"soulJadeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SoulJade_GameDef_S2C});
		return dic;
	}
	
	public static PutOnSoulJade_SoulJade_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PutOnSoulJadeR_SoulJade_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"soulJadeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SoulJade_GameDef_S2C});
		return dic;
	}
	
	public static PutDownSoulJade_SoulJade_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PutDownSoulJadeR_SoulJade_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"soulJadeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SoulJade_GameDef_S2C});
		return dic;
	}
	
	public static PushSoulJadeListP_SoulJade_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"soulJadeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SoulJade_GameDef_S2C});
		return dic;
	}
	
	
	public static UpGradeSoulJade_SoulJade_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static UpGradeSoulJadeR_SoulJade_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"soulJadeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SoulJade_GameDef_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}

}