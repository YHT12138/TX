// 此代码自动生成,只允许修改处理方法. @version:24;
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { GetBoxRewardR_AbyssLair_S2C, GetBoxReward_AbyssLair_C2S, BuyAbyssLairChalR_AbyssLair_S2C, BuyAbyssLairChal_AbyssLair_C2S, ChallengeR_AbyssLair_S2C, Challenge_AbyssLair_C2S, GetAbyssLairInfoR_AbyssLair_S2C, GetAbyssLairInfo_AbyssLair_C2S, SChapter_AbyssLair_S2C, SStage_AbyssLair_S2C } from "../proto/AbyssLairProto";
import { AbyssLairDefine } from "../define/AbyssLairDefine";


export class AbyssLairProxy {
	private static m_Ins:AbyssLairProxy;
	public static get Ins():AbyssLairProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new AbyssLairProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 34;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "AbyssLairProxy");
		this._s.register(this._m, 1, "SStage", SStage_AbyssLair_S2C, AbyssLairDefine.SStage_AbyssLair_S2C_Def);
		this._s.register(this._m, 2, "SChapter", SChapter_AbyssLair_S2C, AbyssLairDefine.SChapter_AbyssLair_S2C_Def);
		this._s.register(this._m, 3, "GetAbyssLairInfo", GetAbyssLairInfo_AbyssLair_C2S, null);
		this._s.register(this._m, 4, "GetAbyssLairInfoR", GetAbyssLairInfoR_AbyssLair_S2C, AbyssLairDefine.GetAbyssLairInfoR_AbyssLair_S2C_Def, this.GetAbyssLairInfoRResponse.bind(this));
		this._s.register(this._m, 5, "Challenge", Challenge_AbyssLair_C2S, AbyssLairDefine.Challenge_AbyssLair_C2S_Def);
		this._s.register(this._m, 6, "ChallengeR", ChallengeR_AbyssLair_S2C, AbyssLairDefine.ChallengeR_AbyssLair_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 7, "BuyAbyssLairChal", BuyAbyssLairChal_AbyssLair_C2S, AbyssLairDefine.BuyAbyssLairChal_AbyssLair_C2S_Def);
		this._s.register(this._m, 8, "BuyAbyssLairChalR", BuyAbyssLairChalR_AbyssLair_S2C, AbyssLairDefine.BuyAbyssLairChalR_AbyssLair_S2C_Def, this.BuyAbyssLairChalRResponse.bind(this));
		this._s.register(this._m, 9, "GetBoxReward", GetBoxReward_AbyssLair_C2S, AbyssLairDefine.GetBoxReward_AbyssLair_C2S_Def);
		this._s.register(this._m, 10, "GetBoxRewardR", GetBoxRewardR_AbyssLair_S2C, AbyssLairDefine.GetBoxRewardR_AbyssLair_S2C_Def, this.GetBoxRewardRResponse.bind(this));
	}
	//		
	public GetAbyssLairInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 挑战		
	public ChallengeRequest(c2s:Challenge_AbyssLair_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 购买次数		
	public BuyAbyssLairChalRequest(c2s:BuyAbyssLairChal_AbyssLair_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 宝箱奖励		
	public GetBoxRewardRequest(c2s:GetBoxReward_AbyssLair_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAbyssLairInfoRResponse(s2c:GetAbyssLairInfoR_AbyssLair_S2C, args:any[], cmd:number = 4) {


		let deepNestModule = DeepNestModule.Ins;
		deepNestModule.chapterInfos = s2c.chapterInfos;
		deepNestModule.chalCount = s2c.chalCount;
		deepNestModule.buyCount = s2c.buyCount;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_AbyssLair_S2C, args:any[], cmd:number = 6) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyAbyssLairChalRResponse(s2c:BuyAbyssLairChalR_AbyssLair_S2C, args:any[], cmd:number = 8) {

		let deepNestModule = DeepNestModule.Ins;
		deepNestModule.chalCount = s2c.chalCount;
		deepNestModule.buyCount = s2c.buyCount;

		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBoxRewardRResponse(s2c:GetBoxRewardR_AbyssLair_S2C, args:any[], cmd:number = 10) {


		let deepNestModule = DeepNestModule.Ins;
		deepNestModule.chapterInfos = s2c.chapterInfos;

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
	}
}