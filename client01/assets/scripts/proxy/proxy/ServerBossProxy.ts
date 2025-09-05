// 此代码自动生成,只允许修改处理方法. @version:24;
import { TimerManager } from "../../core/manager/TimerManager";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { ServerBossModule } from "../../module/server_boss/ServerBossModule";
import { ServerBossType } from "../../module/server_boss/types/ServerBossType";
import { TrialBossModule } from "../../module/trial_boss/TrialBossModule";
import { ServerBossPlayer_ServerBoss_S2C, ServerBossGuild_ServerBoss_S2C, ServerBossInfo_ServerBoss_S2C, GetServerBossInfo_ServerBoss_C2S, GetServerBossInfoR_ServerBoss_S2C, Challenge_ServerBoss_C2S, ChallengeR_ServerBoss_S2C, GetHurtRewards_ServerBoss_C2S, GetHurtRewardsR_ServerBoss_S2C } from "../proto/ServerBossProto";
import { ServerBossDefine } from "../define/ServerBossDefine";


export class ServerBossProxy {
	private static m_Ins:ServerBossProxy;
	public static get Ins():ServerBossProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ServerBossProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 78;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ServerBossProxy");
		this._s.register(this._m, 1, "ServerBossPlayer", ServerBossPlayer_ServerBoss_S2C, ServerBossDefine.ServerBossPlayer_ServerBoss_S2C_Def);
		this._s.register(this._m, 2, "ServerBossGuild", ServerBossGuild_ServerBoss_S2C, ServerBossDefine.ServerBossGuild_ServerBoss_S2C_Def);
		this._s.register(this._m, 3, "ServerBossInfo", ServerBossInfo_ServerBoss_S2C, ServerBossDefine.ServerBossInfo_ServerBoss_S2C_Def);
		this._s.register(this._m, 4, "GetServerBossInfo", GetServerBossInfo_ServerBoss_C2S, null);
		this._s.register(this._m, 5, "GetServerBossInfoR", GetServerBossInfoR_ServerBoss_S2C, ServerBossDefine.GetServerBossInfoR_ServerBoss_S2C_Def, this.GetServerBossInfoRResponse.bind(this));
		this._s.register(this._m, 6, "Challenge", Challenge_ServerBoss_C2S, null);
		this._s.register(this._m, 7, "ChallengeR", ChallengeR_ServerBoss_S2C, ServerBossDefine.ChallengeR_ServerBoss_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 8, "GetHurtRewards", GetHurtRewards_ServerBoss_C2S, ServerBossDefine.GetHurtRewards_ServerBoss_C2S_Def);
		this._s.register(this._m, 9, "GetHurtRewardsR", GetHurtRewardsR_ServerBoss_S2C, ServerBossDefine.GetHurtRewardsR_ServerBoss_S2C_Def, this.GetHurtRewardsRResponse.bind(this));
	}
	public GetServerBossInfoRequest(args?:any[]) {
		this._s.send(this._m, 4, null, args);
	}

	public ChallengeRequest(args?:any[]) {
		this._s.send(this._m, 6, null, args);
	}

	public GetHurtRewardsRequest(c2s:GetHurtRewards_ServerBoss_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetServerBossInfoRResponse(s2c:GetServerBossInfoR_ServerBoss_S2C, args:any[], cmd:number = 5) {


		let module = ServerBossModule.Ins;
		module.info = s2c.playerInfo;
		module.bossInfo = s2c.bossInfo;
		module.guildInfo = s2c.guildInfo;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_ServerBoss_S2C, args:any[], cmd:number = 7) {


		UserCacheMgr.Ins.saveData(TrialBossModule.BATTLE_DT, { battleDt: TimerManager.Ins.getServerTime() });

		let module = ServerBossModule.Ins;
		module.info = s2c.playerInfo;
		module.guildInfo = s2c.guildInfo;

		TimeMgr.Ins.callLater(1, () => {
			module.isFighting = false;
			module.dispatchEvent(ServerBossType.ChallengeRResponse);
		});

		let battleInfo: { battleUuid: string } = JSON.parse(s2c.key);
		module.battleUuid = battleInfo.battleUuid;

		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHurtRewardsRResponse(s2c:GetHurtRewardsR_ServerBoss_S2C, args:any[], cmd:number = 9) {


		let module = ServerBossModule.Ins;
		module.info = s2c.playerInfo;

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
	}
}