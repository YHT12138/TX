// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { RuneModule } from "../../module/rune/RuneModule";
import { RuneModuleEventType } from "../../module/rune/types/RuneModuleEventType";
import { Rune_GameDef_S2C } from "../proto/GameDefProto";
import { GetRuneInfo_Rune_C2S, GetRuneInfoR_Rune_S2C, PutOnRune_Rune_C2S, PutOnRuneR_Rune_S2C, PutDownRune_Rune_C2S, PutDownRuneR_Rune_S2C, PushRuneListP_Rune_S2C, CombineRune_Rune_C2S, CombineRuneR_Rune_S2C } from "../proto/RuneProto";
import { RuneDefine } from "../define/RuneDefine";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";


export class RuneProxy {
	private static m_Ins:RuneProxy;
	public static get Ins():RuneProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new RuneProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 69;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "RuneProxy");
		this._s.register(this._m, 1, "GetRuneInfo", GetRuneInfo_Rune_C2S, null);
		this._s.register(this._m, 2, "GetRuneInfoR", GetRuneInfoR_Rune_S2C, RuneDefine.GetRuneInfoR_Rune_S2C_Def, this.GetRuneInfoRResponse.bind(this));
		this._s.register(this._m, 3, "PutOnRune", PutOnRune_Rune_C2S, RuneDefine.PutOnRune_Rune_C2S_Def);
		this._s.register(this._m, 4, "PutOnRuneR", PutOnRuneR_Rune_S2C, RuneDefine.PutOnRuneR_Rune_S2C_Def, this.PutOnRuneRResponse.bind(this));
		this._s.register(this._m, 5, "PutDownRune", PutDownRune_Rune_C2S, RuneDefine.PutDownRune_Rune_C2S_Def);
		this._s.register(this._m, 6, "PutDownRuneR", PutDownRuneR_Rune_S2C, RuneDefine.PutDownRuneR_Rune_S2C_Def, this.PutDownRuneRResponse.bind(this));
		this._s.register(this._m, 7, "PushRuneListP", PushRuneListP_Rune_S2C, RuneDefine.PushRuneListP_Rune_S2C_Def, this.PushRuneListPPush.bind(this));
		this._s.register(this._m, 8, "CombineRune", CombineRune_Rune_C2S, RuneDefine.CombineRune_Rune_C2S_Def);
		this._s.register(this._m, 9, "CombineRuneR", CombineRuneR_Rune_S2C, RuneDefine.CombineRuneR_Rune_S2C_Def, this.CombineRuneRResponse.bind(this));
	}
	public GetRuneInfoRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	// 穿戴		
	public PutOnRuneRequest(c2s:PutOnRune_Rune_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 卸下		
	public PutDownRuneRequest(c2s:PutDownRune_Rune_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 护身符合成		
	public CombineRuneRequest(c2s:CombineRune_Rune_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRuneInfoRResponse(s2c:GetRuneInfoR_Rune_S2C, args:any[], cmd:number = 2) {


		RuneModule.Ins.updateRuneByList(s2c.runeList,RuneModuleEventType.RuneListUpdate)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnRuneRResponse(s2c:PutOnRuneR_Rune_S2C, args:any[], cmd:number = 4) {

		let runeData:Rune_GameDef_S2C=null;
		s2c.runeList.forEach((value,index)=>{
			if(runeData) return
			if(value.pos!=0){
				runeData=value
			}

		})


		RuneModule.Ins.updateRuneByList(s2c.runeList,RuneModuleEventType.RunePutAndDown,runeData)

		
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutDownRuneRResponse(s2c:PutDownRuneR_Rune_S2C, args:any[], cmd:number = 6) {

		RuneModule.Ins.updateRuneByList(s2c.runeList,RuneModuleEventType.RunePutDownEvent)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushRuneListPPush(s2c:PushRuneListP_Rune_S2C, args:any[]) {
		RuneModule.Ins.updateRuneByList(s2c.runeList,RuneModuleEventType.RuneListUpdate)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CombineRuneRResponse(s2c:CombineRuneR_Rune_S2C, args:any[], cmd:number = 9) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		RuneModule.Ins.dispatchEvent(RuneModuleEventType.CombineRuneRResponse, s2c);
	}
}