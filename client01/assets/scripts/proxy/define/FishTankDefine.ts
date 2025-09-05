// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { FishInfo_FishTank_S2C, FishInfos_FishTank_S2C, FishTankClientInfo_FishTank_S2C } from "../proto/FishTankProto";
import { SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class FishTankDefine {
	
	public static FishInfo_FishTank_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static FishInfos_FishTank_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"fishInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FishInfo_FishTank_S2C});
		return dic;
	}
	
	public static FishTankClientInfo_FishTank_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"fishTankUpGradeRecord", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(4, {n:"fishInfos", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:FishInfos_FishTank_S2C});
		return dic;
	}
	
	public static FishTankUpGrade_FishTank_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static FishTankUpGradeR_FishTank_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"fishTankClientInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishTankClientInfo_FishTank_S2C});
		return dic;
	}
	
	public static PutInFishTank_FishTank_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"fishUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PutInFishTankR_FishTank_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishTankClientInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishTankClientInfo_FishTank_S2C});
		return dic;
	}
	
	public static GetFishTankClientInfoR_FishTank_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishTankClientInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FishTankClientInfo_FishTank_S2C});
		return dic;
	}
	
	public static TakeOutFishTank_FishTank_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"fishUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static TakeOutFishTankR_FishTank_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishTankClientInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishTankClientInfo_FishTank_S2C});
		return dic;
	}
	
	public static FishTankClientInfoP_FishTank_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"fishTankList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FishTankClientInfo_FishTank_S2C});
		return dic;
	}

}