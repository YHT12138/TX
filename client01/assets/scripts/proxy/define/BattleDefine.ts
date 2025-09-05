// 此代码自动生成,不要手动修改.
import { SBattleInfo_BattleDef_S2C, SBattleTeam_BattleDef_S2C, SEntityResult_BattleDef_S2C } from "../proto/BattleDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SClientReward_GameDef_S2C, SReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class BattleDefine {
	
	public static SBattleInfoP_Battle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(6, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SBattleInfo_BattleDef_S2C});
		return dic;
	}
	
	public static SBattleResultP_Battle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"battleType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(4, {n:"battleInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SBattleInfo_BattleDef_S2C});
		dic.add(5, {n:"teams", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SBattleTeam_BattleDef_S2C});
		dic.add(6, {n:"hurt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(7, {n:"star", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(8, {n:"entityResults", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SEntityResult_BattleDef_S2C});
		dic.add(9, {n:"normalRewards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		dic.add(10, {n:"extRewards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		dic.add(11, {n:"escaped", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(12, {n:"clientKey", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(13, {n:"groupId", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static BattleEnd_Battle_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, {n:"battleType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattleEndR_Battle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChallengePlayer_Battle_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static ChallengePlayerR_Battle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BattlePlayBack_Battle_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"clientKey", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static BattlePlayBackR_Battle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}

}