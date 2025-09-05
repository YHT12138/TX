// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { DecomposeCoreInfo_Decompose_S2C, DecomposeInfo_Decompose_S2C } from "../proto/DecomposeProto";
import { SClientReward_GameDef_S2C, UuidCostInfo_GameDef_S2C, CodeCostInfo_GameDef_S2C, SClientCost_GameDef_S2C, SClientRewardPreview_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class DecomposeDefine {
	
	public static DecomposeCoreInfo_Decompose_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"target", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static DecomposeInfo_Decompose_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"coreInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:DecomposeCoreInfo_Decompose_S2C});
		return dic;
	}
	
	public static GetDecomposeInfoR_Decompose_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DecomposeInfo_Decompose_S2C});
		return dic;
	}
	
	public static GetDecomposeRewards_Decompose_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetDecomposeRewardsR_Decompose_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DecomposeInfo_Decompose_S2C});
		return dic;
	}
	
	public static Decompose_Decompose_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(3, {n:"itemList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CodeCostInfo_GameDef_S2C});
		dic.add(4, {n:"equipUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(5, {n:"heroUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(6, {n:"runeUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(7, {n:"soulJadeUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		return dic;
	}
	
	public static DecomposeR_Decompose_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(4, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DecomposeInfo_Decompose_S2C});
		return dic;
	}
	
	public static DecomposePreview_Decompose_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(3, {n:"itemList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CodeCostInfo_GameDef_S2C});
		dic.add(4, {n:"equipUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(5, {n:"heroUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(6, {n:"runeUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(7, {n:"soulJadeUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		return dic;
	}
	
	public static DecomposePreviewR_Decompose_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"costPreview", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"rewardPreview", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		return dic;
	}

}