// 此代码自动生成,只允许修改处理方法. @version:24;
import { HeroDermaModule } from "../../module/hero_derma/HeroDermaModule";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { HeroDermaHandbookP_HeroDerma_S2C, HeroDermaHandbookActivateR_HeroDerma_S2C, HeroDermaHandbookActivate_HeroDerma_C2S, HeroDermaHistoryListP_HeroDerma_S2C, HeroDermaListP_HeroDerma_S2C, HeroDermaPutDownR_HeroDerma_S2C, HeroDermaPutDown_HeroDerma_C2S, HeroDermaPutOnR_HeroDerma_S2C, HeroDermaPutOn_HeroDerma_C2S, HeroDermaActivateR_HeroDerma_S2C, HeroDermaActivate_HeroDerma_C2S, GetHeroDermaInfoR_HeroDerma_S2C, GetHeroDermaInfo_HeroDerma_C2S, DermaHistoryInfo_HeroDerma_S2C, HeroDermaUpLevel_HeroDerma_C2S, HeroDermaUpLevelR_HeroDerma_S2C } from "../proto/HeroDermaProto";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HeroDermaDefine } from "../define/HeroDermaDefine";
import { PopMgr } from "../../core/popMessage/PopMgr";


export class HeroDermaProxy {
	private static m_Ins:HeroDermaProxy;
	public static get Ins():HeroDermaProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HeroDermaProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 29;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HeroDermaProxy");
		this._s.register(this._m, 1, "DermaHistoryInfo", DermaHistoryInfo_HeroDerma_S2C, HeroDermaDefine.DermaHistoryInfo_HeroDerma_S2C_Def);
		this._s.register(this._m, 2, "GetHeroDermaInfo", GetHeroDermaInfo_HeroDerma_C2S, null);
		this._s.register(this._m, 3, "GetHeroDermaInfoR", GetHeroDermaInfoR_HeroDerma_S2C, HeroDermaDefine.GetHeroDermaInfoR_HeroDerma_S2C_Def, this.GetHeroDermaInfoRResponse.bind(this));
		this._s.register(this._m, 4, "HeroDermaActivate", HeroDermaActivate_HeroDerma_C2S, HeroDermaDefine.HeroDermaActivate_HeroDerma_C2S_Def);
		this._s.register(this._m, 5, "HeroDermaActivateR", HeroDermaActivateR_HeroDerma_S2C, HeroDermaDefine.HeroDermaActivateR_HeroDerma_S2C_Def, this.HeroDermaActivateRResponse.bind(this));
		this._s.register(this._m, 6, "HeroDermaPutOn", HeroDermaPutOn_HeroDerma_C2S, HeroDermaDefine.HeroDermaPutOn_HeroDerma_C2S_Def);
		this._s.register(this._m, 7, "HeroDermaPutOnR", HeroDermaPutOnR_HeroDerma_S2C, HeroDermaDefine.HeroDermaPutOnR_HeroDerma_S2C_Def, this.HeroDermaPutOnRResponse.bind(this));
		this._s.register(this._m, 8, "HeroDermaPutDown", HeroDermaPutDown_HeroDerma_C2S, HeroDermaDefine.HeroDermaPutDown_HeroDerma_C2S_Def);
		this._s.register(this._m, 9, "HeroDermaPutDownR", HeroDermaPutDownR_HeroDerma_S2C, HeroDermaDefine.HeroDermaPutDownR_HeroDerma_S2C_Def, this.HeroDermaPutDownRResponse.bind(this));
		this._s.register(this._m, 10, "HeroDermaListP", HeroDermaListP_HeroDerma_S2C, HeroDermaDefine.HeroDermaListP_HeroDerma_S2C_Def, this.HeroDermaListPPush.bind(this));
		this._s.register(this._m, 11, "HeroDermaHistoryListP", HeroDermaHistoryListP_HeroDerma_S2C, HeroDermaDefine.HeroDermaHistoryListP_HeroDerma_S2C_Def, this.HeroDermaHistoryListPPush.bind(this));
		this._s.register(this._m, 12, "HeroDermaHandbookActivate", HeroDermaHandbookActivate_HeroDerma_C2S, HeroDermaDefine.HeroDermaHandbookActivate_HeroDerma_C2S_Def);
		this._s.register(this._m, 13, "HeroDermaHandbookActivateR", HeroDermaHandbookActivateR_HeroDerma_S2C, HeroDermaDefine.HeroDermaHandbookActivateR_HeroDerma_S2C_Def, this.HeroDermaHandbookActivateRResponse.bind(this));
		this._s.register(this._m, 14, "HeroDermaHandbookP", HeroDermaHandbookP_HeroDerma_S2C, HeroDermaDefine.HeroDermaHandbookP_HeroDerma_S2C_Def, this.HeroDermaHandbookPPush.bind(this));
		this._s.register(this._m, 15, "HeroDermaUpLevel", HeroDermaUpLevel_HeroDerma_C2S, HeroDermaDefine.HeroDermaUpLevel_HeroDerma_C2S_Def);
		this._s.register(this._m, 16, "HeroDermaUpLevelR", HeroDermaUpLevelR_HeroDerma_S2C, HeroDermaDefine.HeroDermaUpLevelR_HeroDerma_S2C_Def, this.HeroDermaUpLevelRResponse.bind(this));
	}
	public GetHeroDermaInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	public HeroDermaActivateRequest(c2s:HeroDermaActivate_HeroDerma_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	public HeroDermaPutOnRequest(c2s:HeroDermaPutOn_HeroDerma_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	public HeroDermaPutDownRequest(c2s:HeroDermaPutDown_HeroDerma_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	// 激活图鉴		
	public HeroDermaHandbookActivateRequest(c2s:HeroDermaHandbookActivate_HeroDerma_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	public HeroDermaUpLevelRequest(c2s:HeroDermaUpLevel_HeroDerma_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroDermaInfoRResponse(s2c:GetHeroDermaInfoR_HeroDerma_S2C, args:any[], cmd:number = 3) {


		HeroDermaModule.Ins.updateDermaByList(s2c.dermaList, true);
		HeroDermaModule.Ins.updateDermaHistoryInfo(s2c.historyList);
		HeroDermaModule.Ins.updateHandBookList(s2c.handbookList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroDermaActivateRResponse(s2c:HeroDermaActivateR_HeroDerma_S2C, args:any[], cmd:number = 5) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroDermaPutOnRResponse(s2c:HeroDermaPutOnR_HeroDerma_S2C, args:any[], cmd:number = 7) {


		HeroDermaModule.Ins.updateDermaByList(s2c.dermaList);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroDermaPutDownRResponse(s2c:HeroDermaPutDownR_HeroDerma_S2C, args:any[], cmd:number = 9) {


		HeroDermaModule.Ins.updateDermaByList(s2c.dermaList);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroDermaListPPush(s2c:HeroDermaListP_HeroDerma_S2C, args:any[]) {
		HeroDermaModule.Ins.updateDermaByList(s2c.dermaList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroDermaHistoryListPPush(s2c:HeroDermaHistoryListP_HeroDerma_S2C, args:any[]) {
		HeroDermaModule.Ins.updateDermaHistoryInfo(s2c.historyList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroDermaHandbookActivateRResponse(s2c:HeroDermaHandbookActivateR_HeroDerma_S2C, args:any[], cmd:number = 13) {


		HeroDermaModule.Ins.heroSkinHandbookActivateCallBack(s2c.handbookList, s2c.clientReward.exp[0].num, args)
		if (args && args[1] instanceof Function) args[1]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroDermaHandbookPPush(s2c:HeroDermaHandbookP_HeroDerma_S2C, args:any[]) {

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroDermaUpLevelRResponse(s2c:HeroDermaUpLevelR_HeroDerma_S2C, args:any[], cmd:number = 16) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}
		PopMgr.Ins.show('升阶成功')
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroDermaModule.Ins.updateDermaByList(s2c.dermaList);

	}


}