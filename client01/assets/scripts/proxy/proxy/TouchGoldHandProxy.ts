// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { touchGoldModule } from "../../module/touchGold/touchModule";
import { touchGoldEventType } from "../../module/touchGold/types/touchGoldEventTypes";
import { TouchGoldHandInfo_TouchGoldHand_S2C, GetTouchGoldHandInfo_TouchGoldHand_C2S, GetTouchGoldHandInfoR_TouchGoldHand_S2C, TouchGold_TouchGoldHand_C2S, TouchGoldR_TouchGoldHand_S2C, TouchGoldP_TouchGoldHand_S2C } from "../proto/TouchGoldHandProto";
import { TouchGoldHandDefine } from "../define/TouchGoldHandDefine";


export class TouchGoldHandProxy {
	private static m_Ins:TouchGoldHandProxy;
	public static get Ins():TouchGoldHandProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new TouchGoldHandProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 65;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "TouchGoldHandProxy");
		this._s.register(this._m, 1, "TouchGoldHandInfo", TouchGoldHandInfo_TouchGoldHand_S2C, TouchGoldHandDefine.TouchGoldHandInfo_TouchGoldHand_S2C_Def);
		this._s.register(this._m, 2, "GetTouchGoldHandInfo", GetTouchGoldHandInfo_TouchGoldHand_C2S, null);
		this._s.register(this._m, 3, "GetTouchGoldHandInfoR", GetTouchGoldHandInfoR_TouchGoldHand_S2C, TouchGoldHandDefine.GetTouchGoldHandInfoR_TouchGoldHand_S2C_Def, this.GetTouchGoldHandInfoRResponse.bind(this));
		this._s.register(this._m, 4, "TouchGold", TouchGold_TouchGoldHand_C2S, TouchGoldHandDefine.TouchGold_TouchGoldHand_C2S_Def);
		this._s.register(this._m, 5, "TouchGoldR", TouchGoldR_TouchGoldHand_S2C, TouchGoldHandDefine.TouchGoldR_TouchGoldHand_S2C_Def, this.TouchGoldRResponse.bind(this));
		this._s.register(this._m, 6, "TouchGoldP", TouchGoldP_TouchGoldHand_S2C, TouchGoldHandDefine.TouchGoldP_TouchGoldHand_S2C_Def, this.TouchGoldPPush.bind(this));
	}
	public GetTouchGoldHandInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	public TouchGoldRequest(c2s:TouchGold_TouchGoldHand_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTouchGoldHandInfoRResponse(s2c:GetTouchGoldHandInfoR_TouchGoldHand_S2C, args:any[], cmd:number = 3) {

		touchGoldModule.Ins.updateInfo(s2c.info, touchGoldEventType.updateInfo)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TouchGoldRResponse(s2c:TouchGoldR_TouchGoldHand_S2C, args:any[], cmd:number = 5) {


		touchGoldModule.Ins.updateInfo(s2c.info, touchGoldEventType.touchGold,s2c.clientReward,s2c.clientCost,s2c.showList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TouchGoldPPush(s2c:TouchGoldP_TouchGoldHand_S2C, args:any[]) {

	}
}