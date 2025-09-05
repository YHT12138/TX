import { ConstLO } from "../../config/ConstLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BaseInfo_GameDef_S2C, GuildBaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GuildWarStatus_Guild_Enum } from "../../proxy/proto/GuildProto";
import { BattleRecord_GuildWar_S2C, GetBattleDetailR_GuildWar_S2C, GetBattleDetail_GuildWar_C2S, PlayerEnrollInfo_GuildWar_S2C, RoundBattleInfo_GuildWar_S2C, RoundStatusInfo_GuildWar_S2C, RouteBattleRecord_GuildWar_S2C, RouteInfo_GuildWar_S2C, StatusInfo_GuildWar_S2C, WarBattleInfo_GuildWar_S2C, WarEnrollInfo_GuildWar_S2C, WarGuildEntity_GuildWar_S2C, WarPlayerEntity_GuildWar_S2C, WarZoneInfo_GuildWar_S2C, ZhaoMingInfo_GuildWar_S2C } from "../../proxy/proto/GuildWarProto";
import { GuildWarProxy } from "../../proxy/proxy/GuildWarProxy";
import { CommonModule } from "../common/CommonModule";
import { GuildApplicationView } from "../guild/GuildApplicationView";
import { GuildMainView } from "../guild/GuildMainView";
import { GuildModule } from "../guild/GuildModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { GuildWarEventType } from "./types/GuildWarEventType";
import { GuildWarBattleStatus } from "./types/GuildWarType";

@RefClass
@MVCRegister
export class GuildWarModule extends BaseModule<GuildWarEventType> {
	private static _instance: GuildWarModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!GuildWarModule._instance) {
			GuildWarModule._instance = new GuildWarModule();
		}
		return GuildWarModule._instance;
	}

	onEnterGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.GuildWar, this.jumpToGuildWarView);

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.GuildWar, false).allow) {
			GuildWarProxy.Ins.GetGuildWarInfoRequest([]);
			GuildWarProxy.Ins.GetAllRoundStatusDtRequest([]);
		}

		// start 注册红点
		NoticeMgr.Ins.setChildType(NoticeType.GuildMain, [NoticeType.GuildWar]);
		NoticeMgr.Ins.setChildType(NoticeType.GuildWar, [NoticeType.GuildWarEntrance]);
		NoticeMgr.Ins.setChildType(NoticeType.GuildWarEntrance, [NoticeType.GuildWarApply]);
		NoticeMgr.Ins.registerCB(NoticeType.GuildWar, this.checkSeasonArenaRed, this, MODULE_Common_Enum.GuildWar);
		NoticeMgr.Ins.registerCB(NoticeType.GuildWarApply, this.checkGuildWarApply, this, MODULE_Common_Enum.GuildWar);
		// end 注册红点



		// UserCacheMgr.Ins.saveData("GuildWarResultViewCache", {startDt:1711717200, round:7, isOpen: true});
	}

	onExitGame() {
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.GuildWar, this.jumpToGuildWarView);

		NoticeMgr.Ins.removeCB(NoticeType.GuildWar);

		this.daysPerRound = 0;
		this._self = undefined;
		this._lastEnroll = undefined;
		this._opponent = undefined;
		this._zoneInfo = undefined;
		this.enrollInfo = undefined;
		this._myRecords.clear();
		this._guildInfos.clear();
		this._roundBattleInfos.clear();
		this.allCompetitor.clear();
		this.battleStatus.clear();
		this._roundDts.clear();
		this._zmInfo = undefined;
		this._mvpInfo.clear();
	}

	onLoad() { }

	onUpdateData(): void {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.GuildWar, false).allow) {
			GuildWarProxy.Ins.GetGuildWarInfoRequest([]);
			GuildWarProxy.Ins.GetAllRoundStatusDtRequest([]);
		}

		this.battleStatus.clear();
	}

	/////////////////////////////事件监听////////////////////////////////
	private jumpToGuildWarView() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
		if (GuildModule.Ins.isJoinGuild()) {
			UIMgr.Ins.open(GuildMainView, UILayerType.View);
		} else {
			UIMgr.Ins.open(GuildApplicationView, UILayerType.View);
		}
	}

	//-----------------------------------------------------------------

	/////////////////////////////变量、常量声明////////////////////////////////

	// 一小轮有多少天
	public daysPerRound = 0;
	// 自己公会信息, 不包含公会基本信息
	private _self: WarGuildEntity_GuildWar_S2C = undefined;
	// 玩家最近一次报名
	public _lastEnroll: PlayerEnrollInfo_GuildWar_S2C = undefined;
	// 匹配的对手
	private _opponent: WarGuildEntity_GuildWar_S2C = undefined;
	// 赛区信息
	private _zoneInfo: WarZoneInfo_GuildWar_S2C = undefined;
	// 公会报名信息
	public enrollInfo: WarEnrollInfo_GuildWar_S2C = undefined;
	// 自己盟每一路的战报
	private _myRecords: Dictionary<number, RouteBattleRecord_GuildWar_S2C> = new Dictionary<number, RouteBattleRecord_GuildWar_S2C>();
	// 本赛区所有工会的信息
	private _guildInfos: Dictionary<number, GuildBaseInfo_GameDef_S2C> = new Dictionary<number, GuildBaseInfo_GameDef_S2C>();
	// 每一轮所有对战信息
	private _roundBattleInfos: List<RoundBattleInfo_GuildWar_S2C> = new List<RoundBattleInfo_GuildWar_S2C>();
	// 自己和对面所有报名的人
	public allCompetitor: Dictionary<number, BaseInfo_GameDef_S2C> = new Dictionary<number, BaseInfo_GameDef_S2C>();
	// 记录战场上每条路的表现状态
	public battleStatus: Dictionary<number, GuildWarBattleStatus> = new Dictionary<number, GuildWarBattleStatus>();
	// 轮次阶段时间
	private _roundDts: Dictionary<number, RoundStatusInfo_GuildWar_S2C> = new Dictionary<number, RoundStatusInfo_GuildWar_S2C>();
	// 照明数据
	private _zmInfo: ZhaoMingInfo_GuildWar_S2C = undefined;
	// mvp 数据
	private _mvpInfo: Dictionary<number, Dictionary<number, List<BaseInfo_GameDef_S2C>>> = new Dictionary<number, Dictionary<number, List<BaseInfo_GameDef_S2C>>>();
	// 是否自己使用火箭的
	public isUseRocket: boolean = false;
	//-----------------------------------------------------------------

	/////////////////////////////对外接口////////////////////////////////

	/**
	 * 比赛是否开始了
	 * @returns
	 */
	public isGameStart() {
		if (!this._zoneInfo) {
			return false;
		}
		let serverTime = TimerManager.Ins.getServerTime();
		return serverTime >= this._zoneInfo.startDt && serverTime < this._zoneInfo.endDt;
	}

	/**
	 * 是否报名成功
	 * @returns
	 */
	public isAchieve() {
		if (!this.enrollInfo) {
			return false;
		}
		if (!this._zoneInfo) {
			return false;
		}

		// 公会战报名人数门槛
		let GuildWarEnrollMemberNum = Number(ConstLO.get("GuildWarEnrollMemberNum").constValue);
		// 公会战报名战力门槛
		let GuildWarEnrollFightCapNum = Number(ConstLO.get("GuildWarEnrollFightCapNum").constValue);
		// 公会战报名活跃门槛
		let GuildWarEnrollActiveNum = Number(ConstLO.get("GuildWarEnrollActiveNum").constValue);

		let guildMemberNum = this.enrollInfo.memberNum;
		let guildFightCap = this.enrollInfo.fightCap;
		let guildActiveNum = this.enrollInfo.weekActNum;

		return guildMemberNum >= GuildWarEnrollMemberNum && guildFightCap >= GuildWarEnrollFightCapNum && guildActiveNum >= GuildWarEnrollActiveNum;
	}

	/**
	 * 是否最后一轮
	 * @returns
	 */
	public isLastRound() {
		if (!this._zoneInfo) {
			return false;
		}

		let GuildWarRoundNum = Number(ConstLO.get("GuildWarRoundNum").constValue);
		return this.curRoundPhaseTiemInfo.roundNum == GuildWarRoundNum;
	}

	/**
	 * 通过playerId获取玩家信息（只能获取自己盟和对战的盟）
	 * @param playerId
	 * @returns
	 */
	public getBaseInfo(playerId: number): BaseInfo_GameDef_S2C {
		return this.allCompetitor.getValue(playerId);
	}

	/**
	 * 通过公会id获取公信息
	 * @param guildId
	 */
	public getGuildInfo(guildId: number): GuildBaseInfo_GameDef_S2C {
		return this._guildInfos.getValue(guildId);
	}

	/**
	 * 通过路线下标获取路线战斗信息（上1中2下3）
	 * @param routeIndex
	 */
	public getRouteBattleRecordByRouteIndex(routeIndex: number): RouteBattleRecord_GuildWar_S2C {
		return this._myRecords.getValue(routeIndex);
	}

	/**
	 * 获取自己盟对战信息
	 * @returns
	 */
	public getMyGuildBattleInfo() {
		return this.getMyGuildBattleInfoByRound(this.curRoundPhaseTiemInfo?.roundNum);
	}

	/**
	 * 通过轮次获取该轮自己公会的战况信息
	 * @param round
	 * @returns
	 */
	public getMyGuildBattleInfoByRound(round: number) {
		let myGuildBattleInfo: WarBattleInfo_GuildWar_S2C = null;
		for (let i = 0, len_1 = this.roundBattleInfos.length; i < len_1; i++) {
			let info: RoundBattleInfo_GuildWar_S2C = this.roundBattleInfos.get(i);
			for (let j = 0, len_2 = info?.battleInfos?.length || 0; j < len_2; j++) {
				let warInfo = info.battleInfos.get(j);
				if (info.round == round && (warInfo.left?.guildId == this.self.guild.id || warInfo.right?.guildId == this.self.guild.id)) {
					myGuildBattleInfo = warInfo;
					break;
				}
			}

			if (myGuildBattleInfo) {
				break;
			}
		}

		return myGuildBattleInfo;
	}

	public getCurPhaseInfo(): StatusInfo_GuildWar_S2C | null {
		return this.getCurPhaseInfoByTime(TimerManager.Ins.getServerTime());
	}

	/**
	 * 通过时间戳获取该时间戳所处阶段
	 * @param timeDt
	 * @returns
	 */
	public getCurPhaseInfoByTime(timeDt: number): StatusInfo_GuildWar_S2C | null {
		let dtInfo = this.curRoundPhaseTiemInfo;

		if (!this.curRoundPhaseTiemInfo) {
			return null;
		}

		// 获取当前所处轮次的所处阶段
		for (let i = 0, len = dtInfo.sInfos.length; i < len; i++) {
			let infoTmp = dtInfo.sInfos.get(i);
			if (timeDt >= infoTmp.startDt && timeDt < infoTmp.endDt) {
				return infoTmp;
			}
		}

		// 第七轮时才会跑到这里
		// 结算阶段startDt==endDt，可以理解为没有阶段阶段，因此非第七轮时，战斗阶段后直接进入下一小轮蝶屋匹配阶段
		let nextDtInfo = this._roundDts.getValue(dtInfo.roundNum + 1);
		if (nextDtInfo) {
			return nextDtInfo.sInfos.get(0);
		} else {
			// 第七轮休战期的下一阶段，也就是下一大轮的
			return {
				status: GuildWarStatus_Guild_Enum.Close,
				startDt: dtInfo.sInfos.get(dtInfo.sInfos.length - 1).endDt,
				endDt: dtInfo.sInfos.get(dtInfo.sInfos.length - 1).endDt + 42600, // 23:50
			};
		}
	}

	/**
	 * 更新mvp数据
	 * @param round
	 * @param baseInfo
	 */
	public updateMvpInfo(round: number, guildId: number, baseInfo: List<BaseInfo_GameDef_S2C>) {
		if (this._mvpInfo.contains(round)) {
			if (this._mvpInfo.getValue(round).contains(guildId)) {
				this._mvpInfo.getValue(round).overlay(guildId, baseInfo);
			} else {
				this._mvpInfo.getValue(round).add(guildId, baseInfo);
			}
		} else {
			this._mvpInfo.add(round, new Dictionary<number, List<BaseInfo_GameDef_S2C>>().add(guildId, baseInfo));
		}

		this.dispatchEvent(GuildWarEventType.MvpInfoUpdate, round, guildId, baseInfo);
	}

	/**
	 * 指定回合获取mvp数据
	 * @param round
	 * @returns
	 */
	public getMvpInfoByRound(round: number, guildId: number): List<BaseInfo_GameDef_S2C> | null {
		return this._mvpInfo.getValue(round)?.getValue(guildId);
	}

	/**
	 * 获取大约人数
	 * @param num
	 */
	public getAboutNum(num: number): number {
		let res = num;

		if (num >= 0 && num <= 2) {
			res = 1;
		} else if (num > 2 && num <= 7) {
			res = 5;
		} else if (num > 7 && num <= 12) {
			res = 10;
		} else if (num > 12 && num <= 15) {
			res = 14;
		}

		return res;
	}

	/**
	 * 获取该路线当前状态
	 * @param routeIndex 
	 * @returns 
	 */
	public getRouteStatueByRouteIndex(routeIndex: number): GuildWarBattleStatus {

		let curPhaseInfo = this.getCurPhaseInfo();

		if (
			!curPhaseInfo ||
			!this.myRecords ||
			curPhaseInfo.status == GuildWarStatus_Guild_Enum.GuildMatch ||
			curPhaseInfo.status == GuildWarStatus_Guild_Enum.Adjust ||
			curPhaseInfo.status == GuildWarStatus_Guild_Enum.LockTeam ||
			curPhaseInfo.status == GuildWarStatus_Guild_Enum.Relax
		) {
			// 等待战斗
			return GuildWarBattleStatus.Waiting;
		}

		if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Battle) {
			// 开始战斗
			if (curPhaseInfo.startDt == TimerManager.Ins.getServerTime()) {
				return GuildWarBattleStatus.Start;
			}

			let routeInfo = null;
			for (let i = 0, len = this.myRecords.length; i < len; i++) {
				let routeInfoTmp = this.myRecords.get(i);
				if (routeInfoTmp.index == routeIndex) {
					routeInfo = routeInfoTmp;
					break;
				}
			}

			if (!routeInfo) {
				// 找不到该路信息，等待战斗
				return GuildWarBattleStatus.Waiting;
			} else {
				let lastBattleRecord = routeInfo.records?.get(routeInfo.records?.length - 1);
				if (!lastBattleRecord || TimerManager.Ins.getServerTime() >= lastBattleRecord?.battleDt) {
					// 战斗打完了，但还未结算
					return GuildWarBattleStatus.FightEnd;
				} else {
					// 战斗中
					return GuildWarBattleStatus.Fighting;
				}
			}

		} else if (curPhaseInfo.status == GuildWarStatus_Guild_Enum.Account) {
			// 战斗结算了
			return GuildWarBattleStatus.Over;
		}
	}

	/**
	 * 通过路线id获取自己该路线的信息
	 * @param routeIndex 
	 * @returns 
	 */
	public getMyRouteInfoByRouteIndex(routeIndex: number): RouteInfo_GuildWar_S2C | null {
		let routeInfo = null;
		for (let i = 0, len = this.self?.routes?.length || 0; i < len; i++) {
			let routeInfoTmp = this.self.routes.get(i);
			if (routeInfoTmp.index == routeIndex) {
				routeInfo = routeInfoTmp;
				break;
			}
		}
		return routeInfo;
	}


	/**
	 * 根据轮次获取轮次各个阶段数据
	 * @param round 轮次
	 * @returns 
	 */
	public getRoundDtsByRound(round: number) {
		return this._roundDts.getValue(round);
	}

	/**
	 * 通过轮次获取某个公会的对战详情信息
	 * @param guildId 
	 * @param round 
	 * @param cb 
	 */
	public getBattleDetailByRound(guildId: number, round: number, cb: (s2c: GetBattleDetailR_GuildWar_S2C) => void) {
		let c2s: GetBattleDetail_GuildWar_C2S = new GetBattleDetail_GuildWar_C2S();
		c2s.guildId = guildId;
		c2s.round = round;
		GuildWarProxy.Ins.GetBattleDetailRequest(c2s, [cb]);
	}
	//-----------------------------------------------------------------

	/////////////////////////////红点检测////////////////////////////////
	private checkSeasonArenaRed() {
		return false;
	}

	private checkGuildWarApply() {
		if (!this.isGameStart() || !this.curRoundPhaseTiemInfo || !this._self) {
			return false;
		}

		if (this._lastEnroll.guildId && this._lastEnroll.guildId != GuildModule.Ins.playerGuildDetail?.guild?.id) {
			let GuildWarEnrollDiffGuildDtLimit = Number(ConstLO.get("GuildWarEnrollDiffGuildDtLimit").constValue);
			if (this.lastEnroll.dt + GuildWarEnrollDiffGuildDtLimit > TimerManager.Ins.getServerTime()) {
				return false;
			}
		}

		let curPhaseInfo = this.getCurPhaseInfo();
		if (this.isAchieve() && curPhaseInfo?.status == GuildWarStatus_Guild_Enum.Adjust && !this._self.selfEnrolled) {
			return true;
		}

		return false;
	}
	//-----------------------------------------------------------------

	public set self(self: WarGuildEntity_GuildWar_S2C) {
		this._self = self;

		this._self?.routes?.forEach((routeInfo: RouteInfo_GuildWar_S2C) => {
			routeInfo?.entities?.forEach((entity: WarPlayerEntity_GuildWar_S2C) => {
				this.allCompetitor.overlay(entity.baseInfo.playerId, entity.baseInfo);
			});
		});

		this.dispatchEvent(GuildWarEventType.SelfGuildInfoUpdate);
		NoticeMgr.Ins.updateNotice(NoticeType.GuildWarApply);
	}

	public get self(): WarGuildEntity_GuildWar_S2C {
		return this._self;
	}

	public set lastEnroll(lastEnroll: PlayerEnrollInfo_GuildWar_S2C) {
		if (!lastEnroll) {
			return;
		}
		this._lastEnroll = lastEnroll;
	}

	public get lastEnroll() {
		return this._lastEnroll;
	}

	public set opponent(opponent: WarGuildEntity_GuildWar_S2C) {
		this._opponent = opponent;

		this._opponent?.routes?.forEach((routeInfo: RouteInfo_GuildWar_S2C) => {
			routeInfo?.entities?.forEach((entity: WarPlayerEntity_GuildWar_S2C) => {
				this.allCompetitor.overlay(entity.baseInfo.playerId, entity.baseInfo);
			});
		});

		this.dispatchEvent(GuildWarEventType.OpponentInfoUpdate);
	}

	public get opponent(): WarGuildEntity_GuildWar_S2C {
		return this._opponent;
	}

	public set zoneInfo(zoneInfo: WarZoneInfo_GuildWar_S2C) {
		this._zoneInfo = zoneInfo;

		if (!this.isGameStart()) {
			for (let i = 1; i <= 3; i++) {
				console.log("更新战斗状态  " + i + "  GuildWarBattleStatus.Waiting");
				this.battleStatus.setValue(i, GuildWarBattleStatus.Waiting);
			}
		}

		this.dispatchEvent(GuildWarEventType.ZoneInfoUpdate);
	}

	public get zoneInfo() {
		return this._zoneInfo;
	}

	public set myRecords(myRecords: List<RouteBattleRecord_GuildWar_S2C>) {
		myRecords == null ? (myRecords = new List<RouteBattleRecord_GuildWar_S2C>()) : myRecords;
		this._myRecords.clear();
		myRecords.forEach((routeInfo: RouteBattleRecord_GuildWar_S2C) => {
			this._myRecords.add(routeInfo.index, routeInfo);

			// TODO 
			// let addTime = 15;
			// routeInfo?.records?.map((info: BattleRecord_GuildWar_S2C, index) => {
			// 	if (routeInfo.index == 1) {
			// 		info.battleDt = TimerManager.Ins.getServerTime() + ((index + 1) * addTime);
			// 	} else if (routeInfo.index == 2) {
			// 		info.battleDt = TimerManager.Ins.getServerTime() + ((index + 1) * (addTime * 1.3));
			// 	} else {
			// 		info.battleDt = TimerManager.Ins.getServerTime() + ((index + 1) * (addTime * 1.6));
			// 	}
			// })

			routeInfo?.records?.sort((pre: BattleRecord_GuildWar_S2C, next: BattleRecord_GuildWar_S2C) => {
				return pre.battleDt - next.battleDt;
			});
		});
	}

	public get myRecords() {
		return this._myRecords.getValues();
	}

	public set guildInfos(guildInfos: List<GuildBaseInfo_GameDef_S2C>) {
		guildInfos == null ? (guildInfos = new List<GuildBaseInfo_GameDef_S2C>()) : guildInfos;
		this._guildInfos.clear();
		guildInfos.forEach((guildInfo: GuildBaseInfo_GameDef_S2C) => {
			this._guildInfos.add(guildInfo.id, guildInfo);
		});
	}

	public get guildInfos() {
		return this._guildInfos.getValues();
	}

	public set roundBattleInfos(roundBattleInfos: List<RoundBattleInfo_GuildWar_S2C>) {
		roundBattleInfos == null ? (roundBattleInfos = new List<RoundBattleInfo_GuildWar_S2C>()) : roundBattleInfos;
		this._roundBattleInfos = roundBattleInfos;
		this._roundBattleInfos.sort((pre: RoundBattleInfo_GuildWar_S2C, next: RoundBattleInfo_GuildWar_S2C) => {
			return pre.round - next.round;
		});
	}

	public get roundBattleInfos() {
		return this._roundBattleInfos;
	}

	public set roundDts(roundDts: List<RoundStatusInfo_GuildWar_S2C>) {
		// TODO 
		// let serverTimePlug = TimerManager.Ins.getServerTime() + 30;
		// roundDts.forEach((dtInfo: RoundStatusInfo_GuildWar_S2C) => {
		// 	for (let i = 0, len = dtInfo.sInfos.length; i < len; i++) {
		// 		let info = dtInfo.sInfos.get(i);
		// 		if (info.status == GuildWarStatus_Guild_Enum.LockTeam) {
		// 			info.endDt = serverTimePlug;
		// 		} else if (info.status == GuildWarStatus_Guild_Enum.Battle) {
		// 			info.startDt = serverTimePlug;
		// 		}
		// 	}
		// });

		roundDts.forEach((dtInfo: RoundStatusInfo_GuildWar_S2C) => {
			dtInfo.sInfos.sort((pre: StatusInfo_GuildWar_S2C, next: StatusInfo_GuildWar_S2C) => {
				return pre.status - next.status;
			});

			this._roundDts.add(dtInfo.roundNum, dtInfo);
		});

		NoticeMgr.Ins.updateNotice(NoticeType.GuildWarApply);
	}

	public get roundDts() {
		return this._roundDts.getValues();
	}

	public get curRoundPhaseTiemInfo(): RoundStatusInfo_GuildWar_S2C {
		if (!this._roundDts) {
			return null;
		}

		let curServerTime = TimerManager.Ins.getServerTime();
		let dtInfo: RoundStatusInfo_GuildWar_S2C = null;
		for (let i = 1, len01 = this._roundDts.length; i <= len01; i++) {
			let dtInfoTmp = this._roundDts.getValue(i);
			if (curServerTime >= dtInfoTmp.sInfos.get(0).startDt && curServerTime < dtInfoTmp.sInfos.get(dtInfoTmp.sInfos.length - 1).endDt) {
				dtInfo = dtInfoTmp;
				break;
			}

			if (dtInfo) {
				break;
			}
		}

		if (!dtInfo) {
			// 跨大轮的时候客户端先伪造阶段时间数据
			let GuildWarRoundNum = Number(ConstLO.get("GuildWarRoundNum").constValue);
			let lastRound = this._roundDts.getValue(GuildWarRoundNum);
			if (lastRound && curServerTime >= lastRound.sInfos.get(lastRound.sInfos.length - 1).endDt) {
				dtInfo = {
					roundNum: 1,
					sInfos: new List<StatusInfo_GuildWar_S2C>().add({
						status: GuildWarStatus_Guild_Enum.Close,
						startDt: lastRound.sInfos.get(lastRound.sInfos.length - 1).endDt,
						endDt: lastRound.sInfos.get(lastRound.sInfos.length - 1).endDt + 42600, // 23:50
					}),
				};
			}
		}

		return dtInfo;
	}

	public set zmInfo(zmInfo: ZhaoMingInfo_GuildWar_S2C) {
		this._zmInfo = zmInfo;

		this.dispatchEvent(GuildWarEventType.ZmInfoUpdate);
	}

	public get zmInfo(): ZhaoMingInfo_GuildWar_S2C {
		return this._zmInfo;
	}
}
