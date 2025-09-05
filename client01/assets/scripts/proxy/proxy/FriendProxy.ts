// 此代码自动生成,只允许修改处理方法. @version:24;
import { FriendViewType } from "../../module/friend/types/FriendViewType";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { FriendModule } from "../../module/friend/FriendModule";
import { UIMgr } from "../../core/manager/UIMgr";
import { FriendView } from "../../module/friend/FriendView";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { FriendGoodsOperationType_Friend_Enum, OperateFriendGoodsR_Friend_S2C, OperateFriendGoods_Friend_C2S, FriendGoodsInfo_Friend_S2C, FriendGoodsDetailInfo_Friend_S2C, GetFriendGoodsInfoR_Friend_S2C, GetFriendGoodsInfo_Friend_C2S, FriendInfo_Friend_S2C, GetFriendList_Friend_C2S, GetFriendListR_Friend_S2C, SelectFriend_Friend_C2S, SelectFriendR_Friend_S2C, AddFriend_Friend_C2S, AddFriendR_Friend_S2C, GetRequestList_Friend_C2S, GetRequestListR_Friend_S2C, AgreeRequest_Friend_C2S, AgreeRequestR_Friend_S2C, RejectRequest_Friend_C2S, RejectRequestR_Friend_S2C, DelFriend_Friend_C2S, DelFriendR_Friend_S2C, NewRequestP_Friend_S2C, AgreeRequestP_Friend_S2C, DelFriendP_Friend_S2C, FriendRequestC_Friend_S2C, AgreeRequestC_Friend_S2C, DelFriendC_Friend_S2C, OperateFriendGoodP_Friend_S2C, FriendInfoP_Friend_S2C, GetBlackList_Friend_C2S, GetBlackListR_Friend_S2C, JoinBlackList_Friend_C2S, JoinBlackListR_Friend_S2C, TickOutBlackList_Friend_C2S, TickOutBlackListR_Friend_S2C, RejectFriendP_Friend_S2C, CanInfo_Friend_S2C, PowerInfo_Friend_S2C, PetCanInfo_Friend_S2C, GetFriendPetCanInfo_Friend_C2S, GetFriendPetCanInfoR_Friend_S2C, ChalPetPlayer_Friend_C2S, ChalPetPlayerR_Friend_S2C, ChalMaster_Friend_C2S, ChalMasterR_Friend_S2C, FreePetPlayer_Friend_C2S, FreePetPlayerR_Friend_S2C, CaptureCan_Friend_C2S, CaptureCanR_Friend_S2C, OpenCan_Friend_C2S, OpenCanR_Friend_S2C, PetCanInfoP_Friend_S2C, GetRecommendList_Friend_C2S, GetRecommendListR_Friend_S2C, RefreshRecommendList_Friend_C2S, RefreshRecommendListR_Friend_S2C, PetPlayerInfo_Friend_S2C, GiveUpCan_Friend_C2S, GiveUpCanR_Friend_S2C, BuyPower_Friend_C2S, BuyPowerR_Friend_S2C, FakeFriendShare_Friend_C2S, FakeFriendShareR_Friend_S2C, PetMasterP_Friend_S2C, SelectPetInfo_Friend_S2C, RefreshPetList_Friend_C2S, RefreshPetListR_Friend_S2C, CanRecord_Friend_S2C, GetCanRecords_Friend_C2S, GetCanRecordsR_Friend_S2C, NewCanRecordP_Friend_S2C, PowerInfoP_Friend_S2C } from "../proto/FriendProto";
import { List } from "../../extension/basecore/List";
import { FriendEventType } from "../../module/friend/types/FriendEventType";
import { NoticeMgr } from "../../module/notice/NoticeMgr";
import { NoticeType } from "../../module/notice/NoticeType";
import { FriendCansLO } from "../../config/FriendCansLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { PlayerModule } from "../../module/player/PlayerModule";
import { FriendDefine } from "../define/FriendDefine";


export class FriendProxy {
	private static m_Ins:FriendProxy;
	public static get Ins():FriendProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new FriendProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 6;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "FriendProxy");
		this._s.register(this._m, 1, "FriendInfo", FriendInfo_Friend_S2C, FriendDefine.FriendInfo_Friend_S2C_Def);
		this._s.register(this._m, 2, "GetFriendList", GetFriendList_Friend_C2S, null);
		this._s.register(this._m, 3, "GetFriendListR", GetFriendListR_Friend_S2C, FriendDefine.GetFriendListR_Friend_S2C_Def, this.GetFriendListRResponse.bind(this));
		this._s.register(this._m, 4, "SelectFriend", SelectFriend_Friend_C2S, FriendDefine.SelectFriend_Friend_C2S_Def);
		this._s.register(this._m, 5, "SelectFriendR", SelectFriendR_Friend_S2C, FriendDefine.SelectFriendR_Friend_S2C_Def, this.SelectFriendRResponse.bind(this));
		this._s.register(this._m, 6, "AddFriend", AddFriend_Friend_C2S, FriendDefine.AddFriend_Friend_C2S_Def);
		this._s.register(this._m, 7, "AddFriendR", AddFriendR_Friend_S2C, FriendDefine.AddFriendR_Friend_S2C_Def, this.AddFriendRResponse.bind(this));
		this._s.register(this._m, 8, "GetRequestList", GetRequestList_Friend_C2S, null);
		this._s.register(this._m, 9, "GetRequestListR", GetRequestListR_Friend_S2C, FriendDefine.GetRequestListR_Friend_S2C_Def, this.GetRequestListRResponse.bind(this));
		this._s.register(this._m, 10, "AgreeRequest", AgreeRequest_Friend_C2S, FriendDefine.AgreeRequest_Friend_C2S_Def);
		this._s.register(this._m, 11, "AgreeRequestR", AgreeRequestR_Friend_S2C, FriendDefine.AgreeRequestR_Friend_S2C_Def, this.AgreeRequestRResponse.bind(this));
		this._s.register(this._m, 12, "RejectRequest", RejectRequest_Friend_C2S, FriendDefine.RejectRequest_Friend_C2S_Def);
		this._s.register(this._m, 13, "RejectRequestR", RejectRequestR_Friend_S2C, FriendDefine.RejectRequestR_Friend_S2C_Def, this.RejectRequestRResponse.bind(this));
		this._s.register(this._m, 14, "DelFriend", DelFriend_Friend_C2S, FriendDefine.DelFriend_Friend_C2S_Def);
		this._s.register(this._m, 15, "DelFriendR", DelFriendR_Friend_S2C, FriendDefine.DelFriendR_Friend_S2C_Def, this.DelFriendRResponse.bind(this));
		this._s.register(this._m, 16, "NewRequestP", NewRequestP_Friend_S2C, FriendDefine.NewRequestP_Friend_S2C_Def, this.NewRequestPPush.bind(this));
		this._s.register(this._m, 17, "AgreeRequestP", AgreeRequestP_Friend_S2C, FriendDefine.AgreeRequestP_Friend_S2C_Def, this.AgreeRequestPPush.bind(this));
		this._s.register(this._m, 18, "DelFriendP", DelFriendP_Friend_S2C, FriendDefine.DelFriendP_Friend_S2C_Def, this.DelFriendPPush.bind(this));
		this._s.register(this._m, 19, "FriendRequestC", FriendRequestC_Friend_S2C, null, this.FriendRequestCPush.bind(this));
		this._s.register(this._m, 20, "AgreeRequestC", AgreeRequestC_Friend_S2C, null, this.AgreeRequestCPush.bind(this));
		this._s.register(this._m, 21, "DelFriendC", DelFriendC_Friend_S2C, null, this.DelFriendCPush.bind(this));
		this._s.register(this._m, 22, "GetFriendGoodsInfo", GetFriendGoodsInfo_Friend_C2S, null);
		this._s.register(this._m, 23, "GetFriendGoodsInfoR", GetFriendGoodsInfoR_Friend_S2C, FriendDefine.GetFriendGoodsInfoR_Friend_S2C_Def, this.GetFriendGoodsInfoRResponse.bind(this));
		this._s.register(this._m, 24, "FriendGoodsDetailInfo", FriendGoodsDetailInfo_Friend_S2C, FriendDefine.FriendGoodsDetailInfo_Friend_S2C_Def);
		this._s.register(this._m, 25, "FriendGoodsInfo", FriendGoodsInfo_Friend_S2C, FriendDefine.FriendGoodsInfo_Friend_S2C_Def);
		this._s.register(this._m, 26, "OperateFriendGoods", OperateFriendGoods_Friend_C2S, FriendDefine.OperateFriendGoods_Friend_C2S_Def);
		this._s.register(this._m, 27, "OperateFriendGoodsR", OperateFriendGoodsR_Friend_S2C, FriendDefine.OperateFriendGoodsR_Friend_S2C_Def, this.OperateFriendGoodsRResponse.bind(this));
		this._s.register(this._m, 28, "OperateFriendGoodP", OperateFriendGoodP_Friend_S2C, FriendDefine.OperateFriendGoodP_Friend_S2C_Def, this.OperateFriendGoodPPush.bind(this));
		this._s.register(this._m, 29, "FriendInfoP", FriendInfoP_Friend_S2C, FriendDefine.FriendInfoP_Friend_S2C_Def, this.FriendInfoPPush.bind(this));
		this._s.register(this._m, 30, "GetBlackList", GetBlackList_Friend_C2S, null);
		this._s.register(this._m, 31, "GetBlackListR", GetBlackListR_Friend_S2C, FriendDefine.GetBlackListR_Friend_S2C_Def, this.GetBlackListRResponse.bind(this));
		this._s.register(this._m, 32, "JoinBlackList", JoinBlackList_Friend_C2S, FriendDefine.JoinBlackList_Friend_C2S_Def);
		this._s.register(this._m, 33, "JoinBlackListR", JoinBlackListR_Friend_S2C, FriendDefine.JoinBlackListR_Friend_S2C_Def, this.JoinBlackListRResponse.bind(this));
		this._s.register(this._m, 34, "TickOutBlackList", TickOutBlackList_Friend_C2S, FriendDefine.TickOutBlackList_Friend_C2S_Def);
		this._s.register(this._m, 35, "TickOutBlackListR", TickOutBlackListR_Friend_S2C, FriendDefine.TickOutBlackListR_Friend_S2C_Def, this.TickOutBlackListRResponse.bind(this));
		this._s.register(this._m, 36, "RejectFriendP", RejectFriendP_Friend_S2C, FriendDefine.RejectFriendP_Friend_S2C_Def, this.RejectFriendPPush.bind(this));
		this._s.register(this._m, 37, "CanInfo", CanInfo_Friend_S2C, FriendDefine.CanInfo_Friend_S2C_Def);
		this._s.register(this._m, 38, "PowerInfo", PowerInfo_Friend_S2C, FriendDefine.PowerInfo_Friend_S2C_Def);
		this._s.register(this._m, 39, "PetCanInfo", PetCanInfo_Friend_S2C, FriendDefine.PetCanInfo_Friend_S2C_Def);
		this._s.register(this._m, 40, "PetPlayerInfo", PetPlayerInfo_Friend_S2C, FriendDefine.PetPlayerInfo_Friend_S2C_Def);
		this._s.register(this._m, 41, "GetFriendPetCanInfo", GetFriendPetCanInfo_Friend_C2S, null);
		this._s.register(this._m, 42, "GetFriendPetCanInfoR", GetFriendPetCanInfoR_Friend_S2C, FriendDefine.GetFriendPetCanInfoR_Friend_S2C_Def, this.GetFriendPetCanInfoRResponse.bind(this));
		this._s.register(this._m, 43, "ChalPetPlayer", ChalPetPlayer_Friend_C2S, FriendDefine.ChalPetPlayer_Friend_C2S_Def);
		this._s.register(this._m, 44, "ChalPetPlayerR", ChalPetPlayerR_Friend_S2C, FriendDefine.ChalPetPlayerR_Friend_S2C_Def, this.ChalPetPlayerRResponse.bind(this));
		this._s.register(this._m, 45, "ChalMaster", ChalMaster_Friend_C2S, null);
		this._s.register(this._m, 46, "ChalMasterR", ChalMasterR_Friend_S2C, FriendDefine.ChalMasterR_Friend_S2C_Def, this.ChalMasterRResponse.bind(this), false, true);
		this._s.register(this._m, 47, "FreePetPlayer", FreePetPlayer_Friend_C2S, FriendDefine.FreePetPlayer_Friend_C2S_Def);
		this._s.register(this._m, 48, "FreePetPlayerR", FreePetPlayerR_Friend_S2C, FriendDefine.FreePetPlayerR_Friend_S2C_Def, this.FreePetPlayerRResponse.bind(this));
		this._s.register(this._m, 49, "CaptureCan", CaptureCan_Friend_C2S, FriendDefine.CaptureCan_Friend_C2S_Def);
		this._s.register(this._m, 50, "CaptureCanR", CaptureCanR_Friend_S2C, FriendDefine.CaptureCanR_Friend_S2C_Def, this.CaptureCanRResponse.bind(this));
		this._s.register(this._m, 51, "OpenCan", OpenCan_Friend_C2S, FriendDefine.OpenCan_Friend_C2S_Def);
		this._s.register(this._m, 52, "OpenCanR", OpenCanR_Friend_S2C, FriendDefine.OpenCanR_Friend_S2C_Def, this.OpenCanRResponse.bind(this));
		this._s.register(this._m, 53, "PetCanInfoP", PetCanInfoP_Friend_S2C, FriendDefine.PetCanInfoP_Friend_S2C_Def, this.PetCanInfoPPush.bind(this));
		this._s.register(this._m, 54, "GetRecommendList", GetRecommendList_Friend_C2S, null);
		this._s.register(this._m, 55, "GetRecommendListR", GetRecommendListR_Friend_S2C, FriendDefine.GetRecommendListR_Friend_S2C_Def, this.GetRecommendListRResponse.bind(this));
		this._s.register(this._m, 56, "RefreshRecommendList", RefreshRecommendList_Friend_C2S, null);
		this._s.register(this._m, 57, "RefreshRecommendListR", RefreshRecommendListR_Friend_S2C, FriendDefine.RefreshRecommendListR_Friend_S2C_Def, this.RefreshRecommendListRResponse.bind(this));
		this._s.register(this._m, 58, "GiveUpCan", GiveUpCan_Friend_C2S, FriendDefine.GiveUpCan_Friend_C2S_Def);
		this._s.register(this._m, 59, "GiveUpCanR", GiveUpCanR_Friend_S2C, FriendDefine.GiveUpCanR_Friend_S2C_Def, this.GiveUpCanRResponse.bind(this));
		this._s.register(this._m, 60, "BuyPower", BuyPower_Friend_C2S, FriendDefine.BuyPower_Friend_C2S_Def);
		this._s.register(this._m, 61, "BuyPowerR", BuyPowerR_Friend_S2C, FriendDefine.BuyPowerR_Friend_S2C_Def, this.BuyPowerRResponse.bind(this));
		this._s.register(this._m, 62, "FakeFriendShare", FakeFriendShare_Friend_C2S, null);
		this._s.register(this._m, 63, "FakeFriendShareR", FakeFriendShareR_Friend_S2C, FriendDefine.FakeFriendShareR_Friend_S2C_Def, this.FakeFriendShareRResponse.bind(this));
		this._s.register(this._m, 64, "PetMasterP", PetMasterP_Friend_S2C, FriendDefine.PetMasterP_Friend_S2C_Def, this.PetMasterPPush.bind(this));
		this._s.register(this._m, 65, "SelectPetInfo", SelectPetInfo_Friend_S2C, FriendDefine.SelectPetInfo_Friend_S2C_Def);
		this._s.register(this._m, 66, "RefreshPetList", RefreshPetList_Friend_C2S, null);
		this._s.register(this._m, 67, "RefreshPetListR", RefreshPetListR_Friend_S2C, FriendDefine.RefreshPetListR_Friend_S2C_Def, this.RefreshPetListRResponse.bind(this));
		this._s.register(this._m, 68, "CanRecord", CanRecord_Friend_S2C, FriendDefine.CanRecord_Friend_S2C_Def);
		this._s.register(this._m, 69, "GetCanRecords", GetCanRecords_Friend_C2S, null);
		this._s.register(this._m, 70, "GetCanRecordsR", GetCanRecordsR_Friend_S2C, FriendDefine.GetCanRecordsR_Friend_S2C_Def, this.GetCanRecordsRResponse.bind(this));
		this._s.register(this._m, 71, "NewCanRecordP", NewCanRecordP_Friend_S2C, FriendDefine.NewCanRecordP_Friend_S2C_Def, this.NewCanRecordPPush.bind(this));
		this._s.register(this._m, 72, "PowerInfoP", PowerInfoP_Friend_S2C, FriendDefine.PowerInfoP_Friend_S2C_Def, this.PowerInfoPPush.bind(this));
	}
	//拉取好友列表		
	public GetFriendListRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	//筛选好友(搜索/刷新列表)		
	public SelectFriendRequest(c2s:SelectFriend_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	//添加好友		
	public AddFriendRequest(c2s:AddFriend_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	//拉取申请列表		
	public GetRequestListRequest(args?:any[]) {
		this._s.send(this._m, 8, null, args);
	}

	//同意申请		
	public AgreeRequestRequest(c2s:AgreeRequest_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	//拒绝申请		
	public RejectRequestRequest(c2s:RejectRequest_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	//删除好友		
	public DelFriendRequest(c2s:DelFriend_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	public GetFriendGoodsInfoRequest(args?:any[]) {
		this._s.send(this._m, 22, null, args);
	}

	// 好友物品操作		
	public OperateFriendGoodsRequest(c2s:OperateFriendGoods_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 26, c2s, args);
	}

	public GetBlackListRequest(args?:any[]) {
		this._s.send(this._m, 30, null, args);
	}

	public JoinBlackListRequest(c2s:JoinBlackList_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 32, c2s, args);
	}

	public TickOutBlackListRequest(c2s:TickOutBlackList_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 34, c2s, args);
	}

	// 获取体力、仆从、物资信息		
	public GetFriendPetCanInfoRequest(args?:any[]) {
		this._s.send(this._m, 41, null, args);
	}

	// 征服仆从		
	public ChalPetPlayerRequest(c2s:ChalPetPlayer_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 43, c2s, args);
	}

	// 反叛		
	public ChalMasterRequest(args?:any[]) {
		this._s.send(this._m, 45, null, args);
	}

	// 放生		
	public FreePetPlayerRequest(c2s:FreePetPlayer_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 47, c2s, args);
	}

	// 占领物资		
	public CaptureCanRequest(c2s:CaptureCan_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 49, c2s, args);
	}

	// 开物资		
	public OpenCanRequest(c2s:OpenCan_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 51, c2s, args);
	}

	// 推荐好友列表		
	public GetRecommendListRequest(args?:any[]) {
		this._s.send(this._m, 54, null, args);
	}

	// 刷新推荐好友列表		
	public RefreshRecommendListRequest(args?:any[]) {
		this._s.send(this._m, 56, null, args);
	}

	// 放弃占领的物资		
	public GiveUpCanRequest(c2s:GiveUpCan_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 58, c2s, args);
	}

	public BuyPowerRequest(c2s:BuyPower_Friend_C2S, args?:any[]) {
		this._s.send(this._m, 60, c2s, args);
	}

	// 好友假分享		
	public FakeFriendShareRequest(args?:any[]) {
		this._s.send(this._m, 62, null, args);
	}

	// 抓取仆从列表		
	public RefreshPetListRequest(args?:any[]) {
		this._s.send(this._m, 66, null, args);
	}

	public GetCanRecordsRequest(args?:any[]) {
		this._s.send(this._m, 69, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PowerInfoPPush(s2c:PowerInfoP_Friend_S2C, args:any[]) {
		FriendModule.Ins.updatePowerInfo(s2c.powerInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 增量记录下推		
	private NewCanRecordPPush(s2c:NewCanRecordP_Friend_S2C, args:any[]) {
		FriendModule.Ins.addRecordList(s2c?.records);
		FriendModule.Ins.addRecordFlag = true
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PetMasterPPush(s2c:PetMasterP_Friend_S2C, args:any[]) {
		FriendModule.Ins.updateMasterId(s2c.master)
		FriendModule.Ins.updatePetPlayers(s2c.petPlayers)
		FriendModule.Ins.dispatchEvent(FriendEventType.PET_UPDATE)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PetCanInfoPPush(s2c:PetCanInfoP_Friend_S2C, args:any[]) {
		FriendModule.Ins.updateCanList(s2c.friendInfos)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 获取好友互赠物品信息		
	private GetFriendGoodsInfoRResponse(s2c:GetFriendGoodsInfoR_Friend_S2C, args:any[], cmd:number = 23) {

		FriendModule.Ins.updateGoodList(s2c.goodsList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private OperateFriendGoodsRResponse(s2c:OperateFriendGoodsR_Friend_S2C, args:any[], cmd:number = 27) {

		// if (args && args[0] && args[0].friendId == 0)
		// 	PopMgr.Ins.show("一键领增成功")
		if (args && args[0] && args[0].operationType == FriendGoodsOperationType_Friend_Enum.GiveOperation)
			PopMgr.Ins.show(i18n("赠送成功"))
		if (args && args[0] && args[0].operationType == FriendGoodsOperationType_Friend_Enum.QuickGetAndGiveOperation && args[0].canGive)
			PopMgr.Ins.show(i18n("赠送成功"))
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost);
		FriendModule.Ins.updateGoodList(s2c.goodsList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetFriendListRResponse(s2c:GetFriendListR_Friend_S2C, args:any[], cmd:number = 3) {

		if (s2c.friendList)
			FriendModule.Ins.updateFriendList(s2c.friendList, true)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SelectFriendRResponse(s2c:SelectFriendR_Friend_S2C, args:any[], cmd:number = 5) {

		//没有搜索功能了 不处理
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AddFriendRResponse(s2c:AddFriendR_Friend_S2C, args:any[], cmd:number = 7) {

		PopMgr.Ins.addMidMsg(i18n("申请好友成功"))
		let c2s = args[0] as AddFriend_Friend_C2S
		FriendModule.Ins.deleteRecommendById(c2s.friendId)
		//等需求再处理
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRequestListRResponse(s2c:GetRequestListR_Friend_S2C, args:any[], cmd:number = 9) {

		FriendModule.Ins.updateRequestList(s2c.requestList, true)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AgreeRequestRResponse(s2c:AgreeRequestR_Friend_S2C, args:any[], cmd:number = 11) {

		if (s2c.friend && s2c.friend.baseInfo) {
			PopMgr.Ins.addMidMsg(i18n("同意申请成功"))
			FriendModule.Ins.updateFriend(s2c.friend)
			FriendModule.Ins.addCanList(s2c.petCanInfo)
			FriendModule.Ins.deleteRequestPlayer(s2c.friend.baseInfo?.playerId)
		} else {
			//一键的 新增好友的数据由下推处理
			PopMgr.Ins.addMidMsg(i18n("同意申请成功"))
			FriendModule.Ins.updateRequestList((new List<any>()), true)
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RejectRequestRResponse(s2c:RejectRequestR_Friend_S2C, args:any[], cmd:number = 13) {

		PopMgr.Ins.addMidMsg(i18n("拒绝申请成功"))
		let c2s = args[0] as RejectRequest_Friend_C2S
		if (c2s.friendId == 0) {
			FriendModule.Ins.updateRequestList((new List<any>()), true)
		} else {
			FriendModule.Ins.deleteRequestPlayer(s2c.friendId)
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DelFriendRResponse(s2c:DelFriendR_Friend_S2C, args:any[], cmd:number = 15) {

		PopMgr.Ins.addMidMsg(i18n("删除好友成功"))
		FriendModule.Ins.deleteFriend(s2c.friendId)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//------------下推----------------		好友请求推送		
	private NewRequestPPush(s2c:NewRequestP_Friend_S2C, args:any[]) {
		FriendModule.Ins.updateRequestPlayer(s2c.requestInfo)
		PopMgr.Ins.show(i18n`${s2c.requestInfo?.baseInfo?.name}申请添加您为好友`)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//申请通过		
	private AgreeRequestPPush(s2c:AgreeRequestP_Friend_S2C, args:any[]) {
		FriendModule.Ins.updateFriend(s2c.friendInfo)
		FriendModule.Ins.addCanList(s2c.petCanInfo)
		FriendModule.Ins.deleteRequestPlayer(s2c.friendInfo?.baseInfo?.playerId)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 被好友删除		
	private DelFriendPPush(s2c:DelFriendP_Friend_S2C, args:any[]) {
		FriendModule.Ins.deleteFriend(s2c.friendId)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//-----------------Center---------------		 好友申请		
	private FriendRequestCPush(s2c:FriendRequestC_Friend_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 好友同意申请		
	private AgreeRequestCPush(s2c:AgreeRequestC_Friend_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 被好友删除		
	private DelFriendCPush(s2c:DelFriendC_Friend_S2C, args:any[]) {

	}


	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推物品赠送		
	private OperateFriendGoodPPush(s2c:OperateFriendGoodP_Friend_S2C, args:any[]) {
		FriendModule.Ins.updateGood(s2c.goodsInfo)
		FriendModule.Ins.dispatchEvent(FriendEventType.GIFT_UPDATE)
		NoticeMgr.Ins.updateNotice(NoticeType.Friend_Gift)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 好友列表、申请列表 下推		
	private FriendInfoPPush(s2c:FriendInfoP_Friend_S2C, args:any[]) {
		FriendModule.Ins.updateFriendList(s2c.friendList, false)
		FriendModule.Ins.updateFriendCanList(s2c.petCanInfos)
		FriendModule.Ins.updateRequestList(s2c.requestList, false)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBlackListRResponse(s2c:GetBlackListR_Friend_S2C, args:any[], cmd:number = 31) {

		FriendModule.Ins.updateBlackList(s2c.blackList, true)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private JoinBlackListRResponse(s2c:JoinBlackListR_Friend_S2C, args:any[], cmd:number = 33) {

		FriendModule.Ins.deleteFriend(s2c.friend?.baseInfo?.playerId)
		FriendModule.Ins.updateBlackPlayer(s2c.friend)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TickOutBlackListRResponse(s2c:TickOutBlackListR_Friend_S2C, args:any[], cmd:number = 35) {

		FriendModule.Ins.deleteBlackPlayer(s2c.playerId)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 被拒绝下推		
	private RejectFriendPPush(s2c:RejectFriendP_Friend_S2C, args:any[]) {

	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetFriendPetCanInfoRResponse(s2c:GetFriendPetCanInfoR_Friend_S2C, args:any[], cmd:number = 42) {

		FriendModule.Ins.updateCanInfo(s2c)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChalPetPlayerRResponse(s2c:ChalPetPlayerR_Friend_S2C, args:any[], cmd:number = 44) {

		FriendModule.Ins.petFetchPlayers.clear()
		FriendModule.Ins.updatePowerInfo(s2c.powerInfo)
		FriendModule.Ins.updatePetPlayers(s2c.petPlayers)

		FriendModule.Ins.dispatchEvent(FriendEventType.PET_UPDATE)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChalMasterRResponse(s2c:ChalMasterR_Friend_S2C, args:any[], cmd:number = 46) {
		if (s2c.err > 0) {
			//这个接口不要
			// this._s.showError(this._m, cmd, s2c.err);
			return;
		}
		FriendModule.Ins.updateMasterId(s2c.master)
		FriendModule.Ins.dispatchEvent(FriendEventType.PET_UPDATE)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FreePetPlayerRResponse(s2c:FreePetPlayerR_Friend_S2C, args:any[], cmd:number = 48) {

		let c2s = args[0] as FreePetPlayer_Friend_C2S
		FriendModule.Ins.deletePetPlayers(c2s.playerId)

		FriendModule.Ins.dispatchEvent(FriendEventType.PET_UPDATE)

		PopMgr.Ins.show(i18n`放生成功`)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CaptureCanRResponse(s2c:CaptureCanR_Friend_S2C, args:any[], cmd:number = 50) {

		let c2s = args[0]
		let oldMap = {}
		let playerId = c2s.playerId
		let canlist = FriendModule.Ins.selfCans
		canlist.forEach(e => {
			oldMap[e.canInfo.level] = true
		})
		FriendModule.Ins.updatePowerInfo(s2c.powerInfo)
		FriendModule.Ins.updateSelfCanList(s2c.capCans)
		canlist = FriendModule.Ins.selfCans
		let level = 0
		let canInfo
		canlist.forEach(e => {
			if (!oldMap[e.canInfo.level]) {
				//新增的
				level = e.canInfo.level
				canInfo = e.canInfo
			}
		})
		if (level > 0) {
			// let openDt = canInfo.openDt
			let config = FriendCansLO.get(level)
			let openDts: number[] = JSON.parse(config.openDts)
			// let hasOpenTimes = FriendModule.Ins.powerInfo.capCount
			// let needTime = openDts[hasOpenTimes]
			let needTime = canInfo.totalDt
			if (needTime && needTime > 0) {
			} else {
				needTime = openDts[openDts.length - 1]
			}
			// let serverTime = TimerManager.Ins.getServerTime()
			let time = TimerManager.Ins.getFormatBySecond3(needTime)
			PopMgr.Ins.show(i18n`占领成功，${time}后既可领取`)
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private OpenCanRResponse(s2c:OpenCanR_Friend_S2C, args:any[], cmd:number = 52) {

		FriendModule.Ins.updateSelfCanList(s2c.capCans)
		FriendModule.Ins.updatePowerInfo(s2c.powerInfo)
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRecommendListRResponse(s2c:GetRecommendListR_Friend_S2C, args:any[], cmd:number = 55) {

		FriendModule.Ins.updateRecommendList(s2c)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefreshRecommendListRResponse(s2c:RefreshRecommendListR_Friend_S2C, args:any[], cmd:number = 57) {

		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost);
		FriendModule.Ins.updateRecommendList(s2c)
		PopMgr.Ins.show(i18n`刷新成功`)

	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GiveUpCanRResponse(s2c:GiveUpCanR_Friend_S2C, args:any[], cmd:number = 59) {

		FriendModule.Ins.updateSelfCanList(s2c.capCans)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyPowerRResponse(s2c:BuyPowerR_Friend_S2C, args:any[], cmd:number = 61) {

		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost);
		FriendModule.Ins.updatePowerInfo(s2c.powerInfo)
		FriendModule.Ins.dispatchEvent(FriendEventType.PET_UPDATE)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FakeFriendShareRResponse(s2c:FakeFriendShareR_Friend_S2C, args:any[], cmd:number = 63) {

		PopMgr.Ins.show(i18n("分享成功"));
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefreshPetListRResponse(s2c:RefreshPetListR_Friend_S2C, args:any[], cmd:number = 67) {

		FriendModule.Ins.updateSelectPet(s2c)
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCanRecordsRResponse(s2c:GetCanRecordsR_Friend_S2C, args:any[], cmd:number = 70) {

		let module = FriendModule.Ins;
		module.records = s2c.records || new List<CanRecord_Friend_S2C>();
		FriendModule.Ins.dispatchEvent(FriendEventType.CAN_RECORD_UPDATE)
	}
}