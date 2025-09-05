// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SBattleEntity_BattleDef_S2C, SEquipEntity_BattleDef_S2C, SBattleHorse_BattleDef_S2C, MemberInfo_BattleDef_S2C, AccountBuff_BattleDef_S2C, Buff_BattleDef_S2C, SBattleRes_BattleDef_S2C, SBattleRound_BattleDef_S2C } from "../proto/BattleDefProto";
import { BaseInfo_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class BattleDefDefine {
	
	public static Buff_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"xId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"value", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static AccountBuff_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"value", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static SBattleEntity_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entityId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"life", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(5, {n:"lifeMax", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(6, {n:"anger", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"angerMax", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(8, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(9, {n:"dermaCode", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(10, {n:"sectionLevel", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(11, {n:"attr", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(12, {n:"ext", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(13, {n:"skillIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		return dic;
	}
	
	public static SEquipEntity_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entityId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(3, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"anger", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(7, {n:"angerMax", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SBattleTeam_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"camp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"entities", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleEntity_BattleDef_S2C});
		dic.add(5, {n:"positionType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"equip", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SEquipEntity_BattleDef_S2C});
		dic.add(7, {n:"horses", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleHorse_BattleDef_S2C});
		dic.add(8, {n:"destiny", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SBattleEntity_BattleDef_S2C});
		dic.add(10, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(11, {n:"members", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:MemberInfo_BattleDef_S2C});
		return dic;
	}
	
	public static SBattleRes_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entityId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"sourceId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"value", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(5, {n:"buffAccount", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:AccountBuff_BattleDef_S2C});
		dic.add(6, {n:"buffAdd", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Buff_BattleDef_S2C});
		dic.add(7, {n:"buffRemove", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(8, {n:"life", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(9, {n:"anger", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(10, {n:"skillId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(11, {n:"shield", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(12, {n:"effectId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SBattleRound_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"roundNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"index", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"resNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"roundRes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleRes_BattleDef_S2C});
		dic.add(5, {n:"afterBattleRes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleRes_BattleDef_S2C});
		dic.add(6, {n:"beforeBattleRes", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleRes_BattleDef_S2C});
		return dic;
	}
	
	public static SBattleInfo_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"rounds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleRound_BattleDef_S2C});
		dic.add(3, {n:"battleDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(4, {n:"totalRound", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"resultDraw", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static SEntityResult_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entityId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"totalHurt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"totalCure", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"life", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(5, {n:"totalInjury", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static SWchessBattleTeam_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"camp", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"entities", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleEntity_BattleDef_S2C});
		dic.add(5, {n:"positionType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static MemberInfo_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"entityId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static SBattleHorse_BattleDef_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"skillList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint32});
		dic.add(3, {n:"transformList", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}

}