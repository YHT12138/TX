// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SClientReward_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export class UnlockInfo_Unlock_S2C implements IS2C {
	// 解锁列表id
	id?:number;

	// 奖励
	clientReward?:SClientReward_GameDef_S2C;
}

export class UnlockRewardInfoP_Unlock_S2C implements IS2C {
	//repeated UnlockInfo info = 1;
	info:List<UnlockInfo_Unlock_S2C>;
}