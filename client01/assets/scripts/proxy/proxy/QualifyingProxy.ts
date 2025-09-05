// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { QualifyingModule } from "../../module/qualifying/QualifyingModule";
import { QualifyingModuleEventType } from "../../module/qualifying/types/QualifyingModuleEventType";
import { QualifyingDefine } from "../define/QualifyingDefine";
import { SPlayer_Qualifying_S2C, GetClientInfo_Qualifying_C2S, GetClientInfoR_Qualifying_S2C, ReceiveBattleTimesReward_Qualifying_C2S, ReceiveBattleTimesRewardR_Qualifying_S2C, ReceiveHLevelReward_Qualifying_C2S, ReceiveHLevelRewardR_Qualifying_S2C, BuyBattleTimes_Qualifying_C2S, BuyBattleTimesR_Qualifying_S2C, StartMatch_Qualifying_C2S, StartMatchR_Qualifying_S2C, EndMatchP_Qualifying_S2C, BattleRecordP_Qualifying_S2C, ReceiveHangUpRewards_Qualifying_C2S, ReceiveHangUpRewardsR_Qualifying_S2C, GetTermDt_Qualifying_C2S, GetTermDtR_Qualifying_S2C, PublicPlayerInfo_Qualifying_S2C, GetPublicRobot_Qualifying_C2S, GetPublicRobotR_Qualifying_S2C, GetRankByAreaId_Qualifying_C2S, GetRankByAreaIdR_Qualifying_S2C, ThumbsUpPlayer_Qualifying_C2S, ThumbsUpPlayerR_Qualifying_S2C } from "../proto/QualifyingProto";


export class QualifyingProxy {
	private static m_Ins:QualifyingProxy;
	public static get Ins():QualifyingProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new QualifyingProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 83;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "QualifyingProxy");
		this._s.register(this._m, 1, "SPlayer", SPlayer_Qualifying_S2C, QualifyingDefine.SPlayer_Qualifying_S2C_Def);
		this._s.register(this._m, 2, "GetClientInfo", GetClientInfo_Qualifying_C2S, null);
		this._s.register(this._m, 3, "GetClientInfoR", GetClientInfoR_Qualifying_S2C, QualifyingDefine.GetClientInfoR_Qualifying_S2C_Def, this.GetClientInfoRResponse.bind(this));
		this._s.register(this._m, 4, "ReceiveBattleTimesReward", ReceiveBattleTimesReward_Qualifying_C2S, QualifyingDefine.ReceiveBattleTimesReward_Qualifying_C2S_Def);
		this._s.register(this._m, 5, "ReceiveBattleTimesRewardR", ReceiveBattleTimesRewardR_Qualifying_S2C, QualifyingDefine.ReceiveBattleTimesRewardR_Qualifying_S2C_Def, this.ReceiveBattleTimesRewardRResponse.bind(this));
		this._s.register(this._m, 6, "ReceiveHLevelReward", ReceiveHLevelReward_Qualifying_C2S, QualifyingDefine.ReceiveHLevelReward_Qualifying_C2S_Def);
		this._s.register(this._m, 7, "ReceiveHLevelRewardR", ReceiveHLevelRewardR_Qualifying_S2C, QualifyingDefine.ReceiveHLevelRewardR_Qualifying_S2C_Def, this.ReceiveHLevelRewardRResponse.bind(this));
		this._s.register(this._m, 8, "BuyBattleTimes", BuyBattleTimes_Qualifying_C2S, QualifyingDefine.BuyBattleTimes_Qualifying_C2S_Def);
		this._s.register(this._m, 9, "BuyBattleTimesR", BuyBattleTimesR_Qualifying_S2C, QualifyingDefine.BuyBattleTimesR_Qualifying_S2C_Def, this.BuyBattleTimesRResponse.bind(this));
		this._s.register(this._m, 10, "StartMatch", StartMatch_Qualifying_C2S, null);
		this._s.register(this._m, 11, "StartMatchR", StartMatchR_Qualifying_S2C, QualifyingDefine.StartMatchR_Qualifying_S2C_Def, this.StartMatchRResponse.bind(this), false, true);
		this._s.register(this._m, 12, "ReceiveHangUpRewards", ReceiveHangUpRewards_Qualifying_C2S, null);
		this._s.register(this._m, 13, "ReceiveHangUpRewardsR", ReceiveHangUpRewardsR_Qualifying_S2C, QualifyingDefine.ReceiveHangUpRewardsR_Qualifying_S2C_Def, this.ReceiveHangUpRewardsRResponse.bind(this));
		this._s.register(this._m, 14, "PublicPlayerInfo", PublicPlayerInfo_Qualifying_S2C, QualifyingDefine.PublicPlayerInfo_Qualifying_S2C_Def);
		this._s.register(this._m, 15, "GetPublicRobot", GetPublicRobot_Qualifying_C2S, QualifyingDefine.GetPublicRobot_Qualifying_C2S_Def);
		this._s.register(this._m, 16, "GetPublicRobotR", GetPublicRobotR_Qualifying_S2C, QualifyingDefine.GetPublicRobotR_Qualifying_S2C_Def, this.GetPublicRobotRResponse.bind(this));
		this._s.register(this._m, 17, "GetRankByAreaId", GetRankByAreaId_Qualifying_C2S, QualifyingDefine.GetRankByAreaId_Qualifying_C2S_Def);
		this._s.register(this._m, 18, "GetRankByAreaIdR", GetRankByAreaIdR_Qualifying_S2C, QualifyingDefine.GetRankByAreaIdR_Qualifying_S2C_Def, this.GetRankByAreaIdRResponse.bind(this));
		this._s.register(this._m, 19, "ThumbsUpPlayer", ThumbsUpPlayer_Qualifying_C2S, QualifyingDefine.ThumbsUpPlayer_Qualifying_C2S_Def);
		this._s.register(this._m, 20, "ThumbsUpPlayerR", ThumbsUpPlayerR_Qualifying_S2C, QualifyingDefine.ThumbsUpPlayerR_Qualifying_S2C_Def, this.ThumbsUpPlayerRResponse.bind(this));
	}
	public GetClientInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	public ReceiveBattleTimesRewardRequest(c2s:ReceiveBattleTimesReward_Qualifying_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	public ReceiveHLevelRewardRequest(c2s:ReceiveHLevelReward_Qualifying_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	public BuyBattleTimesRequest(c2s:BuyBattleTimes_Qualifying_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	public StartMatchRequest(args?:any[]) {
		this._s.send(this._m, 10, null, args);
	}

	public ReceiveHangUpRewardsRequest(args?:any[]) {
		this._s.send(this._m, 12, null, args);
	}

	// 获取机器人属性信息		
	public GetPublicRobotRequest(c2s:GetPublicRobot_Qualifying_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 获取指定赛区排行榜信息		
	public GetRankByAreaIdRequest(c2s:GetRankByAreaId_Qualifying_C2S, args?:any[]) {
		this._s.send(this._m, 17, c2s, args);
	}

	// 荣耀殿堂点赞		
	public ThumbsUpPlayerRequest(c2s:ThumbsUpPlayer_Qualifying_C2S, args?:any[]) {
		this._s.send(this._m, 19, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetClientInfoRResponse(s2c:GetClientInfoR_Qualifying_S2C, args:any[], cmd:number = 3) {
		QualifyingModule.Ins.updateInfo(s2c.player);
		QualifyingModule.Ins.updateArea(s2c.areaId);
		QualifyingModule.Ins.updateAreaTotalNum(s2c.areas);
		QualifyingModule.Ins.updateAddHistoryList(s2c.thumbsUpRecord)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveBattleTimesRewardRResponse(s2c:ReceiveBattleTimesRewardR_Qualifying_S2C, args:any[], cmd:number = 5) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		QualifyingModule.Ins.updateInfo(s2c.player);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveHLevelRewardRResponse(s2c:ReceiveHLevelRewardR_Qualifying_S2C, args:any[], cmd:number = 7) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		QualifyingModule.Ins.updateInfo(s2c.player);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyBattleTimesRResponse(s2c:BuyBattleTimesR_Qualifying_S2C, args:any[], cmd:number = 9) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		QualifyingModule.Ins.updateInfo(s2c.player);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private StartMatchRResponse(s2c:StartMatchR_Qualifying_S2C, args:any[], cmd:number = 11) {
		if (s2c.err) {
			QualifyingModule.Ins.dispatchEvent(QualifyingModuleEventType.MatchFail);
		} else {
			QualifyingModule.Ins.addBattleRecord(s2c.battleRecord);
			QualifyingModule.Ins.updateOldInfo(QualifyingModule.Ins.info);
			this.GetClientInfoRequest([]);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveHangUpRewardsRResponse(s2c:ReceiveHangUpRewardsR_Qualifying_S2C, args:any[], cmd:number = 13) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		QualifyingModule.Ins.updateInfo(s2c.player);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPublicRobotRResponse(s2c:GetPublicRobotR_Qualifying_S2C, args:any[], cmd:number = 16) {
		QualifyingModule.Ins.dispatchEvent(QualifyingModuleEventType.PublicRobotR, s2c, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRankByAreaIdRResponse(s2c:GetRankByAreaIdR_Qualifying_S2C, args:any[], cmd:number = 18) {


		let areaId = args[0];
		if (areaId) {
			QualifyingModule.Ins.updateRankData(areaId, s2c);
		}
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ThumbsUpPlayerRResponse(s2c:ThumbsUpPlayerR_Qualifying_S2C, args:any[], cmd:number = 20) {
		if(s2c.clientReward){
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward,undefined)
		}
		QualifyingModule.Ins.updateAddInfo(s2c.thumbsUpRecord,s2c.rankThumbsUpRecordMap,args)
	}
}