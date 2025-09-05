// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SummonerDerma_GameDef_S2C, Summoner_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C } from "../proto/GameDefProto";
import { DermaHistoryInfo_SummonerDerma_S2C } from "../proto/SummonerDermaProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class SummonerDermaDefine {
	
	public static DermaHistoryInfo_SummonerDerma_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetSummonerDermaInfoR_SummonerDerma_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"dermaList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SummonerDerma_GameDef_S2C});
		dic.add(3, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:DermaHistoryInfo_SummonerDerma_S2C});
		dic.add(4, {n:"handbookList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		return dic;
	}
	
	public static PutOnSummonerDerma_SummonerDerma_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static PutOnSummonerDermaR_SummonerDerma_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"summonerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:Summoner_GameDef_S2C});
		dic.add(3, {n:"dermaList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SummonerDerma_GameDef_S2C});
		return dic;
	}
	
	public static ActivateSummonerDerma_SummonerDerma_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static ActivateSummonerDermaR_SummonerDerma_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static ActivateSummonerDermaHandbook_SummonerDerma_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static ActivateSummonerDermaHandbookR_SummonerDerma_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"handbookList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		return dic;
	}
	
	public static SummonerDermaHistoryListP_SummonerDerma_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"historyList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:DermaHistoryInfo_SummonerDerma_S2C});
		return dic;
	}

}