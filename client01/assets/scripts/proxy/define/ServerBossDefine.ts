// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { ServerBossPlayer_ServerBoss_S2C, ServerBossInfo_ServerBoss_S2C, ServerBossGuild_ServerBoss_S2C } from "../proto/ServerBossProto";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class ServerBossDefine {
	
	public static ServerBossPlayer_ServerBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"maxHurt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"targeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		dic.add(3, {n:"times", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"buyTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ServerBossGuild_ServerBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"maxHurt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"warId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ServerBossInfo_ServerBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetServerBossInfoR_ServerBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ServerBossPlayer_ServerBoss_S2C});
		dic.add(3, {n:"bossInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ServerBossInfo_ServerBoss_S2C});
		dic.add(4, {n:"guildInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ServerBossGuild_ServerBoss_S2C});
		return dic;
	}
	
	public static ChallengeR_ServerBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ServerBossPlayer_ServerBoss_S2C});
		dic.add(3, {n:"key", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(4, {n:"guildInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ServerBossGuild_ServerBoss_S2C});
		dic.add(5, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetHurtRewards_ServerBoss_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetHurtRewardsR_ServerBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"playerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:ServerBossPlayer_ServerBoss_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}

}