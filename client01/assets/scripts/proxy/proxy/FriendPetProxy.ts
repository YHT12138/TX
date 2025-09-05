// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { FriendPetModule } from "../../module/friendPet/FriendPetModule";
import { FriendPetModuleEventType } from "../../module/friendPet/types/FriendPetModuleEventType";
import { TimesInfo_FriendPet_S2C, PetReocrd_FriendPet_S2C, PetInfo_FriendPet_S2C, GetFriendPetInfo_FriendPet_C2S, GetFriendPetInfoR_FriendPet_S2C, SelectPetInfo_FriendPet_S2C, SelectPetList_FriendPet_C2S, SelectPetListR_FriendPet_S2C, CatchPet_FriendPet_C2S, CatchPetR_FriendPet_S2C, AskForHelp_FriendPet_C2S, AskForHelpR_FriendPet_S2C, Rebel_FriendPet_C2S, RebelR_FriendPet_S2C, ReleasePet_FriendPet_C2S, ReleasePetR_FriendPet_S2C, Interact_FriendPet_C2S, InteractR_FriendPet_S2C, WorkInfo_FriendPet_S2C, GetWorkRewards_FriendPet_C2S, GetWorkRewardsR_FriendPet_S2C, WorkEndP_FriendPet_S2C, WorkNewRecordP_FriendPet_S2C, EntityInfo_FriendPet_S2C, MasterChangeP_FriendPet_S2C, GetRecords_FriendPet_C2S, GetRecordsR_FriendPet_S2C, BroadcastRecord_FriendPet_S2C, LikeCountInfo_FriendPet_S2C, GetBroadcastRecords_FriendPet_C2S, GetBroadcastRecordsR_FriendPet_S2C, Like_FriendPet_C2S, LikeR_FriendPet_S2C, BuyCatchTimes_FriendPet_C2S, BuyCatchTimesR_FriendPet_S2C, GetCurWorkRewards_FriendPet_C2S, GetCurWorkRewardsR_FriendPet_S2C, RevengeInfo_FriendPet_S2C, GetRevengeList_FriendPet_C2S, GetRevengeListR_FriendPet_S2C, MailEntityInfo_FriendPet_S2C, PetMailInfo_FriendPet_S2C, GetPetMailList_FriendPet_C2S, GetPetMailListR_FriendPet_S2C, ReadPetMail_FriendPet_C2S, ReadPetMailR_FriendPet_S2C, DelPetMail_FriendPet_C2S, DelPetMailR_FriendPet_S2C, NewMailP_FriendPet_S2C } from "../proto/FriendPetProto";
import { FriendPetDefine } from "../define/FriendPetDefine";


export class FriendPetProxy {
	private static m_Ins:FriendPetProxy;
	public static get Ins():FriendPetProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new FriendPetProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 70;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "FriendPetProxy");
		this._s.register(this._m, 1, "TimesInfo", TimesInfo_FriendPet_S2C, FriendPetDefine.TimesInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 2, "PetReocrd", PetReocrd_FriendPet_S2C, FriendPetDefine.PetReocrd_FriendPet_S2C_Def);
		this._s.register(this._m, 3, "PetInfo", PetInfo_FriendPet_S2C, FriendPetDefine.PetInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 4, "WorkInfo", WorkInfo_FriendPet_S2C, FriendPetDefine.WorkInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 5, "GetFriendPetInfo", GetFriendPetInfo_FriendPet_C2S, null);
		this._s.register(this._m, 6, "GetFriendPetInfoR", GetFriendPetInfoR_FriendPet_S2C, FriendPetDefine.GetFriendPetInfoR_FriendPet_S2C_Def, this.GetFriendPetInfoRResponse.bind(this));
		this._s.register(this._m, 7, "SelectPetInfo", SelectPetInfo_FriendPet_S2C, FriendPetDefine.SelectPetInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 8, "SelectPetList", SelectPetList_FriendPet_C2S, null);
		this._s.register(this._m, 9, "SelectPetListR", SelectPetListR_FriendPet_S2C, FriendPetDefine.SelectPetListR_FriendPet_S2C_Def, this.SelectPetListRResponse.bind(this));
		this._s.register(this._m, 10, "CatchPet", CatchPet_FriendPet_C2S, FriendPetDefine.CatchPet_FriendPet_C2S_Def);
		this._s.register(this._m, 11, "CatchPetR", CatchPetR_FriendPet_S2C, FriendPetDefine.CatchPetR_FriendPet_S2C_Def, this.CatchPetRResponse.bind(this));
		this._s.register(this._m, 12, "AskForHelp", AskForHelp_FriendPet_C2S, FriendPetDefine.AskForHelp_FriendPet_C2S_Def);
		this._s.register(this._m, 13, "AskForHelpR", AskForHelpR_FriendPet_S2C, FriendPetDefine.AskForHelpR_FriendPet_S2C_Def, this.AskForHelpRResponse.bind(this));
		this._s.register(this._m, 14, "Rebel", Rebel_FriendPet_C2S, null);
		this._s.register(this._m, 15, "RebelR", RebelR_FriendPet_S2C, FriendPetDefine.RebelR_FriendPet_S2C_Def, this.RebelRResponse.bind(this));
		this._s.register(this._m, 16, "ReleasePet", ReleasePet_FriendPet_C2S, FriendPetDefine.ReleasePet_FriendPet_C2S_Def);
		this._s.register(this._m, 17, "ReleasePetR", ReleasePetR_FriendPet_S2C, FriendPetDefine.ReleasePetR_FriendPet_S2C_Def, this.ReleasePetRResponse.bind(this));
		this._s.register(this._m, 18, "Interact", Interact_FriendPet_C2S, FriendPetDefine.Interact_FriendPet_C2S_Def);
		this._s.register(this._m, 19, "InteractR", InteractR_FriendPet_S2C, FriendPetDefine.InteractR_FriendPet_S2C_Def, this.InteractRResponse.bind(this));
		this._s.register(this._m, 20, "GetWorkRewards", GetWorkRewards_FriendPet_C2S, FriendPetDefine.GetWorkRewards_FriendPet_C2S_Def);
		this._s.register(this._m, 21, "GetWorkRewardsR", GetWorkRewardsR_FriendPet_S2C, FriendPetDefine.GetWorkRewardsR_FriendPet_S2C_Def, this.GetWorkRewardsRResponse.bind(this));
		this._s.register(this._m, 22, "WorkEndP", WorkEndP_FriendPet_S2C, FriendPetDefine.WorkEndP_FriendPet_S2C_Def, this.WorkEndPPush.bind(this));
		this._s.register(this._m, 23, "WorkNewRecordP", WorkNewRecordP_FriendPet_S2C, FriendPetDefine.WorkNewRecordP_FriendPet_S2C_Def, this.WorkNewRecordPPush.bind(this));
		this._s.register(this._m, 24, "EntityInfo", EntityInfo_FriendPet_S2C, FriendPetDefine.EntityInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 25, "MasterChangeP", MasterChangeP_FriendPet_S2C, FriendPetDefine.MasterChangeP_FriendPet_S2C_Def, this.MasterChangePPush.bind(this));
		this._s.register(this._m, 26, "GetRecords", GetRecords_FriendPet_C2S, null);
		this._s.register(this._m, 27, "GetRecordsR", GetRecordsR_FriendPet_S2C, FriendPetDefine.GetRecordsR_FriendPet_S2C_Def, this.GetRecordsRResponse.bind(this));
		this._s.register(this._m, 28, "BroadcastRecord", BroadcastRecord_FriendPet_S2C, FriendPetDefine.BroadcastRecord_FriendPet_S2C_Def);
		this._s.register(this._m, 29, "LikeCountInfo", LikeCountInfo_FriendPet_S2C, FriendPetDefine.LikeCountInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 30, "GetBroadcastRecords", GetBroadcastRecords_FriendPet_C2S, null);
		this._s.register(this._m, 31, "GetBroadcastRecordsR", GetBroadcastRecordsR_FriendPet_S2C, FriendPetDefine.GetBroadcastRecordsR_FriendPet_S2C_Def, this.GetBroadcastRecordsRResponse.bind(this));
		this._s.register(this._m, 32, "Like", Like_FriendPet_C2S, FriendPetDefine.Like_FriendPet_C2S_Def);
		this._s.register(this._m, 33, "LikeR", LikeR_FriendPet_S2C, FriendPetDefine.LikeR_FriendPet_S2C_Def, this.LikeRResponse.bind(this));
		this._s.register(this._m, 34, "BuyCatchTimes", BuyCatchTimes_FriendPet_C2S, FriendPetDefine.BuyCatchTimes_FriendPet_C2S_Def);
		this._s.register(this._m, 35, "BuyCatchTimesR", BuyCatchTimesR_FriendPet_S2C, FriendPetDefine.BuyCatchTimesR_FriendPet_S2C_Def, this.BuyCatchTimesRResponse.bind(this));
		this._s.register(this._m, 36, "GetCurWorkRewards", GetCurWorkRewards_FriendPet_C2S, FriendPetDefine.GetCurWorkRewards_FriendPet_C2S_Def);
		this._s.register(this._m, 37, "GetCurWorkRewardsR", GetCurWorkRewardsR_FriendPet_S2C, FriendPetDefine.GetCurWorkRewardsR_FriendPet_S2C_Def, this.GetCurWorkRewardsRResponse.bind(this));
		this._s.register(this._m, 38, "RevengeInfo", RevengeInfo_FriendPet_S2C, FriendPetDefine.RevengeInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 39, "GetRevengeList", GetRevengeList_FriendPet_C2S, null);
		this._s.register(this._m, 40, "GetRevengeListR", GetRevengeListR_FriendPet_S2C, FriendPetDefine.GetRevengeListR_FriendPet_S2C_Def, this.GetRevengeListRResponse.bind(this));
		this._s.register(this._m, 41, "MailEntityInfo", MailEntityInfo_FriendPet_S2C, FriendPetDefine.MailEntityInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 42, "PetMailInfo", PetMailInfo_FriendPet_S2C, FriendPetDefine.PetMailInfo_FriendPet_S2C_Def);
		this._s.register(this._m, 43, "GetPetMailList", GetPetMailList_FriendPet_C2S, null);
		this._s.register(this._m, 44, "GetPetMailListR", GetPetMailListR_FriendPet_S2C, FriendPetDefine.GetPetMailListR_FriendPet_S2C_Def, this.GetPetMailListRResponse.bind(this));
		this._s.register(this._m, 45, "ReadPetMail", ReadPetMail_FriendPet_C2S, FriendPetDefine.ReadPetMail_FriendPet_C2S_Def);
		this._s.register(this._m, 46, "ReadPetMailR", ReadPetMailR_FriendPet_S2C, FriendPetDefine.ReadPetMailR_FriendPet_S2C_Def, this.ReadPetMailRResponse.bind(this));
		this._s.register(this._m, 47, "DelPetMail", DelPetMail_FriendPet_C2S, FriendPetDefine.DelPetMail_FriendPet_C2S_Def);
		this._s.register(this._m, 48, "DelPetMailR", DelPetMailR_FriendPet_S2C, FriendPetDefine.DelPetMailR_FriendPet_S2C_Def, this.DelPetMailRResponse.bind(this));
		this._s.register(this._m, 49, "NewMailP", NewMailP_FriendPet_S2C, FriendPetDefine.NewMailP_FriendPet_S2C_Def, this.NewMailPPush.bind(this));
	}
	public GetFriendPetInfoRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	// 抓取仆从列表		
	public SelectPetListRequest(args?:any[]) {
		this._s.send(this._m, 8, null, args);
	}

	// 抢夺仆从		
	public CatchPetRequest(c2s:CatchPet_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	// 求救		
	public AskForHelpRequest(c2s:AskForHelp_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	// 反叛		
	public RebelRequest(args?:any[]) {
		this._s.send(this._m, 14, null, args);
	}

	// 释放仆从		
	public ReleasePetRequest(c2s:ReleasePet_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 16, c2s, args);
	}

	// 互动		
	public InteractRequest(c2s:Interact_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	// 获取已结束的工作奖励		
	public GetWorkRewardsRequest(c2s:GetWorkRewards_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 20, c2s, args);
	}

	public GetRecordsRequest(args?:any[]) {
		this._s.send(this._m, 26, null, args);
	}

	// 跑马灯广播的信息		
	public GetBroadcastRecordsRequest(args?:any[]) {
		this._s.send(this._m, 30, null, args);
	}

	// 点赞		
	public LikeRequest(c2s:Like_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 32, c2s, args);
	}

	// 购买挑战次数		
	public BuyCatchTimesRequest(c2s:BuyCatchTimes_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 34, c2s, args);
	}

	// 获取当前工作奖励		
	public GetCurWorkRewardsRequest(c2s:GetCurWorkRewards_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 36, c2s, args);
	}

	// 复仇列表		
	public GetRevengeListRequest(args?:any[]) {
		this._s.send(this._m, 39, null, args);
	}

	public GetPetMailListRequest(args?:any[]) {
		this._s.send(this._m, 43, null, args);
	}

	public ReadPetMailRequest(c2s:ReadPetMail_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 45, c2s, args);
	}

	//删除邮件		
	public DelPetMailRequest(c2s:DelPetMail_FriendPet_C2S, args?:any[]) {
		this._s.send(this._m, 47, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//下推新邮件		
	private NewMailPPush(s2c:NewMailP_FriendPet_S2C, args:any[]) {
		FriendPetModule.Ins.addOrUpdateMail(s2c.newMail);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private MasterChangePPush(s2c:MasterChangeP_FriendPet_S2C, args:any[]) {
		FriendPetModule.Ins.updateMasterInfo(s2c.master);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 工作结束下推		
	private WorkEndPPush(s2c:WorkEndP_FriendPet_S2C, args:any[]) {
		FriendPetModule.Ins.onWorkEndPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 新工作记录下推		
	private WorkNewRecordPPush(s2c:WorkNewRecordP_FriendPet_S2C, args:any[]) {
		FriendPetModule.Ins.addInteractRecord(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetFriendPetInfoRResponse(s2c:GetFriendPetInfoR_FriendPet_S2C, args:any[], cmd:number = 6) {
		FriendPetModule.Ins.updateMasterInfo(s2c.master);
		FriendPetModule.Ins.updatePetInfos(s2c.petInfos);
		FriendPetModule.Ins.updateTimesInfo(s2c.timesInfo);
		FriendPetModule.Ins.updateEndWorkList(s2c.workInfos);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SelectPetListRResponse(s2c:SelectPetListR_FriendPet_S2C, args:any[], cmd:number = 9) {
		FriendPetModule.Ins.updateSelectPetList(s2c.petInfos);
		FriendPetModule.Ins.updateSelectPetPullTime(s2c.lRefreshDt);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CatchPetRResponse(s2c:CatchPetR_FriendPet_S2C, args:any[], cmd:number = 11) {
		FriendPetModule.Ins.updateCurCachePetInfo(s2c.petInfos);
		FriendPetModule.Ins.updatePetInfos(s2c.petInfos);
		FriendPetModule.Ins.updateTimesInfo(s2c.timesInfo);
		FriendPetModule.Ins.updateSelectPetList(undefined);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AskForHelpRResponse(s2c:AskForHelpR_FriendPet_S2C, args:any[], cmd:number = 13) {
		FriendPetModule.Ins.checkBlockRewardShow(s2c.master);
		FriendPetModule.Ins.updateMasterInfo(s2c.master);
		FriendPetModule.Ins.updateTimesInfo(s2c.timesInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RebelRResponse(s2c:RebelR_FriendPet_S2C, args:any[], cmd:number = 15) {
		FriendPetModule.Ins.checkBlockRewardShow(s2c.master);
		FriendPetModule.Ins.updateMasterInfo(s2c.master);
		FriendPetModule.Ins.updateTimesInfo(s2c.timesInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReleasePetRResponse(s2c:ReleasePetR_FriendPet_S2C, args:any[], cmd:number = 17) {
		FriendPetModule.Ins.updatePetInfos(s2c.petInfos);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private InteractRResponse(s2c:InteractR_FriendPet_S2C, args:any[], cmd:number = 19) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, false);
		FriendPetModule.Ins.updateMasterInfo(s2c.master);
		FriendPetModule.Ins.updatePetInfos(s2c.petInfos);
		FriendPetModule.Ins.updateTimesInfo(s2c.timesInfo);
		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetWorkRewardsRResponse(s2c:GetWorkRewardsR_FriendPet_S2C, args:any[], cmd:number = 21) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		FriendPetModule.Ins.updateEndWorkList(s2c.workInfos);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRecordsRResponse(s2c:GetRecordsR_FriendPet_S2C, args:any[], cmd:number = 27) {
		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private LikeRResponse(s2c:LikeR_FriendPet_S2C, args:any[], cmd:number = 33) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		FriendPetModule.Ins.updateLikeCountInfo(s2c.countInfo);
		FriendPetModule.Ins.updateBroadcastList(s2c.records);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBroadcastRecordsRResponse(s2c:GetBroadcastRecordsR_FriendPet_S2C, args:any[], cmd:number = 31) {
		FriendPetModule.Ins.updateLikeCountInfo(s2c.countInfo);
		FriendPetModule.Ins.updateBroadcastList(s2c.records);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyCatchTimesRResponse(s2c:BuyCatchTimesR_FriendPet_S2C, args:any[], cmd:number = 35) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		FriendPetModule.Ins.updateTimesInfo(s2c.timesInfo);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCurWorkRewardsRResponse(s2c:GetCurWorkRewardsR_FriendPet_S2C, args:any[], cmd:number = 37) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		FriendPetModule.Ins.updatePetInfos(s2c.petInfos);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRevengeListRResponse(s2c:GetRevengeListR_FriendPet_S2C, args:any[], cmd:number = 40) {
		FriendPetModule.Ins.dispatchEvent(FriendPetModuleEventType.GetRevengeListRResponse, s2c, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPetMailListRResponse(s2c:GetPetMailListR_FriendPet_S2C, args:any[], cmd:number = 44) {
		FriendPetModule.Ins.updateMailByList(s2c.mailList, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReadPetMailRResponse(s2c:ReadPetMailR_FriendPet_S2C, args:any[], cmd:number = 46) {
		let arg: { readAll: boolean } = args[0];
		if (arg?.readAll) {
			FriendPetModule.Ins.readAllMail();
		} else {
			FriendPetModule.Ins.addOrUpdateMail(s2c.petMail);
			FriendPetModule.Ins.dispatchEvent(FriendPetModuleEventType.ReadPetMailRResponse, s2c.petMail);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DelPetMailRResponse(s2c:DelPetMailR_FriendPet_S2C, args:any[], cmd:number = 48) {
		FriendPetModule.Ins.delMailByList(s2c.delList);
		FriendPetModule.Ins.dispatchEvent(FriendPetModuleEventType.DelPetMailRResponse, s2c.delList);
	}
}