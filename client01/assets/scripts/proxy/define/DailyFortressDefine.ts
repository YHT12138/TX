// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SDailyFortress_DailyFortress_S2C } from "../proto/DailyFortressProto";
import { SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class DailyFortressDefine {
	
	public static SDailyFortress_DailyFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"hBuyTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"cTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"stageL", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static GetDailyFortressInfoR_DailyFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SDailyFortress_DailyFortress_S2C});
		return dic;
	}
	
	public static Challenge_DailyFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"chapterCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"stageCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"key", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ChallengeR_DailyFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SDailyFortress_DailyFortress_S2C});
		return dic;
	}
	
	public static Sweep_DailyFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"chapterCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"stageCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"times", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SweepR_DailyFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SDailyFortress_DailyFortress_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static BuyTimes_DailyFortress_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"times", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyTimesR_DailyFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SDailyFortress_DailyFortress_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static DailyFortressInfoP_DailyFortress_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SDailyFortress_DailyFortress_S2C});
		return dic;
	}

}