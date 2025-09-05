// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { MinGameModule } from "../../module/min_game/MinGameModule";
import { NihilityDefine } from "../define/NihilityDefine";
import { GetnihilityInfo_Nihility_C2S, GetnihilityInfoR_Nihility_S2C, Getpassreward_Nihility_C2S, GetpassrewardR_Nihility_S2C } from "../proto/NihilityProto";


export class NihilityProxy {
	private static m_Ins:NihilityProxy;
	public static get Ins():NihilityProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new NihilityProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 80;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "NihilityProxy");
		this._s.register(this._m, 1, "GetnihilityInfo", GetnihilityInfo_Nihility_C2S, null);
		this._s.register(this._m, 2, "GetnihilityInfoR", GetnihilityInfoR_Nihility_S2C, NihilityDefine.GetnihilityInfoR_Nihility_S2C_Def, this.GetnihilityInfoRResponse.bind(this));
		this._s.register(this._m, 3, "Getpassreward", Getpassreward_Nihility_C2S, NihilityDefine.Getpassreward_Nihility_C2S_Def);
		this._s.register(this._m, 4, "GetpassrewardR", GetpassrewardR_Nihility_S2C, NihilityDefine.GetpassrewardR_Nihility_S2C_Def, this.GetpassrewardRResponse.bind(this));
	}
	// 信息 上一个奖励code
	public GetnihilityInfoRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	public GetpassrewardRequest(c2s:Getpassreward_Nihility_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetnihilityInfoRResponse(s2c:GetnihilityInfoR_Nihility_S2C, args:any[], cmd:number = 2) {
		MinGameModule.Ins.setMinGameLevel(s2c.id);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetpassrewardRResponse(s2c:GetpassrewardR_Nihility_S2C, args:any[], cmd:number = 4) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true, true, {specialLayer : UILayerType.ExtGame});
		MinGameModule.Ins.setMinGameLevel(s2c.id);
	}
}