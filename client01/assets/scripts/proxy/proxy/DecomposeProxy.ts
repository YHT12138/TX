// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { DecomposeModule } from "../../module/decompose/DecomposeModule";
import { DecomposePreviewR_Decompose_S2C, DecomposePreview_Decompose_C2S, DecomposeR_Decompose_S2C, Decompose_Decompose_C2S, GetDecomposeRewardsR_Decompose_S2C, GetDecomposeRewards_Decompose_C2S, GetDecomposeInfoR_Decompose_S2C, GetDecomposeInfo_Decompose_C2S, DecomposeInfo_Decompose_S2C, DecomposeCoreInfo_Decompose_S2C } from "../proto/DecomposeProto";
import { DecomposeDefine } from "../define/DecomposeDefine";


export class DecomposeProxy {
	private static m_Ins:DecomposeProxy;
	public static get Ins():DecomposeProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new DecomposeProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 19;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "DecomposeProxy");
		this._s.register(this._m, 1, "DecomposeCoreInfo", DecomposeCoreInfo_Decompose_S2C, DecomposeDefine.DecomposeCoreInfo_Decompose_S2C_Def);
		this._s.register(this._m, 2, "DecomposeInfo", DecomposeInfo_Decompose_S2C, DecomposeDefine.DecomposeInfo_Decompose_S2C_Def);
		this._s.register(this._m, 3, "GetDecomposeInfo", GetDecomposeInfo_Decompose_C2S, null);
		this._s.register(this._m, 4, "GetDecomposeInfoR", GetDecomposeInfoR_Decompose_S2C, DecomposeDefine.GetDecomposeInfoR_Decompose_S2C_Def, this.GetDecomposeInfoRResponse.bind(this));
		this._s.register(this._m, 5, "GetDecomposeRewards", GetDecomposeRewards_Decompose_C2S, DecomposeDefine.GetDecomposeRewards_Decompose_C2S_Def);
		this._s.register(this._m, 6, "GetDecomposeRewardsR", GetDecomposeRewardsR_Decompose_S2C, DecomposeDefine.GetDecomposeRewardsR_Decompose_S2C_Def, this.GetDecomposeRewardsRResponse.bind(this));
		this._s.register(this._m, 7, "Decompose", Decompose_Decompose_C2S, DecomposeDefine.Decompose_Decompose_C2S_Def);
		this._s.register(this._m, 8, "DecomposeR", DecomposeR_Decompose_S2C, DecomposeDefine.DecomposeR_Decompose_S2C_Def, this.DecomposeRResponse.bind(this));
		this._s.register(this._m, 9, "DecomposePreview", DecomposePreview_Decompose_C2S, DecomposeDefine.DecomposePreview_Decompose_C2S_Def);
		this._s.register(this._m, 10, "DecomposePreviewR", DecomposePreviewR_Decompose_S2C, DecomposeDefine.DecomposePreviewR_Decompose_S2C_Def, this.DecomposePreviewRResponse.bind(this));
	}
	public GetDecomposeInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	public GetDecomposeRewardsRequest(c2s:GetDecomposeRewards_Decompose_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	public DecomposeRequest(c2s:Decompose_Decompose_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	public DecomposePreviewRequest(c2s:DecomposePreview_Decompose_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetDecomposeInfoRResponse(s2c:GetDecomposeInfoR_Decompose_S2C, args:any[], cmd:number = 4) {

		//DecomposeModule.Ins.onGetDecomposeInfoRResponse(s2c, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetDecomposeRewardsRResponse(s2c:GetDecomposeRewardsR_Decompose_S2C, args:any[], cmd:number = 6) {

		//DecomposeModule.Ins.onGetDecomposeRewardsRResponse(s2c, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DecomposeRResponse(s2c:DecomposeR_Decompose_S2C, args:any[], cmd:number = 8) {

		DecomposeModule.Ins.onDecomposeRResponse(s2c, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DecomposePreviewRResponse(s2c:DecomposePreviewR_Decompose_S2C, args:any[], cmd:number = 10) {

		DecomposeModule.Ins.onDecomposePreviewRResponse(s2c, args);
	}
}