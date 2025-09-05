// 此代码自动生成,只允许修改处理方法. @version:24;
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SeasonBattleExtInfo } from "../../module/season_arena/types/SeasonBattleExtInfo";
import { ServerArenaModule } from "../../module/serverArena/ServerArenaModule";
import { ServerArenaModuleEventType } from "../../module/serverArena/types/ServerArenaModuleEventType";
import { ServerArenaDefine } from "../define/ServerArenaDefine";
import { SChalInfo_ServerArena_S2C, SServerArenaInfo_ServerArena_S2C, GetServerArenaInfo_ServerArena_C2S, GetServerArenaInfoR_ServerArena_S2C, Challenge_ServerArena_C2S, ChallengeR_ServerArena_S2C, Refresh_ServerArena_C2S, RefreshR_ServerArena_S2C, BuyChallengeCount_ServerArena_C2S, BuyChallengeCountR_ServerArena_S2C, GetBattleRecord_ServerArena_C2S, GetBattleRecordR_ServerArena_S2C, UseCountItem_ServerArena_C2S, UseCountItemR_ServerArena_S2C } from "../proto/ServerArenaProto";


export class ServerArenaProxy {
	private static m_Ins: ServerArenaProxy;
	public static get Ins(): ServerArenaProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ServerArenaProxy();
		}
		return this.m_Ins;
	}

	private _m: number = 79;
	private _s: SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ServerArenaProxy");
		this._s.register(this._m, 1, "SChalInfo", SChalInfo_ServerArena_S2C, ServerArenaDefine.SChalInfo_ServerArena_S2C_Def);
		this._s.register(this._m, 2, "SServerArenaInfo", SServerArenaInfo_ServerArena_S2C, ServerArenaDefine.SServerArenaInfo_ServerArena_S2C_Def);
		this._s.register(this._m, 3, "GetServerArenaInfo", GetServerArenaInfo_ServerArena_C2S, null);
		this._s.register(this._m, 4, "GetServerArenaInfoR", GetServerArenaInfoR_ServerArena_S2C, ServerArenaDefine.GetServerArenaInfoR_ServerArena_S2C_Def, this.GetServerArenaInfoRResponse.bind(this));
		this._s.register(this._m, 5, "Challenge", Challenge_ServerArena_C2S, ServerArenaDefine.Challenge_ServerArena_C2S_Def);
		this._s.register(this._m, 6, "ChallengeR", ChallengeR_ServerArena_S2C, ServerArenaDefine.ChallengeR_ServerArena_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 7, "Refresh", Refresh_ServerArena_C2S, null);
		this._s.register(this._m, 8, "RefreshR", RefreshR_ServerArena_S2C, ServerArenaDefine.RefreshR_ServerArena_S2C_Def, this.RefreshRResponse.bind(this));
		this._s.register(this._m, 9, "BuyChallengeCount", BuyChallengeCount_ServerArena_C2S, ServerArenaDefine.BuyChallengeCount_ServerArena_C2S_Def);
		this._s.register(this._m, 10, "BuyChallengeCountR", BuyChallengeCountR_ServerArena_S2C, ServerArenaDefine.BuyChallengeCountR_ServerArena_S2C_Def, this.BuyChallengeCountRResponse.bind(this));
		this._s.register(this._m, 11, "GetBattleRecord", GetBattleRecord_ServerArena_C2S, null);
		this._s.register(this._m, 12, "GetBattleRecordR", GetBattleRecordR_ServerArena_S2C, ServerArenaDefine.GetBattleRecordR_ServerArena_S2C_Def, this.GetBattleRecordRResponse.bind(this));
		this._s.register(this._m, 13, "UseCountItem", UseCountItem_ServerArena_C2S, ServerArenaDefine.UseCountItem_ServerArena_C2S_Def);
		this._s.register(this._m, 14, "UseCountItemR", UseCountItemR_ServerArena_S2C, ServerArenaDefine.UseCountItemR_ServerArena_S2C_Def, this.UseCountItemRResponse.bind(this));
	}
	public GetServerArenaInfoRequest(args?: any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 挑战		
	public ChallengeRequest(c2s: Challenge_ServerArena_C2S, args?: any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 刷新		
	public RefreshRequest(args?: any[]) {
		this._s.send(this._m, 7, null, args);
	}

	// 购买挑战次数		
	public BuyChallengeCountRequest(c2s: BuyChallengeCount_ServerArena_C2S, args?: any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 获取挑战记录		
	public GetBattleRecordRequest(args?: any[]) {
		this._s.send(this._m, 11, null, args);
	}

	// 用道具加次数		
	public UseCountItemRequest(c2s: UseCountItem_ServerArena_C2S, args?: any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetServerArenaInfoRResponse(s2c: GetServerArenaInfoR_ServerArena_S2C, args: any[], cmd: number = 4) {
		ServerArenaModule.Ins.updateServerArenaInfo(s2c.info);
		ServerArenaModule.Ins.inWar = s2c.inWar;
		ServerArenaModule.Ins.warType = s2c.warType;
		if (s2c.inWar) {
			let refresh = !!args[0]?.refreshChallengeList;
			refresh && ServerArenaProxy.Ins.RefreshRequest([]);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c: ChallengeR_ServerArena_S2C, args: any[], cmd: number = 6) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);

		ServerArenaModule.Ins.updateServerArenaInfo(s2c.info);
		ServerArenaModule.Ins.updateChalList(s2c.chalList);
		let extInfo: SeasonBattleExtInfo = JSON.parse(s2c.key);
		ServerArenaModule.Ins.updateExtInfo(extInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefreshRResponse(s2c: RefreshR_ServerArena_S2C, args: any[], cmd: number = 8) {
		ServerArenaModule.Ins.updateChalList(s2c.chalList);

		ServerArenaModule.Ins.dispatchEvent(ServerArenaModuleEventType.RefreshRResponse, s2c, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyChallengeCountRResponse(s2c: BuyChallengeCountR_ServerArena_S2C, args: any[], cmd: number = 10) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		ServerArenaModule.Ins.updateServerArenaInfo(s2c.info);
		let num = args[0];
		if (num) {
			PopMgr.Ins.show(i18n`成功兑换${num}次挑战次数`);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleRecordRResponse(s2c: GetBattleRecordR_ServerArena_S2C, args: any[], cmd: number = 12) {
		ServerArenaModule.Ins.dispatchEvent(ServerArenaModuleEventType.GetBattleRecordRResponse, s2c, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UseCountItemRResponse(s2c: UseCountItemR_ServerArena_S2C, args: any[], cmd: number = 14) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}

		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		ServerArenaModule.Ins.updateServerArenaInfo(s2c.info);
		let num = args[0];
		if (num) {
			PopMgr.Ins.show(i18n`成功兑换${num}次挑战次数`);
		}
	}


}