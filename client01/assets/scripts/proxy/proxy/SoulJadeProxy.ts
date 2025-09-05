// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { SoulJadeModule } from "../../module/soulJade/SoulJadeModule";
import { SoulJadeModuleEventType } from "../../module/soulJade/types/SoulJadeModuleEventType";
import { SoulJade_GameDef_S2C } from "../proto/GameDefProto";
import { GetSoulJadeInfo_SoulJade_C2S, GetSoulJadeInfoR_SoulJade_S2C, UpGradeSoulJadeR_SoulJade_S2C, PutOnSoulJade_SoulJade_C2S, PutOnSoulJadeR_SoulJade_S2C, PutDownSoulJade_SoulJade_C2S, PutDownSoulJadeR_SoulJade_S2C, PushSoulJadeListP_SoulJade_S2C, UpGradeSoulJade_SoulJade_C2S } from "../proto/SoulJadeProto";
import { SoulJadeDefine } from "../define/SoulJadeDefine";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";


export class SoulJadeProxy {
	private static m_Ins: SoulJadeProxy;
	public static get Ins(): SoulJadeProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new SoulJadeProxy();
		}
		return this.m_Ins;
	}

	private _m: number = 102;
	private _s: SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "SoulJadeProxy");
		this._s.register(this._m, 1, "GetSoulJadeInfo", GetSoulJadeInfo_SoulJade_C2S, null);
		this._s.register(this._m, 2, "GetSoulJadeInfoR", GetSoulJadeInfoR_SoulJade_S2C, SoulJadeDefine.GetSoulJadeInfoR_SoulJade_S2C_Def, this.GetSoulJadeInfoRResponse.bind(this));
		this._s.register(this._m, 3, "PutOnSoulJade", PutOnSoulJade_SoulJade_C2S, SoulJadeDefine.PutOnSoulJade_SoulJade_C2S_Def);
		this._s.register(this._m, 4, "PutOnSoulJadeR", PutOnSoulJadeR_SoulJade_S2C, SoulJadeDefine.PutOnSoulJadeR_SoulJade_S2C_Def, this.PutOnSoulJadeRResponse.bind(this));
		this._s.register(this._m, 5, "PutDownSoulJade", PutDownSoulJade_SoulJade_C2S, SoulJadeDefine.PutDownSoulJade_SoulJade_C2S_Def);
		this._s.register(this._m, 6, "PutDownSoulJadeR", PutDownSoulJadeR_SoulJade_S2C, SoulJadeDefine.PutDownSoulJadeR_SoulJade_S2C_Def, this.PutDownSoulJadeRResponse.bind(this));
		this._s.register(this._m, 7, "PushSoulJadeListP", PushSoulJadeListP_SoulJade_S2C, SoulJadeDefine.PushSoulJadeListP_SoulJade_S2C_Def, this.PushSoulJadeListPPush.bind(this));
		this._s.register(this._m, 8, "UpGradeSoulJade", UpGradeSoulJade_SoulJade_C2S, SoulJadeDefine.UpGradeSoulJade_SoulJade_C2S_Def);
		this._s.register(this._m, 9, "UpGradeSoulJadeR", UpGradeSoulJadeR_SoulJade_S2C, SoulJadeDefine.UpGradeSoulJadeR_SoulJade_S2C_Def, this.UpGradeSoulJadeRResponse.bind(this));
	}
	public GetSoulJadeInfoRequest(args?: any[]) {
		this._s.send(this._m, 1, null, args);
	}

	// 穿戴		
	public PutOnSoulJadeRequest(c2s: PutOnSoulJade_SoulJade_C2S, args?: any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 卸下		
	public PutDownSoulJadeRequest(c2s: PutDownSoulJade_SoulJade_C2S, args?: any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 升级		
	public UpGradeSoulJadeRequest(c2s: UpGradeSoulJade_SoulJade_C2S, args?: any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSoulJadeInfoRResponse(s2c: GetSoulJadeInfoR_SoulJade_S2C, args: any[], cmd: number = 2) {
		SoulJadeModule.Ins.updateSoulJadeByList(s2c.soulJadeList, SoulJadeModuleEventType.SoulJadeListUpdate)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnSoulJadeRResponse(s2c: PutOnSoulJadeR_SoulJade_S2C, args: any[], cmd: number = 4) {

		let soulJadeData: SoulJade_GameDef_S2C = null;
		s2c.soulJadeList.forEach((value, index) => {
			if (soulJadeData) return
			if (value.pos != 0) {
				soulJadeData = value
			}

		})


		SoulJadeModule.Ins.updateSoulJadeByList(s2c.soulJadeList, SoulJadeModuleEventType.SoulJadePutAndDown, soulJadeData)


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutDownSoulJadeRResponse(s2c: PutDownSoulJadeR_SoulJade_S2C, args: any[], cmd: number = 6) {

		SoulJadeModule.Ins.updateSoulJadeByList(s2c.soulJadeList, SoulJadeModuleEventType.SoulJadePutDownEvent)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushSoulJadeListPPush(s2c: PushSoulJadeListP_SoulJade_S2C, args: any[]) {
		SoulJadeModule.Ins.updateSoulJadeByList(s2c.soulJadeList, SoulJadeModuleEventType.SoulJadeListUpdate)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpGradeSoulJadeRResponse(s2c: UpGradeSoulJadeR_SoulJade_S2C, args: any[], cmd: number = 9) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		SoulJadeModule.Ins.updateSoulJadeByList(s2c.soulJadeList)
		if (args[0] instanceof Function) args[0]();
	}

}