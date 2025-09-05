// 此代码自动生成,只允许修改处理方法. @version:24;
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { DailyFortressMainView } from "../../module/daily_fortress/DailyFortressMainView";
import { DailyFortressModule } from "../../module/daily_fortress/DailyFortressModule";
import { DailyFortressEventType } from "../../module/daily_fortress/types/DailyFortressEventType";
import { SDailyFortress_DailyFortress_S2C, GetDailyFortressInfo_DailyFortress_C2S, GetDailyFortressInfoR_DailyFortress_S2C, Challenge_DailyFortress_C2S, ChallengeR_DailyFortress_S2C, Sweep_DailyFortress_C2S, SweepR_DailyFortress_S2C, BuyTimes_DailyFortress_C2S, BuyTimesR_DailyFortress_S2C, DailyFortressInfoP_DailyFortress_S2C } from "../proto/DailyFortressProto";
import { DailyFortressDefine } from "../define/DailyFortressDefine";


export class DailyFortressProxy {
	private static m_Ins:DailyFortressProxy;
	public static get Ins():DailyFortressProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new DailyFortressProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 68;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "DailyFortressProxy");
		this._s.register(this._m, 1, "SDailyFortress", SDailyFortress_DailyFortress_S2C, DailyFortressDefine.SDailyFortress_DailyFortress_S2C_Def);
		this._s.register(this._m, 2, "GetDailyFortressInfo", GetDailyFortressInfo_DailyFortress_C2S, null);
		this._s.register(this._m, 3, "GetDailyFortressInfoR", GetDailyFortressInfoR_DailyFortress_S2C, DailyFortressDefine.GetDailyFortressInfoR_DailyFortress_S2C_Def, this.GetDailyFortressInfoRResponse.bind(this));
		this._s.register(this._m, 4, "Challenge", Challenge_DailyFortress_C2S, DailyFortressDefine.Challenge_DailyFortress_C2S_Def);
		this._s.register(this._m, 5, "ChallengeR", ChallengeR_DailyFortress_S2C, DailyFortressDefine.ChallengeR_DailyFortress_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 6, "Sweep", Sweep_DailyFortress_C2S, DailyFortressDefine.Sweep_DailyFortress_C2S_Def);
		this._s.register(this._m, 7, "SweepR", SweepR_DailyFortress_S2C, DailyFortressDefine.SweepR_DailyFortress_S2C_Def, this.SweepRResponse.bind(this));
		this._s.register(this._m, 8, "BuyTimes", BuyTimes_DailyFortress_C2S, DailyFortressDefine.BuyTimes_DailyFortress_C2S_Def);
		this._s.register(this._m, 9, "BuyTimesR", BuyTimesR_DailyFortress_S2C, DailyFortressDefine.BuyTimesR_DailyFortress_S2C_Def, this.BuyTimesRResponse.bind(this));
		this._s.register(this._m, 10, "DailyFortressInfoP", DailyFortressInfoP_DailyFortress_S2C, DailyFortressDefine.DailyFortressInfoP_DailyFortress_S2C_Def, this.DailyFortressInfoPPush.bind(this));
	}
	// 获取玩法信息		
	public GetDailyFortressInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 挑战关卡		
	public ChallengeRequest(c2s:Challenge_DailyFortress_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 扫荡		
	public SweepRequest(c2s:Sweep_DailyFortress_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 次数购买		
	public BuyTimesRequest(c2s:BuyTimes_DailyFortress_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DailyFortressInfoPPush(s2c:DailyFortressInfoP_DailyFortress_S2C, args:any[]) {
		let module = DailyFortressModule.Ins;
		module.hBuyTimes = s2c.info.hBuyTimes;
		module.cTimes = s2c.info.cTimes;
		module.stageL = s2c.info.stageL;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetDailyFortressInfoRResponse(s2c:GetDailyFortressInfoR_DailyFortress_S2C, args:any[], cmd:number = 3) {

		let module = DailyFortressModule.Ins;
		module.hBuyTimes = s2c.info.hBuyTimes;
		module.cTimes = s2c.info.cTimes;
		module.stageL = s2c.info.stageL;

		let isNewDay: { isNewDayUpdate: boolean } = args[0];
		if (isNewDay?.isNewDayUpdate) {
			module.dispatchEvent(DailyFortressEventType.NewDayInfoUpdate);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_DailyFortress_S2C, args:any[], cmd:number = 5) {


		let module = DailyFortressModule.Ins;
		module.hBuyTimes = s2c.info.hBuyTimes;
		module.cTimes = s2c.info.cTimes;
		module.stageL = s2c.info.stageL;

		let c2s: Challenge_DailyFortress_C2S = args[0];
		module.dispatchEvent(DailyFortressEventType.ChallengeRResponse, c2s);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SweepRResponse(s2c:SweepR_DailyFortress_S2C, args:any[], cmd:number = 7) {

		let module = DailyFortressModule.Ins;
		module.hBuyTimes = s2c.info.hBuyTimes;
		module.cTimes = s2c.info.cTimes;
		module.stageL = s2c.info.stageL;

		// 避免同时来一批奖励并且同时去打开 commonRewardView，在下一帧再去处理奖励
		let clientReward = s2c.clientReward;
		setTimeout(() => {
			// 处理奖励，各个业务按需各自处理
			if (UIMgr.Ins.isOpen(DailyFortressMainView)) {
				let c2s: Sweep_DailyFortress_C2S = args[0];
				module.dispatchEvent(DailyFortressEventType.SweepRResponse, c2s, clientReward);
			} else {
				EntityDataParser.Ins.handleClientRewardAndCost(clientReward);
			}
		}, 0);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyTimesRResponse(s2c:BuyTimesR_DailyFortress_S2C, args:any[], cmd:number = 9) {


		let module = DailyFortressModule.Ins;

		PopMgr.Ins.show(i18n`成功兑换${s2c.info.hBuyTimes - module.hBuyTimes}次`);

		module.hBuyTimes = s2c.info.hBuyTimes;
		module.cTimes = s2c.info.cTimes;
		// module.stageL = s2c.info.stageL;

		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);
	}
}