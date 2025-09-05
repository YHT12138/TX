// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SStage_AbyssLair_S2C, SChapter_AbyssLair_S2C } from "../proto/AbyssLairProto";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class AbyssLairDefine {
	
	public static SStage_AbyssLair_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"star", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SChapter_AbyssLair_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"chapter", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"stars", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"stages", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SStage_AbyssLair_S2C});
		dic.add(4, {n:"fetched", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(5, {n:"isOpen", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GetAbyssLairInfoR_AbyssLair_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"chalCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"buyCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"chapterInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SChapter_AbyssLair_S2C});
		return dic;
	}
	
	public static Challenge_AbyssLair_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static ChallengeR_AbyssLair_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"chalCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"chapterInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SChapter_AbyssLair_S2C});
		return dic;
	}
	
	public static BuyAbyssLairChal_AbyssLair_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyAbyssLairChalR_AbyssLair_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"chalCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"buyCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetBoxReward_AbyssLair_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"boxCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetBoxRewardR_AbyssLair_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"chapterInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SChapter_AbyssLair_S2C});
		return dic;
	}

}