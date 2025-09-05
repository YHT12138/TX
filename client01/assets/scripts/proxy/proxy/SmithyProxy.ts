// 此代码自动生成,只允许修改处理方法. @version:24;
import { SmithyInfo_Smithy_S2C, GetSmithyInfo_Smithy_C2S, GetSmithyInfoR_Smithy_S2C, SmithyForgeIron_Smithy_C2S, SmithyForgeIronR_Smithy_S2C } from "../proto/SmithyProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { SmithyDefine } from "../define/SmithyDefine";


export class SmithyProxy {
	private static m_Ins:SmithyProxy;
	public static get Ins():SmithyProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new SmithyProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 42;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "SmithyProxy");
		this._s.register(this._m, 1, "SmithyInfo", SmithyInfo_Smithy_S2C, SmithyDefine.SmithyInfo_Smithy_S2C_Def);
		this._s.register(this._m, 2, "GetSmithyInfo", GetSmithyInfo_Smithy_C2S, null);
		this._s.register(this._m, 3, "GetSmithyInfoR", GetSmithyInfoR_Smithy_S2C, SmithyDefine.GetSmithyInfoR_Smithy_S2C_Def, this.GetSmithyInfoRResponse.bind(this));
		this._s.register(this._m, 4, "SmithyForgeIron", SmithyForgeIron_Smithy_C2S, SmithyDefine.SmithyForgeIron_Smithy_C2S_Def);
		this._s.register(this._m, 5, "SmithyForgeIronR", SmithyForgeIronR_Smithy_S2C, SmithyDefine.SmithyForgeIronR_Smithy_S2C_Def, this.SmithyForgeIronRResponse.bind(this));
	}
	public GetSmithyInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	public SmithyForgeIronRequest(c2s:SmithyForgeIron_Smithy_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSmithyInfoRResponse(s2c:GetSmithyInfoR_Smithy_S2C, args:any[], cmd:number = 3) {

		if(args[0] instanceof Function) args[0](s2c, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SmithyForgeIronRResponse(s2c:SmithyForgeIronR_Smithy_S2C, args:any[], cmd:number = 5) {

		if(args[0] instanceof Function) args[0](s2c, args);
	}
}