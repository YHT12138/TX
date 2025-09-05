// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { HeroAltarInfo_HeroAltar_S2C } from "../proto/HeroAltarProto";
import { SClientCost_GameDef_S2C, Hero_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class HeroAltarDefine {
	
	public static HeroAltarInfo_HeroAltar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"resonanceListMax", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"equipLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"resonanceHeroList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"resonanceList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"levelMax", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static getHeroAltarInfoR_HeroAltar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HeroAltarInfo_HeroAltar_S2C});
		return dic;
	}
	
	public static extendResonanceListR_HeroAltar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"resonanceListMax", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static inToResonanceList_HeroAltar_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static inToResonanceListR_HeroAltar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"resonanceList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"heroInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		return dic;
	}
	
	public static fromOutResonanceList_HeroAltar_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static fromOutResonanceListR_HeroAltar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"resonanceList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroAltarInfoP_HeroAltar_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HeroAltarInfo_HeroAltar_S2C});
		return dic;
	}

}