// 此代码自动生成,只允许修改处理方法. @version:24;
import { UIMgr } from "../../core/manager/UIMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { CommonModule } from "../../module/common/CommonModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { CommonModuleEventType } from "../../module/common/types/CommonModuleEventType";
import { CommonRankAndRewardPanel } from "../../module/rank/view/CommonRankAndRewardPanel";
import { ArenaInfo_Arena_S2C, ArenaPlayerInfo_Arena_S2C, GetArenaInfo_Arena_C2S, GetArenaInfoR_Arena_S2C, ChangeOpponent_Arena_C2S, ChangeOpponentR_Arena_S2C, Challenge_Arena_C2S, ChallengeR_Arena_S2C, GetArenaRecord_Arena_C2S, GetArenaRecordR_Arena_S2C, BuyChallengeCount_Arena_C2S, BuyChallengeCountR_Arena_S2C, ArenaInfoP_Arena_S2C, NewArenaRecordP_Arena_S2C, ReceiveHRankReward_Arena_C2S, ReceiveHRankRewardR_Arena_S2C, ArenaRankRewardP_Arena_S2C, MopUp_Arena_C2S, MopUpR_Arena_S2C, GetChallengeRewardR_Arena_S2C, GetChallengeReward_Arena_C2S } from "../proto/ArenaProto";
import { ArenaDefine } from "../define/ArenaDefine";


export class ArenaProxy {
	private static m_Ins:ArenaProxy;
	public static get Ins():ArenaProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ArenaProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 39;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ArenaProxy");
		this._s.register(this._m, 1, "ArenaInfo", ArenaInfo_Arena_S2C, ArenaDefine.ArenaInfo_Arena_S2C_Def);
		this._s.register(this._m, 2, "ArenaPlayerInfo", ArenaPlayerInfo_Arena_S2C, ArenaDefine.ArenaPlayerInfo_Arena_S2C_Def);
		this._s.register(this._m, 3, "GetArenaInfo", GetArenaInfo_Arena_C2S, null);
		this._s.register(this._m, 4, "GetArenaInfoR", GetArenaInfoR_Arena_S2C, ArenaDefine.GetArenaInfoR_Arena_S2C_Def, this.GetArenaInfoRResponse.bind(this));
		this._s.register(this._m, 5, "ChangeOpponent", ChangeOpponent_Arena_C2S, null);
		this._s.register(this._m, 6, "ChangeOpponentR", ChangeOpponentR_Arena_S2C, ArenaDefine.ChangeOpponentR_Arena_S2C_Def, this.ChangeOpponentRResponse.bind(this));
		this._s.register(this._m, 7, "Challenge", Challenge_Arena_C2S, ArenaDefine.Challenge_Arena_C2S_Def);
		this._s.register(this._m, 8, "ChallengeR", ChallengeR_Arena_S2C, ArenaDefine.ChallengeR_Arena_S2C_Def, this.ChallengeRResponse.bind(this));
		this._s.register(this._m, 9, "GetArenaRecord", GetArenaRecord_Arena_C2S, null);
		this._s.register(this._m, 10, "GetArenaRecordR", GetArenaRecordR_Arena_S2C, ArenaDefine.GetArenaRecordR_Arena_S2C_Def, this.GetArenaRecordRResponse.bind(this));
		this._s.register(this._m, 11, "BuyChallengeCount", BuyChallengeCount_Arena_C2S, ArenaDefine.BuyChallengeCount_Arena_C2S_Def);
		this._s.register(this._m, 12, "BuyChallengeCountR", BuyChallengeCountR_Arena_S2C, ArenaDefine.BuyChallengeCountR_Arena_S2C_Def, this.BuyChallengeCountRResponse.bind(this));
		this._s.register(this._m, 13, "ArenaInfoP", ArenaInfoP_Arena_S2C, ArenaDefine.ArenaInfoP_Arena_S2C_Def, this.ArenaInfoPPush.bind(this));
		this._s.register(this._m, 14, "NewArenaRecordP", NewArenaRecordP_Arena_S2C, ArenaDefine.NewArenaRecordP_Arena_S2C_Def, this.NewArenaRecordPPush.bind(this));
		this._s.register(this._m, 15, "ReceiveHRankReward", ReceiveHRankReward_Arena_C2S, ArenaDefine.ReceiveHRankReward_Arena_C2S_Def);
		this._s.register(this._m, 16, "ReceiveHRankRewardR", ReceiveHRankRewardR_Arena_S2C, ArenaDefine.ReceiveHRankRewardR_Arena_S2C_Def, this.ReceiveHRankRewardRResponse.bind(this));
		this._s.register(this._m, 17, "ArenaRankRewardP", ArenaRankRewardP_Arena_S2C, ArenaDefine.ArenaRankRewardP_Arena_S2C_Def, this.ArenaRankRewardPPush.bind(this));
		this._s.register(this._m, 18, "MopUp", MopUp_Arena_C2S, ArenaDefine.MopUp_Arena_C2S_Def);
		this._s.register(this._m, 19, "MopUpR", MopUpR_Arena_S2C, ArenaDefine.MopUpR_Arena_S2C_Def, this.MopUpRResponse.bind(this));
		this._s.register(this._m, 20, "GetChallengeReward", GetChallengeReward_Arena_C2S, ArenaDefine.GetChallengeReward_Arena_C2S_Def);
		this._s.register(this._m, 21, "GetChallengeRewardR", GetChallengeRewardR_Arena_S2C, ArenaDefine.GetChallengeRewardR_Arena_S2C_Def, this.GetChallengeRewardRResponse.bind(this));
	}
	//拉取竞技场信息		
	public GetArenaInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	//换一批		
	public ChangeOpponentRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	//发起挑战		
	public ChallengeRequest(c2s:Challenge_Arena_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	//拉取挑战记录		
	public GetArenaRecordRequest(args?:any[]) {
		this._s.send(this._m, 9, null, args);
	}

	//购买挑战次数		
	public BuyChallengeCountRequest(c2s:BuyChallengeCount_Arena_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	public ReceiveHRankRewardRequest(c2s:ReceiveHRankReward_Arena_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	//发起扫荡		
	public MopUpRequest(c2s:MopUp_Arena_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	// 领次数奖励		
	public GetChallengeRewardRequest(c2s:GetChallengeReward_Arena_C2S, args?:any[]) {
		this._s.send(this._m, 20, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetChallengeRewardRResponse(s2c:GetChallengeRewardR_Arena_S2C, args:any[], cmd:number = 21) {

		ArenaModule.Ins.info.challengeTargeted = s2c.arenaInfo.challengeTargeted
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true)
		ArenaModule.Ins.dispatchEvent(ArenaModuleEventType.INFO_UPDATE)
		CommonModule.Ins.dispatchEvent(CommonModuleEventType.AchieveDataUpdate)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetArenaInfoRResponse(s2c:GetArenaInfoR_Arena_S2C, args:any[], cmd:number = 4) {


		ArenaModule.Ins.info = s2c.arenaInfo
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeOpponentRResponse(s2c:ChangeOpponentR_Arena_S2C, args:any[], cmd:number = 6) {

		ArenaModule.Ins.opponents = s2c.opponents
		if (args[0] && typeof args[0] == "function") {
			args[0]()
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_Arena_S2C, args:any[], cmd:number = 8) {

		ArenaProxy.Ins.ChangeOpponentRequest([])
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetArenaRecordRResponse(s2c:GetArenaRecordR_Arena_S2C, args:any[], cmd:number = 10) {

		ArenaModule.Ins.arenaRecords = s2c.arenaRecords
		if (args[0] && typeof args[0] == "function") {
			args[0]()
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyChallengeCountRResponse(s2c:BuyChallengeCountR_Arena_S2C, args:any[], cmd:number = 12) {

		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost)
		ArenaModule.Ins.onBuyChallengTimeCB(s2c.challengeInfo)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//竞技场信息下推		
	private ArenaInfoPPush(s2c:ArenaInfoP_Arena_S2C, args:any[]) {
		ArenaModule.Ins.info = s2c.arenaInfo
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//新战报		
	private NewArenaRecordPPush(s2c:NewArenaRecordP_Arena_S2C, args:any[]) {


		ArenaModule.Ins.arenaRecords.push(s2c.arenaRecord);


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveHRankRewardRResponse(s2c:ReceiveHRankRewardR_Arena_S2C, args:any[], cmd:number = 16) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, false);
		ArenaModule.Ins.info.hRankTargeted = s2c.arenaInfo.hRankTargeted
		UIMgr.Ins.updateView(CommonRankAndRewardPanel)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ArenaRankRewardPPush(s2c:ArenaRankRewardP_Arena_S2C, args:any[]) {
		ArenaModule.Ins.highestRewardData = s2c
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private MopUpRResponse(s2c:MopUpR_Arena_S2C, args:any[], cmd:number = 19) {

		ArenaModule.Ins.updateChallengeInfo(s2c.challengeInfo)
		//一次一次调的
		CommonModule.Ins.dispatchEvent(CommonModuleEventType.MopUpDataCome, s2c.records.get(0))
	}
}