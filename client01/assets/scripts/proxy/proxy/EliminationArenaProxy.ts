// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { EliminationArenaModule } from "../../module/higtPVP/EliminationArenaModule";
import { EliminationArenaDefine } from "../define/EliminationArenaDefine";
import { BattleRecord_EliminationArena_S2C, RoundBattleInfo_EliminationArena_S2C, GetBattleList_EliminationArena_C2S, GetBattleListR_EliminationArena_S2C, GetScoreList_EliminationArena_C2S, GetScoreListR_EliminationArena_S2C, RoundBattleInfo2_EliminationArena_S2C, BattleScheduleInfo_EliminationArena_S2C, GetBattleScheduleList_EliminationArena_C2S, GetBattleScheduleListR_EliminationArena_S2C, TeamBattleRecord_EliminationArena_S2C, GetEliminationArenaInfo_EliminationArena_C2S, GetEliminationArenaInfoR_EliminationArena_S2C, TeamInfo_EliminationArena_S2C, TeamInfos_EliminationArena_S2C, PlayerBetInfo_EliminationArena_S2C, FightPlayerInfo_EliminationArena_S2C, BattleBetInfo_EliminationArena_S2C, GetBetInfo_EliminationArena_C2S, GetBetInfoR_EliminationArena_S2C, RewardBetChipP_EliminationArena_S2C, HistoryBetInfo_EliminationArena_S2C, BattleRecordForBet_EliminationArena_S2C, EliminationArenaBet_EliminationArena_C2S, EliminationArenaBetR_EliminationArena_S2C, GetRanks_EliminationArena_C2S, GetRanksR_EliminationArena_S2C, TeamHeroList_EliminationArena_S2C, EliminationArenaThumbsUp_EliminationArena_C2S, EliminationArenaThumbsUpR_EliminationArena_S2C, TopDataInfo_EliminationArena_S2C, GetHistoryTopData_EliminationArena_C2S, GetHistoryTopDataR_EliminationArena_S2C, HistoryTopData_EliminationArena_S2C, GetServerArenaHistoryRanks_EliminationArena_C2S, GetServerArenaHistoryRanksR_EliminationArena_S2C, GetServerRedPacket_EliminationArena_C2S, GetServerRedPacketR_EliminationArena_S2C, GetRedPacketData_EliminationArena_C2S, GetRedPacketDataR_EliminationArena_S2C, ReceiveRedPacket_EliminationArena_C2S, ReceiveRedPacketR_EliminationArena_S2C, ThumbsUpRecords_EliminationArena_S2C, HiddenTeam_EliminationArena_C2S, HiddenTeamR_EliminationArena_S2C } from "../proto/EliminationArenaProto";


export class EliminationArenaProxy {
	private static m_Ins:EliminationArenaProxy;
	public static get Ins():EliminationArenaProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new EliminationArenaProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 90;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "EliminationArenaProxy");
		this._s.register(this._m, 1, "TeamInfo", TeamInfo_EliminationArena_S2C, EliminationArenaDefine.TeamInfo_EliminationArena_S2C_Def);
		this._s.register(this._m, 2, "TeamBattleRecord", TeamBattleRecord_EliminationArena_S2C, EliminationArenaDefine.TeamBattleRecord_EliminationArena_S2C_Def);
		this._s.register(this._m, 3, "TeamHeroList", TeamHeroList_EliminationArena_S2C, EliminationArenaDefine.TeamHeroList_EliminationArena_S2C_Def);
		this._s.register(this._m, 4, "BattleRecord", BattleRecord_EliminationArena_S2C, EliminationArenaDefine.BattleRecord_EliminationArena_S2C_Def);
		this._s.register(this._m, 5, "RoundBattleInfo", RoundBattleInfo_EliminationArena_S2C, EliminationArenaDefine.RoundBattleInfo_EliminationArena_S2C_Def);
		this._s.register(this._m, 6, "GetBattleList", GetBattleList_EliminationArena_C2S, EliminationArenaDefine.GetBattleList_EliminationArena_C2S_Def);
		this._s.register(this._m, 7, "GetBattleListR", GetBattleListR_EliminationArena_S2C, EliminationArenaDefine.GetBattleListR_EliminationArena_S2C_Def, this.GetBattleListRResponse.bind(this));
		this._s.register(this._m, 8, "RoundBattleInfo2", RoundBattleInfo2_EliminationArena_S2C, EliminationArenaDefine.RoundBattleInfo2_EliminationArena_S2C_Def);
		this._s.register(this._m, 9, "BattleScheduleInfo", BattleScheduleInfo_EliminationArena_S2C, EliminationArenaDefine.BattleScheduleInfo_EliminationArena_S2C_Def);
		this._s.register(this._m, 10, "GetBattleScheduleList", GetBattleScheduleList_EliminationArena_C2S, null);
		this._s.register(this._m, 11, "GetBattleScheduleListR", GetBattleScheduleListR_EliminationArena_S2C, EliminationArenaDefine.GetBattleScheduleListR_EliminationArena_S2C_Def, this.GetBattleScheduleListRResponse.bind(this));
		this._s.register(this._m, 12, "GetRanks", GetRanks_EliminationArena_C2S, EliminationArenaDefine.GetRanks_EliminationArena_C2S_Def);
		this._s.register(this._m, 13, "GetRanksR", GetRanksR_EliminationArena_S2C, EliminationArenaDefine.GetRanksR_EliminationArena_S2C_Def, this.GetRanksRResponse.bind(this));
		this._s.register(this._m, 14, "ThumbsUpRecords", ThumbsUpRecords_EliminationArena_S2C, EliminationArenaDefine.ThumbsUpRecords_EliminationArena_S2C_Def);
		this._s.register(this._m, 15, "GetEliminationArenaInfo", GetEliminationArenaInfo_EliminationArena_C2S, null);
		this._s.register(this._m, 16, "GetEliminationArenaInfoR", GetEliminationArenaInfoR_EliminationArena_S2C, EliminationArenaDefine.GetEliminationArenaInfoR_EliminationArena_S2C_Def, this.GetEliminationArenaInfoRResponse.bind(this));
		this._s.register(this._m, 17, "FightPlayerInfo", FightPlayerInfo_EliminationArena_S2C, EliminationArenaDefine.FightPlayerInfo_EliminationArena_S2C_Def);
		this._s.register(this._m, 18, "BattleRecordForBet", BattleRecordForBet_EliminationArena_S2C, EliminationArenaDefine.BattleRecordForBet_EliminationArena_S2C_Def);
		this._s.register(this._m, 19, "BattleBetInfo", BattleBetInfo_EliminationArena_S2C, EliminationArenaDefine.BattleBetInfo_EliminationArena_S2C_Def);
		this._s.register(this._m, 20, "HistoryBetInfo", HistoryBetInfo_EliminationArena_S2C, EliminationArenaDefine.HistoryBetInfo_EliminationArena_S2C_Def);
		this._s.register(this._m, 21, "PlayerBetInfo", PlayerBetInfo_EliminationArena_S2C, EliminationArenaDefine.PlayerBetInfo_EliminationArena_S2C_Def);
		this._s.register(this._m, 22, "GetBetInfo", GetBetInfo_EliminationArena_C2S, null);
		this._s.register(this._m, 23, "GetBetInfoR", GetBetInfoR_EliminationArena_S2C, EliminationArenaDefine.GetBetInfoR_EliminationArena_S2C_Def, this.GetBetInfoRResponse.bind(this));
		this._s.register(this._m, 24, "RewardBetChipP", RewardBetChipP_EliminationArena_S2C, EliminationArenaDefine.RewardBetChipP_EliminationArena_S2C_Def, this.RewardBetChipPPush.bind(this));
		this._s.register(this._m, 25, "EliminationArenaBet", EliminationArenaBet_EliminationArena_C2S, EliminationArenaDefine.EliminationArenaBet_EliminationArena_C2S_Def);
		this._s.register(this._m, 26, "EliminationArenaBetR", EliminationArenaBetR_EliminationArena_S2C, EliminationArenaDefine.EliminationArenaBetR_EliminationArena_S2C_Def, this.EliminationArenaBetRResponse.bind(this));
		this._s.register(this._m, 27, "TopDataInfo", TopDataInfo_EliminationArena_S2C, EliminationArenaDefine.TopDataInfo_EliminationArena_S2C_Def);
		this._s.register(this._m, 28, "HistoryTopData", HistoryTopData_EliminationArena_S2C, EliminationArenaDefine.HistoryTopData_EliminationArena_S2C_Def);
		this._s.register(this._m, 29, "GetHistoryTopData", GetHistoryTopData_EliminationArena_C2S, null);
		this._s.register(this._m, 30, "GetHistoryTopDataR", GetHistoryTopDataR_EliminationArena_S2C, EliminationArenaDefine.GetHistoryTopDataR_EliminationArena_S2C_Def, this.GetHistoryTopDataRResponse.bind(this));
		this._s.register(this._m, 31, "EliminationArenaThumbsUp", EliminationArenaThumbsUp_EliminationArena_C2S, EliminationArenaDefine.EliminationArenaThumbsUp_EliminationArena_C2S_Def);
		this._s.register(this._m, 32, "EliminationArenaThumbsUpR", EliminationArenaThumbsUpR_EliminationArena_S2C, EliminationArenaDefine.EliminationArenaThumbsUpR_EliminationArena_S2C_Def, this.EliminationArenaThumbsUpRResponse.bind(this));
		this._s.register(this._m, 33, "GetServerArenaHistoryRanks", GetServerArenaHistoryRanks_EliminationArena_C2S, null);
		this._s.register(this._m, 34, "GetServerArenaHistoryRanksR", GetServerArenaHistoryRanksR_EliminationArena_S2C, EliminationArenaDefine.GetServerArenaHistoryRanksR_EliminationArena_S2C_Def, this.GetServerArenaHistoryRanksRResponse.bind(this));
		this._s.register(this._m, 35, "GetRedPacketData", GetRedPacketData_EliminationArena_C2S, null);
		this._s.register(this._m, 36, "GetRedPacketDataR", GetRedPacketDataR_EliminationArena_S2C, EliminationArenaDefine.GetRedPacketDataR_EliminationArena_S2C_Def, this.GetRedPacketDataRResponse.bind(this));
		this._s.register(this._m, 37, "ReceiveRedPacket", ReceiveRedPacket_EliminationArena_C2S, EliminationArenaDefine.ReceiveRedPacket_EliminationArena_C2S_Def);
		this._s.register(this._m, 38, "ReceiveRedPacketR", ReceiveRedPacketR_EliminationArena_S2C, EliminationArenaDefine.ReceiveRedPacketR_EliminationArena_S2C_Def, this.ReceiveRedPacketRResponse.bind(this));
		this._s.register(this._m, 39, "HiddenTeam", HiddenTeam_EliminationArena_C2S, EliminationArenaDefine.HiddenTeam_EliminationArena_C2S_Def);
		this._s.register(this._m, 40, "HiddenTeamR", HiddenTeamR_EliminationArena_S2C, EliminationArenaDefine.HiddenTeamR_EliminationArena_S2C_Def, this.HiddenTeamRResponse.bind(this));
	}
	// 获取玩家对战列表		
	public GetBattleListRequest(c2s:GetBattleList_EliminationArena_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 获取赛程列表		
	public GetBattleScheduleListRequest(args?:any[]) {
		this._s.send(this._m, 10, null, args);
	}

	// 获取武神大会比赛阶段排行列表		
	public GetRanksRequest(c2s:GetRanks_EliminationArena_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	// 拉信息		
	public GetEliminationArenaInfoRequest(args?:any[]) {
		this._s.send(this._m, 15, null, args);
	}

	public GetBetInfoRequest(args?:any[]) {
		this._s.send(this._m, 22, null, args);
	}

	// 下注		
	public EliminationArenaBetRequest(c2s:EliminationArenaBet_EliminationArena_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	// 获得历史前三名信息		
	public GetHistoryTopDataRequest(args?:any[]) {
		this._s.send(this._m, 29, null, args);
	}

	// 所有赛季前三名点赞		
	public EliminationArenaThumbsUpRequest(c2s:EliminationArenaThumbsUp_EliminationArena_C2S, args?:any[]) {
		this._s.send(this._m, 31, c2s, args);
	}

	// 获取武神大会筛选阶段跨服竞技场排行		
	public GetServerArenaHistoryRanksRequest(args?:any[]) {
		this._s.send(this._m, 33, null, args);
	}

	// 获取全服红包信息		
	public GetRedPacketDataRequest(args?:any[]) {
		this._s.send(this._m, 35, null, args);
	}

	// 16强之后领取全服红包		
	public ReceiveRedPacketRequest(c2s:ReceiveRedPacket_EliminationArena_C2S, args?:any[]) {
		this._s.send(this._m, 37, c2s, args);
	}

	// 隐藏队伍		
	public HiddenTeamRequest(c2s:HiddenTeam_EliminationArena_C2S, args?:any[]) {
		this._s.send(this._m, 39, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RewardBetChipPPush(s2c:RewardBetChipP_EliminationArena_S2C, args:any[]) {
		// EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientRewards, null, true);
		
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleListRResponse(s2c:GetBattleListR_EliminationArena_S2C, args:any[], cmd:number = 7) {
		EliminationArenaModule.Ins.getBattleListR(s2c,args)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetScoreListRResponse(s2c:GetScoreListR_EliminationArena_S2C, args:any[], cmd:number = 12) {
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleScheduleListRResponse(s2c:GetBattleScheduleListR_EliminationArena_S2C, args:any[], cmd:number = 11) {
		EliminationArenaModule.Ins.scheduleDataBack(s2c)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetEliminationArenaInfoRResponse(s2c:GetEliminationArenaInfoR_EliminationArena_S2C, args:any[], cmd:number = 16) {
		EliminationArenaModule.Ins.highPVPInfoBack(s2c)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBetInfoRResponse(s2c:GetBetInfoR_EliminationArena_S2C, args:any[], cmd:number = 23) {
		EliminationArenaModule.Ins.proxyGuessInfoBack(s2c)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EliminationArenaBetRResponse(s2c:EliminationArenaBetR_EliminationArena_S2C, args:any[], cmd:number = 26) {
		EliminationArenaModule.Ins.betInfoBack(s2c,args)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRanksRResponse(s2c:GetRanksR_EliminationArena_S2C, args:any[], cmd:number = 13) {

		EliminationArenaModule.Ins.rankInfoBack(s2c,args)
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EliminationArenaThumbsUpRResponse(s2c:EliminationArenaThumbsUpR_EliminationArena_S2C, args:any[], cmd:number = 32) {
		EliminationArenaModule.Ins.topAddInfoBack(s2c,args)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHistoryTopDataRResponse(s2c:GetHistoryTopDataR_EliminationArena_S2C, args:any[], cmd:number = 30) {
		EliminationArenaModule.Ins.hisTopInfoBack(s2c)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetServerArenaHistoryRanksRResponse(s2c:GetServerArenaHistoryRanksR_EliminationArena_S2C, args:any[], cmd:number = 34) {

		EliminationArenaModule.Ins.serverRankInfoBack(s2c)
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetServerRedPacketRResponse(s2c:GetServerRedPacketR_EliminationArena_S2C, args:any[], cmd:number = 35) {


	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRedPacketDataRResponse(s2c:GetRedPacketDataR_EliminationArena_S2C, args:any[], cmd:number = 36) {

		EliminationArenaModule.Ins.redPacketDataBack(s2c)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveRedPacketRResponse(s2c:ReceiveRedPacketR_EliminationArena_S2C, args:any[], cmd:number = 38) {

        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		
		EliminationArenaModule.Ins.receiveRedPackBack(args)
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HiddenTeamRResponse(s2c:HiddenTeamR_EliminationArena_S2C, args:any[], cmd:number = 40) {
		EliminationArenaModule.Ins.hideTeamBack(s2c)

	}
}