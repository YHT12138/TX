// 此代码自动生成,只允许修改处理方法. @version:24;
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { GuildWarModule } from "../../module/guild_war/GuildWarModule";
import { GuildWarEventType } from "../../module/guild_war/types/GuildWarEventType";
import { BaseInfo_GameDef_S2C } from "../proto/GameDefProto";
import { WarZoneInfo_GuildWar_S2C, WarPlayerEntity_GuildWar_S2C, RouteInfo_GuildWar_S2C, WarGuildEntity_GuildWar_S2C, BattleRecord_GuildWar_S2C, RouteBattleRecord_GuildWar_S2C, GetGuildWarInfo_GuildWar_C2S, GetGuildWarInfoR_GuildWar_S2C, Enroll_GuildWar_C2S, EnrollR_GuildWar_S2C, ChangeRoute_GuildWar_C2S, ChangeRouteR_GuildWar_S2C, ChangePosition_GuildWar_C2S, ChangePositionR_GuildWar_S2C, GetBattleRecord_GuildWar_C2S, GetBattleRecordR_GuildWar_S2C, BattleRecordP_GuildWar_S2C, GuildBattleInfo_GuildWar_S2C, WarBattleInfo_GuildWar_S2C, RoundBattleInfo_GuildWar_S2C, GetBattleList_GuildWar_C2S, GetBattleListR_GuildWar_S2C, GetBattleDetail_GuildWar_C2S, GetBattleDetailR_GuildWar_S2C, WarEnrollInfo_GuildWar_S2C, GuildWarInfoP_GuildWar_S2C, PlayerEnrollInfo_GuildWar_S2C, RoundStatusInfo_GuildWar_S2C, GetAllRoundStatusDt_GuildWar_C2S, GetAllRoundStatusDtR_GuildWar_S2C, StatusInfo_GuildWar_S2C, GetMvpInfo_GuildWar_C2S, GetMvpInfoR_GuildWar_S2C, ZhaoMingRoute_GuildWar_S2C, ZhaoMingInfo_GuildWar_S2C, ZhaoMing_GuildWar_C2S, ZhaoMingR_GuildWar_S2C, GuildZhaoMingInfoP_GuildWar_S2C } from "../proto/GuildWarProto";
import { GuildWarDefine } from "../define/GuildWarDefine";
import { UIMgr } from "../../core/manager/UIMgr";
import { GuildWarSelectRocketView } from "../../module/guild_war/GuildWarSelectRocketView";


export class GuildWarProxy {
	private static m_Ins:GuildWarProxy;
	public static get Ins():GuildWarProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new GuildWarProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 75;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "GuildWarProxy");
		this._s.register(this._m, 1, "WarZoneInfo", WarZoneInfo_GuildWar_S2C, GuildWarDefine.WarZoneInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 2, "WarEnrollInfo", WarEnrollInfo_GuildWar_S2C, GuildWarDefine.WarEnrollInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 3, "WarPlayerEntity", WarPlayerEntity_GuildWar_S2C, GuildWarDefine.WarPlayerEntity_GuildWar_S2C_Def);
		this._s.register(this._m, 4, "RouteInfo", RouteInfo_GuildWar_S2C, GuildWarDefine.RouteInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 5, "WarGuildEntity", WarGuildEntity_GuildWar_S2C, GuildWarDefine.WarGuildEntity_GuildWar_S2C_Def);
		this._s.register(this._m, 6, "BattleRecord", BattleRecord_GuildWar_S2C, GuildWarDefine.BattleRecord_GuildWar_S2C_Def);
		this._s.register(this._m, 7, "RouteBattleRecord", RouteBattleRecord_GuildWar_S2C, GuildWarDefine.RouteBattleRecord_GuildWar_S2C_Def);
		this._s.register(this._m, 8, "GetGuildWarInfo", GetGuildWarInfo_GuildWar_C2S, null);
		this._s.register(this._m, 9, "GetGuildWarInfoR", GetGuildWarInfoR_GuildWar_S2C, GuildWarDefine.GetGuildWarInfoR_GuildWar_S2C_Def, this.GetGuildWarInfoRResponse.bind(this));
		this._s.register(this._m, 10, "Enroll", Enroll_GuildWar_C2S, null);
		this._s.register(this._m, 11, "EnrollR", EnrollR_GuildWar_S2C, GuildWarDefine.EnrollR_GuildWar_S2C_Def, this.EnrollRResponse.bind(this));
		this._s.register(this._m, 12, "ChangeRoute", ChangeRoute_GuildWar_C2S, GuildWarDefine.ChangeRoute_GuildWar_C2S_Def);
		this._s.register(this._m, 13, "ChangeRouteR", ChangeRouteR_GuildWar_S2C, GuildWarDefine.ChangeRouteR_GuildWar_S2C_Def, this.ChangeRouteRResponse.bind(this));
		this._s.register(this._m, 14, "ChangePosition", ChangePosition_GuildWar_C2S, GuildWarDefine.ChangePosition_GuildWar_C2S_Def);
		this._s.register(this._m, 15, "ChangePositionR", ChangePositionR_GuildWar_S2C, GuildWarDefine.ChangePositionR_GuildWar_S2C_Def, this.ChangePositionRResponse.bind(this));
		this._s.register(this._m, 16, "GetBattleRecord", GetBattleRecord_GuildWar_C2S, null);
		this._s.register(this._m, 17, "GetBattleRecordR", GetBattleRecordR_GuildWar_S2C, GuildWarDefine.GetBattleRecordR_GuildWar_S2C_Def, this.GetBattleRecordRResponse.bind(this));
		this._s.register(this._m, 18, "BattleRecordP", BattleRecordP_GuildWar_S2C, GuildWarDefine.BattleRecordP_GuildWar_S2C_Def, this.BattleRecordPPush.bind(this));
		this._s.register(this._m, 19, "GuildBattleInfo", GuildBattleInfo_GuildWar_S2C, GuildWarDefine.GuildBattleInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 20, "WarBattleInfo", WarBattleInfo_GuildWar_S2C, GuildWarDefine.WarBattleInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 21, "RoundBattleInfo", RoundBattleInfo_GuildWar_S2C, GuildWarDefine.RoundBattleInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 22, "GetBattleList", GetBattleList_GuildWar_C2S, null);
		this._s.register(this._m, 23, "GetBattleListR", GetBattleListR_GuildWar_S2C, GuildWarDefine.GetBattleListR_GuildWar_S2C_Def, this.GetBattleListRResponse.bind(this));
		this._s.register(this._m, 24, "GetBattleDetail", GetBattleDetail_GuildWar_C2S, GuildWarDefine.GetBattleDetail_GuildWar_C2S_Def);
		this._s.register(this._m, 25, "GetBattleDetailR", GetBattleDetailR_GuildWar_S2C, GuildWarDefine.GetBattleDetailR_GuildWar_S2C_Def, this.GetBattleDetailRResponse.bind(this));
		this._s.register(this._m, 26, "GuildWarInfoP", GuildWarInfoP_GuildWar_S2C, GuildWarDefine.GuildWarInfoP_GuildWar_S2C_Def, this.GuildWarInfoPPush.bind(this));
		this._s.register(this._m, 27, "PlayerEnrollInfo", PlayerEnrollInfo_GuildWar_S2C, GuildWarDefine.PlayerEnrollInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 28, "StatusInfo", StatusInfo_GuildWar_S2C, GuildWarDefine.StatusInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 29, "RoundStatusInfo", RoundStatusInfo_GuildWar_S2C, GuildWarDefine.RoundStatusInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 30, "GetAllRoundStatusDt", GetAllRoundStatusDt_GuildWar_C2S, null);
		this._s.register(this._m, 31, "GetAllRoundStatusDtR", GetAllRoundStatusDtR_GuildWar_S2C, GuildWarDefine.GetAllRoundStatusDtR_GuildWar_S2C_Def, this.GetAllRoundStatusDtRResponse.bind(this));
		this._s.register(this._m, 32, "GetMvpInfo", GetMvpInfo_GuildWar_C2S, GuildWarDefine.GetMvpInfo_GuildWar_C2S_Def);
		this._s.register(this._m, 33, "GetMvpInfoR", GetMvpInfoR_GuildWar_S2C, GuildWarDefine.GetMvpInfoR_GuildWar_S2C_Def, this.GetMvpInfoRResponse.bind(this));
		this._s.register(this._m, 34, "ZhaoMingRoute", ZhaoMingRoute_GuildWar_S2C, GuildWarDefine.ZhaoMingRoute_GuildWar_S2C_Def);
		this._s.register(this._m, 35, "ZhaoMingInfo", ZhaoMingInfo_GuildWar_S2C, GuildWarDefine.ZhaoMingInfo_GuildWar_S2C_Def);
		this._s.register(this._m, 36, "ZhaoMing", ZhaoMing_GuildWar_C2S, GuildWarDefine.ZhaoMing_GuildWar_C2S_Def);
		this._s.register(this._m, 37, "ZhaoMingR", ZhaoMingR_GuildWar_S2C, GuildWarDefine.ZhaoMingR_GuildWar_S2C_Def, this.ZhaoMingRResponse.bind(this));
		this._s.register(this._m, 38, "GuildZhaoMingInfoP", GuildZhaoMingInfoP_GuildWar_S2C, GuildWarDefine.GuildZhaoMingInfoP_GuildWar_S2C_Def, this.GuildZhaoMingInfoPPush.bind(this));
	}
	// 拉信息		
	public GetGuildWarInfoRequest(args?:any[]) {
		this._s.send(this._m, 8, null, args);
	}

	// 个人报名		
	public EnrollRequest(args?:any[]) {
		this._s.send(this._m, 10, null, args);
	}

	// 换线		
	public ChangeRouteRequest(c2s:ChangeRoute_GuildWar_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	// 交换位置		
	public ChangePositionRequest(c2s:ChangePosition_GuildWar_C2S, args?:any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	// 获取战报, 未到战斗时间获取会返回错误码		
	public GetBattleRecordRequest(args?:any[]) {
		this._s.send(this._m, 16, null, args);
	}

	// 获取对战列表		
	public GetBattleListRequest(args?:any[]) {
		this._s.send(this._m, 22, null, args);
	}

	public GetBattleDetailRequest(c2s:GetBattleDetail_GuildWar_C2S, args?:any[]) {
		this._s.send(this._m, 24, c2s, args);
	}

	public GetAllRoundStatusDtRequest(args?:any[]) {
		this._s.send(this._m, 30, null, args);
	}

	public GetMvpInfoRequest(c2s:GetMvpInfo_GuildWar_C2S, args?:any[]) {
		this._s.send(this._m, 32, c2s, args);
	}

	public ZhaoMingRequest(c2s:ZhaoMing_GuildWar_C2S, args?:any[]) {
		this._s.send(this._m, 36, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GuildZhaoMingInfoPPush(s2c:GuildZhaoMingInfoP_GuildWar_S2C, args:any[]) {
		let module = GuildWarModule.Ins;
		module.zmInfo = s2c.zmInfo;

		if (!GuildWarModule.Ins.isUseRocket && UIMgr.Ins.isOpenAndShowed(GuildWarSelectRocketView)) {
			PopMgr.Ins.show(i18n("火箭已使用"));
			UIMgr.Ins.close(GuildWarSelectRocketView, true);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GuildWarInfoPPush(s2c:GuildWarInfoP_GuildWar_S2C, args:any[]) {
		let module = GuildWarModule.Ins;
		if (module.self) {
			s2c.self.selfEnrolled = module.self.selfEnrolled;
		}
		module.self = s2c.self;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildWarInfoRResponse(s2c:GetGuildWarInfoR_GuildWar_S2C, args:any[], cmd:number = 9) {
		let module = GuildWarModule.Ins;
		module.self = s2c.self;
		module.opponent = s2c.opponent;
		module.zoneInfo = s2c.zoneInfo;
		module.enrollInfo = s2c.enrollInfo;
		module.lastEnroll = s2c.lastEnroll;
		module.zmInfo = s2c.zmInfo;

		module.dispatchEvent(GuildWarEventType.GetGuildWarInfoRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EnrollRResponse(s2c:EnrollR_GuildWar_S2C, args:any[], cmd:number = 11) {
		let module = GuildWarModule.Ins;
		module.self = s2c.self;
		module.lastEnroll = s2c.lastEnroll;

		PopMgr.Ins.show(i18n("报名成功"));
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeRouteRResponse(s2c:ChangeRouteR_GuildWar_S2C, args:any[], cmd:number = 13) {
		let module = GuildWarModule.Ins;
		module.self = s2c.self;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangePositionRResponse(s2c:ChangePositionR_GuildWar_S2C, args:any[], cmd:number = 15) {
		let module = GuildWarModule.Ins;
		module.self = s2c.self;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleRecordRResponse(s2c:GetBattleRecordR_GuildWar_S2C, args:any[], cmd:number = 17) {
		let module = GuildWarModule.Ins;
		module.myRecords = s2c.records;

		s2c.baseInfos?.forEach((info: BaseInfo_GameDef_S2C) => {
			module.allCompetitor.overlay(info.playerId, info);
		});

		let cb = args[0];
		if (cb) {
			cb(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 下推战报
	private BattleRecordPPush(s2c:BattleRecordP_GuildWar_S2C, args:any[]) {
		let module = GuildWarModule.Ins;
		module.myRecords = s2c.records;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleListRResponse(s2c:GetBattleListR_GuildWar_S2C, args:any[], cmd:number = 23) {
		let module = GuildWarModule.Ins;
		module.guildInfos = s2c.guildInfos;
		module.roundBattleInfos = s2c.roundBattleInfos;

		let cb = args[0];
		if (cb) {
			cb(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleDetailRResponse(s2c:GetBattleDetailR_GuildWar_S2C, args:any[], cmd:number = 25) {
		let module = GuildWarModule.Ins;
		s2c.baseInfos?.forEach((info: BaseInfo_GameDef_S2C) => {
			module.allCompetitor.overlay(info.playerId, info);
		});

		let cb = args[0];
		if (cb) {
			cb(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAllRoundStatusDtRResponse(s2c:GetAllRoundStatusDtR_GuildWar_S2C, args:any[], cmd:number = 31) {
		let module = GuildWarModule.Ins;
		module.roundDts = s2c.roundDts;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMvpInfoRResponse(s2c:GetMvpInfoR_GuildWar_S2C, args:any[], cmd:number = 33) {


		let c2s: GetMvpInfo_GuildWar_C2S = args[0];

		let module = GuildWarModule.Ins;
		module.updateMvpInfo(c2s.round, c2s.guildId, s2c.baseInfos);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ZhaoMingRResponse(s2c:ZhaoMingR_GuildWar_S2C, args:any[], cmd:number = 37) {


		// let module = GuildWarModule.Ins;
		// module.zmInfo = s2c.zmInfo;
	}
}