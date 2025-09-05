// 此代码自动生成,只允许修改处理方法. @version:24;
import { SHeroPosition_HeroChallenge_S2C, SHeroChallengeInfo_HeroChallenge_S2C, GetHeroChallengeInfo_HeroChallenge_C2S, GetHeroChallengeInfoR_HeroChallenge_S2C, HeroChangeFormation_HeroChallenge_C2S, HeroChangeFormationR_HeroChallenge_S2C, Challenge_HeroChallenge_C2S, ChallengeR_HeroChallenge_S2C, HeroChallengeInfoP_HeroChallenge_S2C, Sweep_HeroChallenge_C2S, SweepR_HeroChallenge_S2C, SelectBuff_HeroChallenge_C2S, SelectBuffR_HeroChallenge_S2C } from "../proto/HeroChallengeProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HeroChallengeDefine } from "../define/HeroChallengeDefine";


export class HeroChallengeProxy {
	private static m_Ins:HeroChallengeProxy;
	public static get Ins():HeroChallengeProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HeroChallengeProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 33;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HeroChallengeProxy");
		this._s.register(this._m, 1, "SHeroPosition", SHeroPosition_HeroChallenge_S2C, HeroChallengeDefine.SHeroPosition_HeroChallenge_S2C_Def);
		this._s.register(this._m, 2, "SHeroChallengeInfo", SHeroChallengeInfo_HeroChallenge_S2C, HeroChallengeDefine.SHeroChallengeInfo_HeroChallenge_S2C_Def);
		this._s.register(this._m, 3, "GetHeroChallengeInfo", GetHeroChallengeInfo_HeroChallenge_C2S, null);
		this._s.register(this._m, 4, "GetHeroChallengeInfoR", GetHeroChallengeInfoR_HeroChallenge_S2C, HeroChallengeDefine.GetHeroChallengeInfoR_HeroChallenge_S2C_Def, this.GetHeroChallengeInfoRResponse.bind(this));
		this._s.register(this._m, 5, "HeroChangeFormation", HeroChangeFormation_HeroChallenge_C2S, HeroChallengeDefine.HeroChangeFormation_HeroChallenge_C2S_Def);
		this._s.register(this._m, 6, "HeroChangeFormationR", HeroChangeFormationR_HeroChallenge_S2C, HeroChallengeDefine.HeroChangeFormationR_HeroChallenge_S2C_Def, this.HeroChangeFormationRResponse.bind(this));
		this._s.register(this._m, 7, "Challenge", Challenge_HeroChallenge_C2S, HeroChallengeDefine.Challenge_HeroChallenge_C2S_Def);
		this._s.register(this._m, 8, "ChallengeR", ChallengeR_HeroChallenge_S2C, HeroChallengeDefine.ChallengeR_HeroChallenge_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 9, "HeroChallengeInfoP", HeroChallengeInfoP_HeroChallenge_S2C, HeroChallengeDefine.HeroChallengeInfoP_HeroChallenge_S2C_Def, this.HeroChallengeInfoPPush.bind(this));
		this._s.register(this._m, 10, "Sweep", Sweep_HeroChallenge_C2S, null);
		this._s.register(this._m, 11, "SweepR", SweepR_HeroChallenge_S2C, HeroChallengeDefine.SweepR_HeroChallenge_S2C_Def, this.SweepRResponse.bind(this));
		this._s.register(this._m, 12, "SelectBuff", SelectBuff_HeroChallenge_C2S, HeroChallengeDefine.SelectBuff_HeroChallenge_C2S_Def);
		this._s.register(this._m, 13, "SelectBuffR", SelectBuffR_HeroChallenge_S2C, HeroChallengeDefine.SelectBuffR_HeroChallenge_S2C_Def, this.SelectBuffRResponse.bind(this));
	}
	// 获取英雄挑战信息		
	public GetHeroChallengeInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 更换阵型		
	public HeroChangeFormationRequest(c2s:HeroChangeFormation_HeroChallenge_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 挑战		
	public ChallengeRequest(c2s:Challenge_HeroChallenge_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 扫荡		
	public SweepRequest(args?:any[]) {
		this._s.send(this._m, 10, null, args);
	}

	// 选择buff		
	public SelectBuffRequest(c2s:SelectBuff_HeroChallenge_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroChallengeInfoRResponse(s2c:GetHeroChallengeInfoR_HeroChallenge_S2C, args:any[], cmd:number = 4) {

		HeroBattleModule.Ins.heroChallengeInfo = s2c.info;
		// HeroFightModule.Ins.GetHeroChallengeInfo(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 当阵型未变化时只返回err，无heroList
	private HeroChangeFormationRResponse(s2c:HeroChangeFormationR_HeroChallenge_S2C, args:any[], cmd:number = 6) {

		let c2s: HeroChangeFormation_HeroChallenge_C2S = args[0];

		let module = HeroBattleModule.Ins;
		module.heroChallengeInfo.heros = c2s.heros;

		module.dispatchEvent(HeroBattleModuleEventType.HeroChangeFormationRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_HeroChallenge_S2C, args:any[], cmd:number = 8) {

		let module = HeroBattleModule.Ins;
		module.heroChallengeInfo = s2c.info;
		module.dispatchEvent(HeroBattleModuleEventType.ChallengeRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推
	private HeroChallengeInfoPPush(s2c:HeroChallengeInfoP_HeroChallenge_S2C, args:any[]) {
		let module = HeroBattleModule.Ins;
		module.heroChallengeInfo = s2c.info;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SweepRResponse(s2c:SweepR_HeroChallenge_S2C, args:any[], cmd:number = 11) {

		let module = HeroBattleModule.Ins;
		module.heroChallengeInfo = s2c.info;
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
		module.dispatchEvent(HeroBattleModuleEventType.SweepRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SelectBuffRResponse(s2c:SelectBuffR_HeroChallenge_S2C, args:any[], cmd:number = 13) {

		let module = HeroBattleModule.Ins;
		module.heroChallengeInfo = s2c.info;
		module.dispatchEvent(HeroBattleModuleEventType.SelectBuffRResponse);
	}
}