// 此代码自动生成,只允许修改处理方法. @version:24;
import { HangUpCompetitionLO } from "../../config/HangUpCompetitionLO";
import { HangUpCompetitionTurretLO } from "../../config/HangUpCompetitionTurretLO";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { TournamentModule } from "../../module/Tournament/TournamentModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HangUpCompetitionDefine } from "../define/HangUpCompetitionDefine";
import { CompetitionInfo_HangUpCompetition_S2C, ChallengeInfo_HangUpCompetition_S2C, GetHangUpCompetitionInfo_HangUpCompetition_C2S, GetHangUpCompetitionInfoR_HangUpCompetition_S2C, Enrol_HangUpCompetition_C2S, EnrolR_HangUpCompetition_S2C, DealBattleResult_HangUpCompetition_C2S, DealBattleResultR_HangUpCompetition_S2C, Challenge_HangUpCompetition_C2S, ChallengeR_HangUpCompetition_S2C, TurretInfo_HangUpCompetition_S2C, UseTurret_HangUpCompetition_C2S, UseTurretR_HangUpCompetition_S2C, GetAchievementRewards_HangUpCompetition_C2S, GetAchievementRewardsR_HangUpCompetition_S2C, DealOfflineHangUp_HangUpCompetition_C2S, DealOfflineHangUpR_HangUpCompetition_S2C, RequestStartTurret_HangUpCompetition_C2S, RequestStartTurretR_HangUpCompetition_S2C, RequestStopTurret_HangUpCompetition_C2S, RequestStopTurretR_HangUpCompetition_S2C, InspireInfo_HangUpCompetition_S2C, Inspire_HangUpCompetition_C2S, InspireR_HangUpCompetition_S2C, EncounterPrediction_HangUpCompetition_S2C, EncounterBuff_HangUpCompetition_S2C, OfflineHangUpCompetitionP_HangUpCompetition_S2C, HangUpCompetitionAdInfo_HangUpCompetition_S2C, WatchAd_HangUpCompetition_C2S, WatchAdR_HangUpCompetition_S2C } from "../proto/HangUpCompetitionProto";


export class HangUpCompetitionProxy {
	private static m_Ins:HangUpCompetitionProxy;
	public static get Ins():HangUpCompetitionProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HangUpCompetitionProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 99;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HangUpCompetitionProxy");
		this._s.register(this._m, 1, "CompetitionInfo", CompetitionInfo_HangUpCompetition_S2C, HangUpCompetitionDefine.CompetitionInfo_HangUpCompetition_S2C_Def);
		this._s.register(this._m, 2, "ChallengeInfo", ChallengeInfo_HangUpCompetition_S2C, HangUpCompetitionDefine.ChallengeInfo_HangUpCompetition_S2C_Def);
		this._s.register(this._m, 3, "GetHangUpCompetitionInfo", GetHangUpCompetitionInfo_HangUpCompetition_C2S, null);
		this._s.register(this._m, 4, "GetHangUpCompetitionInfoR", GetHangUpCompetitionInfoR_HangUpCompetition_S2C, HangUpCompetitionDefine.GetHangUpCompetitionInfoR_HangUpCompetition_S2C_Def, this.GetHangUpCompetitionInfoRResponse.bind(this));
		this._s.register(this._m, 5, "Enrol", Enrol_HangUpCompetition_C2S, null);
		this._s.register(this._m, 6, "EnrolR", EnrolR_HangUpCompetition_S2C, HangUpCompetitionDefine.EnrolR_HangUpCompetition_S2C_Def, this.EnrolRResponse.bind(this), false, true);
		this._s.register(this._m, 7, "DealBattleResult", DealBattleResult_HangUpCompetition_C2S, HangUpCompetitionDefine.DealBattleResult_HangUpCompetition_C2S_Def);
		this._s.register(this._m, 8, "DealBattleResultR", DealBattleResultR_HangUpCompetition_S2C, HangUpCompetitionDefine.DealBattleResultR_HangUpCompetition_S2C_Def, this.DealBattleResultRResponse.bind(this));
		this._s.register(this._m, 9, "Challenge", Challenge_HangUpCompetition_C2S, null);
		this._s.register(this._m, 10, "ChallengeR", ChallengeR_HangUpCompetition_S2C, HangUpCompetitionDefine.ChallengeR_HangUpCompetition_S2C_Def, this.ChallengeRResponse.bind(this), false, true);
		this._s.register(this._m, 11, "TurretInfo", TurretInfo_HangUpCompetition_S2C, HangUpCompetitionDefine.TurretInfo_HangUpCompetition_S2C_Def);
		this._s.register(this._m, 12, "UseTurret", UseTurret_HangUpCompetition_C2S, HangUpCompetitionDefine.UseTurret_HangUpCompetition_C2S_Def);
		this._s.register(this._m, 13, "UseTurretR", UseTurretR_HangUpCompetition_S2C, HangUpCompetitionDefine.UseTurretR_HangUpCompetition_S2C_Def, this.UseTurretRResponse.bind(this));
		this._s.register(this._m, 14, "GetAchievementRewards", GetAchievementRewards_HangUpCompetition_C2S, HangUpCompetitionDefine.GetAchievementRewards_HangUpCompetition_C2S_Def);
		this._s.register(this._m, 15, "GetAchievementRewardsR", GetAchievementRewardsR_HangUpCompetition_S2C, HangUpCompetitionDefine.GetAchievementRewardsR_HangUpCompetition_S2C_Def, this.GetAchievementRewardsRResponse.bind(this));
		this._s.register(this._m, 16, "DealOfflineHangUp", DealOfflineHangUp_HangUpCompetition_C2S, null);
		this._s.register(this._m, 17, "DealOfflineHangUpR", DealOfflineHangUpR_HangUpCompetition_S2C, HangUpCompetitionDefine.DealOfflineHangUpR_HangUpCompetition_S2C_Def, this.DealOfflineHangUpRResponse.bind(this));
		this._s.register(this._m, 18, "RequestStartTurret", RequestStartTurret_HangUpCompetition_C2S, null);
		this._s.register(this._m, 19, "RequestStartTurretR", RequestStartTurretR_HangUpCompetition_S2C, HangUpCompetitionDefine.RequestStartTurretR_HangUpCompetition_S2C_Def, this.RequestStartTurretRResponse.bind(this));
		this._s.register(this._m, 20, "RequestStopTurret", RequestStopTurret_HangUpCompetition_C2S, null);
		this._s.register(this._m, 21, "RequestStopTurretR", RequestStopTurretR_HangUpCompetition_S2C, HangUpCompetitionDefine.RequestStopTurretR_HangUpCompetition_S2C_Def, this.RequestStopTurretRResponse.bind(this));
		this._s.register(this._m, 22, "InspireInfo", InspireInfo_HangUpCompetition_S2C, HangUpCompetitionDefine.InspireInfo_HangUpCompetition_S2C_Def);
		this._s.register(this._m, 23, "Inspire", Inspire_HangUpCompetition_C2S, HangUpCompetitionDefine.Inspire_HangUpCompetition_C2S_Def);
		this._s.register(this._m, 24, "InspireR", InspireR_HangUpCompetition_S2C, HangUpCompetitionDefine.InspireR_HangUpCompetition_S2C_Def, this.InspireRResponse.bind(this));
		this._s.register(this._m, 25, "EncounterPrediction", EncounterPrediction_HangUpCompetition_S2C, HangUpCompetitionDefine.EncounterPrediction_HangUpCompetition_S2C_Def);
		this._s.register(this._m, 26, "EncounterBuff", EncounterBuff_HangUpCompetition_S2C, HangUpCompetitionDefine.EncounterBuff_HangUpCompetition_S2C_Def);
		this._s.register(this._m, 27, "OfflineHangUpCompetitionP", OfflineHangUpCompetitionP_HangUpCompetition_S2C, HangUpCompetitionDefine.OfflineHangUpCompetitionP_HangUpCompetition_S2C_Def, this.OfflineHangUpCompetitionPPush.bind(this));
		this._s.register(this._m, 28, "HangUpCompetitionAdInfo", HangUpCompetitionAdInfo_HangUpCompetition_S2C, HangUpCompetitionDefine.HangUpCompetitionAdInfo_HangUpCompetition_S2C_Def);
		this._s.register(this._m, 29, "WatchAd", WatchAd_HangUpCompetition_C2S, HangUpCompetitionDefine.WatchAd_HangUpCompetition_C2S_Def);
		this._s.register(this._m, 30, "WatchAdR", WatchAdR_HangUpCompetition_S2C, HangUpCompetitionDefine.WatchAdR_HangUpCompetition_S2C_Def, this.WatchAdRResponse.bind(this));
	}
	// 获取信息		
	public GetHangUpCompetitionInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 报名		
	public EnrolRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	// 处理战斗结果		
	public DealBattleResultRequest(c2s:DealBattleResult_HangUpCompetition_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 挑战		
	public ChallengeRequest(args?:any[]) {
		this._s.send(this._m, 9, null, args);
	}

	// 使用炮台		
	public UseTurretRequest(c2s:UseTurret_HangUpCompetition_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	// 领取成就奖励		
	public GetAchievementRewardsRequest(c2s:GetAchievementRewards_HangUpCompetition_C2S, args?:any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	// 处理离线挂机		
	public DealOfflineHangUpRequest(args?:any[]) {
		this._s.send(this._m, 16, null, args);
	}

	// 开启炮台		
	public RequestStartTurretRequest(args?:any[]) {
		this._s.send(this._m, 18, null, args);
	}

	// 停止炮台		
	public RequestStopTurretRequest(args?:any[]) {
		this._s.send(this._m, 20, null, args);
	}

	// 鼓舞		
	public InspireRequest(c2s:Inspire_HangUpCompetition_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	public WatchAdRequest(c2s:WatchAd_HangUpCompetition_C2S, args?:any[]) {
		this._s.send(this._m, 29, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHangUpCompetitionInfoRResponse(s2c:GetHangUpCompetitionInfoR_HangUpCompetition_S2C, args:any[], cmd:number = 4) {
		TournamentModule.Ins.updateChallengeInfo(s2c.challengeInfo);
		TournamentModule.Ins.updateCompetitionInfo(s2c.competitionInfo);
		TournamentModule.Ins.updateinspireInfo(s2c.inspireInfo);
		TournamentModule.Ins.updatebuffInfos(s2c.buffInfos);
		TournamentModule.Ins.updateAdvInfo(s2c?.adInfo)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EnrolRResponse(s2c:EnrolR_HangUpCompetition_S2C, args:any[], cmd:number = 6) {
		let isSuss = true;
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			if(s2c.err == 11665){
				isSuss = false;
				//匹配失败,存本地
				TournamentModule.Ins.saveTournamentSaveData(true);
			}
		}
		TournamentModule.Ins.EnrolRResponse(s2c.competitionInfo, isSuss);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DealBattleResultRResponse(s2c:DealBattleResultR_HangUpCompetition_S2C, args:any[], cmd:number = 8) {
		TournamentModule.Ins.updateChallengeInfo(s2c.challengeInfo, s2c.prediction);
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, false);

		TournamentModule.Ins.updatebuffInfos(s2c.buffInfos, s2c.prediction);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_HangUpCompetition_S2C, args:any[], cmd:number = 10) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			if(s2c.err == 11665){
				//匹配失败,存本地
				TournamentModule.Ins.saveTournamentSaveData(true);
			}
			return;
		}
		TournamentModule.Ins.updateChallengeInfo(s2c.challengeInfo)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UseTurretRResponse(s2c:UseTurretR_HangUpCompetition_S2C, args:any[], cmd:number = 13) {
		//消耗加速材料
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost);
		TournamentModule.Ins.updateTurretInfo(s2c.turret);

		let c2s = args[0];
		if(c2s){
			let code = c2s.code;
			let config = HangUpCompetitionTurretLO.get(code);
			MsgUtils.Ins.addMidMsg(i18n`${config.name}生效时间增加${Math.floor(config.duration/60)}分钟`)
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAchievementRewardsRResponse(s2c:GetAchievementRewardsR_HangUpCompetition_S2C, args:any[], cmd:number = 15) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);

		TournamentModule.Ins.updateChallengeInfo(s2c.challengeInfo);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DealOfflineHangUpRResponse(s2c:DealOfflineHangUpR_HangUpCompetition_S2C, args:any[], cmd:number = 17) {
		TournamentModule.Ins.dealOfflineReward(s2c);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RequestStartTurretRResponse(s2c:RequestStartTurretR_HangUpCompetition_S2C, args:any[], cmd:number = 19) {
		TournamentModule.Ins.updateTurretInfo(s2c);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RequestStopTurretRResponse(s2c:RequestStopTurretR_HangUpCompetition_S2C, args:any[], cmd:number = 21) {
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private InspireRResponse(s2c:InspireR_HangUpCompetition_S2C, args:any[], cmd:number = 24) {

		//消耗加速材料
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost);
		TournamentModule.Ins.InspireRResponse(s2c.inspireInfo);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private OfflineHangUpCompetitionPPush(s2c:OfflineHangUpCompetitionP_HangUpCompetition_S2C, args:any[]) {
		TournamentModule.Ins.dealOfflineReward(s2c);

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private WatchAdRResponse(s2c:WatchAdR_HangUpCompetition_S2C, args:any[], cmd:number = 30) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c?.clientReward, undefined);
		TournamentModule.Ins.updateAdvInfo(s2c?.adInfo,false);
		TournamentModule.Ins.updatebuffInfos(s2c?.buffInfos);
        UserCacheMgr.Ins.removaData('adv_tour_2');
		TournamentModule.Ins.saveAdvTimer();

	}
}