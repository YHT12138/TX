// 此代码自动生成,只允许修改处理方法. @version:24;
import { CoinRewardP_EliteArena_S2C, EnterR_EliteArena_S2C, Enter_EliteArena_C2S, EliteArenaBattleTeam_EliteArena_S2C, EliteArenaPlayer_EliteArena_S2C, EliteArenaGroup_EliteArena_S2C, EliteArenaBattle_EliteArena_S2C, StageInfo_EliteArena_S2C, ZoneInfo_EliteArena_S2C, GetEliteArenaInfo_EliteArena_C2S, GetEliteArenaInfoR_EliteArena_S2C, GetEliteArenaGroupInfo_EliteArena_C2S, GetEliteArenaGroupInfoR_EliteArena_S2C, Vote_EliteArena_C2S, VoteR_EliteArena_S2C, GetRankBattleRecord_EliteArena_C2S, GetRankBattleRecordR_EliteArena_S2C, GetSelfBattles_EliteArena_C2S, GetSelfBattlesR_EliteArena_S2C, VoteRecord_EliteArena_S2C, GetVoteRecords_EliteArena_C2S, GetVoteRecordsR_EliteArena_S2C, EliteArenaStageInfoP_EliteArena_S2C, EliteArenaBattleP_EliteArena_S2C, EliteArenaPlayerInfoP_EliteArena_S2C, EliteArenaVoteNumP_EliteArena_S2C, TaskProgress_EliteArena_S2C, TaskInfo_EliteArena_S2C, AchieveInfo_EliteArena_S2C, GetTaskInfo_EliteArena_C2S, GetTaskInfoR_EliteArena_S2C, GetTaskReward_EliteArena_C2S, GetTaskRewardR_EliteArena_S2C, GetAchieveReward_EliteArena_C2S, GetAchieveRewardR_EliteArena_S2C, EliteArenaTaskInfoP_EliteArena_S2C, SimpleBattle_EliteArena_S2C } from "../proto/EliteArenaProto";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { EliteArenaDefine } from "../define/EliteArenaDefine";


export class EliteArenaProxy {
	private static m_Ins:EliteArenaProxy;
	public static get Ins():EliteArenaProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new EliteArenaProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 44;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "EliteArenaProxy");
		this._s.register(this._m, 1, "EliteArenaBattleTeam", EliteArenaBattleTeam_EliteArena_S2C, EliteArenaDefine.EliteArenaBattleTeam_EliteArena_S2C_Def);
		this._s.register(this._m, 2, "EliteArenaPlayer", EliteArenaPlayer_EliteArena_S2C, EliteArenaDefine.EliteArenaPlayer_EliteArena_S2C_Def);
		this._s.register(this._m, 3, "SimpleBattle", SimpleBattle_EliteArena_S2C, EliteArenaDefine.SimpleBattle_EliteArena_S2C_Def);
		this._s.register(this._m, 4, "EliteArenaGroup", EliteArenaGroup_EliteArena_S2C, EliteArenaDefine.EliteArenaGroup_EliteArena_S2C_Def);
		this._s.register(this._m, 5, "EliteArenaBattle", EliteArenaBattle_EliteArena_S2C, EliteArenaDefine.EliteArenaBattle_EliteArena_S2C_Def);
		this._s.register(this._m, 6, "StageInfo", StageInfo_EliteArena_S2C, EliteArenaDefine.StageInfo_EliteArena_S2C_Def);
		this._s.register(this._m, 7, "ZoneInfo", ZoneInfo_EliteArena_S2C, EliteArenaDefine.ZoneInfo_EliteArena_S2C_Def);
		this._s.register(this._m, 8, "GetEliteArenaInfo", GetEliteArenaInfo_EliteArena_C2S, null);
		this._s.register(this._m, 9, "GetEliteArenaInfoR", GetEliteArenaInfoR_EliteArena_S2C, EliteArenaDefine.GetEliteArenaInfoR_EliteArena_S2C_Def, this.GetEliteArenaInfoRResponse.bind(this));
		this._s.register(this._m, 10, "GetEliteArenaGroupInfo", GetEliteArenaGroupInfo_EliteArena_C2S, null);
		this._s.register(this._m, 11, "GetEliteArenaGroupInfoR", GetEliteArenaGroupInfoR_EliteArena_S2C, EliteArenaDefine.GetEliteArenaGroupInfoR_EliteArena_S2C_Def, this.GetEliteArenaGroupInfoRResponse.bind(this));
		this._s.register(this._m, 12, "Vote", Vote_EliteArena_C2S, EliteArenaDefine.Vote_EliteArena_C2S_Def);
		this._s.register(this._m, 13, "VoteR", VoteR_EliteArena_S2C, EliteArenaDefine.VoteR_EliteArena_S2C_Def, this.VoteRResponse.bind(this));
		this._s.register(this._m, 14, "GetRankBattleRecord", GetRankBattleRecord_EliteArena_C2S, EliteArenaDefine.GetRankBattleRecord_EliteArena_C2S_Def);
		this._s.register(this._m, 15, "GetRankBattleRecordR", GetRankBattleRecordR_EliteArena_S2C, EliteArenaDefine.GetRankBattleRecordR_EliteArena_S2C_Def, this.GetRankBattleRecordRResponse.bind(this));
		this._s.register(this._m, 16, "GetSelfBattles", GetSelfBattles_EliteArena_C2S, null);
		this._s.register(this._m, 17, "GetSelfBattlesR", GetSelfBattlesR_EliteArena_S2C, EliteArenaDefine.GetSelfBattlesR_EliteArena_S2C_Def, this.GetSelfBattlesRResponse.bind(this));
		this._s.register(this._m, 18, "VoteRecord", VoteRecord_EliteArena_S2C, EliteArenaDefine.VoteRecord_EliteArena_S2C_Def);
		this._s.register(this._m, 19, "GetVoteRecords", GetVoteRecords_EliteArena_C2S, null);
		this._s.register(this._m, 20, "GetVoteRecordsR", GetVoteRecordsR_EliteArena_S2C, EliteArenaDefine.GetVoteRecordsR_EliteArena_S2C_Def, this.GetVoteRecordsRResponse.bind(this));
		this._s.register(this._m, 21, "EliteArenaStageInfoP", EliteArenaStageInfoP_EliteArena_S2C, EliteArenaDefine.EliteArenaStageInfoP_EliteArena_S2C_Def, this.EliteArenaStageInfoPPush.bind(this));
		this._s.register(this._m, 22, "EliteArenaBattleP", EliteArenaBattleP_EliteArena_S2C, EliteArenaDefine.EliteArenaBattleP_EliteArena_S2C_Def, this.EliteArenaBattlePPush.bind(this));
		this._s.register(this._m, 23, "EliteArenaPlayerInfoP", EliteArenaPlayerInfoP_EliteArena_S2C, EliteArenaDefine.EliteArenaPlayerInfoP_EliteArena_S2C_Def, this.EliteArenaPlayerInfoPPush.bind(this));
		this._s.register(this._m, 24, "EliteArenaVoteNumP", EliteArenaVoteNumP_EliteArena_S2C, EliteArenaDefine.EliteArenaVoteNumP_EliteArena_S2C_Def, this.EliteArenaVoteNumPPush.bind(this));
		this._s.register(this._m, 25, "TaskProgress", TaskProgress_EliteArena_S2C, EliteArenaDefine.TaskProgress_EliteArena_S2C_Def);
		this._s.register(this._m, 26, "TaskInfo", TaskInfo_EliteArena_S2C, EliteArenaDefine.TaskInfo_EliteArena_S2C_Def);
		this._s.register(this._m, 27, "AchieveInfo", AchieveInfo_EliteArena_S2C, EliteArenaDefine.AchieveInfo_EliteArena_S2C_Def);
		this._s.register(this._m, 28, "GetTaskInfo", GetTaskInfo_EliteArena_C2S, null);
		this._s.register(this._m, 29, "GetTaskInfoR", GetTaskInfoR_EliteArena_S2C, EliteArenaDefine.GetTaskInfoR_EliteArena_S2C_Def, this.GetTaskInfoRResponse.bind(this));
		this._s.register(this._m, 30, "GetTaskReward", GetTaskReward_EliteArena_C2S, EliteArenaDefine.GetTaskReward_EliteArena_C2S_Def);
		this._s.register(this._m, 31, "GetTaskRewardR", GetTaskRewardR_EliteArena_S2C, EliteArenaDefine.GetTaskRewardR_EliteArena_S2C_Def, this.GetTaskRewardRResponse.bind(this));
		this._s.register(this._m, 32, "GetAchieveReward", GetAchieveReward_EliteArena_C2S, EliteArenaDefine.GetAchieveReward_EliteArena_C2S_Def);
		this._s.register(this._m, 33, "GetAchieveRewardR", GetAchieveRewardR_EliteArena_S2C, EliteArenaDefine.GetAchieveRewardR_EliteArena_S2C_Def, this.GetAchieveRewardRResponse.bind(this));
		this._s.register(this._m, 34, "EliteArenaTaskInfoP", EliteArenaTaskInfoP_EliteArena_S2C, EliteArenaDefine.EliteArenaTaskInfoP_EliteArena_S2C_Def, this.EliteArenaTaskInfoPPush.bind(this));
		this._s.register(this._m, 35, "Enter", Enter_EliteArena_C2S, null);
		this._s.register(this._m, 36, "EnterR", EnterR_EliteArena_S2C, EliteArenaDefine.EnterR_EliteArena_S2C_Def, this.EnterRResponse.bind(this));
		this._s.register(this._m, 37, "CoinRewardP", CoinRewardP_EliteArena_S2C, EliteArenaDefine.CoinRewardP_EliteArena_S2C_Def, this.CoinRewardPPush.bind(this));
	}
	public GetEliteArenaInfoRequest(args?:any[]) {
		this._s.send(this._m, 8, null, args);
	}

	// 分组信息, 64强之后才有		
	public GetEliteArenaGroupInfoRequest(args?:any[]) {
		this._s.send(this._m, 10, null, args);
	}

	// 竞猜		
	public VoteRequest(c2s:Vote_EliteArena_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	// 获取玩家在某个排名的战斗		
	public GetRankBattleRecordRequest(c2s:GetRankBattleRecord_EliteArena_C2S, args?:any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	// 获取自己的赛程		
	public GetSelfBattlesRequest(args?:any[]) {
		this._s.send(this._m, 16, null, args);
	}

	// 支持详情记录		
	public GetVoteRecordsRequest(args?:any[]) {
		this._s.send(this._m, 19, null, args);
	}

	public GetTaskInfoRequest(args?:any[]) {
		this._s.send(this._m, 28, null, args);
	}

	// 领任务奖励		
	public GetTaskRewardRequest(c2s:GetTaskReward_EliteArena_C2S, args?:any[]) {
		this._s.send(this._m, 30, c2s, args);
	}

	// 领成就奖励		
	public GetAchieveRewardRequest(c2s:GetAchieveReward_EliteArena_C2S, args?:any[]) {
		this._s.send(this._m, 32, c2s, args);
	}

	// 进场广播, 调一次广播一次		
	public EnterRequest(args?:any[]) {
		this._s.send(this._m, 35, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 投注币奖励下推		
	private CoinRewardPPush(s2c:CoinRewardP_EliteArena_S2C, args:any[]) {

		if(UIMgr.Ins.isOpen(EliteArenaMainView)){
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		}else{
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		}
		EliteArenaModule.Ins.dispatchEvent(EliteArenaModuleEventType.InfoUpdate);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EnterRResponse(s2c:EnterR_EliteArena_S2C, args:any[], cmd:number = 36) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EliteArenaTaskInfoPPush(s2c:EliteArenaTaskInfoP_EliteArena_S2C, args:any[]) {
		EliteArenaModule.Ins.updateTaskInfo(s2c.taskInfo);
		EliteArenaModule.Ins.updateAchieveInfo(s2c.achieveInfo);
	}


	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetVoteRecordsRResponse(s2c:GetVoteRecordsR_EliteArena_S2C, args:any[], cmd:number = 20) {

		EliteArenaModule.Ins.updateVoteRecord(s2c.records);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EliteArenaVoteNumPPush(s2c:EliteArenaVoteNumP_EliteArena_S2C, args:any[]) {

		EliteArenaModule.Ins.updateEltieArenaVoteInfo(s2c.leftVoteNum, s2c.rightVoteNum);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSelfBattlesRResponse(s2c:GetSelfBattlesR_EliteArena_S2C, args:any[], cmd:number = 17) {


		EliteArenaModule.Ins.updateSelfRecord(s2c.battles);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EliteArenaStageInfoPPush(s2c:EliteArenaStageInfoP_EliteArena_S2C, args:any[]) {

		EliteArenaModule.Ins.updateEltieArenaStageInfo(s2c.stageInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EliteArenaBattlePPush(s2c:EliteArenaBattleP_EliteArena_S2C, args:any[]) {
		EliteArenaModule.Ins.updateEltieArenaBattleInfo(s2c.selfBattle, s2c.showBattle);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetEliteArenaInfoRResponse(s2c:GetEliteArenaInfoR_EliteArena_S2C, args:any[], cmd:number = 9) {


		EliteArenaModule.Ins.updateEltieArenaInfo(s2c);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetEliteArenaGroupInfoRResponse(s2c:GetEliteArenaGroupInfoR_EliteArena_S2C, args:any[], cmd:number = 11) {



		EliteArenaModule.Ins.updateScheduleGroups(s2c.groups);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private VoteRResponse(s2c:VoteR_EliteArena_S2C, args:any[], cmd:number = 13) {

		MsgUtils.Ins.addMidMsg(i18n("支持成功"))
		EliteArenaModule.Ins.markVoteRecordDirty();
		EliteArenaModule.Ins.updateEltieArenaPlayerInfo(s2c.playerInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRankBattleRecordRResponse(s2c:GetRankBattleRecordR_EliteArena_S2C, args:any[], cmd:number = 15) {



		// EliteArenaModule.Ins.update

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EliteArenaPlayerInfoPPush(s2c:EliteArenaPlayerInfoP_EliteArena_S2C, args:any[]) {
		EliteArenaModule.Ins.updateEltieArenaPlayerInfo(s2c.playerInfo);
	}	
	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTaskInfoRResponse(s2c:GetTaskInfoR_EliteArena_S2C, args:any[], cmd:number = 29) {


		EliteArenaModule.Ins.updateTaskInfo(s2c.taskInfo);
		EliteArenaModule.Ins.updateAchieveInfo(s2c.achieveInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTaskRewardRResponse(s2c:GetTaskRewardR_EliteArena_S2C, args:any[], cmd:number = 31) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		EliteArenaModule.Ins.updateTaskInfo(s2c.taskInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAchieveRewardRResponse(s2c:GetAchieveRewardR_EliteArena_S2C, args:any[], cmd:number = 33) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		EliteArenaModule.Ins.updateAchieveInfo(s2c.achieveInfo);
	}
}