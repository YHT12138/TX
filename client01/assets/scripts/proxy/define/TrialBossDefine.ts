// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { TrialBossPlayer_TrialBoss_S2C } from "../proto/TrialBossProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class TrialBossDefine {
	
	public static TrialBossPlayer_TrialBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"maxHurt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"targeted", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		return dic;
	}
	
	public static GetTrialBossInfoR_TrialBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"player", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TrialBossPlayer_TrialBoss_S2C});
		return dic;
	}
	
	public static Challenge_TrialBoss_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"code", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChallengeR_TrialBoss_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"player", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TrialBossPlayer_TrialBoss_S2C});
		dic.add(3, {n:"key", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}

}