// 此代码自动生成,只允许修改处理方法. @version:24;
import { HangUpLO } from "../../config/HangUpLO";
import { HangUpTurretLO } from "../../config/HangUpTurretLO";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HangUpModule } from "../../module/hangup/HangUpModule";
import { HangUpModuleEventType } from "../../module/hangup/HangUpModuleEventType";
import { HangUpInfo_HangUpSystem_S2C, ChallengeInfo_HangUpSystem_S2C, GetHangUpSystemInfo_HangUpSystem_C2S, GetHangUpSystemInfoR_HangUpSystem_S2C, GetHangUpInfo_HangUpSystem_C2S, GetHangUpInfoR_HangUpSystem_S2C, GetHangUpRewards_HangUpSystem_C2S, GetHangUpRewardsR_HangUpSystem_S2C, Challenge_HangUpSystem_C2S, ChallengeR_HangUpSystem_S2C, TurretInfo_HangUpSystem_S2C, UseTurret_HangUpSystem_C2S, UseTurretR_HangUpSystem_S2C, GetAchievementRewards_HangUpSystem_C2S, GetAchievementRewardsR_HangUpSystem_S2C, DealBattleResult_HangUpSystem_C2S, DealBattleResultR_HangUpSystem_S2C, PushHangUpInfoP_HangUpSystem_S2C, DealOfflineHangUp_HangUpSystem_C2S, DealOfflineHangUpR_HangUpSystem_S2C, HangUpRewardP_HangUpSystem_S2C, PushOfflineHangUpInfoP_HangUpSystem_S2C, PushChallengeInfoP_HangUpSystem_S2C, ClickWeChatHangUpLink_HangUpSystem_C2S, ClickWeChatHangUpLinkR_HangUpSystem_S2C, GetADHangUpRewards_HangUpSystem_C2S, GetADHangUpRewardsR_HangUpSystem_S2C, RequestStartTurret_HangUpSystem_C2S, RequestStartTurretR_HangUpSystem_S2C, RequestStopTurret_HangUpSystem_C2S, RequestStopTurretR_HangUpSystem_S2C, AdTurretInfo_HangUpSystem_S2C, GetAdTurretReward_HangUpSystem_C2S, GetAdTurretRewardR_HangUpSystem_S2C } from "../proto/HangUpSystemProto";
import { HangUpSystemDefine } from "../define/HangUpSystemDefine";


export class HangUpSystemProxy {
	private static m_Ins:HangUpSystemProxy;
	public static get Ins():HangUpSystemProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HangUpSystemProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 61;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HangUpSystemProxy");
		this._s.register(this._m, 1, "HangUpInfo", HangUpInfo_HangUpSystem_S2C, HangUpSystemDefine.HangUpInfo_HangUpSystem_S2C_Def);
		this._s.register(this._m, 2, "ChallengeInfo", ChallengeInfo_HangUpSystem_S2C, HangUpSystemDefine.ChallengeInfo_HangUpSystem_S2C_Def);
		this._s.register(this._m, 3, "GetHangUpSystemInfo", GetHangUpSystemInfo_HangUpSystem_C2S, null);
		this._s.register(this._m, 4, "GetHangUpSystemInfoR", GetHangUpSystemInfoR_HangUpSystem_S2C, HangUpSystemDefine.GetHangUpSystemInfoR_HangUpSystem_S2C_Def, this.GetHangUpSystemInfoRResponse.bind(this));
		this._s.register(this._m, 5, "GetHangUpInfo", GetHangUpInfo_HangUpSystem_C2S, null);
		this._s.register(this._m, 6, "GetHangUpInfoR", GetHangUpInfoR_HangUpSystem_S2C, HangUpSystemDefine.GetHangUpInfoR_HangUpSystem_S2C_Def, this.GetHangUpInfoRResponse.bind(this));
		this._s.register(this._m, 7, "GetHangUpRewards", GetHangUpRewards_HangUpSystem_C2S, null);
		this._s.register(this._m, 8, "GetHangUpRewardsR", GetHangUpRewardsR_HangUpSystem_S2C, HangUpSystemDefine.GetHangUpRewardsR_HangUpSystem_S2C_Def, this.GetHangUpRewardsRResponse.bind(this));
		this._s.register(this._m, 9, "DealBattleResult", DealBattleResult_HangUpSystem_C2S, HangUpSystemDefine.DealBattleResult_HangUpSystem_C2S_Def);
		this._s.register(this._m, 10, "DealBattleResultR", DealBattleResultR_HangUpSystem_S2C, HangUpSystemDefine.DealBattleResultR_HangUpSystem_S2C_Def, this.DealBattleResultRResponse.bind(this));
		this._s.register(this._m, 11, "HangUpRewardP", HangUpRewardP_HangUpSystem_S2C, HangUpSystemDefine.HangUpRewardP_HangUpSystem_S2C_Def, this.HangUpRewardPPush.bind(this));
		this._s.register(this._m, 12, "Challenge", Challenge_HangUpSystem_C2S, null);
		this._s.register(this._m, 13, "ChallengeR", ChallengeR_HangUpSystem_S2C, HangUpSystemDefine.ChallengeR_HangUpSystem_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 14, "TurretInfo", TurretInfo_HangUpSystem_S2C, HangUpSystemDefine.TurretInfo_HangUpSystem_S2C_Def);
		this._s.register(this._m, 15, "UseTurret", UseTurret_HangUpSystem_C2S, HangUpSystemDefine.UseTurret_HangUpSystem_C2S_Def);
		this._s.register(this._m, 16, "UseTurretR", UseTurretR_HangUpSystem_S2C, HangUpSystemDefine.UseTurretR_HangUpSystem_S2C_Def, this.UseTurretRResponse.bind(this));
		this._s.register(this._m, 17, "GetAchievementRewards", GetAchievementRewards_HangUpSystem_C2S, HangUpSystemDefine.GetAchievementRewards_HangUpSystem_C2S_Def);
		this._s.register(this._m, 18, "GetAchievementRewardsR", GetAchievementRewardsR_HangUpSystem_S2C, HangUpSystemDefine.GetAchievementRewardsR_HangUpSystem_S2C_Def, this.GetAchievementRewardsRResponse.bind(this));
		this._s.register(this._m, 19, "DealOfflineHangUp", DealOfflineHangUp_HangUpSystem_C2S, null);
		this._s.register(this._m, 20, "DealOfflineHangUpR", DealOfflineHangUpR_HangUpSystem_S2C, HangUpSystemDefine.DealOfflineHangUpR_HangUpSystem_S2C_Def, this.DealOfflineHangUpRResponse.bind(this));
		this._s.register(this._m, 21, "PushHangUpInfoP", PushHangUpInfoP_HangUpSystem_S2C, HangUpSystemDefine.PushHangUpInfoP_HangUpSystem_S2C_Def, this.PushHangUpInfoPPush.bind(this));
		this._s.register(this._m, 22, "ClickWeChatHangUpLink", ClickWeChatHangUpLink_HangUpSystem_C2S, HangUpSystemDefine.ClickWeChatHangUpLink_HangUpSystem_C2S_Def);
		this._s.register(this._m, 23, "ClickWeChatHangUpLinkR", ClickWeChatHangUpLinkR_HangUpSystem_S2C, HangUpSystemDefine.ClickWeChatHangUpLinkR_HangUpSystem_S2C_Def, this.ClickWeChatHangUpLinkRResponse.bind(this));
		this._s.register(this._m, 24, "GetADHangUpRewards", GetADHangUpRewards_HangUpSystem_C2S, null);
		this._s.register(this._m, 25, "GetADHangUpRewardsR", GetADHangUpRewardsR_HangUpSystem_S2C, HangUpSystemDefine.GetADHangUpRewardsR_HangUpSystem_S2C_Def, this.GetADHangUpRewardsRResponse.bind(this));
		this._s.register(this._m, 26, "RequestStartTurret", RequestStartTurret_HangUpSystem_C2S, null);
		this._s.register(this._m, 27, "RequestStartTurretR", RequestStartTurretR_HangUpSystem_S2C, HangUpSystemDefine.RequestStartTurretR_HangUpSystem_S2C_Def, this.RequestStartTurretRResponse.bind(this));
		this._s.register(this._m, 28, "RequestStopTurret", RequestStopTurret_HangUpSystem_C2S, null);
		this._s.register(this._m, 29, "RequestStopTurretR", RequestStopTurretR_HangUpSystem_S2C, HangUpSystemDefine.RequestStopTurretR_HangUpSystem_S2C_Def, this.RequestStopTurretRResponse.bind(this));
		this._s.register(this._m, 30, "AdTurretInfo", AdTurretInfo_HangUpSystem_S2C, HangUpSystemDefine.AdTurretInfo_HangUpSystem_S2C_Def);
		this._s.register(this._m, 31, "GetAdTurretReward", GetAdTurretReward_HangUpSystem_C2S, null);
		this._s.register(this._m, 32, "GetAdTurretRewardR", GetAdTurretRewardR_HangUpSystem_S2C, HangUpSystemDefine.GetAdTurretRewardR_HangUpSystem_S2C_Def, this.GetAdTurretRewardRResponse.bind(this));
	}
	// 获取信息		
	public GetHangUpSystemInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 挂机信息		
	public GetHangUpInfoRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	// 领取挂机奖励		
	public GetHangUpRewardsRequest(args?:any[]) {
		this._s.send(this._m, 7, null, args);
	}

	// 处理战斗结果		
	public DealBattleResultRequest(c2s:DealBattleResult_HangUpSystem_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 挑战		
	public ChallengeRequest(args?:any[]) {
		this._s.send(this._m, 12, null, args);
	}

	// 使用炮台		
	public UseTurretRequest(c2s:UseTurret_HangUpSystem_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 领取成就奖励		
	public GetAchievementRewardsRequest(c2s:GetAchievementRewards_HangUpSystem_C2S, args?:any[]) {
		this._s.send(this._m, 17, c2s, args);
	}

	// 处理离线挂机		
	public DealOfflineHangUpRequest(args?:any[]) {
		this._s.send(this._m, 19, null, args);
	}

	// 邀请挂机，被邀请人点击微信链接时调用		
	public ClickWeChatHangUpLinkRequest(c2s:ClickWeChatHangUpLink_HangUpSystem_C2S, args?:any[]) {
		this._s.send(this._m, 22, c2s, args);
	}

	// 看广告领取挂机奖励		
	public GetADHangUpRewardsRequest(args?:any[]) {
		this._s.send(this._m, 24, null, args);
	}

	// 开启炮台		
	public RequestStartTurretRequest(args?:any[]) {
		this._s.send(this._m, 26, null, args);
	}

	// 停止炮台		
	public RequestStopTurretRequest(args?:any[]) {
		this._s.send(this._m, 28, null, args);
	}

	public GetAdTurretRewardRequest(args?:any[]) {
		this._s.send(this._m, 31, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 挂机奖励下推		
	private HangUpRewardPPush(s2c:HangUpRewardP_HangUpSystem_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推离线挂机信息		
	private PushOfflineHangUpInfoPPush(s2c:PushOfflineHangUpInfoP_HangUpSystem_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推挑战信息		
	private PushChallengeInfoPPush(s2c:PushChallengeInfoP_HangUpSystem_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推挂机信息		
	private PushHangUpInfoPPush(s2c:PushHangUpInfoP_HangUpSystem_S2C, args:any[]) {

		HangUpModule.Ins.updateInfo(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHangUpSystemInfoRResponse(s2c:GetHangUpSystemInfoR_HangUpSystem_S2C, args:any[], cmd:number = 4) {


		HangUpModule.Ins.updateInfo(s2c.hangUpInfo)
		HangUpModule.Ins.updateChallengeInfo(s2c.challengeInfo)
		HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.Inited);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHangUpInfoRResponse(s2c:GetHangUpInfoR_HangUpSystem_S2C, args:any[], cmd:number = 6) {

		HangUpModule.Ins.updateInfo(s2c.hangUpInfo)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHangUpRewardsRResponse(s2c:GetHangUpRewardsR_HangUpSystem_S2C, args:any[], cmd:number = 8) {


		HangUpModule.Ins.updateInfo(s2c.hangUpInfo)
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_HangUpSystem_S2C, args:any[], cmd:number = 13) {


		HangUpModule.Ins.updateChallengeInfo(s2c.challengeInfo)
	
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UseTurretRResponse(s2c:UseTurretR_HangUpSystem_S2C, args:any[], cmd:number = 16) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost);
		HangUpModule.Ins.updateTurretInfo(s2c.turret);

		let c2s = args[0] 
		if(c2s){
			let code = c2s.code;
			let config = HangUpTurretLO.get(code);
			MsgUtils.Ins.addMidMsg(i18n`${config.name}生效时间增加${Math.floor(config.duration/60)}分钟`)
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAchievementRewardsRResponse(s2c:GetAchievementRewardsR_HangUpSystem_S2C, args:any[], cmd:number = 18) {


		HangUpModule.Ins.updateChallengeInfo(s2c.challengeInfo)
		let nextRewardSectionID = HangUpModule.Ins.getNextRewardSectionID();
		if (nextRewardSectionID > 0) {
			let hangupConfig = HangUpLO.get(nextRewardSectionID)
			let next2 = hangupConfig.rewardsShow;
			if( next2 > 0){
				let hangupConfig2 = HangUpLO.get(next2)
				EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true, true, {
					entityList : hangupConfig2.rewards,
					rewardTip: i18n`通关第${next2}关卡时，可领取以下奖励`,
					entityListShow : hangupConfig2.rewards,
				})
			}else{
				EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
			}
		}else{
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
		}
	}	
	
	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DealBattleResultRResponse(s2c:DealBattleResultR_HangUpSystem_S2C, args:any[], cmd:number = 10) {

		HangUpModule.Ins.updateChallengeInfo(s2c.challengeInfo)
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, false);
	}	
	
	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DealOfflineHangUpRResponse(s2c:DealOfflineHangUpR_HangUpSystem_S2C, args:any[], cmd:number = 20) {

		HangUpModule.Ins.dealOfflineReward(s2c);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ClickWeChatHangUpLinkRResponse(s2c:ClickWeChatHangUpLinkR_HangUpSystem_S2C, args:any[], cmd:number = 23) {


	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetADHangUpRewardsRResponse(s2c:GetADHangUpRewardsR_HangUpSystem_S2C, args:any[], cmd:number = 25) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
		HangUpModule.Ins.updateInfo(s2c.hangUpInfo)
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RequestStartTurretRResponse(s2c:RequestStartTurretR_HangUpSystem_S2C, args:any[], cmd:number = 27) {


		HangUpModule.Ins.updateTurretInfo(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RequestStopTurretRResponse(s2c:RequestStopTurretR_HangUpSystem_S2C, args:any[], cmd:number = 29) {


	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAdTurretRewardRResponse(s2c:GetAdTurretRewardR_HangUpSystem_S2C, args:any[], cmd:number = 32) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}

		let hangUpInfo = HangUpModule.Ins.hangupInfo;
		hangUpInfo.adTurretInfo = s2c?.adTurretInfo;
		HangUpModule.Ins.updateInfo(hangUpInfo);
		HangUpModule.Ins.updateTurretInfo(s2c?.turret);

		HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.AdvCallBack);
	}


}