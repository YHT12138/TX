// 此代码自动生成,不要手动修改.
import { HeroArtifact_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, SClientRewardPreview_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../proto/GameDefProto";
import { ArtifactHistoryInfo_HeroArtifact_S2C, HeroArtifactCommonInfo_HeroArtifact_S2C, SlotUuidInfo_HeroArtifact_S2C, HeroArtifactLockSlot_HeroArtifact_S2C } from "../proto/HeroArtifactProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class HeroArtifactDefine {
	
	public static GetHeroArtifactInfoR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ArtifactHistoryInfo_HeroArtifact_S2C});
		dic.add(4, {n:"commonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifactCommonInfo_HeroArtifact_S2C});
		return dic;
	}
	
	public static HeroArtifactPutOn_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroArtifactPutOnR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroArtifactPutDown_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroArtifactPutDownR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroArtifactListP_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		return dic;
	}
	
	public static ArtifactHistoryInfo_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static ArtifactHistoryListP_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ArtifactHistoryInfo_HeroArtifact_S2C});
		return dic;
	}
	
	public static SlotUuidInfo_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"slotNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroArtifactNewUpStar_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"uuidInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SlotUuidInfo_HeroArtifact_S2C});
		return dic;
	}
	
	public static HeroArtifactNewUpStarR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static HeroArtifactRollback_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroArtifactRollbackR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		return dic;
	}
	
	public static HeroArtifactRollbackPreview_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroArtifactRollbackPreviewR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"rewardPreview", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		return dic;
	}
	
	public static HeroArtifactCommonInfo_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"starReceivedList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		dic.add(2, {n:"starExp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetHeroArtifactStarPoint_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetHeroArtifactStarPointR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"commonInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifactCommonInfo_HeroArtifact_S2C});
		return dic;
	}
	
	public static UpGradeHeroArtifact_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static UpGradeHeroArtifactR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static UpSectionHeroArtifact_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"uuidInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		return dic;
	}
	
	public static UpSectionHeroArtifactR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		return dic;
	}
	
	public static HeroArtifactLockSlot_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"lockSlotId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static HeroArtifactBaptize_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"slotLock", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifactLockSlot_HeroArtifact_S2C});
		return dic;
	}
	
	public static HeroArtifactBaptizeR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static HeroArtifactBaptizeExchange_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuidLeft", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"uuidRight", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"slotExchange", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifactLockSlot_HeroArtifact_S2C});
		return dic;
	}
	
	public static HeroArtifactBaptizeExchangeR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static HeroArtifactBaptizeReset_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static HeroArtifactBaptizeResetR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		return dic;
	}
	
	public static HeroArtifactBaptizeUp_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"slotId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static HeroArtifactBaptizeUpR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static HeroArtifactBaptizeAdvanced_HeroArtifact_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"slotId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}
	
	public static HeroArtifactBaptizeAdvancedR_HeroArtifact_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}

}