// 此代码自动生成,不要手动修改.
import { Hero_GameDef_S2C, Equip_GameDef_S2C, HeroArtifact_GameDef_S2C, Rune_GameDef_S2C, Magical_GameDef_S2C, Fish_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { UuidInfos_BattleFormation_S2C, BattleFormationHeroInfo_BattleFormation_S2C, BattleFormationInfo_BattleFormation_S2C, BattleFormationModuleInfo_BattleFormation_S2C, BattleFormationTeamInfo_BattleFormation_S2C } from "../proto/BattleFormationProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class BattleFormationDefine {
	
	public static BattleFormationInfo_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		dic.add(2, {n:"equipList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Equip_GameDef_S2C});
		dic.add(4, {n:"heroArtifactList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:HeroArtifact_GameDef_S2C});
		dic.add(8, {n:"runeList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Rune_GameDef_S2C});
		dic.add(9, {n:"magicalList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Magical_GameDef_S2C});
		dic.add(10, {n:"fishList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Fish_GameDef_S2C});
		dic.add(11, {n:"teamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(12, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(13, {n:"teamName", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static BattleFormationHeroInfo_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"originalHeroUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"magicalUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"heroArtifactUuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"runeUuidInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidInfos_BattleFormation_S2C});
		dic.add(7, {n:"fishUuidInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UuidInfos_BattleFormation_S2C});
		return dic;
	}
	
	public static BattleFormationTeamInfo_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"battleFormationHeroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleFormationHeroInfo_BattleFormation_S2C});
		return dic;
	}
	
	public static GetBattleFormationInfoR_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battleFormationList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleFormationInfo_BattleFormation_S2C});
		dic.add(3, {n:"battleFormationModuleList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleFormationModuleInfo_BattleFormation_S2C});
		return dic;
	}
	
	public static ModifyBattleFormationName_BattleFormation_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamName", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ModifyBattleFormationNameR_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ModifyBattleFormationTeam_BattleFormation_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"teamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battleFormationTeamInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BattleFormationTeamInfo_BattleFormation_S2C});
		return dic;
	}
	
	public static ModifyBattleFormationTeamR_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battleFormationInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BattleFormationInfo_BattleFormation_S2C});
		return dic;
	}
	
	public static BattleFormationInfoP_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"battleFormationList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleFormationInfo_BattleFormation_S2C});
		return dic;
	}
	
	public static BattleFormationModuleInfo_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChooseBattleFormationTeam_BattleFormation_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teamId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChooseBattleFormationTeamR_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battleFormationModuleList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleFormationModuleInfo_BattleFormation_S2C});
		return dic;
	}
	
	public static UuidInfos_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ModuleInfoP_BattleFormation_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"battleFormationModuleList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BattleFormationModuleInfo_BattleFormation_S2C});
		return dic;
	}

}