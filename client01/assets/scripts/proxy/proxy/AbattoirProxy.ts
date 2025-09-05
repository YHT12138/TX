// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { AbattoirModule } from "../../module/abattoir/AbattoirModule";
import { AbattoirModuleEventType } from "../../module/abattoir/types/AbattoirModuleEventType";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { AbattoirDefine } from "../define/AbattoirDefine";
import { AbattoirHero_Abattoir_S2C, PlayerEntytyInfo_Abattoir_S2C, ChoseHeroList_Abattoir_S2C, ChallengeInfo_Abattoir_S2C, CountInfo_Abattoir_S2C, AbattoirInfo_Abattoir_S2C, GetAbattoirInfo_Abattoir_C2S, GetAbattoirInfoR_Abattoir_S2C, StartAbattoir_Abattoir_C2S, StartAbattoirR_Abattoir_S2C, ChoseHero_Abattoir_C2S, ChoseHeroR_Abattoir_S2C, SHero_Abattoir_S2C, ChangeHeroList_Abattoir_C2S, ChangeHeroListR_Abattoir_S2C, MatchPlayer_Abattoir_C2S, MatchPlayerR_Abattoir_S2C, Challenge_Abattoir_C2S, ChallengeR_Abattoir_S2C, ChallengeEndP_Abattoir_S2C, AccountAbattoir_Abattoir_C2S, AccountAbattoirR_Abattoir_S2C, RefreshChoseHeroList_Abattoir_C2S, RefreshChoseHeroListR_Abattoir_S2C, BuyChallengeCount_Abattoir_C2S, BuyChallengeCountR_Abattoir_S2C, GetBattleRecord_Abattoir_C2S, GetBattleRecordR_Abattoir_S2C, GetHeroDetail_Abattoir_C2S, GetHeroDetailR_Abattoir_S2C, ChangeDestinyList_Abattoir_C2S, ChangeDestinyListR_Abattoir_S2C } from "../proto/AbattoirProto";


export class AbattoirProxy {
	private static m_Ins:AbattoirProxy;
	public static get Ins():AbattoirProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new AbattoirProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 95;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "AbattoirProxy");
		this._s.register(this._m, 1, "AbattoirHero", AbattoirHero_Abattoir_S2C, AbattoirDefine.AbattoirHero_Abattoir_S2C_Def);
		this._s.register(this._m, 2, "PlayerEntytyInfo", PlayerEntytyInfo_Abattoir_S2C, AbattoirDefine.PlayerEntytyInfo_Abattoir_S2C_Def);
		this._s.register(this._m, 3, "ChoseHeroList", ChoseHeroList_Abattoir_S2C, AbattoirDefine.ChoseHeroList_Abattoir_S2C_Def);
		this._s.register(this._m, 4, "ChallengeInfo", ChallengeInfo_Abattoir_S2C, AbattoirDefine.ChallengeInfo_Abattoir_S2C_Def);
		this._s.register(this._m, 5, "CountInfo", CountInfo_Abattoir_S2C, AbattoirDefine.CountInfo_Abattoir_S2C_Def);
		this._s.register(this._m, 6, "AbattoirInfo", AbattoirInfo_Abattoir_S2C, AbattoirDefine.AbattoirInfo_Abattoir_S2C_Def);
		this._s.register(this._m, 7, "GetAbattoirInfo", GetAbattoirInfo_Abattoir_C2S, AbattoirDefine.GetAbattoirInfo_Abattoir_C2S_Def);
		this._s.register(this._m, 8, "GetAbattoirInfoR", GetAbattoirInfoR_Abattoir_S2C, AbattoirDefine.GetAbattoirInfoR_Abattoir_S2C_Def, this.GetAbattoirInfoRResponse.bind(this));
		this._s.register(this._m, 9, "StartAbattoir", StartAbattoir_Abattoir_C2S, AbattoirDefine.StartAbattoir_Abattoir_C2S_Def);
		this._s.register(this._m, 10, "StartAbattoirR", StartAbattoirR_Abattoir_S2C, AbattoirDefine.StartAbattoirR_Abattoir_S2C_Def, this.StartAbattoirRResponse.bind(this));
		this._s.register(this._m, 11, "ChoseHero", ChoseHero_Abattoir_C2S, AbattoirDefine.ChoseHero_Abattoir_C2S_Def);
		this._s.register(this._m, 12, "ChoseHeroR", ChoseHeroR_Abattoir_S2C, AbattoirDefine.ChoseHeroR_Abattoir_S2C_Def, this.ChoseHeroRResponse.bind(this));
		this._s.register(this._m, 13, "SHero", SHero_Abattoir_S2C, AbattoirDefine.SHero_Abattoir_S2C_Def);
		this._s.register(this._m, 14, "ChangeHeroList", ChangeHeroList_Abattoir_C2S, AbattoirDefine.ChangeHeroList_Abattoir_C2S_Def);
		this._s.register(this._m, 15, "ChangeHeroListR", ChangeHeroListR_Abattoir_S2C, AbattoirDefine.ChangeHeroListR_Abattoir_S2C_Def, this.ChangeHeroListRResponse.bind(this));
		this._s.register(this._m, 16, "MatchPlayer", MatchPlayer_Abattoir_C2S, AbattoirDefine.MatchPlayer_Abattoir_C2S_Def);
		this._s.register(this._m, 17, "MatchPlayerR", MatchPlayerR_Abattoir_S2C, AbattoirDefine.MatchPlayerR_Abattoir_S2C_Def, this.MatchPlayerRResponse.bind(this));
		this._s.register(this._m, 18, "Challenge", Challenge_Abattoir_C2S, AbattoirDefine.Challenge_Abattoir_C2S_Def);
		this._s.register(this._m, 19, "ChallengeR", ChallengeR_Abattoir_S2C, AbattoirDefine.ChallengeR_Abattoir_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 20, "ChallengeEndP", ChallengeEndP_Abattoir_S2C, AbattoirDefine.ChallengeEndP_Abattoir_S2C_Def, this.ChallengeEndPPush.bind(this));
		this._s.register(this._m, 21, "AccountAbattoir", AccountAbattoir_Abattoir_C2S, AbattoirDefine.AccountAbattoir_Abattoir_C2S_Def);
		this._s.register(this._m, 22, "AccountAbattoirR", AccountAbattoirR_Abattoir_S2C, AbattoirDefine.AccountAbattoirR_Abattoir_S2C_Def, this.AccountAbattoirRResponse.bind(this));
		this._s.register(this._m, 23, "RefreshChoseHeroList", RefreshChoseHeroList_Abattoir_C2S, AbattoirDefine.RefreshChoseHeroList_Abattoir_C2S_Def);
		this._s.register(this._m, 24, "RefreshChoseHeroListR", RefreshChoseHeroListR_Abattoir_S2C, AbattoirDefine.RefreshChoseHeroListR_Abattoir_S2C_Def, this.RefreshChoseHeroListRResponse.bind(this));
		this._s.register(this._m, 25, "BuyChallengeCount", BuyChallengeCount_Abattoir_C2S, AbattoirDefine.BuyChallengeCount_Abattoir_C2S_Def);
		this._s.register(this._m, 26, "BuyChallengeCountR", BuyChallengeCountR_Abattoir_S2C, AbattoirDefine.BuyChallengeCountR_Abattoir_S2C_Def, this.BuyChallengeCountRResponse.bind(this));
		this._s.register(this._m, 27, "GetBattleRecord", GetBattleRecord_Abattoir_C2S, AbattoirDefine.GetBattleRecord_Abattoir_C2S_Def);
		this._s.register(this._m, 28, "GetBattleRecordR", GetBattleRecordR_Abattoir_S2C, AbattoirDefine.GetBattleRecordR_Abattoir_S2C_Def, this.GetBattleRecordRResponse.bind(this));
		this._s.register(this._m, 29, "GetHeroDetail", GetHeroDetail_Abattoir_C2S, AbattoirDefine.GetHeroDetail_Abattoir_C2S_Def);
		this._s.register(this._m, 30, "GetHeroDetailR", GetHeroDetailR_Abattoir_S2C, AbattoirDefine.GetHeroDetailR_Abattoir_S2C_Def, this.GetHeroDetailRResponse.bind(this));
		this._s.register(this._m, 31, "ChangeDestinyList", ChangeDestinyList_Abattoir_C2S, AbattoirDefine.ChangeDestinyList_Abattoir_C2S_Def);
		this._s.register(this._m, 32, "ChangeDestinyListR", ChangeDestinyListR_Abattoir_S2C, AbattoirDefine.ChangeDestinyListR_Abattoir_S2C_Def, this.ChangeDestinyListRResponse.bind(this));
	}
	public GetAbattoirInfoRequest(c2s:GetAbattoirInfo_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 开启角斗场		
	public StartAbattoirRequest(c2s:StartAbattoir_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 选择英雄		
	public ChoseHeroRequest(c2s:ChoseHero_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 换阵		
	public ChangeHeroListRequest(c2s:ChangeHeroList_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	// 匹配对手		
	public MatchPlayerRequest(c2s:MatchPlayer_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 16, c2s, args);
	}

	// 手动开始挑战		
	public ChallengeRequest(c2s:Challenge_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	// 结算		
	public AccountAbattoirRequest(c2s:AccountAbattoir_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 21, c2s, args);
	}

	// 刷新英雄选择列表		
	public RefreshChoseHeroListRequest(c2s:RefreshChoseHeroList_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	// 买挑战次数		
	public BuyChallengeCountRequest(c2s:BuyChallengeCount_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	// 战斗记录		
	public GetBattleRecordRequest(c2s:GetBattleRecord_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 27, c2s, args);
	}

	public GetHeroDetailRequest(c2s:GetHeroDetail_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 29, c2s, args);
	}

	public ChangeDestinyListRequest(c2s:ChangeDestinyList_Abattoir_C2S, args?:any[]) {
		this._s.send(this._m, 31, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAbattoirInfoRResponse(s2c:GetAbattoirInfoR_Abattoir_S2C, args:any[], cmd:number = 8) {
		AbattoirModule.Ins.updateByAbattoirInfo(s2c?.abattoirInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private StartAbattoirRResponse(s2c:StartAbattoirR_Abattoir_S2C, args:any[], cmd:number = 10) {
		AbattoirModule.Ins.updateByAbattoirInfo(s2c?.abattoirInfo);

		AbattoirModule.Ins.dispatchEvent(AbattoirModuleEventType.RefreshMainView);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChoseHeroRResponse(s2c:ChoseHeroR_Abattoir_S2C, args:any[], cmd:number = 12) {
		AbattoirModule.Ins.updateChooseHeroList(s2c?.choseHeroList);
		AbattoirModule.Ins.updateSelfHeroList(s2c?.heroList);

		AbattoirModule.Ins.dispatchEvent(AbattoirModuleEventType.ChoseHeroRResponse, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeHeroListRResponse(s2c:ChangeHeroListR_Abattoir_S2C, args:any[], cmd:number = 15) {
		AbattoirModule.Ins.updateSelfHeroList(s2c?.heroList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private MatchPlayerRResponse(s2c:MatchPlayerR_Abattoir_S2C, args:any[], cmd:number = 17) {
		AbattoirModule.Ins.updateTargetInfo(s2c?.targetInfo);
		AbattoirModule.Ins.updateChallengeInfo(s2c?.challengeInfo);

		if (args && args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_Abattoir_S2C, args:any[], cmd:number = 19) {
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 挑战结束下推		
	private ChallengeEndPPush(s2c:ChallengeEndP_Abattoir_S2C, args:any[]) {
		AbattoirModule.Ins.updateTargetInfo(s2c?.targetInfo);
		AbattoirModule.Ins.updateChallengeInfo(s2c?.challengeInfo);
		AbattoirModule.Ins.updateCountInfo(s2c?.countInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AccountAbattoirRResponse(s2c:AccountAbattoirR_Abattoir_S2C, args:any[], cmd:number = 22) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);

		AbattoirModule.Ins.updateSelfInfo(undefined);
		AbattoirModule.Ins.updateChallengeInfo(undefined);

		AbattoirModule.Ins.dispatchEvent(AbattoirModuleEventType.RefreshMainView);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefreshChoseHeroListRResponse(s2c:RefreshChoseHeroListR_Abattoir_S2C, args:any[], cmd:number = 24) {
		AbattoirModule.Ins.updateChooseHeroList(s2c?.choseHeroList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyChallengeCountRResponse(s2c:BuyChallengeCountR_Abattoir_S2C, args:any[], cmd:number = 26) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);

		AbattoirModule.Ins.updateCountInfo(s2c?.countInfo);

		AbattoirModule.Ins.dispatchEvent(AbattoirModuleEventType.RefreshMainView);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleRecordRResponse(s2c:GetBattleRecordR_Abattoir_S2C, args:any[], cmd:number = 28) {
		AbattoirModule.Ins.dispatchEvent(AbattoirModuleEventType.GetBattleRecordRResponse, s2c?.records);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroDetailRResponse(s2c:GetHeroDetailR_Abattoir_S2C, args:any[], cmd:number = 30) {
		AbattoirModule.Ins.dispatchEvent(AbattoirModuleEventType.GetHeroDetailRResponse, s2c?.hero);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeDestinyListRResponse(s2c:ChangeDestinyListR_Abattoir_S2C, args:any[], cmd:number = 32) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}

		AbattoirModule.Ins.updateSelfDestinySlot(s2c?.destinySlot);
		AbattoirModule.Ins.dispatchEvent(AbattoirModuleEventType.ChangeDestinyListRResponse, s2c, ...args);
	}
}