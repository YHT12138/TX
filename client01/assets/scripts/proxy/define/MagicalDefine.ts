// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { Magical_GameDef_S2C, UuidCostInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, SClientRewardPreview_GameDef_S2C } from "../proto/GameDefProto";
import { MagicalHistoryInfo_Magical_S2C, MagicalPointList_Magical_S2C } from "../proto/MagicalProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class MagicalDefine {
	
	public static MagicalHistoryInfo_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static MagicalPointList_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pointList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static GetMagicalInfoR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(3, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:MagicalHistoryInfo_Magical_S2C});
		dic.add(4, {n:"handbookList", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint64, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:MagicalPointList_Magical_S2C});
		return dic;
	}
	
	public static PutOnMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static PutOnMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magical", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		return dic;
	}
	
	public static PutDownMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static PutDownMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magical", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		return dic;
	}
	
	public static UpGradeMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"uuidInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		return dic;
	}
	
	public static UpGradeMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static UpStarMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"uuidInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		dic.add(3, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static UpStarMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static EngraveMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"itemCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static EngraveMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magical", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static RollbackMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static RollbackMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magical", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static RollbackMagicalPreview_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static RollbackMagicalPreviewR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientRewardPreview", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		return dic;
	}
	
	public static PushMagicalListP_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		return dic;
	}
	
	public static ActivateMagicalHandbook_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"starLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static ActivateMagicalHandbookR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"handbookList", ft:PFType.Map, wt:PWType.Auto, bt:PBType.uint64, vft:PFType.Null, vwt:PWType.Auto, vbt:PBType.object, refCls:MagicalPointList_Magical_S2C});
		return dic;
	}
	
	public static MagicalHistoryListP_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:MagicalHistoryInfo_Magical_S2C});
		return dic;
	}
	
	public static UpGradeReformMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static UpGradeReformMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static UpSectionReformMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"uuidInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		return dic;
	}
	
	public static UpSectionReformMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(3, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static RollbackMagicalReform_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static RollbackMagicalReformR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"magical", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static RollbackMagicalReformPreview_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static RollbackMagicalReformPreviewR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientRewardPreview", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientRewardPreview_GameDef_S2C});
		return dic;
	}
	
	public static UpstarReformMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static UpstarReformMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static UpExtremeMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"skillId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(3, {n:"uuidInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidCostInfo_GameDef_S2C});
		return dic;
	}
	
	public static UpExtremeMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static SelectExtremeSkillMagical_Magical_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"skillId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static SelectExtremeSkillMagicalR_Magical_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		return dic;
	}

}