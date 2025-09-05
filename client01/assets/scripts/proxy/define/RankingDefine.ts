// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { CommonRankItem_GameDef_S2C, TeamCommonRankItem_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class RankingDefine {
	
	public static GetCommonRank_Ranking_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rankType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"rankSubType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetCommonRankR_Ranking_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"selfRank", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		dic.add(3, {n:"ranks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		dic.add(4, {n:"subKey", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetTeamCommonRank_Ranking_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rankType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"pageIndex", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetTeamCommonRankR_Ranking_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"selfRank", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TeamCommonRankItem_GameDef_S2C});
		dic.add(3, {n:"ranks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:TeamCommonRankItem_GameDef_S2C});
		dic.add(4, {n:"pageSize", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"totalCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"subKey", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static CommonRankP_Ranking_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"rankType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"selfRank", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		dic.add(4, {n:"ranks", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CommonRankItem_GameDef_S2C});
		dic.add(5, {n:"subKey", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}

}