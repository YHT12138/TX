// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { GashaponInfo_Gashapon_S2C, GashaponRecord_Gashapon_S2C } from "../proto/GashaponProto";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, SReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class GashaponDefine {
	
	public static GashaponInfo_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"freeTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"nextFreeDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(4, {n:"hTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(5, {n:"progress", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(6, {n:"dailyHTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(7, {n:"timesTargeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int32});
		return dic;
	}
	
	public static GetUserGashaponInfo_Gashapon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static GetUserGashaponInfoR_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GashaponInfo_Gashapon_S2C});
		return dic;
	}
	
	public static MakeGashapon_Gashapon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entryCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, { n: "isCostItem", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		return dic;
	}
	
	public static MakeGashaponR_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GashaponInfo_Gashapon_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(5, {n:"rewardShow", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		return dic;
	}
	
	public static GashaponRecord_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"reward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		return dic;
	}
	
	public static GetGashaponRecord_Gashapon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static GetGashaponRecordR_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"infos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GashaponRecord_Gashapon_S2C});
		return dic;
	}
	
	public static ReFreeTimesP_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GashaponInfo_Gashapon_S2C});
		return dic;
	}
	
	public static GetUserGashaponInfosR_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"infos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GashaponInfo_Gashapon_S2C});
		return dic;
	}
	
	public static MakeProgressGashapon_Gashapon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entryCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static MakeProgressGashaponR_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GashaponInfo_Gashapon_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static GetTimesRewards_Gashapon_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTimesRewardsR_Gashapon_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GashaponInfo_Gashapon_S2C});
		return dic;
	}

}