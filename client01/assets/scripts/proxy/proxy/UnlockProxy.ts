// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { UnlockRewardInfoP_Unlock_S2C, UnlockInfo_Unlock_S2C } from "../proto/UnlockProto";
import { UnlockDefine } from "../define/UnlockDefine";


export class UnlockProxy {
	private static m_Ins:UnlockProxy;
	public static get Ins():UnlockProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new UnlockProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 14;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "UnlockProxy");
		this._s.register(this._m, 1, "UnlockInfo", UnlockInfo_Unlock_S2C, UnlockDefine.UnlockInfo_Unlock_S2C_Def);
		this._s.register(this._m, 2, "UnlockRewardInfoP", UnlockRewardInfoP_Unlock_S2C, UnlockDefine.UnlockRewardInfoP_Unlock_S2C_Def, this.UnlockRewardInfoPPush.bind(this));
	}
	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UnlockRewardInfoPPush(s2c:UnlockRewardInfoP_Unlock_S2C, args:any[]) {

		for (let i = 0; i < s2c.info.length; i++) {
			let t = s2c.info[i];
			EntityDataParser.Ins.handleClientRewardAndCost(t.clientReward, undefined, false);
		}
	}
}