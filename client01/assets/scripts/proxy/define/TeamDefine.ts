// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SHeroPosition_Team_S2C, STeam_Team_S2C, SModuleTeam_Team_S2C } from "../proto/TeamProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class TeamDefine {
	
	public static SHeroPosition_Team_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"battlePos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SHeroTeam_Team_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heros", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SHeroPosition_Team_S2C});
		dic.add(2, {n:"teamNo", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static STeam_Team_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"heros", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SHeroPosition_Team_S2C});
		dic.add(2, {n:"equipUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"petUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"teamNo", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SModuleTeam_Team_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:STeam_Team_S2C});
		return dic;
	}
	
	public static GetTeamInfo_Team_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTeamInfoR_Team_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"moduleTeams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SModuleTeam_Team_S2C});
		return dic;
	}
	
	public static ChangeFormation_Team_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"moduleTeams", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SModuleTeam_Team_S2C});
		return dic;
	}
	
	public static ChangeFormationR_Team_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"moduleTeams", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SModuleTeam_Team_S2C});
		return dic;
	}
	
	public static TeamInfoP_Team_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, {n:"moduleTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SModuleTeam_Team_S2C});
		return dic;
	}

}