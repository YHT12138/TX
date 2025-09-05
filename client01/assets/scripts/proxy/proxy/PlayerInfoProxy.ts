// 此代码自动生成,只允许修改处理方法. @version:24;
import { PushRewardSource_Common_Enum } from "../proto/CommonProto";
import { GetGPPublicPlayerR_PlayerInfo_S2C, GetGPPublicPlayer_PlayerInfo_C2S, GetGPBasePlayerInfoR_PlayerInfo_S2C, GetGPBasePlayerInfo_PlayerInfo_C2S, GetFrameListR_PlayerInfo_S2C, GetFrameList_PlayerInfo_C2S, GetMultiBasePlayerInfosR_PlayerInfo_S2C, GetMultiBasePlayerInfos_PlayerInfo_C2S, PlayerInfo_PlayerInfo_S2C, GetMultiTeamPublicPlayerR_PlayerInfo_S2C, GetMultiTeamPublicPlayer_PlayerInfo_C2S, OnNewDayP_PlayerInfo_S2C, FrameInfoP_PlayerInfo_S2C, ChangeFrameR_PlayerInfo_S2C, ChangeFrame_PlayerInfo_C2S, LevelUpRewardP_PlayerInfo_S2C, GetBasePlayerInfoR_PlayerInfo_S2C, GetBasePlayerInfo_PlayerInfo_C2S, PlayerMoneyInfoP_PlayerInfo_S2C, redeemRewardP_PlayerInfo_S2C, PushBattleCapP_PlayerInfo_S2C, GetVipLevelGiftR_PlayerInfo_S2C, GetVipLevelGift_PlayerInfo_C2S, PushRewardP_PlayerInfo_S2C, PushErrorP_PlayerInfo_S2C, PushPlayerVipP_PlayerInfo_S2C, PushRechargeP_PlayerInfo_S2C, GetPublicPlayerR_PlayerInfo_S2C, GetPublicPlayer_PlayerInfo_C2S, PublicPlayerInfo_PlayerInfo_S2C, GetMonthCardRewardR_PlayerInfo_S2C, GetMonthCardReward_PlayerInfo_C2S, ChangeNameR_PlayerInfo_S2C, ChangeName_PlayerInfo_C2S, ChangeAvatarR_PlayerInfo_S2C, ChangeAvatar_PlayerInfo_C2S, PlayerInfoP_PlayerInfo_S2C, GetPlayerInfoR_PlayerInfo_S2C, GetPlayerInfo_PlayerInfo_C2S, GetPlayerMoneyR_PlayerInfo_S2C, GetPlayerMoney_PlayerInfo_C2S, PlayerVip_PlayerInfo_S2C, RechargeInfo_PlayerInfo_S2C, PublicPlayerDetailInfo_PlayerInfo_S2C, GetPublicPlayerDetailInfo_PlayerInfo_C2S, RankInfo_PlayerInfo_S2C, GetPublicPlayerDetailInfoR_PlayerInfo_S2C, GetPublicPlayerMaster_PlayerInfo_C2S, GetPublicPlayerMasterR_PlayerInfo_S2C, GetPublicPlayers_PlayerInfo_C2S, GetPublicPlayersR_PlayerInfo_S2C, MasterInfo_PlayerInfo_S2C, GetPublicPlayerMasters_PlayerInfo_C2S, GetPublicPlayerMastersR_PlayerInfo_S2C, GetBindPhoneCheckInfo_PlayerInfo_C2S, GetBindPhoneCheckInfoR_PlayerInfo_S2C, SureBindPhoneSuccess_PlayerInfo_C2S, SureBindPhoneSuccessR_PlayerInfo_S2C, PushRechargeSuccessP_PlayerInfo_S2C, GetQuestionnaireInfoR_PlayerInfo_S2C, PushQuestionnaireP_PlayerInfo_S2C, FishTankInfo_PlayerInfo_S2C, PushPlatformGiftP_PlayerInfo_S2C } from "../proto/PlayerInfoProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { PlayerModule } from "../../module/player/PlayerModule";
import { WalletModule } from "../../module/wallet/WalletModule";
import { PlayerModuleEventType } from "../../module/player/types/PlayerModuleEventType";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { RechargeMgr } from "../../module/recharge/RechargeMgr";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { CommonModule } from "../../module/common/CommonModule";
import { ICommonTipsDialogData } from "../../module/common/view/CommonTipsDialog";
import { GameMgr } from "../../core/manager/GameMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { NetRecontentView } from "../../module/net/NetRecontentView";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ForceUpdateView } from "../../module/net/ForceUpdatePanel";
import { PlayerInfoDefine } from "../define/PlayerInfoDefine";
import { BindPhonePanelResult } from "../../module/player/BindPhonePanelResult";
import { RechargeModule } from "../../module/recharge/RechargeMoudle";
import { RechargeModuleEventType } from "../../module/recharge/types/RechargeModuleEventType";


export class PlayerInfoProxy {
	private static m_Ins:PlayerInfoProxy;
	public static get Ins():PlayerInfoProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new PlayerInfoProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 5;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "PlayerInfoProxy");
		this._s.register(this._m, 1, "RechargeInfo", RechargeInfo_PlayerInfo_S2C, PlayerInfoDefine.RechargeInfo_PlayerInfo_S2C_Def);
		this._s.register(this._m, 2, "PlayerVip", PlayerVip_PlayerInfo_S2C, PlayerInfoDefine.PlayerVip_PlayerInfo_S2C_Def);
		this._s.register(this._m, 3, "GetPlayerMoney", GetPlayerMoney_PlayerInfo_C2S, null);
		this._s.register(this._m, 4, "GetPlayerMoneyR", GetPlayerMoneyR_PlayerInfo_S2C, PlayerInfoDefine.GetPlayerMoneyR_PlayerInfo_S2C_Def, this.GetPlayerMoneyRResponse.bind(this));
		this._s.register(this._m, 5, "GetPlayerInfo", GetPlayerInfo_PlayerInfo_C2S, null);
		this._s.register(this._m, 6, "GetPlayerInfoR", GetPlayerInfoR_PlayerInfo_S2C, PlayerInfoDefine.GetPlayerInfoR_PlayerInfo_S2C_Def, this.GetPlayerInfoRResponse.bind(this));
		this._s.register(this._m, 7, "PlayerInfoP", PlayerInfoP_PlayerInfo_S2C, PlayerInfoDefine.PlayerInfoP_PlayerInfo_S2C_Def, this.PlayerInfoPPush.bind(this));
		this._s.register(this._m, 8, "ChangeAvatar", ChangeAvatar_PlayerInfo_C2S, PlayerInfoDefine.ChangeAvatar_PlayerInfo_C2S_Def);
		this._s.register(this._m, 9, "ChangeAvatarR", ChangeAvatarR_PlayerInfo_S2C, PlayerInfoDefine.ChangeAvatarR_PlayerInfo_S2C_Def, this.ChangeAvatarRResponse.bind(this));
		this._s.register(this._m, 10, "ChangeName", ChangeName_PlayerInfo_C2S, PlayerInfoDefine.ChangeName_PlayerInfo_C2S_Def);
		this._s.register(this._m, 11, "ChangeNameR", ChangeNameR_PlayerInfo_S2C, PlayerInfoDefine.ChangeNameR_PlayerInfo_S2C_Def, this.ChangeNameRResponse.bind(this));
		this._s.register(this._m, 12, "GetMonthCardReward", GetMonthCardReward_PlayerInfo_C2S, null);
		this._s.register(this._m, 13, "GetMonthCardRewardR", GetMonthCardRewardR_PlayerInfo_S2C, PlayerInfoDefine.GetMonthCardRewardR_PlayerInfo_S2C_Def, this.GetMonthCardRewardRResponse.bind(this));
		this._s.register(this._m, 14, "PublicPlayerInfo", PublicPlayerInfo_PlayerInfo_S2C, PlayerInfoDefine.PublicPlayerInfo_PlayerInfo_S2C_Def);
		this._s.register(this._m, 15, "GetPublicPlayer", GetPublicPlayer_PlayerInfo_C2S, PlayerInfoDefine.GetPublicPlayer_PlayerInfo_C2S_Def);
		this._s.register(this._m, 16, "GetPublicPlayerR", GetPublicPlayerR_PlayerInfo_S2C, PlayerInfoDefine.GetPublicPlayerR_PlayerInfo_S2C_Def, this.GetPublicPlayerRResponse.bind(this));
		this._s.register(this._m, 17, "PushRechargeP", PushRechargeP_PlayerInfo_S2C, PlayerInfoDefine.PushRechargeP_PlayerInfo_S2C_Def, this.PushRechargePPush.bind(this));
		this._s.register(this._m, 18, "PushPlayerVipP", PushPlayerVipP_PlayerInfo_S2C, PlayerInfoDefine.PushPlayerVipP_PlayerInfo_S2C_Def, this.PushPlayerVipPPush.bind(this));
		this._s.register(this._m, 19, "PushErrorP", PushErrorP_PlayerInfo_S2C, PlayerInfoDefine.PushErrorP_PlayerInfo_S2C_Def, this.PushErrorPPush.bind(this), false, true);
		this._s.register(this._m, 20, "PushRewardP", PushRewardP_PlayerInfo_S2C, PlayerInfoDefine.PushRewardP_PlayerInfo_S2C_Def, this.PushRewardPPush.bind(this));
		this._s.register(this._m, 21, "GetVipLevelGift", GetVipLevelGift_PlayerInfo_C2S, PlayerInfoDefine.GetVipLevelGift_PlayerInfo_C2S_Def);
		this._s.register(this._m, 22, "GetVipLevelGiftR", GetVipLevelGiftR_PlayerInfo_S2C, PlayerInfoDefine.GetVipLevelGiftR_PlayerInfo_S2C_Def, this.GetVipLevelGiftRResponse.bind(this));
		this._s.register(this._m, 23, "PushBattleCapP", PushBattleCapP_PlayerInfo_S2C, PlayerInfoDefine.PushBattleCapP_PlayerInfo_S2C_Def, this.PushBattleCapPPush.bind(this));
		this._s.register(this._m, 24, "redeemRewardP", redeemRewardP_PlayerInfo_S2C, PlayerInfoDefine.redeemRewardP_PlayerInfo_S2C_Def, this.redeemRewardPPush.bind(this));
		this._s.register(this._m, 25, "PlayerMoneyInfoP", PlayerMoneyInfoP_PlayerInfo_S2C, PlayerInfoDefine.PlayerMoneyInfoP_PlayerInfo_S2C_Def, this.PlayerMoneyInfoPPush.bind(this));
		this._s.register(this._m, 26, "GetBasePlayerInfo", GetBasePlayerInfo_PlayerInfo_C2S, PlayerInfoDefine.GetBasePlayerInfo_PlayerInfo_C2S_Def);
		this._s.register(this._m, 27, "GetBasePlayerInfoR", GetBasePlayerInfoR_PlayerInfo_S2C, PlayerInfoDefine.GetBasePlayerInfoR_PlayerInfo_S2C_Def, this.GetBasePlayerInfoRResponse.bind(this));
		this._s.register(this._m, 28, "LevelUpRewardP", LevelUpRewardP_PlayerInfo_S2C, PlayerInfoDefine.LevelUpRewardP_PlayerInfo_S2C_Def, this.LevelUpRewardPPush.bind(this));
		this._s.register(this._m, 29, "ChangeFrame", ChangeFrame_PlayerInfo_C2S, PlayerInfoDefine.ChangeFrame_PlayerInfo_C2S_Def);
		this._s.register(this._m, 30, "ChangeFrameR", ChangeFrameR_PlayerInfo_S2C, PlayerInfoDefine.ChangeFrameR_PlayerInfo_S2C_Def, this.ChangeFrameRResponse.bind(this));
		this._s.register(this._m, 31, "FrameInfoP", FrameInfoP_PlayerInfo_S2C, PlayerInfoDefine.FrameInfoP_PlayerInfo_S2C_Def, this.FrameInfoPPush.bind(this));
		this._s.register(this._m, 32, "OnNewDayP", OnNewDayP_PlayerInfo_S2C, null, this.OnNewDayPPush.bind(this));
		this._s.register(this._m, 33, "GetMultiTeamPublicPlayer", GetMultiTeamPublicPlayer_PlayerInfo_C2S, PlayerInfoDefine.GetMultiTeamPublicPlayer_PlayerInfo_C2S_Def);
		this._s.register(this._m, 34, "GetMultiTeamPublicPlayerR", GetMultiTeamPublicPlayerR_PlayerInfo_S2C, PlayerInfoDefine.GetMultiTeamPublicPlayerR_PlayerInfo_S2C_Def, this.GetMultiTeamPublicPlayerRResponse.bind(this));
		this._s.register(this._m, 35, "PlayerInfo", PlayerInfo_PlayerInfo_S2C, PlayerInfoDefine.PlayerInfo_PlayerInfo_S2C_Def);
		this._s.register(this._m, 36, "GetMultiBasePlayerInfos", GetMultiBasePlayerInfos_PlayerInfo_C2S, PlayerInfoDefine.GetMultiBasePlayerInfos_PlayerInfo_C2S_Def);
		this._s.register(this._m, 37, "GetMultiBasePlayerInfosR", GetMultiBasePlayerInfosR_PlayerInfo_S2C, PlayerInfoDefine.GetMultiBasePlayerInfosR_PlayerInfo_S2C_Def, this.GetMultiBasePlayerInfosRResponse.bind(this));
		this._s.register(this._m, 38, "GetFrameList", GetFrameList_PlayerInfo_C2S, null);
		this._s.register(this._m, 39, "GetFrameListR", GetFrameListR_PlayerInfo_S2C, PlayerInfoDefine.GetFrameListR_PlayerInfo_S2C_Def, this.GetFrameListRResponse.bind(this));
		this._s.register(this._m, 40, "GetGPBasePlayerInfo", GetGPBasePlayerInfo_PlayerInfo_C2S, PlayerInfoDefine.GetGPBasePlayerInfo_PlayerInfo_C2S_Def);
		this._s.register(this._m, 41, "GetGPBasePlayerInfoR", GetGPBasePlayerInfoR_PlayerInfo_S2C, PlayerInfoDefine.GetGPBasePlayerInfoR_PlayerInfo_S2C_Def, this.GetGPBasePlayerInfoRResponse.bind(this));
		this._s.register(this._m, 42, "GetGPPublicPlayer", GetGPPublicPlayer_PlayerInfo_C2S, PlayerInfoDefine.GetGPPublicPlayer_PlayerInfo_C2S_Def);
		this._s.register(this._m, 43, "GetGPPublicPlayerR", GetGPPublicPlayerR_PlayerInfo_S2C, PlayerInfoDefine.GetGPPublicPlayerR_PlayerInfo_S2C_Def, this.GetGPPublicPlayerRResponse.bind(this));
		this._s.register(this._m, 44, "FishTankInfo", FishTankInfo_PlayerInfo_S2C, PlayerInfoDefine.FishTankInfo_PlayerInfo_S2C_Def);
		this._s.register(this._m, 45, "PublicPlayerDetailInfo", PublicPlayerDetailInfo_PlayerInfo_S2C, PlayerInfoDefine.PublicPlayerDetailInfo_PlayerInfo_S2C_Def);
		this._s.register(this._m, 46, "GetPublicPlayerDetailInfo", GetPublicPlayerDetailInfo_PlayerInfo_C2S, PlayerInfoDefine.GetPublicPlayerDetailInfo_PlayerInfo_C2S_Def);
		this._s.register(this._m, 47, "RankInfo", RankInfo_PlayerInfo_S2C, PlayerInfoDefine.RankInfo_PlayerInfo_S2C_Def);
		this._s.register(this._m, 48, "GetPublicPlayerDetailInfoR", GetPublicPlayerDetailInfoR_PlayerInfo_S2C, PlayerInfoDefine.GetPublicPlayerDetailInfoR_PlayerInfo_S2C_Def, this.GetPublicPlayerDetailInfoRResponse.bind(this));
		this._s.register(this._m, 49, "GetPublicPlayerMaster", GetPublicPlayerMaster_PlayerInfo_C2S, PlayerInfoDefine.GetPublicPlayerMaster_PlayerInfo_C2S_Def);
		this._s.register(this._m, 50, "GetPublicPlayerMasterR", GetPublicPlayerMasterR_PlayerInfo_S2C, PlayerInfoDefine.GetPublicPlayerMasterR_PlayerInfo_S2C_Def, this.GetPublicPlayerMasterRResponse.bind(this));
		this._s.register(this._m, 51, "GetPublicPlayers", GetPublicPlayers_PlayerInfo_C2S, PlayerInfoDefine.GetPublicPlayers_PlayerInfo_C2S_Def);
		this._s.register(this._m, 52, "GetPublicPlayersR", GetPublicPlayersR_PlayerInfo_S2C, PlayerInfoDefine.GetPublicPlayersR_PlayerInfo_S2C_Def, this.GetPublicPlayersRResponse.bind(this));
		this._s.register(this._m, 53, "MasterInfo", MasterInfo_PlayerInfo_S2C, PlayerInfoDefine.MasterInfo_PlayerInfo_S2C_Def);
		this._s.register(this._m, 54, "GetPublicPlayerMasters", GetPublicPlayerMasters_PlayerInfo_C2S, PlayerInfoDefine.GetPublicPlayerMasters_PlayerInfo_C2S_Def);
		this._s.register(this._m, 55, "GetPublicPlayerMastersR", GetPublicPlayerMastersR_PlayerInfo_S2C, PlayerInfoDefine.GetPublicPlayerMastersR_PlayerInfo_S2C_Def, this.GetPublicPlayerMastersRResponse.bind(this));
		this._s.register(this._m, 56, "GetBindPhoneCheckInfo", GetBindPhoneCheckInfo_PlayerInfo_C2S, PlayerInfoDefine.GetBindPhoneCheckInfo_PlayerInfo_C2S_Def);
		this._s.register(this._m, 57, "GetBindPhoneCheckInfoR", GetBindPhoneCheckInfoR_PlayerInfo_S2C, PlayerInfoDefine.GetBindPhoneCheckInfoR_PlayerInfo_S2C_Def, this.GetBindPhoneCheckInfoRResponse.bind(this));
		this._s.register(this._m, 58, "SureBindPhoneSuccess", SureBindPhoneSuccess_PlayerInfo_C2S, PlayerInfoDefine.SureBindPhoneSuccess_PlayerInfo_C2S_Def);
		this._s.register(this._m, 59, "SureBindPhoneSuccessR", SureBindPhoneSuccessR_PlayerInfo_S2C, PlayerInfoDefine.SureBindPhoneSuccessR_PlayerInfo_S2C_Def, this.SureBindPhoneSuccessRResponse.bind(this));
		this._s.register(this._m, 60, "PushRechargeSuccessP", PushRechargeSuccessP_PlayerInfo_S2C, PlayerInfoDefine.PushRechargeSuccessP_PlayerInfo_S2C_Def, this.PushRechargeSuccessPPush.bind(this));
		this._s.register(this._m, 61, "PushPlatformGiftP", PushPlatformGiftP_PlayerInfo_S2C, null, this.PushPlatformGiftPPush.bind(this));
	}
	//获取玩家财产		
	public GetPlayerMoneyRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	//获取玩家基本信息		
	public GetPlayerInfoRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	//更换头像		
	public ChangeAvatarRequest(c2s:ChangeAvatar_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//更改名称		
	public ChangeNameRequest(c2s:ChangeName_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	//领取月卡奖励接口		
	public GetMonthCardRewardRequest(args?:any[]) {
		this._s.send(this._m, 12, null, args);
	}

	//查看属性接口		
	public GetPublicPlayerRequest(c2s:GetPublicPlayer_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	//领取vip等级礼包		
	public GetVipLevelGiftRequest(c2s:GetVipLevelGift_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 21, c2s, args);
	}

	// 查看玩家基础信息		
	public GetBasePlayerInfoRequest(c2s:GetBasePlayerInfo_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 26, c2s, args);
	}

	//更换头像框		
	public ChangeFrameRequest(c2s:ChangeFrame_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 29, c2s, args);
	}

	// 多队伍publicPlayer		
	public GetMultiTeamPublicPlayerRequest(c2s:GetMultiTeamPublicPlayer_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 33, c2s, args);
	}

	// 查看玩家基础信息		 使用需要注意限制单次拉取的数量		
	public GetMultiBasePlayerInfosRequest(c2s:GetMultiBasePlayerInfos_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 36, c2s, args);
	}

	//拉取头像框信息		
	public GetFrameListRequest(args?:any[]) {
		this._s.send(this._m, 38, null, args);
	}

	// 查看玩家基础信息		
	public GetGPBasePlayerInfoRequest(c2s:GetGPBasePlayerInfo_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 40, c2s, args);
	}

	//查看属性接口		
	public GetGPPublicPlayerRequest(c2s:GetGPPublicPlayer_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 42, c2s, args);
	}

	// 查看详细信息接口		
	public GetPublicPlayerDetailInfoRequest(c2s:GetPublicPlayerDetailInfo_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 46, c2s, args);
	}

	// 获取玩家主人信息		
	public GetPublicPlayerMasterRequest(c2s:GetPublicPlayerMaster_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 49, c2s, args);
	}

	// 批量玩家主人信息		
	public GetPublicPlayersRequest(c2s:GetPublicPlayers_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 51, c2s, args);
	}

	// 批量获取玩家主人信息		
	public GetPublicPlayerMastersRequest(c2s:GetPublicPlayerMasters_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 54, c2s, args);
	}

	// 获取玩家绑定手机检测信息		
	public GetBindPhoneCheckInfoRequest(c2s:GetBindPhoneCheckInfo_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 56, c2s, args);
	}

	// 确认绑定手机成功		
	public SureBindPhoneSuccessRequest(c2s:SureBindPhoneSuccess_PlayerInfo_C2S, args?:any[]) {
		this._s.send(this._m, 58, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 推送平台礼包
	private PushPlatformGiftPPush(s2c:PushPlatformGiftP_PlayerInfo_S2C, args:any[]) {
		RechargeMgr.Ins.getRPayOrderAndPay()
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 推送调查问卷ID
	private PushQuestionnairePPush(s2c:PushQuestionnaireP_PlayerInfo_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 推送定单处理成功
	private PushRechargeSuccessPPush(s2c:PushRechargeSuccessP_PlayerInfo_S2C, args:any[]) {
		if(!s2c.err)
			RechargeModule.Ins.dispatchEvent(RechargeModuleEventType.PushRechargeSuccessPPush, s2c.orderId)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPlayerMoneyRResponse(s2c:GetPlayerMoneyR_PlayerInfo_S2C, args:any[], cmd:number = 4) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPlayerInfoRResponse(s2c:GetPlayerInfoR_PlayerInfo_S2C, args:any[], cmd:number = 6) {

		PlayerModule.Ins.onRequestPlayerInfo(s2c.info);

		if (s2c.playerVip) {
			PlayerModule.Ins.updateVipInfo(s2c.playerVip);
		}

		for (let i = 0; i < s2c.playerMoney.money.length; i++) {
			WalletModule.Ins.setCurrency(i + 1, s2c.playerMoney.money.get(i));
		}

		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null) callback(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//下推玩家等级基本信息
	private PlayerInfoPPush(s2c:PlayerInfoP_PlayerInfo_S2C, args:any[]) {
		PlayerModule.Ins.onPlayerInfoPush(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeAvatarRResponse(s2c:ChangeAvatarR_PlayerInfo_S2C, args:any[], cmd:number = 9) {


		this.GetPlayerInfoRequest([]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeNameRResponse(s2c:ChangeNameR_PlayerInfo_S2C, args:any[], cmd:number = 11) {


		this.GetPlayerInfoRequest([]);
		if(args&&args[0]&&args[0]==100){
			//判断是主动改名还是后台改名
			AgentMgr.Ins.loginGameR.isCreated = true;
		}
		PopMgr.Ins.show(i18n`改名成功`)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMonthCardRewardRResponse(s2c:GetMonthCardRewardR_PlayerInfo_S2C, args:any[], cmd:number = 13) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPublicPlayerRResponse(s2c:GetPublicPlayerR_PlayerInfo_S2C, args:any[], cmd:number = 16) {

		if (s2c.publicPlayer) PlayerModule.Ins.onPublicPlayerInfoR(s2c.publicPlayer, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//充值成功下推
	private PushRechargePPush(s2c:PushRechargeP_PlayerInfo_S2C, args:any[]) {
		if (s2c.playerVipInfo) PlayerModule.Ins.updateVipInfo(s2c.playerVipInfo);

		RechargeMgr.Ins.getGoodList();
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		if (s2c.playerVipInfo) {
			PlayerModule.Ins.updateVipInfo(s2c.playerVipInfo);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushPlayerVipPPush(s2c:PushPlayerVipP_PlayerInfo_S2C, args:any[]) {
		if (s2c.playerVipInfo) {
			PlayerModule.Ins.updateVipInfo(s2c.playerVipInfo);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//异常下推
	private PushErrorPPush(s2c:PushErrorP_PlayerInfo_S2C, args:any[]) {
		if (s2c.err == 10143) {
			// 顶号
			AgentMgr.Ins.manualClose();

			let param: ICommonTipsDialogData = {
				commonTips: [{ text: i18n`该账号已在其他地方登录`, style: { size: 26, textColor: "#454545" } }],
				cb: true,
				noOKBtn: true,
				btnStyle: { cancel: { text: "返回登录", color: BTN_COLOR.BLUE } },
				clickCB: (ret: { type: number }) => {
					if (ret.type) {
						UIMgr.Ins.open(NetRecontentView, UILayerType.Post);
					} else {
						GameMgr.Ins.restart();
					}
				},
				clickBtnClose: true,
			};
			CommonModule.Ins.showCommonTip(param);
		} else if (s2c.err == 11509) {
			//客户端更新
			UIMgr.Ins.open(ForceUpdateView, UILayerType.View)
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushRewardPPush(s2c:PushRewardP_PlayerInfo_S2C, args:any[]) {
		switch (s2c.rewardSource) {
			case PushRewardSource_Common_Enum.Redeem: {
				EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
				break;
			} default: {
				EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
				break;
			}
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetVipLevelGiftRResponse(s2c:GetVipLevelGiftR_PlayerInfo_S2C, args:any[], cmd:number = 22) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		if (s2c.playerVip) PlayerModule.Ins.updateVipInfo(s2c.playerVip);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//下推战力变化
	private PushBattleCapPPush(s2c:PushBattleCapP_PlayerInfo_S2C, args:any[]) { }

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//下推兑换码奖励
	private redeemRewardPPush(s2c:redeemRewardP_PlayerInfo_S2C, args:any[]) { }

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推最新金币信息
	private PlayerMoneyInfoPPush(s2c:PlayerMoneyInfoP_PlayerInfo_S2C, args:any[]) { }

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBasePlayerInfoRResponse(s2c:GetBasePlayerInfoR_PlayerInfo_S2C, args:any[], cmd:number = 27) {

		let c2s: GetBasePlayerInfo_PlayerInfo_C2S = args[0];
		let module: PlayerModule = PlayerModule.Ins;
		module.dispatchEvent(PlayerModuleEventType.GetBasePlayerInfoRResponse, s2c.baseInfo, c2s);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//人物等级上升奖励
	private LevelUpRewardPPush(s2c:LevelUpRewardP_PlayerInfo_S2C, args:any[]) {
		PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.LevelUpRewardPush, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeFrameRResponse(s2c:ChangeFrameR_PlayerInfo_S2C, args:any[], cmd:number = 30) {
		PlayerModule.Ins.updateFrame(s2c.frameId)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FrameInfoPPush(s2c:FrameInfoP_PlayerInfo_S2C, args:any[]) { }

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 跨天下推
	private OnNewDayPPush(s2c:OnNewDayP_PlayerInfo_S2C, args:any[]) {
		PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.OnNewDayPush);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMultiTeamPublicPlayerRResponse(s2c:GetMultiTeamPublicPlayerR_PlayerInfo_S2C, args:any[], cmd:number = 34) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMultiBasePlayerInfosRResponse(s2c:GetMultiBasePlayerInfosR_PlayerInfo_S2C, args:any[], cmd:number = 37) {


		if (s2c.baseInfos) PlayerModule.Ins.onMultiBasePlayerInfosRResponse(s2c.baseInfos, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetFrameListRResponse(s2c:GetFrameListR_PlayerInfo_S2C, args:any[], cmd:number = 39) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGPBasePlayerInfoRResponse(s2c:GetGPBasePlayerInfoR_PlayerInfo_S2C, args:any[], cmd:number = 41) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGPPublicPlayerRResponse(s2c:GetGPPublicPlayerR_PlayerInfo_S2C, args:any[], cmd:number = 43) {

	} /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPublicPlayerDetailInfoRResponse(s2c:GetPublicPlayerDetailInfoR_PlayerInfo_S2C, args:any[], cmd:number = 48) {

		PlayerModule.Ins.onPublicPlayerDetailInfoR(s2c, args);
	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPublicPlayerMasterRResponse(s2c:GetPublicPlayerMasterR_PlayerInfo_S2C, args:any[], cmd:number = 50) {

		PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, s2c, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPublicPlayersRResponse(s2c:GetPublicPlayersR_PlayerInfo_S2C, args:any[], cmd:number = 52) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPublicPlayerMastersRResponse(s2c:GetPublicPlayerMastersR_PlayerInfo_S2C, args:any[], cmd:number = 55) {

		PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.onGetPublicPlayerMastersRResponse, s2c, ...args);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBindPhoneCheckInfoRResponse(s2c:GetBindPhoneCheckInfoR_PlayerInfo_S2C, args:any[], cmd:number = 57) {
		PlayerModule.Ins.checkBindPhoneQualificationByServerData(s2c);
		PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.GetBindPhoneCheckInfoRResponse, s2c)
	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SureBindPhoneSuccessRResponse(s2c:SureBindPhoneSuccessR_PlayerInfo_S2C, args:any[], cmd:number = 59) {

		// PlayerModule.Ins.playerInfo.bindPhoneNum = PlayerModule.Ins.cacheBindPhone;
		// PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.PlayerInfoUpdate);
		UIMgr.Ins.open(BindPhonePanelResult, UILayerType.View);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetQuestionnaireInfoRResponse(s2c:GetQuestionnaireInfoR_PlayerInfo_S2C, args:any[], cmd:number = 62) {


	}
}