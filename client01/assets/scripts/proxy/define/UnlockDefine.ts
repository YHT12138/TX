// 此代码自动生成,不要手动修改.
import { SClientReward_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { UnlockInfo_Unlock_S2C } from "../proto/UnlockProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class UnlockDefine {
	
	public static UnlockInfo_Unlock_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static UnlockRewardInfoP_Unlock_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"info", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:UnlockInfo_Unlock_S2C});
		return dic;
	}

}