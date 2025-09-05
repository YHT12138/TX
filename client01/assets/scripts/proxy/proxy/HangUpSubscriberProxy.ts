// 此代码自动生成,只允许修改处理方法. @version:24;
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { Subscriber_HangUpSubscriber_C2S, SubscriberR_HangUpSubscriber_S2C, CancelSubscriber_HangUpSubscriber_C2S, CancelSubscriberR_HangUpSubscriber_S2C } from "../proto/HangUpSubscriberProto";
import { HangUpSubscriberDefine } from "../define/HangUpSubscriberDefine";


export class HangUpSubscriberProxy {
	private static m_Ins:HangUpSubscriberProxy;
	public static get Ins():HangUpSubscriberProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HangUpSubscriberProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 74;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HangUpSubscriberProxy");
		this._s.register(this._m, 1, "Subscriber", Subscriber_HangUpSubscriber_C2S, HangUpSubscriberDefine.Subscriber_HangUpSubscriber_C2S_Def);
		this._s.register(this._m, 2, "SubscriberR", SubscriberR_HangUpSubscriber_S2C, HangUpSubscriberDefine.SubscriberR_HangUpSubscriber_S2C_Def, this.SubscriberRResponse.bind(this));
		this._s.register(this._m, 3, "CancelSubscriber", CancelSubscriber_HangUpSubscriber_C2S, null);
		this._s.register(this._m, 4, "CancelSubscriberR", CancelSubscriberR_HangUpSubscriber_S2C, HangUpSubscriberDefine.CancelSubscriberR_HangUpSubscriber_S2C_Def, this.CancelSubscriberRResponse.bind(this));
	}
	public SubscriberRequest(c2s:Subscriber_HangUpSubscriber_C2S, args?:any[]) {
		this._s.send(this._m, 1, c2s, args);
	}

	public CancelSubscriberRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SubscriberRResponse(s2c:SubscriberR_HangUpSubscriber_S2C, args:any[], cmd:number = 2) {

		PopMgr.Ins.show(i18n`订阅成功`)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CancelSubscriberRResponse(s2c:CancelSubscriberR_HangUpSubscriber_S2C, args:any[], cmd:number = 4) {


	}
}