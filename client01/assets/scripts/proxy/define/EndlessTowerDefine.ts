// 此代码自动生成,不要手动修改.
import { EndlessTowerInfo_EndlessTower_S2C, DailyReward_EndlessTower_S2C } from "../proto/EndlessTowerProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class EndlessTowerDefine {
	
	public static EndlessTowerR_EndlessTower_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EndlessTowerInfo_EndlessTower_S2C});
		return dic;
	}
	
	public static DailyReward_EndlessTower_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"reward", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static EndlessTowerInfo_EndlessTower_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"achieveReward", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.int32});
		dic.add(3, {n:"dailyReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:DailyReward_EndlessTower_S2C});
		return dic;
	}
	
	public static PushEndlessTowerInfoP_EndlessTower_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EndlessTowerInfo_EndlessTower_S2C});
		return dic;
	}
	
	public static EndlessTowerAchievement_EndlessTower_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static EndlessTowerAchievementR_EndlessTower_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EndlessTowerInfo_EndlessTower_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static EndlessTowerDailyRewardR_EndlessTower_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EndlessTowerInfo_EndlessTower_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static EndlessTowerBattleR_EndlessTower_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		return dic;
	}

}