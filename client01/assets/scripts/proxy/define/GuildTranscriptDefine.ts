// 此代码自动生成,不要手动修改.
import { BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { GuildTranscriptKillInfo_GuildTranscript_S2C, GuildTranscriptBossLifeInfo_GuildTranscript_S2C, GuildTranscriptInfo_GuildTranscript_S2C, GuildTranscriptBossInfo_GuildTranscript_S2C } from "../proto/GuildTranscriptProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class GuildTranscriptDefine {
	
	public static GuildTranscriptKillInfo_GuildTranscript_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GuildTranscriptBossLifeInfo_GuildTranscript_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"maxLife", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"curLife", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"pos", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GuildTranscriptBossInfo_GuildTranscript_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"killInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildTranscriptKillInfo_GuildTranscript_S2C});
		dic.add(2, {n:"bossLifeInfo", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:GuildTranscriptBossLifeInfo_GuildTranscript_S2C});
		dic.add(3, {n:"sectionId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GuildTranscriptInfo_GuildTranscript_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"purchasedNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"killedId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetGuildTranscriptInfoR_GuildTranscript_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildTranscriptInfo_GuildTranscript_S2C});
		return dic;
	}
	
	public static GetGuildTranscriptDetailInfo_GuildTranscript_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetGuildTranscriptDetailInfoR_GuildTranscript_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"bossInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildTranscriptBossInfo_GuildTranscript_S2C});
		return dic;
	}
	
	public static ChallengeGuildTranscript_GuildTranscript_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChallengeGuildTranscriptR_GuildTranscript_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildTranscriptInfo_GuildTranscript_S2C});
		dic.add(3, {n:"bossInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildTranscriptBossInfo_GuildTranscript_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(5, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GuildTranscriptInfoP_GuildTranscript_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildTranscriptInfo_GuildTranscript_S2C});
		dic.add(2, {n:"bossInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:GuildTranscriptBossInfo_GuildTranscript_S2C});
		return dic;
	}

}