// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { ProfTowerModule } from "../../module/profTower/ProfTowerModule";
import { ProfTowerModuleEventType } from "../../module/profTower/types/ProfTowerModuleEventType";
import { ProfPagodaDefine } from "../define/ProfPagodaDefine";
import { ChallengeInfo_ProfPagoda_S2C, ProfPagodaInfo_ProfPagoda_S2C, ProfPagoda_ProfPagoda_C2S, ProfPagodaR_ProfPagoda_S2C, ProfPagodaAchievement_ProfPagoda_C2S, ProfPagodaAchievementR_ProfPagoda_S2C, ProfPagodaBattle_ProfPagoda_C2S, ProfPagodaBattleR_ProfPagoda_S2C, PushProfPagodaInfoP_ProfPagoda_S2C, BuyChallengeCount_ProfPagoda_C2S, BuyChallengeCountR_ProfPagoda_S2C, ProfPagodaBattleRecord_ProfPagoda_S2C, PassInfo_ProfPagoda_S2C, GetPassStageInfo_ProfPagoda_C2S, GetPassStageInfoR_ProfPagoda_S2C } from "../proto/ProfPagodaProto";


export class ProfPagodaProxy {
	private static m_Ins:ProfPagodaProxy;
	public static get Ins():ProfPagodaProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ProfPagodaProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 94;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ProfPagodaProxy");
		this._s.register(this._m, 1, "ChallengeInfo", ChallengeInfo_ProfPagoda_S2C, ProfPagodaDefine.ChallengeInfo_ProfPagoda_S2C_Def);
		this._s.register(this._m, 2, "ProfPagodaInfo", ProfPagodaInfo_ProfPagoda_S2C, ProfPagodaDefine.ProfPagodaInfo_ProfPagoda_S2C_Def);
		this._s.register(this._m, 3, "ProfPagoda", ProfPagoda_ProfPagoda_C2S, null);
		this._s.register(this._m, 4, "ProfPagodaR", ProfPagodaR_ProfPagoda_S2C, ProfPagodaDefine.ProfPagodaR_ProfPagoda_S2C_Def, this.ProfPagodaRResponse.bind(this));
		this._s.register(this._m, 5, "ProfPagodaAchievement", ProfPagodaAchievement_ProfPagoda_C2S, ProfPagodaDefine.ProfPagodaAchievement_ProfPagoda_C2S_Def);
		this._s.register(this._m, 6, "ProfPagodaAchievementR", ProfPagodaAchievementR_ProfPagoda_S2C, ProfPagodaDefine.ProfPagodaAchievementR_ProfPagoda_S2C_Def, this.ProfPagodaAchievementRResponse.bind(this));
		this._s.register(this._m, 7, "ProfPagodaBattle", ProfPagodaBattle_ProfPagoda_C2S, ProfPagodaDefine.ProfPagodaBattle_ProfPagoda_C2S_Def);
		this._s.register(this._m, 8, "ProfPagodaBattleR", ProfPagodaBattleR_ProfPagoda_S2C, ProfPagodaDefine.ProfPagodaBattleR_ProfPagoda_S2C_Def, this.ProfPagodaBattleRResponse.bind(this));
		this._s.register(this._m, 9, "PushProfPagodaInfoP", PushProfPagodaInfoP_ProfPagoda_S2C, ProfPagodaDefine.PushProfPagodaInfoP_ProfPagoda_S2C_Def, this.PushProfPagodaInfoPPush.bind(this));
		this._s.register(this._m, 10, "BuyChallengeCount", BuyChallengeCount_ProfPagoda_C2S, ProfPagodaDefine.BuyChallengeCount_ProfPagoda_C2S_Def);
		this._s.register(this._m, 11, "BuyChallengeCountR", BuyChallengeCountR_ProfPagoda_S2C, ProfPagodaDefine.BuyChallengeCountR_ProfPagoda_S2C_Def, this.BuyChallengeCountRResponse.bind(this));
		this._s.register(this._m, 12, "ProfPagodaBattleRecord", ProfPagodaBattleRecord_ProfPagoda_S2C, ProfPagodaDefine.ProfPagodaBattleRecord_ProfPagoda_S2C_Def);
		this._s.register(this._m, 13, "PassInfo", PassInfo_ProfPagoda_S2C, ProfPagodaDefine.PassInfo_ProfPagoda_S2C_Def);
		this._s.register(this._m, 14, "GetPassStageInfo", GetPassStageInfo_ProfPagoda_C2S, ProfPagodaDefine.GetPassStageInfo_ProfPagoda_C2S_Def);
		this._s.register(this._m, 15, "GetPassStageInfoR", GetPassStageInfoR_ProfPagoda_S2C, ProfPagodaDefine.GetPassStageInfoR_ProfPagoda_S2C_Def, this.GetPassStageInfoRResponse.bind(this));
	}
	public ProfPagodaRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 领取成就奖励		
	public ProfPagodaAchievementRequest(c2s:ProfPagodaAchievement_ProfPagoda_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 发起挑战		
	public ProfPagodaBattleRequest(c2s:ProfPagodaBattle_ProfPagoda_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	//购买挑战次数		
	public BuyChallengeCountRequest(c2s:BuyChallengeCount_ProfPagoda_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	// 获取关卡通关信息		
	public GetPassStageInfoRequest(c2s:GetPassStageInfo_ProfPagoda_C2S, args?:any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ProfPagodaRResponse(s2c:ProfPagodaR_ProfPagoda_S2C, args:any[], cmd:number = 4) {
		ProfTowerModule.Ins.updataTowerInfoByDic(s2c?.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ProfPagodaAchievementRResponse(s2c:ProfPagodaAchievementR_ProfPagoda_S2C, args:any[], cmd:number = 6) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
		ProfTowerModule.Ins.updateTowerInfo(s2c?.moduleId, s2c?.info);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ProfPagodaBattleRResponse(s2c:ProfPagodaBattleR_ProfPagoda_S2C, args:any[], cmd:number = 8) {
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushProfPagodaInfoPPush(s2c:PushProfPagodaInfoP_ProfPagoda_S2C, args:any[]) {
		ProfTowerModule.Ins.updateTowerInfo(s2c?.moduleId, s2c?.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyChallengeCountRResponse(s2c:BuyChallengeCountR_ProfPagoda_S2C, args:any[], cmd:number = 11) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		ProfTowerModule.Ins.updateTowerChallengeInfo(s2c?.moduleId, s2c?.challengeInfo);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPassStageInfoRResponse(s2c:GetPassStageInfoR_ProfPagoda_S2C, args:any[], cmd:number = 15) {
		ProfTowerModule.Ins.dispatchEvent(ProfTowerModuleEventType.GetPassStageInfoRResponse, s2c.passList);
	}
}