// 此代码自动生成,只允许修改处理方法. @version:24;
import { ShopModuleEventType } from "../../module/shop/types/ShopModuleEventType";
import { ShopModule } from "../../module/shop/ShopModule";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SPosition_Risk_S2C, Grid_Risk_S2C, SMine_Risk_S2C, SShopItem_Risk_S2C, SShopInfo_Risk_S2C, SRewardInfo_Risk_S2C, MazeInfo_Risk_S2C, FortressInfo_Risk_S2C, CreepInfo_Risk_S2C, QuoraInfo_Risk_S2C, GateInfo_Risk_S2C, NpcInfo_Risk_S2C, Event_Risk_S2C, Layer_Risk_S2C, GetLayerInfo_Risk_C2S, GetLayerInfoR_Risk_S2C, GetMineInfo_Risk_C2S, GetMineInfoR_Risk_S2C, Walk_Risk_C2S, WalkR_Risk_S2C, ShopBuy_Risk_C2S, ShopBuyR_Risk_S2C, Answer_Risk_C2S, AnswerR_Risk_S2C, GetRiskLayers_Risk_C2S, GetRiskLayersR_Risk_S2C, GetMineRewards_Risk_C2S, GetMineRewardsR_Risk_S2C, LayerInfoP_Risk_S2C, EventInfoP_Risk_S2C, TriggerEvent_Risk_C2S, TriggerEventR_Risk_S2C, MineFullP_Risk_S2C, SQuickBattle_Risk_S2C, GetQuickBattleInfo_Risk_C2S, GetQuickBattleInfoR_Risk_S2C, QuickBattle_Risk_C2S, QuickBattleR_Risk_S2C, BuyQuickBattleTimes_Risk_C2S, BuyQuickBattleTimesR_Risk_S2C, SRiskData_Risk_S2C, SRiskProgress_Risk_S2C, GetLayerProgress_Risk_C2S, GetLayerProgressR_Risk_S2C, GetProgressReward_Risk_C2S, GetProgressRewardR_Risk_S2C, LayerProgressP_Risk_S2C, Quit_Risk_C2S, QuitR_Risk_S2C, SwitchRisk_Risk_C2S, SwitchRiskR_Risk_S2C, GetRiskMapInfo_Risk_C2S, GetRiskMapInfoR_Risk_S2C, OpenRiskMap_Risk_C2S, OpenRiskMapR_Risk_S2C, QuickBattleInfoP_Risk_S2C, MineRewardP_Risk_S2C, GetHangUpInfo_Risk_C2S, GetHangUpInfoR_Risk_S2C, GetHangUpRewards_Risk_C2S, GetHangUpRewardsR_Risk_S2C, HangUpRewardP_Risk_S2C, RiskEventType_Risk_Enum } from "../proto/RiskProto";
import { RiskDefine } from "../define/RiskDefine";


export class RiskProxy {
	private static m_Ins:RiskProxy;
	public static get Ins():RiskProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new RiskProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 21;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "RiskProxy");
		this._s.register(this._m, 1, "SPosition", SPosition_Risk_S2C, RiskDefine.SPosition_Risk_S2C_Def);
		this._s.register(this._m, 2, "Grid", Grid_Risk_S2C, RiskDefine.Grid_Risk_S2C_Def);
		this._s.register(this._m, 3, "SMine", SMine_Risk_S2C, RiskDefine.SMine_Risk_S2C_Def);
		this._s.register(this._m, 4, "SShopItem", SShopItem_Risk_S2C, RiskDefine.SShopItem_Risk_S2C_Def);
		this._s.register(this._m, 5, "SShopInfo", SShopInfo_Risk_S2C, RiskDefine.SShopInfo_Risk_S2C_Def);
		this._s.register(this._m, 6, "SRewardInfo", SRewardInfo_Risk_S2C, RiskDefine.SRewardInfo_Risk_S2C_Def);
		this._s.register(this._m, 7, "MazeInfo", MazeInfo_Risk_S2C, RiskDefine.MazeInfo_Risk_S2C_Def);
		this._s.register(this._m, 8, "FortressInfo", FortressInfo_Risk_S2C, RiskDefine.FortressInfo_Risk_S2C_Def);
		this._s.register(this._m, 9, "CreepInfo", CreepInfo_Risk_S2C, RiskDefine.CreepInfo_Risk_S2C_Def);
		this._s.register(this._m, 10, "QuoraInfo", QuoraInfo_Risk_S2C, RiskDefine.QuoraInfo_Risk_S2C_Def);
		this._s.register(this._m, 11, "GateInfo", GateInfo_Risk_S2C, RiskDefine.GateInfo_Risk_S2C_Def);
		this._s.register(this._m, 12, "NpcInfo", NpcInfo_Risk_S2C, RiskDefine.NpcInfo_Risk_S2C_Def);
		this._s.register(this._m, 13, "Event", Event_Risk_S2C, RiskDefine.Event_Risk_S2C_Def);
		this._s.register(this._m, 14, "Layer", Layer_Risk_S2C, RiskDefine.Layer_Risk_S2C_Def);
		this._s.register(this._m, 15, "GetLayerInfo", GetLayerInfo_Risk_C2S, RiskDefine.GetLayerInfo_Risk_C2S_Def);
		this._s.register(this._m, 16, "GetLayerInfoR", GetLayerInfoR_Risk_S2C, RiskDefine.GetLayerInfoR_Risk_S2C_Def, this.GetLayerInfoRResponse.bind(this));
		this._s.register(this._m, 17, "GetMineInfo", GetMineInfo_Risk_C2S, RiskDefine.GetMineInfo_Risk_C2S_Def);
		this._s.register(this._m, 18, "GetMineInfoR", GetMineInfoR_Risk_S2C, RiskDefine.GetMineInfoR_Risk_S2C_Def, this.GetMineInfoRResponse.bind(this));
		this._s.register(this._m, 19, "Walk", Walk_Risk_C2S, RiskDefine.Walk_Risk_C2S_Def);
		this._s.register(this._m, 20, "WalkR", WalkR_Risk_S2C, RiskDefine.WalkR_Risk_S2C_Def, this.WalkRResponse.bind(this));
		this._s.register(this._m, 21, "ShopBuy", ShopBuy_Risk_C2S, RiskDefine.ShopBuy_Risk_C2S_Def);
		this._s.register(this._m, 22, "ShopBuyR", ShopBuyR_Risk_S2C, RiskDefine.ShopBuyR_Risk_S2C_Def, this.ShopBuyRResponse.bind(this));
		this._s.register(this._m, 23, "Answer", Answer_Risk_C2S, RiskDefine.Answer_Risk_C2S_Def);
		this._s.register(this._m, 24, "AnswerR", AnswerR_Risk_S2C, RiskDefine.AnswerR_Risk_S2C_Def, this.AnswerRResponse.bind(this));
		this._s.register(this._m, 25, "GetRiskLayers", GetRiskLayers_Risk_C2S, RiskDefine.GetRiskLayers_Risk_C2S_Def);
		this._s.register(this._m, 26, "GetRiskLayersR", GetRiskLayersR_Risk_S2C, RiskDefine.GetRiskLayersR_Risk_S2C_Def, this.GetRiskLayersRResponse.bind(this));
		this._s.register(this._m, 27, "GetMineRewards", GetMineRewards_Risk_C2S, null);
		this._s.register(this._m, 28, "GetMineRewardsR", GetMineRewardsR_Risk_S2C, RiskDefine.GetMineRewardsR_Risk_S2C_Def, this.GetMineRewardsRResponse.bind(this));
		this._s.register(this._m, 29, "LayerInfoP", LayerInfoP_Risk_S2C, RiskDefine.LayerInfoP_Risk_S2C_Def, this.LayerInfoPPush.bind(this));
		this._s.register(this._m, 30, "EventInfoP", EventInfoP_Risk_S2C, RiskDefine.EventInfoP_Risk_S2C_Def, this.EventInfoPPush.bind(this));
		this._s.register(this._m, 31, "TriggerEvent", TriggerEvent_Risk_C2S, RiskDefine.TriggerEvent_Risk_C2S_Def);
		this._s.register(this._m, 32, "TriggerEventR", TriggerEventR_Risk_S2C, RiskDefine.TriggerEventR_Risk_S2C_Def, this.TriggerEventRResponse.bind(this), false, true);
		this._s.register(this._m, 33, "MineFullP", MineFullP_Risk_S2C, null, this.MineFullPPush.bind(this));
		this._s.register(this._m, 34, "SQuickBattle", SQuickBattle_Risk_S2C, RiskDefine.SQuickBattle_Risk_S2C_Def);
		this._s.register(this._m, 35, "GetQuickBattleInfo", GetQuickBattleInfo_Risk_C2S, null);
		this._s.register(this._m, 36, "GetQuickBattleInfoR", GetQuickBattleInfoR_Risk_S2C, RiskDefine.GetQuickBattleInfoR_Risk_S2C_Def, this.GetQuickBattleInfoRResponse.bind(this));
		this._s.register(this._m, 37, "QuickBattle", QuickBattle_Risk_C2S, null);
		this._s.register(this._m, 38, "QuickBattleR", QuickBattleR_Risk_S2C, RiskDefine.QuickBattleR_Risk_S2C_Def, this.QuickBattleRResponse.bind(this));
		this._s.register(this._m, 39, "BuyQuickBattleTimes", BuyQuickBattleTimes_Risk_C2S, RiskDefine.BuyQuickBattleTimes_Risk_C2S_Def);
		this._s.register(this._m, 40, "BuyQuickBattleTimesR", BuyQuickBattleTimesR_Risk_S2C, RiskDefine.BuyQuickBattleTimesR_Risk_S2C_Def, this.BuyQuickBattleTimesRResponse.bind(this));
		this._s.register(this._m, 41, "SRiskData", SRiskData_Risk_S2C, RiskDefine.SRiskData_Risk_S2C_Def);
		this._s.register(this._m, 42, "SRiskProgress", SRiskProgress_Risk_S2C, RiskDefine.SRiskProgress_Risk_S2C_Def);
		this._s.register(this._m, 43, "GetLayerProgress", GetLayerProgress_Risk_C2S, RiskDefine.GetLayerProgress_Risk_C2S_Def);
		this._s.register(this._m, 44, "GetLayerProgressR", GetLayerProgressR_Risk_S2C, RiskDefine.GetLayerProgressR_Risk_S2C_Def, this.GetLayerProgressRResponse.bind(this));
		this._s.register(this._m, 45, "GetProgressReward", GetProgressReward_Risk_C2S, RiskDefine.GetProgressReward_Risk_C2S_Def);
		this._s.register(this._m, 46, "GetProgressRewardR", GetProgressRewardR_Risk_S2C, RiskDefine.GetProgressRewardR_Risk_S2C_Def, this.GetProgressRewardRResponse.bind(this));
		this._s.register(this._m, 47, "LayerProgressP", LayerProgressP_Risk_S2C, RiskDefine.LayerProgressP_Risk_S2C_Def, this.LayerProgressPPush.bind(this));
		this._s.register(this._m, 48, "Quit", Quit_Risk_C2S, RiskDefine.Quit_Risk_C2S_Def);
		this._s.register(this._m, 49, "QuitR", QuitR_Risk_S2C, RiskDefine.QuitR_Risk_S2C_Def, this.QuitRResponse.bind(this));
		this._s.register(this._m, 50, "SwitchRisk", SwitchRisk_Risk_C2S, RiskDefine.SwitchRisk_Risk_C2S_Def);
		this._s.register(this._m, 51, "SwitchRiskR", SwitchRiskR_Risk_S2C, RiskDefine.SwitchRiskR_Risk_S2C_Def, this.SwitchRiskRResponse.bind(this));
		this._s.register(this._m, 52, "GetRiskMapInfo", GetRiskMapInfo_Risk_C2S, null);
		this._s.register(this._m, 53, "GetRiskMapInfoR", GetRiskMapInfoR_Risk_S2C, RiskDefine.GetRiskMapInfoR_Risk_S2C_Def, this.GetRiskMapInfoRResponse.bind(this));
		this._s.register(this._m, 54, "OpenRiskMap", OpenRiskMap_Risk_C2S, RiskDefine.OpenRiskMap_Risk_C2S_Def);
		this._s.register(this._m, 55, "OpenRiskMapR", OpenRiskMapR_Risk_S2C, RiskDefine.OpenRiskMapR_Risk_S2C_Def, this.OpenRiskMapRResponse.bind(this));
		this._s.register(this._m, 56, "QuickBattleInfoP", QuickBattleInfoP_Risk_S2C, RiskDefine.QuickBattleInfoP_Risk_S2C_Def, this.QuickBattleInfoPPush.bind(this));
		this._s.register(this._m, 57, "MineRewardP", MineRewardP_Risk_S2C, RiskDefine.MineRewardP_Risk_S2C_Def, this.MineRewardPPush.bind(this));
		this._s.register(this._m, 58, "GetHangUpInfo", GetHangUpInfo_Risk_C2S, null);
		this._s.register(this._m, 59, "GetHangUpInfoR", GetHangUpInfoR_Risk_S2C, RiskDefine.GetHangUpInfoR_Risk_S2C_Def, this.GetHangUpInfoRResponse.bind(this));
		this._s.register(this._m, 60, "GetHangUpRewards", GetHangUpRewards_Risk_C2S, null);
		this._s.register(this._m, 61, "GetHangUpRewardsR", GetHangUpRewardsR_Risk_S2C, RiskDefine.GetHangUpRewardsR_Risk_S2C_Def, this.GetHangUpRewardsRResponse.bind(this));
		this._s.register(this._m, 62, "HangUpRewardP", HangUpRewardP_Risk_S2C, RiskDefine.HangUpRewardP_Risk_S2C_Def, this.HangUpRewardPPush.bind(this));
	}
	// 获取所在层信息		
	public GetLayerInfoRequest(c2s:GetLayerInfo_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 获取所有矿点信息		
	public GetMineInfoRequest(c2s:GetMineInfo_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 17, c2s, args);
	}

	// 行走		
	public WalkRequest(c2s:Walk_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 19, c2s, args);
	}

	// 商店购买		
	public ShopBuyRequest(c2s:ShopBuy_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 21, c2s, args);
	}

	// 答题		
	public AnswerRequest(c2s:Answer_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	// 获取冒险所有层		
	public GetRiskLayersRequest(c2s:GetRiskLayers_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	// 领取所有矿点奖励		
	public GetMineRewardsRequest(args?:any[]) {
		this._s.send(this._m, 27, null, args);
	}

	// 触发地点事件，人必须站在相邻格子		
	public TriggerEventRequest(c2s:TriggerEvent_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 31, c2s, args);
	}

	// 获取快速战斗信息		
	public GetQuickBattleInfoRequest(args?:any[]) {
		this._s.send(this._m, 35, null, args);
	}

	// 快速战斗		
	public QuickBattleRequest(args?:any[]) {
		this._s.send(this._m, 37, null, args);
	}

	// 购买快速战斗次数		
	public BuyQuickBattleTimesRequest(c2s:BuyQuickBattleTimes_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 39, c2s, args);
	}

	// 获取冒险进度		
	public GetLayerProgressRequest(c2s:GetLayerProgress_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 43, c2s, args);
	}

	// 获取进度奖励， 只能领取当前所在层		
	public GetProgressRewardRequest(c2s:GetProgressReward_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 45, c2s, args);
	}

	// 离开迷宫/副本		
	public QuitRequest(c2s:Quit_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 48, c2s, args);
	}

	// 切换冒险层		
	public SwitchRiskRequest(c2s:SwitchRisk_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 50, c2s, args);
	}

	// 获取藏宝图信息		
	public GetRiskMapInfoRequest(args?:any[]) {
		this._s.send(this._m, 52, null, args);
	}

	// 打开藏宝图		
	public OpenRiskMapRequest(c2s:OpenRiskMap_Risk_C2S, args?:any[]) {
		this._s.send(this._m, 54, c2s, args);
	}

	// 挂机信息		
	public GetHangUpInfoRequest(args?:any[]) {
		this._s.send(this._m, 58, null, args);
	}

	// 领取挂机奖励		
	public GetHangUpRewardsRequest(args?:any[]) {
		this._s.send(this._m, 60, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHangUpInfoRResponse(s2c:GetHangUpInfoR_Risk_S2C, args:any[], cmd:number = 59) {

		let adventureModule = AdventureModule.Ins;
		adventureModule.hangUpRewards = s2c.hangUpRewards;
		adventureModule.hangUpLGDt = s2c.hangUpLGDt;
		adventureModule.info = s2c.info;

		adventureModule.dispatchEvent(AdventureModuleEventType.GetHangUpInfoRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHangUpRewardsRResponse(s2c:GetHangUpRewardsR_Risk_S2C, args:any[], cmd:number = 61) {

		let adventureModule = AdventureModule.Ins;
		adventureModule.hangUpRewards = s2c.hangUpRewards;
		adventureModule.hangUpLGDt = s2c.hangUpLGDt;

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);

		adventureModule.dispatchEvent(AdventureModuleEventType.GetHangUpRewardsRResponse, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 挂机奖励下推
	private HangUpRewardPPush(s2c:HangUpRewardP_Risk_S2C, args:any[]) {
		let adventureModule = AdventureModule.Ins;
		adventureModule.hangUpRewards = s2c.hangUpRewards;

		adventureModule.dispatchEvent(AdventureModuleEventType.HangUpRewardPPush);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetLayerInfoRResponse(s2c:GetLayerInfoR_Risk_S2C, args:any[], cmd:number = 16) {

		AdventureModule.Ins.onLayerInfoUpdated(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMineInfoRResponse(s2c:GetMineInfoR_Risk_S2C, args:any[], cmd:number = 18) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private WalkRResponse(s2c:WalkR_Risk_S2C, args:any[], cmd:number = 20) {

		AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.WalkRResponse, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ShopBuyRResponse(s2c:ShopBuyR_Risk_S2C, args:any[], cmd:number = 22) {


		ShopModule.Ins.dispatchEvent(ShopModuleEventType.ShopBuyRResponse);
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AnswerRResponse(s2c:AnswerR_Risk_S2C, args:any[], cmd:number = 24) {

		let params: TriggerEventVo = args[0] || {};
		let answer: Answer_Risk_C2S = args[1] || {};
		if (params.automaticShowReward) {
			AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.AnswerR);
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
		} else {
			// 外部处理回调结果，但是奖励会在此处入包
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, false);
			AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.AnswerR, s2c, params);
			if (params.driftReward) {
				if (AdventureModule.Ins.hasEventResultDesc(params.eventID)) {
					let resultDescIndex = answer.order - 1;
					AdventureModule.Ins.showEventResultDescView(params.eventID, s2c.clientReward, resultDescIndex, true, params.entityPos);
				} else {
					AdventureModule.Ins.driftReward(s2c.clientReward, params.entityPos, params.eventID);
				}
			}
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRiskLayersRResponse(s2c:GetRiskLayersR_Risk_S2C, args:any[], cmd:number = 26) {

		AdventureModule.Ins.onLayersInforUpdated(s2c.list, args[0]);
		AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.AllWallThroughRiskLayers);

		// 每一层的进度都要拉取一下, 用于红点展示, 最后一层才更新红点
		// NoticeManager.updateNotice(NT.ADVENTURE_WORLD_MAP);
		// NoticeManager.updateNotice(NT.ADVENTURE_MAIN_TASK);
		// GameMVC.notify(CN.ADVENTURE_SHOW_NEW_CHAPTER);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMineRewardsRResponse(s2c:GetMineRewardsR_Risk_S2C, args:any[], cmd:number = 28) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推层信息
	private LayerInfoPPush(s2c:LayerInfoP_Risk_S2C, args:any[]) {
		AdventureModule.Ins.onLayerInfoUpdated(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 事件更新
	private EventInfoPPush(s2c:EventInfoP_Risk_S2C, args:any[]) {
		let oldEvent: Event_Risk_S2C = null;
		let newEvent: Event_Risk_S2C = null;
		// 没有后置事件，下推的即是被触发的事件
		if (s2c.event.type === RiskEventType_Risk_Enum.None) {
			let index = AdventureModule.Ins.curLayerS2C?.events.getIndexByFunc((event: Event_Risk_S2C) => {
				return event.position.x === s2c.event.position.x && event.position.y === s2c.event.position.y;
			});
			oldEvent = AdventureModule.Ins.curLayerS2C?.events.removeAt(index);
		} else {
			// 后置事件（e.g: boss被击杀后是下推后置事件）
			if (AdventureModule.Ins.gameMap.getEntity(s2c.event.position.x, s2c.event.position.y)) {
				let index = AdventureModule.Ins.curLayerS2C?.events.getIndexByFunc((event: Event_Risk_S2C) => {
					return event.position.x === s2c.event.position.x && event.position.y === s2c.event.position.y;
				});
				oldEvent = AdventureModule.Ins.curLayerS2C?.events.removeAt(index);
				AdventureModule.Ins.curLayerS2C?.events.add(s2c.event);
				newEvent = s2c.event;
			}
		}
		AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.EventInfoP, oldEvent, newEvent);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TriggerEventRResponse(s2c:TriggerEventR_Risk_S2C, args:any[], cmd:number = 32) {
		// 10667 冒险战斗失败
		if (s2c.err > 0 && s2c.err != 10667) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}

		// 是否自动处理（如弹出奖励）
		let params: TriggerEventVo = args[0] || {};
		if (params.automaticShowReward) {
			AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.TriggerEvent, s2c, params);
			// 处理奖励，各个业务按需各自处理
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null);
		} else {
			// 外部处理回调结果，但是奖励会在此处入包
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, false);
			AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.TriggerEvent, s2c, params);
			if (params.driftReward) {
				if (AdventureModule.Ins.hasEventResultDesc(params.eventID)) {
					let resultDescIndex = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward)?.length ? 0 : 1;
					AdventureModule.Ins.showEventResultDescView(params.eventID, s2c.clientReward, resultDescIndex, true, params.entityPos);
				} else {
					AdventureModule.Ins.driftReward(s2c.clientReward, params.entityPos, params.eventID);
				}
			}
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 矿产累计满下推
	private MineFullPPush(s2c:MineFullP_Risk_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetQuickBattleInfoRResponse(s2c:GetQuickBattleInfoR_Risk_S2C, args:any[], cmd:number = 36) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private QuickBattleRResponse(s2c:QuickBattleR_Risk_S2C, args:any[], cmd:number = 38) {


		let adventureModule = AdventureModule.Ins;
		adventureModule.info = s2c.info;

		adventureModule.dispatchEvent(AdventureModuleEventType.QuickBattleRResponse, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyQuickBattleTimesRResponse(s2c:BuyQuickBattleTimesR_Risk_S2C, args:any[], cmd:number = 40) {


		let adventureModule = AdventureModule.Ins;
		adventureModule.info = s2c.info;

		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);

		RiskProxy.Ins.QuickBattleRequest([]);

		adventureModule.dispatchEvent(AdventureModuleEventType.BuyQuickBattleTimesRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetLayerProgressRResponse(s2c:GetLayerProgressR_Risk_S2C, args:any[], cmd:number = 44) {


		let advModule = AdventureModule.Ins;
		advModule.curLayerProgress = s2c.riskProgress;
		AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.UpdateAdvProgress);
		// NoticeManager.updateNotice(NT.ADVENTURE_WORLD_MAP);
		// NoticeManager.updateNotice(NT.ADVENTURE_PROGRESS);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetProgressRewardRResponse(s2c:GetProgressRewardR_Risk_S2C, args:any[], cmd:number = 46) {

		let module = AdventureModule.Ins;
		module.curLayerProgress = s2c.riskProgress;
		module.dispatchEvent(AdventureModuleEventType.GetProgressRewardRResponse);
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推进度变化
	private LayerProgressPPush(s2c:LayerProgressP_Risk_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private QuitRResponse(s2c:QuitR_Risk_S2C, args:any[], cmd:number = 49) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SwitchRiskRResponse(s2c:SwitchRiskR_Risk_S2C, args:any[], cmd:number = 51) {

		AdventureModule.Ins.dispatchEvent(AdventureModuleEventType.SwitchRiskRResponse, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRiskMapInfoRResponse(s2c:GetRiskMapInfoR_Risk_S2C, args:any[], cmd:number = 53) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private OpenRiskMapRResponse(s2c:OpenRiskMapR_Risk_S2C, args:any[], cmd:number = 55) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推快速开采信息
	private QuickBattleInfoPPush(s2c:QuickBattleInfoP_Risk_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 矿产单位时间结算奖励
	private MineRewardPPush(s2c:MineRewardP_Risk_S2C, args:any[]) {}
}