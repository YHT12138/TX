// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { PlayerFrameModule } from "../../module/player/PlayerFrameModule";
import { PlayerModule } from "../../module/player/PlayerModule";
import { FrameDefine } from "../define/FrameDefine";
import { GetFrameInfo_Frame_C2S, GetFrameInfoR_Frame_S2C, ActivateFrame_Frame_C2S, ActivateFrameR_Frame_S2C, PushFrameInfoP_Frame_S2C, FrameInfo_Frame_S2C } from "../proto/FrameProto";


export class FrameProxy {
	private static m_Ins:FrameProxy;
	public static get Ins():FrameProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new FrameProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 97;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "FrameProxy");
		this._s.register(this._m, 1, "FrameInfo", FrameInfo_Frame_S2C, FrameDefine.FrameInfo_Frame_S2C_Def);
		this._s.register(this._m, 2, "GetFrameInfo", GetFrameInfo_Frame_C2S, null);
		this._s.register(this._m, 3, "GetFrameInfoR", GetFrameInfoR_Frame_S2C, FrameDefine.GetFrameInfoR_Frame_S2C_Def, this.GetFrameInfoRResponse.bind(this));
		this._s.register(this._m, 4, "ActivateFrame", ActivateFrame_Frame_C2S, FrameDefine.ActivateFrame_Frame_C2S_Def);
		this._s.register(this._m, 5, "ActivateFrameR", ActivateFrameR_Frame_S2C, FrameDefine.ActivateFrameR_Frame_S2C_Def, this.ActivateFrameRResponse.bind(this));
		this._s.register(this._m, 6, "PushFrameInfoP", PushFrameInfoP_Frame_S2C, FrameDefine.PushFrameInfoP_Frame_S2C_Def, this.PushFrameInfoPPush.bind(this));
	}
	// 头像框信息		
	public GetFrameInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 激活		
	public ActivateFrameRequest(c2s:ActivateFrame_Frame_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetFrameInfoRResponse(s2c:GetFrameInfoR_Frame_S2C, args:any[], cmd:number = 3) {
		PlayerFrameModule.Ins.frameDataBack(s2c)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ActivateFrameRResponse(s2c:ActivateFrameR_Frame_S2C, args:any[], cmd:number = 5) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushFrameInfoPPush(s2c:PushFrameInfoP_Frame_S2C, args:any[]) {
		PlayerFrameModule.Ins.updateList(s2c?.frameList);

		PlayerModule.Ins.updateFrame(s2c.frame)

	}
}