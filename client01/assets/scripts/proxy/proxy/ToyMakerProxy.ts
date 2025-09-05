// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { ToyMakerModule } from "../../module/toyMaker/ToyMakerModule";
import { ToyMakerEventType } from "../../module/toyMaker/types/ToyMakerEventType";
import { SToyMaker_ToyMaker_S2C, GetToyMakerInfo_ToyMaker_C2S, GetToyMakerInfoR_ToyMaker_S2C, Make_ToyMaker_C2S, MakeR_ToyMaker_S2C, ReceiveGradeReward_ToyMaker_C2S, ReceiveGradeRewardR_ToyMaker_S2C } from "../proto/ToyMakerProto";
import { ToyMakerDefine } from "../define/ToyMakerDefine";


export class ToyMakerProxy {
	private static m_Ins:ToyMakerProxy;
	public static get Ins():ToyMakerProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ToyMakerProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 67;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ToyMakerProxy");
		this._s.register(this._m, 1, "SToyMaker", SToyMaker_ToyMaker_S2C, ToyMakerDefine.SToyMaker_ToyMaker_S2C_Def);
		this._s.register(this._m, 2, "GetToyMakerInfo", GetToyMakerInfo_ToyMaker_C2S, ToyMakerDefine.GetToyMakerInfo_ToyMaker_C2S_Def);
		this._s.register(this._m, 3, "GetToyMakerInfoR", GetToyMakerInfoR_ToyMaker_S2C, ToyMakerDefine.GetToyMakerInfoR_ToyMaker_S2C_Def, this.GetToyMakerInfoRResponse.bind(this));
		this._s.register(this._m, 4, "Make", Make_ToyMaker_C2S, ToyMakerDefine.Make_ToyMaker_C2S_Def);
		this._s.register(this._m, 5, "MakeR", MakeR_ToyMaker_S2C, ToyMakerDefine.MakeR_ToyMaker_S2C_Def, this.MakeRResponse.bind(this));
		this._s.register(this._m, 6, "ReceiveGradeReward", ReceiveGradeReward_ToyMaker_C2S, ToyMakerDefine.ReceiveGradeReward_ToyMaker_C2S_Def);
		this._s.register(this._m, 7, "ReceiveGradeRewardR", ReceiveGradeRewardR_ToyMaker_S2C, ToyMakerDefine.ReceiveGradeRewardR_ToyMaker_S2C_Def, this.ReceiveGradeRewardRResponse.bind(this));
	}
	public GetToyMakerInfoRequest(c2s:GetToyMakerInfo_ToyMaker_C2S, args?:any[]) {
		this._s.send(this._m, 2, c2s, args);
	}

	public MakeRequest(c2s:Make_ToyMaker_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	public ReceiveGradeRewardRequest(c2s:ReceiveGradeReward_ToyMaker_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetToyMakerInfoRResponse(s2c:GetToyMakerInfoR_ToyMaker_S2C, args:any[], cmd:number = 3) {


		ToyMakerModule.Ins.updateToyMakerL(s2c.toyMakerL, args)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private MakeRResponse(s2c:MakeR_ToyMaker_S2C, args:any[], cmd:number = 5) {

		let code = s2c.toyMaker.code;


		//EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);


		ToyMakerModule.Ins.toyMakerCallBack(s2c.toyMaker, ToyMakerEventType.toyMaker, { code: code, clientReward: s2c.clientReward, clientCost: s2c.clientCost, bingo: s2c.bingo })

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveGradeRewardRResponse(s2c:ReceiveGradeRewardR_ToyMaker_S2C, args:any[], cmd:number = 7) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
		ToyMakerModule.Ins.toyMakerCallBack(s2c.toyMaker, ToyMakerEventType.toyMakerGadeReward,s2c.toyMaker.code)


	}
}