// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { Hero_ModuleTeam_S2C, ModuleTeam_ModuleTeam_S2C } from "../proto/ModuleTeamProto";
import { Hero_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class ModuleTeamDefine {
	
	public static Hero_ModuleTeam_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ModuleTeam_ModuleTeam_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Hero_ModuleTeam_S2C});
		dic.add(3, {n:"petUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"equipUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(5, {n:"fightCap", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(6, {n:"isLocked", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static GetModuleTeamInfo_ModuleTeam_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetModuleTeamInfoR_ModuleTeam_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(3, {n:"moduleTeams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ModuleTeam_ModuleTeam_S2C});
		return dic;
	}
	
	public static ChangeModuleHeroList_ModuleTeam_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Hero_ModuleTeam_S2C});
		return dic;
	}
	
	public static ChangeModuleHeroListR_ModuleTeam_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"moduleTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ModuleTeam_ModuleTeam_S2C});
		return dic;
	}
	
	public static ChangeModuleTeamPet_ModuleTeam_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ChangeModuleTeamPetR_ModuleTeam_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"moduleTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ModuleTeam_ModuleTeam_S2C});
		return dic;
	}
	
	public static ChangeModuleTeamEquip_ModuleTeam_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"equipUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ChangeModuleTeamEquipR_ModuleTeam_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"moduleTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ModuleTeam_ModuleTeam_S2C});
		return dic;
	}
	
	public static ModuleHeroListP_ModuleTeam_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleTeams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:ModuleTeam_ModuleTeam_S2C});
		return dic;
	}
	
	public static HeroPutDown_ModuleTeam_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"newUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static HeroPutDownR_ModuleTeam_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"heroList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Hero_GameDef_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"moduleTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ModuleTeam_ModuleTeam_S2C});
		return dic;
	}

}