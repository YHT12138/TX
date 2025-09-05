// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SummonerTitle_GameDef_S2C, Summoner_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { TitleHistoryInfo_SummonerTitle_S2C } from "../proto/SummonerTitleProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class SummonerTitleDefine {
	
	public static TitleHistoryInfo_SummonerTitle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetSummonerTitleInfoR_SummonerTitle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"titleList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SummonerTitle_GameDef_S2C});
		dic.add(3, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TitleHistoryInfo_SummonerTitle_S2C});
		return dic;
	}
	
	public static PutOnSummonerTitle_SummonerTitle_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static PutOnSummonerTitleR_SummonerTitle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"summonerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Summoner_GameDef_S2C});
		dic.add(3, {n:"titleList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SummonerTitle_GameDef_S2C});
		return dic;
	}
	
	public static ActivateSummonerTitle_SummonerTitle_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static ActivateSummonerTitleR_SummonerTitle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static SummonerTitleHistoryListP_SummonerTitle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TitleHistoryInfo_SummonerTitle_S2C});
		return dic;
	}
	
	public static PushSummonerTitleInfoP_SummonerTitle_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"titleList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SummonerTitle_GameDef_S2C});
		dic.add(2, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TitleHistoryInfo_SummonerTitle_S2C});
		dic.add(3, {n:"summonerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Summoner_GameDef_S2C});
		return dic;
	}

}