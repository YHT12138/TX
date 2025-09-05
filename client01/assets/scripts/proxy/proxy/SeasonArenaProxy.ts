// 此代码自动生成,只允许修改处理方法. @version:24;
import { PopMgr } from "../../core/popMessage/PopMgr";
import { List } from "../../extension/basecore/List";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SeasonArenaModule } from "../../module/season_arena/SeasonArenaModule";
import { SeasonArenaType } from "../../module/season_arena/types/SeasonArenaType";
import { SeasonBattleExtInfo } from "../../module/season_arena/types/SeasonBattleExtInfo";
import { BattleRecord_GameDef_S2C } from "../proto/GameDefProto";
import { SChalInfo_SeasonArena_S2C, SSeasonArenaInfo_SeasonArena_S2C, GetSeasonArenaInfo_SeasonArena_C2S, GetSeasonArenaInfoR_SeasonArena_S2C, Challenge_SeasonArena_C2S, ChallengeR_SeasonArena_S2C, Refresh_SeasonArena_C2S, RefreshR_SeasonArena_S2C, BuyChallengeCount_SeasonArena_C2S, BuyChallengeCountR_SeasonArena_S2C, GetBattleRecord_SeasonArena_C2S, GetBattleRecordR_SeasonArena_S2C } from "../proto/SeasonArenaProto";
import { SeasonArenaDefine } from "../define/SeasonArenaDefine";


export class SeasonArenaProxy {
	private static m_Ins:SeasonArenaProxy;
	public static get Ins():SeasonArenaProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new SeasonArenaProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 64;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "SeasonArenaProxy");
		this._s.register(this._m, 1, "SChalInfo", SChalInfo_SeasonArena_S2C, SeasonArenaDefine.SChalInfo_SeasonArena_S2C_Def);
		this._s.register(this._m, 2, "SSeasonArenaInfo", SSeasonArenaInfo_SeasonArena_S2C, SeasonArenaDefine.SSeasonArenaInfo_SeasonArena_S2C_Def);
		this._s.register(this._m, 3, "GetSeasonArenaInfo", GetSeasonArenaInfo_SeasonArena_C2S, null);
		this._s.register(this._m, 4, "GetSeasonArenaInfoR", GetSeasonArenaInfoR_SeasonArena_S2C, SeasonArenaDefine.GetSeasonArenaInfoR_SeasonArena_S2C_Def, this.GetSeasonArenaInfoRResponse.bind(this));
		this._s.register(this._m, 5, "Challenge", Challenge_SeasonArena_C2S, SeasonArenaDefine.Challenge_SeasonArena_C2S_Def);
		this._s.register(this._m, 6, "ChallengeR", ChallengeR_SeasonArena_S2C, SeasonArenaDefine.ChallengeR_SeasonArena_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 7, "Refresh", Refresh_SeasonArena_C2S, null);
		this._s.register(this._m, 8, "RefreshR", RefreshR_SeasonArena_S2C, SeasonArenaDefine.RefreshR_SeasonArena_S2C_Def, this.RefreshRResponse.bind(this));
		this._s.register(this._m, 9, "BuyChallengeCount", BuyChallengeCount_SeasonArena_C2S, SeasonArenaDefine.BuyChallengeCount_SeasonArena_C2S_Def);
		this._s.register(this._m, 10, "BuyChallengeCountR", BuyChallengeCountR_SeasonArena_S2C, SeasonArenaDefine.BuyChallengeCountR_SeasonArena_S2C_Def, this.BuyChallengeCountRResponse.bind(this));
		this._s.register(this._m, 11, "GetBattleRecord", GetBattleRecord_SeasonArena_C2S, null);
		this._s.register(this._m, 12, "GetBattleRecordR", GetBattleRecordR_SeasonArena_S2C, SeasonArenaDefine.GetBattleRecordR_SeasonArena_S2C_Def, this.GetBattleRecordRResponse.bind(this));
	}
	// 玩法基本信息		
	public GetSeasonArenaInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 挑战		
	public ChallengeRequest(c2s:Challenge_SeasonArena_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 刷新		
	public RefreshRequest(args?:any[]) {
		this._s.send(this._m, 7, null, args);
	}

	// 购买挑战次数		
	public BuyChallengeCountRequest(c2s:BuyChallengeCount_SeasonArena_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 获取挑战记录		
	public GetBattleRecordRequest(args?:any[]) {
		this._s.send(this._m, 11, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSeasonArenaInfoRResponse(s2c:GetSeasonArenaInfoR_SeasonArena_S2C, args:any[], cmd:number = 4) {

		let module = SeasonArenaModule.Ins;
		module.info = s2c.info;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_SeasonArena_S2C, args:any[], cmd:number = 6) {

		let module = SeasonArenaModule.Ins;
		module.info = s2c.info;
		module.chalList = s2c.chalList;
		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);

		// "{"grade":-62,"battleUuid":"6295ea553e2ded8a9d680b8f"}"
		let extInfo: SeasonBattleExtInfo = JSON.parse(s2c.key);
		module.extInfo = extInfo;

		module.dispatchEvent(SeasonArenaType.ChallengeRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefreshRResponse(s2c:RefreshR_SeasonArena_S2C, args:any[], cmd:number = 8) {


		let c2s: { showPop: boolean } = args[0];
		if (c2s?.showPop) {
			PopMgr.Ins.show(i18n("刷新成功"));
		}

		let module = SeasonArenaModule.Ins;
		module.chalList = s2c.chalList;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyChallengeCountRResponse(s2c:BuyChallengeCountR_SeasonArena_S2C, args:any[], cmd:number = 10) {

		let module = SeasonArenaModule.Ins;
		module.info = s2c.info;

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleRecordRResponse(s2c:GetBattleRecordR_SeasonArena_S2C, args:any[], cmd:number = 12) {


		let module = SeasonArenaModule.Ins;
		module.records = s2c.records || new List<BattleRecord_GameDef_S2C>();
	}
}