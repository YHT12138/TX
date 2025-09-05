// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SummonerModule } from "../../module/summoner/SummonerModule";
import { SummonerSkinModule } from "../../module/summoner/SummonerSkinModule";
import { DermaHistoryInfo_SummonerDerma_S2C, GetSummonerDermaInfo_SummonerDerma_C2S, GetSummonerDermaInfoR_SummonerDerma_S2C, PutOnSummonerDerma_SummonerDerma_C2S, PutOnSummonerDermaR_SummonerDerma_S2C, ActivateSummonerDerma_SummonerDerma_C2S, ActivateSummonerDermaR_SummonerDerma_S2C, SummonerDermaHistoryListP_SummonerDerma_S2C, ActivateSummonerDermaHandbook_SummonerDerma_C2S, ActivateSummonerDermaHandbookR_SummonerDerma_S2C, TitleHistoryInfo_SummonerDerma_S2C, GetSummonerTitleInfo_SummonerDerma_C2S, GetSummonerTitleInfoR_SummonerDerma_S2C, PutOnSummonerTitle_SummonerDerma_C2S, PutOnSummonerTitleR_SummonerDerma_S2C, ActivateSummonerTitle_SummonerDerma_C2S, ActivateSummonerTitleR_SummonerDerma_S2C, SummonerTitleHistoryListP_SummonerDerma_S2C } from "../proto/SummonerDermaProto";
import { SummonerDermaDefine } from "../define/SummonerDermaDefine";


export class SummonerDermaProxy {
	private static m_Ins:SummonerDermaProxy;
	public static get Ins():SummonerDermaProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new SummonerDermaProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 76;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "SummonerDermaProxy");
		this._s.register(this._m, 1, "DermaHistoryInfo", DermaHistoryInfo_SummonerDerma_S2C, SummonerDermaDefine.DermaHistoryInfo_SummonerDerma_S2C_Def);
		this._s.register(this._m, 2, "GetSummonerDermaInfo", GetSummonerDermaInfo_SummonerDerma_C2S, null);
		this._s.register(this._m, 3, "GetSummonerDermaInfoR", GetSummonerDermaInfoR_SummonerDerma_S2C, SummonerDermaDefine.GetSummonerDermaInfoR_SummonerDerma_S2C_Def, this.GetSummonerDermaInfoRResponse.bind(this));
		this._s.register(this._m, 4, "PutOnSummonerDerma", PutOnSummonerDerma_SummonerDerma_C2S, SummonerDermaDefine.PutOnSummonerDerma_SummonerDerma_C2S_Def);
		this._s.register(this._m, 5, "PutOnSummonerDermaR", PutOnSummonerDermaR_SummonerDerma_S2C, SummonerDermaDefine.PutOnSummonerDermaR_SummonerDerma_S2C_Def, this.PutOnSummonerDermaRResponse.bind(this));
		this._s.register(this._m, 6, "ActivateSummonerDerma", ActivateSummonerDerma_SummonerDerma_C2S, SummonerDermaDefine.ActivateSummonerDerma_SummonerDerma_C2S_Def);
		this._s.register(this._m, 7, "ActivateSummonerDermaR", ActivateSummonerDermaR_SummonerDerma_S2C, SummonerDermaDefine.ActivateSummonerDermaR_SummonerDerma_S2C_Def, this.ActivateSummonerDermaRResponse.bind(this));
		this._s.register(this._m, 8, "ActivateSummonerDermaHandbook", ActivateSummonerDermaHandbook_SummonerDerma_C2S, SummonerDermaDefine.ActivateSummonerDermaHandbook_SummonerDerma_C2S_Def);
		this._s.register(this._m, 9, "ActivateSummonerDermaHandbookR", ActivateSummonerDermaHandbookR_SummonerDerma_S2C, SummonerDermaDefine.ActivateSummonerDermaHandbookR_SummonerDerma_S2C_Def, this.ActivateSummonerDermaHandbookRResponse.bind(this));
		this._s.register(this._m, 10, "SummonerDermaHistoryListP", SummonerDermaHistoryListP_SummonerDerma_S2C, SummonerDermaDefine.SummonerDermaHistoryListP_SummonerDerma_S2C_Def, this.SummonerDermaHistoryListPPush.bind(this));
	}
	// 主公皮肤信息		
	public GetSummonerDermaInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 穿戴		
	public PutOnSummonerDermaRequest(c2s:PutOnSummonerDerma_SummonerDerma_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 激活		
	public ActivateSummonerDermaRequest(c2s:ActivateSummonerDerma_SummonerDerma_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 激活图鉴		
	public ActivateSummonerDermaHandbookRequest(c2s:ActivateSummonerDermaHandbook_SummonerDerma_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SummonerTitleHistoryListPPush(s2c:SummonerTitleHistoryListP_SummonerDerma_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSummonerDermaInfoRResponse(s2c:GetSummonerDermaInfoR_SummonerDerma_S2C, args:any[], cmd:number = 3) {

		SummonerSkinModule.Ins.updateHisTorySummonerSkin(s2c.historyList)
		SummonerSkinModule.Ins.updateCurSkinList(s2c.dermaList)
		SummonerSkinModule.Ins.updateHandBookList(s2c.handbookList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnSummonerDermaRResponse(s2c:PutOnSummonerDermaR_SummonerDerma_S2C, args:any[], cmd:number = 5) {

		SummonerSkinModule.Ins.putOnCallBack(s2c)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ActivateSummonerDermaRResponse(s2c:ActivateSummonerDermaR_SummonerDerma_S2C, args:any[], cmd:number = 7) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		if (args && args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SummonerDermaHistoryListPPush(s2c:SummonerDermaHistoryListP_SummonerDerma_S2C, args:any[]) {
		SummonerSkinModule.Ins.updateHisTorySummonerSkin(s2c.historyList,true)


	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ActivateSummonerDermaHandbookRResponse(s2c:ActivateSummonerDermaHandbookR_SummonerDerma_S2C, args:any[], cmd:number = 9) {

		SummonerSkinModule.Ins.summonerSkinHandbookActivateCallBack(s2c.handbookList, s2c.clientReward.exp[0].num, args)
		if (args && args[1] instanceof Function) args[1]();
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSummonerTitleInfoRResponse(s2c:GetSummonerTitleInfoR_SummonerDerma_S2C, args:any[], cmd:number = 3) {
		// SummonerSkinModule.Ins.updateCurTittleList(s2c?.titleList)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnSummonerTitleRResponse(s2c:PutOnSummonerTitleR_SummonerDerma_S2C, args:any[], cmd:number = 5) {
		// SummonerSkinModule.Ins.putOnTittleCallBack(s2c)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ActivateSummonerTitleRResponse(s2c:ActivateSummonerTitleR_SummonerDerma_S2C, args:any[], cmd:number = 7) {
		// EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);


	}
}