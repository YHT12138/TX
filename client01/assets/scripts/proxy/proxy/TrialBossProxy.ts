// 此代码自动生成,只允许修改处理方法. @version:24;
import { TimerManager } from "../../core/manager/TimerManager";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { TrialBossModule } from "../../module/trial_boss/TrialBossModule";
import { TrialBossType } from "../../module/trial_boss/types/TrialBossType";
import { TrialBossPlayer_TrialBoss_S2C, GetTrialBossInfo_TrialBoss_C2S, GetTrialBossInfoR_TrialBoss_S2C, Challenge_TrialBoss_C2S, ChallengeR_TrialBoss_S2C, ReceiveMaxHurtReward_TrialBoss_C2S, ReceiveMaxHurtRewardR_TrialBoss_S2C } from "../proto/TrialBossProto";
import { TrialBossDefine } from "../define/TrialBossDefine";


export class TrialBossProxy {
	private static m_Ins:TrialBossProxy;
	public static get Ins():TrialBossProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new TrialBossProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 66;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "TrialBossProxy");
		this._s.register(this._m, 1, "TrialBossPlayer", TrialBossPlayer_TrialBoss_S2C, TrialBossDefine.TrialBossPlayer_TrialBoss_S2C_Def);
		this._s.register(this._m, 2, "GetTrialBossInfo", GetTrialBossInfo_TrialBoss_C2S, null);
		this._s.register(this._m, 3, "GetTrialBossInfoR", GetTrialBossInfoR_TrialBoss_S2C, TrialBossDefine.GetTrialBossInfoR_TrialBoss_S2C_Def, this.GetTrialBossInfoRResponse.bind(this));
		this._s.register(this._m, 4, "Challenge", Challenge_TrialBoss_C2S, TrialBossDefine.Challenge_TrialBoss_C2S_Def);
		this._s.register(this._m, 5, "ChallengeR", ChallengeR_TrialBoss_S2C, TrialBossDefine.ChallengeR_TrialBoss_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 6, "ReceiveMaxHurtReward", ReceiveMaxHurtReward_TrialBoss_C2S, null);
		this._s.register(this._m, 7, "ReceiveMaxHurtRewardR", ReceiveMaxHurtRewardR_TrialBoss_S2C, null, this.ReceiveMaxHurtRewardRResponse.bind(this));
	}
	public GetTrialBossInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	public ChallengeRequest(c2s:Challenge_TrialBoss_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 领取最高伤害奖励				
	public ReceiveMaxHurtRewardRequest(args?:any[]) {
		this._s.send(this._m, 6, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTrialBossInfoRResponse(s2c:GetTrialBossInfoR_TrialBoss_S2C, args:any[], cmd:number = 3) {

		let module = TrialBossModule.Ins;
		module.info = s2c.player;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_TrialBoss_S2C, args:any[], cmd:number = 5) {


		UserCacheMgr.Ins.saveData(TrialBossModule.BATTLE_DT, { battleDt: TimerManager.Ins.getServerTime() });

		let module = TrialBossModule.Ins;
		module.info = s2c.player;

		let battleInfo: { battleUuid: string } = JSON.parse(s2c.key);
		module.battleUuid = battleInfo.battleUuid;

		TimeMgr.Ins.callLater(1, () => {
			module.isFighting = false;
			module.dispatchEvent(TrialBossType.ChallengeRResponse);
		});
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveMaxHurtRewardRResponse(s2c:ReceiveMaxHurtRewardR_TrialBoss_S2C, args:any[], cmd:number = 7) {

	}
}