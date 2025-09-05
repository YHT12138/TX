// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SummonerModule } from "../../module/summoner/SummonerModule";
import { SummonerTittleModule } from "../../module/summoner/SummonerTittleModule";
import { SummonerTitleDefine } from "../define/SummonerTitleDefine";
import { TitleHistoryInfo_SummonerTitle_S2C, GetSummonerTitleInfo_SummonerTitle_C2S, GetSummonerTitleInfoR_SummonerTitle_S2C, PutOnSummonerTitle_SummonerTitle_C2S, PutOnSummonerTitleR_SummonerTitle_S2C, ActivateSummonerTitle_SummonerTitle_C2S, ActivateSummonerTitleR_SummonerTitle_S2C, SummonerTitleHistoryListP_SummonerTitle_S2C, PushSummonerTitleInfoP_SummonerTitle_S2C } from "../proto/SummonerTitleProto";


export class SummonerTitleProxy {
	private static m_Ins:SummonerTitleProxy;
	public static get Ins():SummonerTitleProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new SummonerTitleProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 88;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "SummonerTitleProxy");
		this._s.register(this._m, 1, "TitleHistoryInfo", TitleHistoryInfo_SummonerTitle_S2C, SummonerTitleDefine.TitleHistoryInfo_SummonerTitle_S2C_Def);
		this._s.register(this._m, 2, "GetSummonerTitleInfo", GetSummonerTitleInfo_SummonerTitle_C2S, null);
		this._s.register(this._m, 3, "GetSummonerTitleInfoR", GetSummonerTitleInfoR_SummonerTitle_S2C, SummonerTitleDefine.GetSummonerTitleInfoR_SummonerTitle_S2C_Def, this.GetSummonerTitleInfoRResponse.bind(this));
		this._s.register(this._m, 4, "PutOnSummonerTitle", PutOnSummonerTitle_SummonerTitle_C2S, SummonerTitleDefine.PutOnSummonerTitle_SummonerTitle_C2S_Def);
		this._s.register(this._m, 5, "PutOnSummonerTitleR", PutOnSummonerTitleR_SummonerTitle_S2C, SummonerTitleDefine.PutOnSummonerTitleR_SummonerTitle_S2C_Def, this.PutOnSummonerTitleRResponse.bind(this));
		this._s.register(this._m, 6, "ActivateSummonerTitle", ActivateSummonerTitle_SummonerTitle_C2S, SummonerTitleDefine.ActivateSummonerTitle_SummonerTitle_C2S_Def);
		this._s.register(this._m, 7, "ActivateSummonerTitleR", ActivateSummonerTitleR_SummonerTitle_S2C, SummonerTitleDefine.ActivateSummonerTitleR_SummonerTitle_S2C_Def, this.ActivateSummonerTitleRResponse.bind(this));
		this._s.register(this._m, 8, "SummonerTitleHistoryListP", SummonerTitleHistoryListP_SummonerTitle_S2C, SummonerTitleDefine.SummonerTitleHistoryListP_SummonerTitle_S2C_Def, this.SummonerTitleHistoryListPPush.bind(this));
		this._s.register(this._m, 9, "PushSummonerTitleInfoP", PushSummonerTitleInfoP_SummonerTitle_S2C, SummonerTitleDefine.PushSummonerTitleInfoP_SummonerTitle_S2C_Def, this.PushSummonerTitleInfoPPush.bind(this));
	}
	// 称号信息		
	public GetSummonerTitleInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 穿戴		
	public PutOnSummonerTitleRequest(c2s:PutOnSummonerTitle_SummonerTitle_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 激活		
	public ActivateSummonerTitleRequest(c2s:ActivateSummonerTitle_SummonerTitle_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushSummonerTitleInfoPPush(s2c:PushSummonerTitleInfoP_SummonerTitle_S2C, args:any[]) {
		SummonerTittleModule.Ins.updateAllList(s2c?.titleList)
		if(s2c&&s2c.summonerInfo){
			SummonerModule.Ins.updateSummonerInfo(s2c.summonerInfo);

		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSummonerTitleInfoRResponse(s2c:GetSummonerTitleInfoR_SummonerTitle_S2C, args:any[], cmd:number = 3) {
		 SummonerTittleModule.Ins.updateCurTittleList(s2c?.titleList)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnSummonerTitleRResponse(s2c:PutOnSummonerTitleR_SummonerTitle_S2C, args:any[], cmd:number = 5) {
		SummonerTittleModule.Ins.putOnTittleCallBack(s2c)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ActivateSummonerTitleRResponse(s2c:ActivateSummonerTitleR_SummonerTitle_S2C, args:any[], cmd:number = 7) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SummonerTitleHistoryListPPush(s2c:SummonerTitleHistoryListP_SummonerTitle_S2C, args:any[]) {

	}
}