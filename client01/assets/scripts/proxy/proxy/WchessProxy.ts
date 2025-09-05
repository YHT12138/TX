// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { AchieveLevelP_Wchess_S2C, WchessTaskP_Wchess_S2C, AllCompleteTask_Wchess_S2C, GetAchieveRewardsR_Wchess_S2C, GetAchieveRewards_Wchess_C2S, GetAchieveTaskProgressR_Wchess_S2C, GetAchieveTaskProgress_Wchess_C2S, WchessAchieveTask_Wchess_S2C, GetAchieveLevelR_Wchess_S2C, GetAchieveLevel_Wchess_C2S, ReceivedAchieveLevel_Wchess_S2C, GetReservedPlayerCountR_Wchess_S2C, GetReservedPlayerCount_Wchess_C2S, GetWchessHeroCountR_Wchess_S2C, GetWchessHeroCount_Wchess_C2S, SHeroCount_Wchess_S2C, GetWchessPlayerCountR_Wchess_S2C, GetWchessPlayerCount_Wchess_C2S, SPlayerCount_Wchess_S2C, GetWchessResultLogR_Wchess_S2C, GetWchessResultLog_Wchess_C2S, SWchessResultLog_Wchess_S2C, SOpponentInfo_Wchess_S2C, BattleInfoP_Wchess_S2C, GetStarLevelRewardR_Wchess_S2C, GetRankR_Wchess_S2C, GetRank_Wchess_C2S, BattleDetailListP_Wchess_S2C, BattleDetailInfo_Wchess_S2C, ExitChessR_Wchess_S2C, ExitChess_Wchess_C2S, BattlePlayerBackR_Wchess_S2C, BattlePlayerBack_Wchess_C2S, BattleRecordInfo_Wchess_S2C, BuyExpR_Wchess_S2C, BuyExp_Wchess_C2S, BarrageListP_Wchess_S2C, BarrageInfo_Wchess_S2C, LockAutoRefreshCardsR_Wchess_S2C, LockAutoRefreshCards_Wchess_C2S, GetCardListR_Wchess_S2C, GetCardList_Wchess_C2S, SellCardR_Wchess_S2C, SellCard_Wchess_C2S, HeroListP_Wchess_S2C, BattleResultP_Wchess_S2C, WchessRoomInfoP_Wchess_S2C, ChangeFormationR_Wchess_S2C, ChangeFormation_Wchess_C2S, PutOnHeroR_Wchess_S2C, PutOnHero_Wchess_C2S, BuyCardR_Wchess_S2C, BuyCard_Wchess_C2S, ChangeCardR_Wchess_S2C, ChangeCard_Wchess_C2S, GetHeroListR_Wchess_S2C, GetHeroList_Wchess_C2S, LeaveRoomR_Wchess_S2C, LeaveRoom_Wchess_C2S, EndMatchR_Wchess_S2C, EndMatch_Wchess_C2S, StartMatchR_Wchess_S2C, StartMatch_Wchess_C2S, JoinRoomR_Wchess_S2C, JoinRoom_Wchess_C2S, CreateRoomR_Wchess_S2C, CreateRoom_Wchess_C2S, GetWchessRoomInfoR_Wchess_S2C, GetWchessRoomInfo_Wchess_C2S, SWchessCard_Wchess_S2C, SWchessRoom_Wchess_S2C, SWchessPlayer_Wchess_S2C, SWchessHero_Wchess_S2C, GetStarLevelReward_Wchess_C2S } from "../proto/WchessProto";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { WchessDefine } from "../define/WchessDefine";


export class WchessProxy {
	private static m_Ins:WchessProxy;
	public static get Ins():WchessProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new WchessProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 37;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "WchessProxy");
		this._s.register(this._m, 1, "SWchessHero", SWchessHero_Wchess_S2C, WchessDefine.SWchessHero_Wchess_S2C_Def);
		this._s.register(this._m, 2, "SWchessPlayer", SWchessPlayer_Wchess_S2C, WchessDefine.SWchessPlayer_Wchess_S2C_Def);
		this._s.register(this._m, 3, "SWchessRoom", SWchessRoom_Wchess_S2C, WchessDefine.SWchessRoom_Wchess_S2C_Def);
		this._s.register(this._m, 4, "SWchessCard", SWchessCard_Wchess_S2C, WchessDefine.SWchessCard_Wchess_S2C_Def);
		this._s.register(this._m, 5, "GetWchessRoomInfo", GetWchessRoomInfo_Wchess_C2S, null);
		this._s.register(this._m, 6, "GetWchessRoomInfoR", GetWchessRoomInfoR_Wchess_S2C, WchessDefine.GetWchessRoomInfoR_Wchess_S2C_Def, this.GetWchessRoomInfoRResponse.bind(this));
		this._s.register(this._m, 7, "CreateRoom", CreateRoom_Wchess_C2S, null);
		this._s.register(this._m, 8, "CreateRoomR", CreateRoomR_Wchess_S2C, WchessDefine.CreateRoomR_Wchess_S2C_Def, this.CreateRoomRResponse.bind(this));
		this._s.register(this._m, 9, "JoinRoom", JoinRoom_Wchess_C2S, WchessDefine.JoinRoom_Wchess_C2S_Def);
		this._s.register(this._m, 10, "JoinRoomR", JoinRoomR_Wchess_S2C, WchessDefine.JoinRoomR_Wchess_S2C_Def, this.JoinRoomRResponse.bind(this));
		this._s.register(this._m, 11, "StartMatch", StartMatch_Wchess_C2S, null);
		this._s.register(this._m, 12, "StartMatchR", StartMatchR_Wchess_S2C, WchessDefine.StartMatchR_Wchess_S2C_Def, this.StartMatchRResponse.bind(this));
		this._s.register(this._m, 13, "EndMatch", EndMatch_Wchess_C2S, null);
		this._s.register(this._m, 14, "EndMatchR", EndMatchR_Wchess_S2C, WchessDefine.EndMatchR_Wchess_S2C_Def, this.EndMatchRResponse.bind(this));
		this._s.register(this._m, 15, "LeaveRoom", LeaveRoom_Wchess_C2S, null);
		this._s.register(this._m, 16, "LeaveRoomR", LeaveRoomR_Wchess_S2C, WchessDefine.LeaveRoomR_Wchess_S2C_Def, this.LeaveRoomRResponse.bind(this));
		this._s.register(this._m, 17, "GetHeroList", GetHeroList_Wchess_C2S, null);
		this._s.register(this._m, 18, "GetHeroListR", GetHeroListR_Wchess_S2C, WchessDefine.GetHeroListR_Wchess_S2C_Def, this.GetHeroListRResponse.bind(this));
		this._s.register(this._m, 19, "ChangeCard", ChangeCard_Wchess_C2S, null);
		this._s.register(this._m, 20, "ChangeCardR", ChangeCardR_Wchess_S2C, WchessDefine.ChangeCardR_Wchess_S2C_Def, this.ChangeCardRResponse.bind(this));
		this._s.register(this._m, 21, "BuyCard", BuyCard_Wchess_C2S, WchessDefine.BuyCard_Wchess_C2S_Def);
		this._s.register(this._m, 22, "BuyCardR", BuyCardR_Wchess_S2C, WchessDefine.BuyCardR_Wchess_S2C_Def, this.BuyCardRResponse.bind(this));
		this._s.register(this._m, 23, "PutOnHero", PutOnHero_Wchess_C2S, WchessDefine.PutOnHero_Wchess_C2S_Def);
		this._s.register(this._m, 24, "PutOnHeroR", PutOnHeroR_Wchess_S2C, WchessDefine.PutOnHeroR_Wchess_S2C_Def, this.PutOnHeroRResponse.bind(this));
		this._s.register(this._m, 25, "ChangeFormation", ChangeFormation_Wchess_C2S, WchessDefine.ChangeFormation_Wchess_C2S_Def);
		this._s.register(this._m, 26, "ChangeFormationR", ChangeFormationR_Wchess_S2C, WchessDefine.ChangeFormationR_Wchess_S2C_Def, this.ChangeFormationRResponse.bind(this));
		this._s.register(this._m, 27, "WchessRoomInfoP", WchessRoomInfoP_Wchess_S2C, WchessDefine.WchessRoomInfoP_Wchess_S2C_Def, this.WchessRoomInfoPPush.bind(this));
		this._s.register(this._m, 28, "BattleResultP", BattleResultP_Wchess_S2C, WchessDefine.BattleResultP_Wchess_S2C_Def, this.BattleResultPPush.bind(this));
		this._s.register(this._m, 29, "HeroListP", HeroListP_Wchess_S2C, WchessDefine.HeroListP_Wchess_S2C_Def, this.HeroListPPush.bind(this));
		this._s.register(this._m, 30, "SellCard", SellCard_Wchess_C2S, WchessDefine.SellCard_Wchess_C2S_Def);
		this._s.register(this._m, 31, "SellCardR", SellCardR_Wchess_S2C, WchessDefine.SellCardR_Wchess_S2C_Def, this.SellCardRResponse.bind(this));
		this._s.register(this._m, 32, "GetCardList", GetCardList_Wchess_C2S, null);
		this._s.register(this._m, 33, "GetCardListR", GetCardListR_Wchess_S2C, WchessDefine.GetCardListR_Wchess_S2C_Def, this.GetCardListRResponse.bind(this));
		this._s.register(this._m, 34, "LockAutoRefreshCards", LockAutoRefreshCards_Wchess_C2S, null);
		this._s.register(this._m, 35, "LockAutoRefreshCardsR", LockAutoRefreshCardsR_Wchess_S2C, WchessDefine.LockAutoRefreshCardsR_Wchess_S2C_Def, this.LockAutoRefreshCardsRResponse.bind(this));
		this._s.register(this._m, 36, "BarrageInfo", BarrageInfo_Wchess_S2C, WchessDefine.BarrageInfo_Wchess_S2C_Def);
		this._s.register(this._m, 37, "BarrageListP", BarrageListP_Wchess_S2C, WchessDefine.BarrageListP_Wchess_S2C_Def, this.BarrageListPPush.bind(this));
		this._s.register(this._m, 38, "BuyExp", BuyExp_Wchess_C2S, WchessDefine.BuyExp_Wchess_C2S_Def);
		this._s.register(this._m, 39, "BuyExpR", BuyExpR_Wchess_S2C, WchessDefine.BuyExpR_Wchess_S2C_Def, this.BuyExpRResponse.bind(this));
		this._s.register(this._m, 40, "BattleRecordInfo", BattleRecordInfo_Wchess_S2C, WchessDefine.BattleRecordInfo_Wchess_S2C_Def);
		this._s.register(this._m, 41, "BattlePlayerBack", BattlePlayerBack_Wchess_C2S, WchessDefine.BattlePlayerBack_Wchess_C2S_Def);
		this._s.register(this._m, 42, "BattlePlayerBackR", BattlePlayerBackR_Wchess_S2C, WchessDefine.BattlePlayerBackR_Wchess_S2C_Def, this.BattlePlayerBackRResponse.bind(this));
		this._s.register(this._m, 43, "ExitChess", ExitChess_Wchess_C2S, null);
		this._s.register(this._m, 44, "ExitChessR", ExitChessR_Wchess_S2C, WchessDefine.ExitChessR_Wchess_S2C_Def, this.ExitChessRResponse.bind(this));
		this._s.register(this._m, 45, "BattleDetailInfo", BattleDetailInfo_Wchess_S2C, WchessDefine.BattleDetailInfo_Wchess_S2C_Def);
		this._s.register(this._m, 46, "BattleDetailListP", BattleDetailListP_Wchess_S2C, WchessDefine.BattleDetailListP_Wchess_S2C_Def, this.BattleDetailListPPush.bind(this));
		this._s.register(this._m, 47, "GetRank", GetRank_Wchess_C2S, null);
		this._s.register(this._m, 48, "GetRankR", GetRankR_Wchess_S2C, WchessDefine.GetRankR_Wchess_S2C_Def, this.GetRankRResponse.bind(this));
		this._s.register(this._m, 49, "GetStarLevelReward", GetStarLevelReward_Wchess_C2S, WchessDefine.GetStarLevelReward_Wchess_C2S_Def);
		this._s.register(this._m, 50, "GetStarLevelRewardR", GetStarLevelRewardR_Wchess_S2C, WchessDefine.GetStarLevelRewardR_Wchess_S2C_Def, this.GetStarLevelRewardRResponse.bind(this));
		this._s.register(this._m, 51, "BattleInfoP", BattleInfoP_Wchess_S2C, WchessDefine.BattleInfoP_Wchess_S2C_Def, this.BattleInfoPPush.bind(this));
		this._s.register(this._m, 52, "SOpponentInfo", SOpponentInfo_Wchess_S2C, WchessDefine.SOpponentInfo_Wchess_S2C_Def);
		this._s.register(this._m, 53, "SWchessResultLog", SWchessResultLog_Wchess_S2C, WchessDefine.SWchessResultLog_Wchess_S2C_Def);
		this._s.register(this._m, 54, "GetWchessResultLog", GetWchessResultLog_Wchess_C2S, WchessDefine.GetWchessResultLog_Wchess_C2S_Def);
		this._s.register(this._m, 55, "GetWchessResultLogR", GetWchessResultLogR_Wchess_S2C, WchessDefine.GetWchessResultLogR_Wchess_S2C_Def, this.GetWchessResultLogRResponse.bind(this));
		this._s.register(this._m, 56, "SPlayerCount", SPlayerCount_Wchess_S2C, WchessDefine.SPlayerCount_Wchess_S2C_Def);
		this._s.register(this._m, 57, "GetWchessPlayerCount", GetWchessPlayerCount_Wchess_C2S, null);
		this._s.register(this._m, 58, "GetWchessPlayerCountR", GetWchessPlayerCountR_Wchess_S2C, WchessDefine.GetWchessPlayerCountR_Wchess_S2C_Def, this.GetWchessPlayerCountRResponse.bind(this));
		this._s.register(this._m, 59, "SHeroCount", SHeroCount_Wchess_S2C, WchessDefine.SHeroCount_Wchess_S2C_Def);
		this._s.register(this._m, 60, "GetWchessHeroCount", GetWchessHeroCount_Wchess_C2S, null);
		this._s.register(this._m, 61, "GetWchessHeroCountR", GetWchessHeroCountR_Wchess_S2C, WchessDefine.GetWchessHeroCountR_Wchess_S2C_Def, this.GetWchessHeroCountRResponse.bind(this));
		this._s.register(this._m, 62, "GetReservedPlayerCount", GetReservedPlayerCount_Wchess_C2S, null);
		this._s.register(this._m, 63, "GetReservedPlayerCountR", GetReservedPlayerCountR_Wchess_S2C, WchessDefine.GetReservedPlayerCountR_Wchess_S2C_Def, this.GetReservedPlayerCountRResponse.bind(this));
		this._s.register(this._m, 64, "ReceivedAchieveLevel", ReceivedAchieveLevel_Wchess_S2C, WchessDefine.ReceivedAchieveLevel_Wchess_S2C_Def);
		this._s.register(this._m, 65, "GetAchieveLevel", GetAchieveLevel_Wchess_C2S, null);
		this._s.register(this._m, 66, "GetAchieveLevelR", GetAchieveLevelR_Wchess_S2C, WchessDefine.GetAchieveLevelR_Wchess_S2C_Def, this.GetAchieveLevelRResponse.bind(this));
		this._s.register(this._m, 67, "WchessAchieveTask", WchessAchieveTask_Wchess_S2C, WchessDefine.WchessAchieveTask_Wchess_S2C_Def);
		this._s.register(this._m, 68, "GetAchieveTaskProgress", GetAchieveTaskProgress_Wchess_C2S, null);
		this._s.register(this._m, 69, "GetAchieveTaskProgressR", GetAchieveTaskProgressR_Wchess_S2C, WchessDefine.GetAchieveTaskProgressR_Wchess_S2C_Def, this.GetAchieveTaskProgressRResponse.bind(this));
		this._s.register(this._m, 70, "GetAchieveRewards", GetAchieveRewards_Wchess_C2S, WchessDefine.GetAchieveRewards_Wchess_C2S_Def);
		this._s.register(this._m, 71, "GetAchieveRewardsR", GetAchieveRewardsR_Wchess_S2C, WchessDefine.GetAchieveRewardsR_Wchess_S2C_Def, this.GetAchieveRewardsRResponse.bind(this));
		this._s.register(this._m, 72, "AllCompleteTask", AllCompleteTask_Wchess_S2C, WchessDefine.AllCompleteTask_Wchess_S2C_Def);
		this._s.register(this._m, 73, "WchessTaskP", WchessTaskP_Wchess_S2C, WchessDefine.WchessTaskP_Wchess_S2C_Def);
		this._s.register(this._m, 74, "AchieveLevelP", AchieveLevelP_Wchess_S2C, WchessDefine.AchieveLevelP_Wchess_S2C_Def);
	}
	// 获取房间信息		
	public GetWchessRoomInfoRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	// 创建房间		
	public CreateRoomRequest(args?:any[]) {
		this._s.send(this._m, 7, null, args);
	}

	// 加入房间		
	public JoinRoomRequest(c2s:JoinRoom_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 开始匹配		
	public StartMatchRequest(args?:any[]) {
		this._s.send(this._m, 11, null, args);
	}

	// 取消匹配		
	public EndMatchRequest(args?:any[]) {
		this._s.send(this._m, 13, null, args);
	}

	// 取消匹配		
	public LeaveRoomRequest(args?:any[]) {
		this._s.send(this._m, 15, null, args);
	}

	// 获取英雄列表, 和手牌		
	public GetHeroListRequest(args?:any[]) {
		this._s.send(this._m, 17, null, args);
	}

	// 招募		
	public ChangeCardRequest(args?:any[]) {
		this._s.send(this._m, 19, null, args);
	}

	// 购买进入背包， 注意要自动检测升星		
	public BuyCardRequest(c2s:BuyCard_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 21, c2s, args);
	}

	// 上阵空位，当修改上阵的位置但该位置不是空位时走ChangeFormation		
	public PutOnHeroRequest(c2s:PutOnHero_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	// 调整		上阵空位的时候独立接口		上阵空位的时候独立接口		
	public ChangeFormationRequest(c2s:ChangeFormation_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	// 出售卡牌		
	public SellCardRequest(c2s:SellCard_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 30, c2s, args);
	}

	// 获取手牌		
	public GetCardListRequest(args?:any[]) {
		this._s.send(this._m, 32, null, args);
	}

	// 锁定自动刷牌		
	public LockAutoRefreshCardsRequest(args?:any[]) {
		this._s.send(this._m, 34, null, args);
	}

	public BuyExpRequest(c2s:BuyExp_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 38, c2s, args);
	}

	// 战斗回放		
	public BattlePlayerBackRequest(c2s:BattlePlayerBack_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 41, c2s, args);
	}

	// 离开游戏		
	public ExitChessRequest(args?:any[]) {
		this._s.send(this._m, 43, null, args);
	}

	// 获取队伍通用排行榜		
	public GetRankRequest(args?:any[]) {
		this._s.send(this._m, 47, null, args);
	}

	public GetStarLevelRewardRequest(c2s:GetStarLevelReward_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 49, c2s, args);
	}

	public GetWchessResultLogRequest(c2s:GetWchessResultLog_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 54, c2s, args);
	}

	public GetWchessPlayerCountRequest(args?:any[]) {
		this._s.send(this._m, 57, null, args);
	}

	public GetWchessHeroCountRequest(args?:any[]) {
		this._s.send(this._m, 60, null, args);
	}

	// 查看指定赛季的统计数据		
	public GetReservedPlayerCountRequest(args?:any[]) {
		this._s.send(this._m, 62, null, args);
	}

	public GetAchieveLevelRequest(args?:any[]) {
		this._s.send(this._m, 65, null, args);
	}

	public GetAchieveTaskProgressRequest(args?:any[]) {
		this._s.send(this._m, 68, null, args);
	}

	public GetAchieveRewardsRequest(c2s:GetAchieveRewards_Wchess_C2S, args?:any[]) {
		this._s.send(this._m, 70, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */

	private GetStarLevelRewardRResponse(s2c:GetStarLevelRewardR_Wchess_S2C, args:any[], cmd:number = 50) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateZzqRoomInfo(s2c.info);
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
		zzqModule.dispatchEvent(ZzqModuleEventType.GetStarLevelRewardRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetWchessRoomInfoRResponse(s2c:GetWchessRoomInfoR_Wchess_S2C, args:any[], cmd:number = 6) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateZzqRoomInfo(s2c.info);
		zzqModule.dispatchEvent(ZzqModuleEventType.GetWchessRoomInfoRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CreateRoomRResponse(s2c:CreateRoomR_Wchess_S2C, args:any[], cmd:number = 8) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateZzqRoomInfo(s2c.info);
		zzqModule.dispatchEvent(ZzqModuleEventType.CreateRoomRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private JoinRoomRResponse(s2c:JoinRoomR_Wchess_S2C, args:any[], cmd:number = 10) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateZzqRoomInfo(s2c.info);
		zzqModule.dispatchEvent(ZzqModuleEventType.JoinRoomRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private StartMatchRResponse(s2c:StartMatchR_Wchess_S2C, args:any[], cmd:number = 12) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateZzqRoomInfo(s2c.info);
		zzqModule.dispatchEvent(ZzqModuleEventType.StartMatchRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EndMatchRResponse(s2c:EndMatchR_Wchess_S2C, args:any[], cmd:number = 14) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateZzqRoomInfo(s2c.info);
		zzqModule.dispatchEvent(ZzqModuleEventType.EndMatchRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private LeaveRoomRResponse(s2c:LeaveRoomR_Wchess_S2C, args:any[], cmd:number = 16) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateZzqRoomInfo(s2c.info);
		zzqModule.dispatchEvent(ZzqModuleEventType.LeaveRoomRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroListRResponse(s2c:GetHeroListR_Wchess_S2C, args:any[], cmd:number = 18) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateHeroList(s2c.heroList);
		zzqModule.updateCards(s2c.cards);
		zzqModule.dispatchEvent(ZzqModuleEventType.GetHeroListRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeCardRResponse(s2c:ChangeCardR_Wchess_S2C, args:any[], cmd:number = 20) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateCards(s2c.cards);
		zzqModule.dispatchEvent(ZzqModuleEventType.ChangeCardRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyCardRResponse(s2c:BuyCardR_Wchess_S2C, args:any[], cmd:number = 22) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateCurPlayer(s2c.player);
		zzqModule.updateHeroList(s2c.heroList);
		zzqModule.updateCards(s2c.cards);

		let buyCardC2S: BuyCard_Wchess_C2S = args[0];
		zzqModule.dispatchEvent(ZzqModuleEventType.BuyCardRResponse, buyCardC2S);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnHeroRResponse(s2c:PutOnHeroR_Wchess_S2C, args:any[], cmd:number = 24) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeFormationRResponse(s2c:ChangeFormationR_Wchess_S2C, args:any[], cmd:number = 26) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateHeroList(s2c.heroList, false);
		zzqModule.dispatchEvent(ZzqModuleEventType.ChangeFormationRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推房间信息
	private WchessRoomInfoPPush(s2c:WchessRoomInfoP_Wchess_S2C, args:any[]) {
		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateZzqRoomInfo(s2c.info);
		zzqModule.dispatchEvent(ZzqModuleEventType.WchessRoomInfoPPush);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推战斗结果
	private BattleResultPPush(s2c:BattleResultP_Wchess_S2C, args:any[]) {
		// if (!s2c.battleType) data.battleType = EBattleType.EBattleTypeWchess
		// let fightProxy = <FightPy>(game.AppFacade.getInstance().retrieveProxy(FightPy.N));
		// let py = <ZzqPy>(game.AppFacade.getInstance().retrieveProxy(ZzqPy.N));
		// for (let t of data.teams) {
		// 	if (!t.playerId) t.playerId = t.uuid
		// }
		// if (!data.isSelf) {
		// 	let delay = 0
		// 	if (fightProxy.isInFight && fightProxy.fightType == EBattleType.EBattleTypeWchess) {
		// 		// 如果已经在战斗里面，则自动跳过战斗
		// 		game.AppFacade.getInstance().sendNotification(CN.FIGHT_SKIP_FIGHT, { ignoreResult: true });
		// 		delay = 500
		// 	}
		// 	egret.setTimeout(() => {
		// 		// 自走棋战斗回合被动战斗（即玩家没有发起请求，但战斗从后端推过来，此时模拟玩家发起战斗）
		// 		game.AppFacade.getInstance().sendNotification(CN.FIGHT_REQ_ANY_FIGHT, {
		// 			"type": data.battleType,
		// 			"ignoreStringWay": true,
		// 			"isPassive": true,
		// 			"preloadCB": () => {
		// 				py.latestFightStatis = data
		// 				fightProxy.respBattleResultP(data);
		// 			},
		// 			"doneCB": () => {
		// 				game.AppFacade.getInstance().sendNotification(CN.ZZQ_STATUS_FIGHT_END, { uuid: data.battleInfo.uuid });
		// 			}
		// 		})
		// 	}, this, delay)
		// } else {
		// 	// 自走棋记录发起回放
		// 	py.latestFightStatis = data
		// 	fightProxy.respBattleResultP(data);
		// }
		console.log("s2c---------------------", s2c);
		if (!s2c.isSelf) {
			PopMgr.Ins.show(i18n("不是自己的战斗"));
		} else {
			PopMgr.Ins.show(i18n("自己的战斗"));
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 英雄分批下推
	private HeroListPPush(s2c:HeroListP_Wchess_S2C, args:any[]) {
		console.log(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SellCardRResponse(s2c:SellCardR_Wchess_S2C, args:any[], cmd:number = 31) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateHeroList(s2c.heroList);
		zzqModule.updateCurPlayer(s2c.player);
		zzqModule.dispatchEvent(ZzqModuleEventType.SellCardRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCardListRResponse(s2c:GetCardListR_Wchess_S2C, args:any[], cmd:number = 33) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateCards(s2c.cards);
		zzqModule.dispatchEvent(ZzqModuleEventType.GetCardListRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private LockAutoRefreshCardsRResponse(s2c:LockAutoRefreshCardsR_Wchess_S2C, args:any[], cmd:number = 35) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateCurPlayer(s2c.player);
		zzqModule.dispatchEvent(ZzqModuleEventType.LockAutoRefreshCardsRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BarrageListPPush(s2c:BarrageListP_Wchess_S2C, args:any[]) {
		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateBarrage(s2c.barrageList);
		zzqModule.dispatchEvent(ZzqModuleEventType.BarrageListPPush);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyExpRResponse(s2c:BuyExpR_Wchess_S2C, args:any[], cmd:number = 39) {


		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateCurPlayer(s2c.player);
		if (zzqModule.oldlevel != s2c.player.level) {
			zzqModule.dispatchEvent(ZzqModuleEventType.BuyExpRResponse, s2c.player.level);
			zzqModule.oldlevel = s2c.player.level;
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BattlePlayerBackRResponse(s2c:BattlePlayerBackR_Wchess_S2C, args:any[], cmd:number = 42) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.dispatchEvent(ZzqModuleEventType.BattlePlayerBackRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ExitChessRResponse(s2c:ExitChessR_Wchess_S2C, args:any[], cmd:number = 44) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.dispatchEvent(ZzqModuleEventType.ExitChessRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BattleDetailListPPush(s2c:BattleDetailListP_Wchess_S2C, args:any[]) {
		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateBattleDetail(s2c.detailList);
		zzqModule.dispatchEvent(ZzqModuleEventType.BattleDetailListPPush);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRankRResponse(s2c:GetRankR_Wchess_S2C, args:any[], cmd:number = 48) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BattleInfoPPush(s2c:BattleInfoP_Wchess_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetWchessResultLogRResponse(s2c:GetWchessResultLogR_Wchess_S2C, args:any[], cmd:number = 55) {


		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.dispatchEvent(ZzqModuleEventType.GetWchessResultLogRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetWchessPlayerCountRResponse(s2c:GetWchessPlayerCountR_Wchess_S2C, args:any[], cmd:number = 58) {


		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.dispatchEvent(ZzqModuleEventType.GetWchessPlayerCountRResponse, s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetWchessHeroCountRResponse(s2c:GetWchessHeroCountR_Wchess_S2C, args:any[], cmd:number = 61) {


		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.dispatchEvent(ZzqModuleEventType.GetWchessHeroCountRequest, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetReservedPlayerCountRResponse(s2c:GetReservedPlayerCountR_Wchess_S2C, args:any[], cmd:number = 63) {


		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.dispatchEvent(ZzqModuleEventType.GetReservedPlayerCountRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAchieveLevelRResponse(s2c:GetAchieveLevelR_Wchess_S2C, args:any[], cmd:number = 66) {


		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.updateRewardReceivedList(s2c.received);
		zzqModule.rewardLevel = s2c.level;
		zzqModule.dispatchEvent(ZzqModuleEventType.GetAchieveLevelRResponse, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAchieveTaskProgressRResponse(s2c:GetAchieveTaskProgressR_Wchess_S2C, args:any[], cmd:number = 69) {


		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.dispatchEvent(ZzqModuleEventType.GetAchieveTaskProgressRResponse, s2c.task);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAchieveRewardsRResponse(s2c:GetAchieveRewardsR_Wchess_S2C, args:any[], cmd:number = 71) {

		let zzqModule: ZzqModule = ZzqModule.Ins;
		zzqModule.GetAchieveLevel();
		zzqModule.dispatchEvent(ZzqModuleEventType.GetAchieveRewardsRResponse);
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
	}
}