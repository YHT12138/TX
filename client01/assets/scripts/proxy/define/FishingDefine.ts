// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { FishEquipRefreshAttrInfo_Fishing_S2C, FishingSystemInfo_Fishing_S2C, FishEquipInfo_Fishing_S2C, FishHistoryInfo_Fishing_S2C, PowerInfo_Fishing_S2C } from "../proto/FishingProto";
import { Fish_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class FishingDefine {
	
	public static FishEquipRefreshAttrInfo_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"value", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FishEquipInfo_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"levelId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"currentAttr", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FishEquipRefreshAttrInfo_Fishing_S2C});
		dic.add(4, {n:"refreshAttr", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FishEquipRefreshAttrInfo_Fishing_S2C});
		return dic;
	}
	
	public static FishingSystemInfo_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"sceneId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"power", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"recoverDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"bait", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"fish", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Fish_GameDef_S2C});
		dic.add(6, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"handbookRecord", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(8, {n:"fishingLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(9, {n:"fishingExp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(10, {n:"fishTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(11, {n:"targetList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(12, {n:"fishingLevelUpRecord", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static FishHistoryInfo_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"maxSize", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"attr", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint32, vft:PFType.Null, vwt:PWType.Base, vbt:PBType.uint64});
		return dic;
	}
	
	public static GetFishingSystemInfoR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		dic.add(3, {n:"fishEquipList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FishEquipInfo_Fishing_S2C});
		return dic;
	}
	
	public static GetFishingHistoryInfoR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FishHistoryInfo_Fishing_S2C});
		return dic;
	}
	
	public static UpLevelR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		return dic;
	}
	
	public static UseBait_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static UseBaitR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		return dic;
	}
	
	public static FishingR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		dic.add(3, {n:"costTime", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"newHistoryInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishHistoryInfo_Fishing_S2C});
		dic.add(6, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static SellFish_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"color", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SellFishR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"removeUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static PlaceFishR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		dic.add(3, {n:"fishList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Fish_GameDef_S2C});
		return dic;
	}
	
	public static FishingEquipUpGrade_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FishingEquipUpGradeR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"fishEquip", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishEquipInfo_Fishing_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static FishingEquipRefreshAttr_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"useType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FishingEquipRefreshAttrR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"fishEquip", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishEquipInfo_Fishing_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static FishingEquipSaveAttr_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FishingEquipSaveAttrR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"fishEquip", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishEquipInfo_Fishing_S2C});
		return dic;
	}
	
	public static FishingToGround_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FishingToGroundR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		return dic;
	}
	
	public static FishingDailyTaskCommit_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static FishingDailyTaskCommitR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		return dic;
	}
	
	public static FishingDebugInfoP_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ActiveHandBook_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ActiveHandBookR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		return dic;
	}
	
	public static FishingLevelUpP_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"fishingLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishingExp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FishingPowerP_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"power", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"recoverDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetFishListR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"fishList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Fish_GameDef_S2C});
		return dic;
	}
	
	public static FishListP_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"removeUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"fishList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Fish_GameDef_S2C});
		return dic;
	}
	
	public static PowerInfo_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"power", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"recoverDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyPower_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyPowerR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"powerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PowerInfo_Fishing_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetHandbookTargetReward_Fishing_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"chapterId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetHandbookTargetRewardR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"targetList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static UpgradeFishingLevelR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"fishingInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FishingSystemInfo_Fishing_S2C});
		return dic;
	}
	
	public static GetPowerInfoR_Fishing_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"power", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"recoverDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}

}