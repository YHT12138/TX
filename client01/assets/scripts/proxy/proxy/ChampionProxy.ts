// 此代码自动生成,只允许修改处理方法. @version:24;
import { ChampionAchievementInfo_Champion_S2C, ChallengeInfo_Champion_S2C, ChampionInfo_Champion_S2C, Champion_Champion_C2S, ChampionR_Champion_S2C, ChampionAchievement_Champion_C2S, ChampionAchievementR_Champion_S2C, ChampionBattle_Champion_C2S, ChampionBattleR_Champion_S2C, PushChampionInfoP_Champion_S2C, BuyChallengeCount_Champion_C2S, BuyChallengeCountR_Champion_S2C, ChampionBattleRecord_Champion_S2C, PassInfo_Champion_S2C, GetPassStageInfo_Champion_C2S, GetPassStageInfoR_Champion_S2C } from "../proto/ChampionProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { ChampionModule } from "../../module/champion/ChampionModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { ChampionModuleEventType } from "../../module/champion/types/ChampionModuleEventType";
import { ChampionDefine } from "../define/ChampionDefine";


export class ChampionProxy {
	private static m_Ins:ChampionProxy;
	public static get Ins():ChampionProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ChampionProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 38;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ChampionProxy");
		this._s.register(this._m, 1, "ChampionAchievementInfo", ChampionAchievementInfo_Champion_S2C, ChampionDefine.ChampionAchievementInfo_Champion_S2C_Def);
		this._s.register(this._m, 2, "ChallengeInfo", ChallengeInfo_Champion_S2C, ChampionDefine.ChallengeInfo_Champion_S2C_Def);
		this._s.register(this._m, 3, "ChampionInfo", ChampionInfo_Champion_S2C, ChampionDefine.ChampionInfo_Champion_S2C_Def);
		this._s.register(this._m, 4, "Champion", Champion_Champion_C2S, null);
		this._s.register(this._m, 5, "ChampionR", ChampionR_Champion_S2C, ChampionDefine.ChampionR_Champion_S2C_Def, this.ChampionRResponse.bind(this));
		this._s.register(this._m, 6, "ChampionAchievement", ChampionAchievement_Champion_C2S, ChampionDefine.ChampionAchievement_Champion_C2S_Def);
		this._s.register(this._m, 7, "ChampionAchievementR", ChampionAchievementR_Champion_S2C, ChampionDefine.ChampionAchievementR_Champion_S2C_Def, this.ChampionAchievementRResponse.bind(this));
		this._s.register(this._m, 8, "ChampionBattle", ChampionBattle_Champion_C2S, null);
		this._s.register(this._m, 9, "ChampionBattleR", ChampionBattleR_Champion_S2C, ChampionDefine.ChampionBattleR_Champion_S2C_Def, this.ChampionBattleRResponse.bind(this));
		this._s.register(this._m, 10, "PushChampionInfoP", PushChampionInfoP_Champion_S2C, ChampionDefine.PushChampionInfoP_Champion_S2C_Def, this.PushChampionInfoPPush.bind(this));
		this._s.register(this._m, 11, "BuyChallengeCount", BuyChallengeCount_Champion_C2S, ChampionDefine.BuyChallengeCount_Champion_C2S_Def);
		this._s.register(this._m, 12, "BuyChallengeCountR", BuyChallengeCountR_Champion_S2C, ChampionDefine.BuyChallengeCountR_Champion_S2C_Def, this.BuyChallengeCountRResponse.bind(this));
		this._s.register(this._m, 13, "ChampionBattleRecord", ChampionBattleRecord_Champion_S2C, ChampionDefine.ChampionBattleRecord_Champion_S2C_Def);
		this._s.register(this._m, 14, "PassInfo", PassInfo_Champion_S2C, ChampionDefine.PassInfo_Champion_S2C_Def);
		this._s.register(this._m, 15, "GetPassStageInfo", GetPassStageInfo_Champion_C2S, ChampionDefine.GetPassStageInfo_Champion_C2S_Def);
		this._s.register(this._m, 16, "GetPassStageInfoR", GetPassStageInfoR_Champion_S2C, ChampionDefine.GetPassStageInfoR_Champion_S2C_Def, this.GetPassStageInfoRResponse.bind(this));
	}
	public ChampionRequest(args?:any[]) {
		this._s.send(this._m, 4, null, args);
	}

	// 领取成就奖励		
	public ChampionAchievementRequest(c2s:ChampionAchievement_Champion_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 发起挑战		
	public ChampionBattleRequest(args?:any[]) {
		this._s.send(this._m, 8, null, args);
	}

	//购买挑战次数		
	public BuyChallengeCountRequest(c2s:BuyChallengeCount_Champion_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 获取关卡通关信息		
	public GetPassStageInfoRequest(c2s:GetPassStageInfo_Champion_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChampionRResponse(s2c:ChampionR_Champion_S2C, args:any[], cmd:number = 5) {


		ChampionModule.Ins.updateInfo(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChampionAchievementRResponse(s2c:ChampionAchievementR_Champion_S2C, args:any[], cmd:number = 7) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
		ChampionModule.Ins.updateInfo(s2c.info);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChampionBattleRResponse(s2c:ChampionBattleR_Champion_S2C, args:any[], cmd:number = 9) {


		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushChampionInfoPPush(s2c:PushChampionInfoP_Champion_S2C, args:any[]) {
		ChampionModule.Ins.updateInfo(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyChallengeCountRResponse(s2c:BuyChallengeCountR_Champion_S2C, args:any[], cmd:number = 12) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		ChampionModule.Ins.updateChallengeInfo(s2c.challengeInfo);
		if (args[0] instanceof Function) args[0](s2c);
	} /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPassStageInfoRResponse(s2c:GetPassStageInfoR_Champion_S2C, args:any[], cmd:number = 16) {


		ChampionModule.Ins.dispatchEvent(ChampionModuleEventType.GetPassStageInfoRResponse, s2c.passList);
	}
}