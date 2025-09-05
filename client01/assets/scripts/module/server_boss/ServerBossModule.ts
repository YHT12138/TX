import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { List } from "../../extension/basecore/List";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleModule } from "../battle/BattleModule";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { RankModule } from "../rank/RankModule";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { TimerManager } from "../../core/manager/TimerManager";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { RankShowRewardDataInfo } from "../rank/components/RankShowRewardDataComponent";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ServerBossType } from "./types/ServerBossType";
import { TrialBossNewRecordView } from "../trial_boss/TrialBossNewRecordView";
import { TrialBossChallSuccView } from "../trial_boss/TrialBossChallSuccView";
import { TrialBossMainView } from "../trial_boss/TrialBossMainView";
import { TrialBossBattleShellView } from "../trial_boss/TrialBossBattleShellView";
import { ServerBossProxy } from "../../proxy/proxy/ServerBossProxy";
import { ServerBossGuild_ServerBoss_S2C, ServerBossInfo_ServerBoss_S2C, ServerBossPlayer_ServerBoss_S2C } from "../../proxy/proto/ServerBossProto";
import { ServerBossBossLO } from "../../config/ServerBossBossLO";
import { ServerBossTargetLO } from "../../config/ServerBossTargetLO";
import { TrialBossMainViewVo } from "../trial_boss/vos/TrialBossMainViewVo";
import { TrialBossChallSuccViewVo } from "../trial_boss/vos/TrialBossChallSuccViewVo";
import { GuildModule } from "../guild/GuildModule";
import { GuildModuleEventType } from "../guild/types/GuildModuleEventType";

@RefClass
@MVCRegister
export class ServerBossModule extends BaseModule<ServerBossType> {
	public static readonly BATTLE_DT = "BATTLE_DT";

	private static _instance: ServerBossModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!ServerBossModule._instance) {
			ServerBossModule._instance = new ServerBossModule();
		}
		return ServerBossModule._instance;
	}

	onEnterGame() {
		this.calCfgTime();

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ServerBoss, false).allow && this.isOpen()) {
			ServerBossProxy.Ins.GetServerBossInfoRequest([]);
		}

		//  战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this.openSeasonArenaMainView.bind(this);
		newBattleConfig.name = i18n("世界boss");
		newBattleConfig.openView = this.openBattleView.bind(this);
		newBattleConfig.closeView = this.closeBattleView.bind(this);
		newBattleConfig.viewPrefab = "trial_boss/prefabs/view/trial_boss_battle_view";

		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeServerBoss, newBattleConfig);

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeServerBoss, this.battleRecived, this);
		BattleModule.Ins.addListener(BattleModuleEventType.CustomResultView, this._onCustomResultViewHandler, this);
		GuildModule.Ins.addListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdateHandler, this);

		//  注册红点
		NoticeMgr.Ins.registerCB(NoticeType.ServerBoss, this.checkSeasonArenaRed, this);

		ServerBossTargetLO.store.foreach((code: number, cfg: ServerBossTargetLO) => {
			if (this._cfgStore.contains(cfg.bossCode)) {
				this._cfgStore.getValue(cfg.bossCode).add(cfg);
			} else {
				this._cfgStore.add(cfg.bossCode, new List<ServerBossTargetLO>().add(cfg));
			}
		});
	}

	onExitGame() {
		BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeServerBoss);

		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeServerBoss, this.battleRecived, this);
		BattleModule.Ins.removeListener(BattleModuleEventType.CustomResultView, this._onCustomResultViewHandler, this);
		GuildModule.Ins.removeListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdateHandler, this);

		NoticeMgr.Ins.removeCB(NoticeType.ServerBoss);

		// 清除数据
		this._info = null;
		this._guildInfo = null;
		this._bossInfo = null;
		this._isNewRecord = false;
		this._battleUuid = "";
		this.isFighting = false;
		this._cfgStore?.clear();
		this.restTimeCfg.length = 0;
		this.startTimeCfg.length = 0;
	}

	onLoad() {}

	onUpdateData(): void {
		this.calCfgTime();
		this._onOnNewDayPushHandler();
	}

	/////////////////////////////事件监听////////////////////////////////

	/**
	 * 监听挂机数据更新
	 */
	private ChallengeInfoUpdate() {
		if (this._info) {
			return;
		}
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ServerBoss, false).allow && this.isOpen()) {
			ServerBossProxy.Ins.GetServerBossInfoRequest([]);
		}
	}

	/**
	 * 跨天
	 */
	private _onOnNewDayPushHandler() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ServerBoss, false).allow && this.isOpen()) {
			ServerBossProxy.Ins.GetServerBossInfoRequest([]);
		}
	}

	/**
	 * 打开自定义战斗结算界面
	 * @param target
	 * @param args
	 */
	private _onCustomResultViewHandler(target: BattleModule, args: [string]) {
		let uuid = args[0];
		let battleUuid = ServerBossModule.Ins.battleUuid;
		if (!battleUuid || battleUuid != uuid) {
			return;
		}

		let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeServerBoss);
		if (runtime.isFocus) {
			return;
		}

		if (ServerBossModule.Ins.isNewRecord) {
			let viewVo = new TrialBossChallSuccViewVo();
			viewVo.module = MODULE_Common_Enum.ServerBoss;
			UIMgr.Ins.open(TrialBossNewRecordView, UILayerType.View, viewVo);
		} else {
			let viewVo = new TrialBossChallSuccViewVo();
			viewVo.module = MODULE_Common_Enum.ServerBoss;
			UIMgr.Ins.open(TrialBossChallSuccView, UILayerType.View, viewVo);
		}
	}

	private _onGuildPlayerGuildUpdateHandler() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ServerBoss, false).allow && this.isOpen()) {
			ServerBossProxy.Ins.GetServerBossInfoRequest([]);
		}
	}

	/**
	 * 打开世界boss主界面
	 */
	private openSeasonArenaMainView() {
		if (!UIMgr.Ins.isOpen(TrialBossMainView)) {
			UIMgr.Ins.closeByLayerType(UILayerType.View);
			let vo: TrialBossMainViewVo = new TrialBossMainViewVo();
			vo.module = MODULE_Common_Enum.ServerBoss;
			UIMgr.Ins.open(TrialBossMainView, UILayerType.FullScreen, vo);
		}
	}

	public closeBattleView() {
		UIMgr.Ins.close(TrialBossBattleShellView);
	}

	public openBattleView() {
		UIMgr.Ins.open(TrialBossBattleShellView, UILayerType.Battle);
	}

	private battleRecived(target: any, args: any[]) {
		let uuid = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (battleVo.battleType != EBattleType_Battle_Enum.EBattleTypeServerBoss) {
			return;
		}

		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeServerBoss);
	}

	//-----------------------------------------------------------------

	/////////////////////////////变量、常量生命////////////////////////////////
	// 开始时间配置
	public restTimeCfg = [];
	public startTimeCfg = [];
	// 玩法基本信息
	private _info: ServerBossPlayer_ServerBoss_S2C = null;
	// 公会基本信息
	private _guildInfo: ServerBossGuild_ServerBoss_S2C;
	// boss信息
	private _bossInfo: ServerBossInfo_ServerBoss_S2C;
	// 上一场战斗是否打出新纪录
	private _isNewRecord: boolean = false;
	// 当前战斗uuid
	private _battleUuid: string = "";
	// 是否正在战斗中
	public isFighting: boolean = false;
	// 预处理 bossTarget 配置
	private _cfgStore: Dictionary<number, List<ServerBossTargetLO>> = new Dictionary<number, List<ServerBossTargetLO>>();
	// 上一场战斗新达成多少阶段
	private _achieveNum: number = 0;
	//-----------------------------------------------------------------

	/////////////////////////////对外接口////////////////////////////////
	/**获取挂机奖励展示数据 */
	public getShowRewardList() {
		let dataList: Array<RankShowRewardDataInfo> = [];

		let curBossCfg: ServerBossBossLO = ServerBossBossLO.get(this._bossInfo.code);

		if (!curBossCfg) {
			return dataList;
		}

		let curDayTargetCfg: List<ServerBossTargetLO> = new List<ServerBossTargetLO>();
		ServerBossTargetLO.store.foreach((code: number, cfg: ServerBossTargetLO) => {
			if (cfg.bossCode == curBossCfg.code) {
				curDayTargetCfg.add(cfg);
			}
		});

		curDayTargetCfg.forEach((cfg: ServerBossTargetLO) => {
			let rewards: Array<{ code: number; type: number; num: number }> = [];
			cfg.reward.entites.forEach((loader: IEntityDataLoader) => {
				let rewardTemp: { code: number; type: number; num: number } = { code: loader.code, type: loader.type, num: loader.num };
				rewards.push(rewardTemp);
			});

			let data: RankShowRewardDataInfo = {
				targetDesc: `${NumberFormatUtils.formatNumStyle1(cfg.hurt)}`,
				rewards: rewards,
				additionData: { code: cfg.hurt },
				isReceive: false,
			};
			dataList.push(data);
		});

		dataList.sort((itemA, itemB) => {
			return itemA.additionData.hurt - itemB.additionData.hurt;
		});

		return dataList;
	}

	public getServerBossTragetCfgByBossCode(code: number) {
		return this._cfgStore.getValue(code);
	}

	public calCfgTime() {
		this.restTimeCfg.length = 0;
		let ServerBossShowTimeConfig = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.ServerBossShow).timeConfig);
		ServerBossShowTimeConfig.forEach((timeCfg) => {
			let ret = TimerManager.Ins.checkIsOpen_FormatA(timeCfg);
			this.restTimeCfg.push(ret);
		});

		this.startTimeCfg.length = 0;
		let ServerBossTimeConfig = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.ServerBoss).timeConfig);
		ServerBossTimeConfig.forEach((timeCfg) => {
			let ret = TimerManager.Ins.checkIsOpen_FormatA(timeCfg);
			this.startTimeCfg.push(ret);
		});
	}

	//-----------------------------------------------------------------

	/////////////////////////////对内接口////////////////////////////////
	private isOpen() {
		let isOpen = false;
		for (let i = 0, len = this.restTimeCfg.length; i < len; i++) {
			let cfg = this.restTimeCfg[i];
			if (cfg["isOpen"] == true) {
				isOpen = true;
				break;
			}
		}

		return isOpen;
	}

	//-----------------------------------------------------------------

	/////////////////////////////红点检测////////////////////////////////
	private checkSeasonArenaRed() {
		// let battleDt: { battleDt: number } = UserCacheMgr.Ins.getData(ServerBossModule.BATTLE_DT);

		// if (!battleDt) {
		// 	return true;
		// }

		// let leftTime = TimerManager.Ins.getLeftTime2(battleDt.battleDt, [24, 0, 0]);
		// if (TimerManager.Ins.getServerTime() > battleDt.battleDt + leftTime) {
		// 	return true;
		// }

		if (!GuildModule.Ins.isJoinGuild() || !this._info || this._guildInfo?.warId == 0) {
			return false;
		}

		let startTimeCfg = [];
		let ServerBossTimeConfig = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.ServerBoss).timeConfig);
		ServerBossTimeConfig.forEach((timeCfg) => {
			let ret = TimerManager.Ins.checkIsOpen_FormatA(timeCfg);
			startTimeCfg.push(ret);
		});

		for (let i = 0, len = startTimeCfg.length; i < len; i++) {
			let cfg = startTimeCfg[i];
			if (cfg["isOpen"] == true) {
				break;
			}
			if (i == len - 1) {
				return false;
			}
		}

		if (this.info.times > 0) {
			return true;
		}

		// if (!this._guildInfo || !this._bossInfo) {
		// 	return false;
		// }

		// let curTargetCfg = this.getServerBossTragetCfgByBossCode(this.bossInfo.code);
		// for (let i = 0, len = curTargetCfg.length; i < len; i++) {
		// 	let cfg: ServerBossTargetLO = curTargetCfg.get(i);
		// 	if (this._guildInfo.maxHurt > cfg.hurt && this._info.targeted.indexOf(cfg.code) == -1) {
		// 		return true;
		// 	}
		// }
		return false;
	}
	//-----------------------------------------------------------------

	public set info(info: ServerBossPlayer_ServerBoss_S2C) {
		// if (this._info && info.maxHurt > this._info.maxHurt) {
		// 	this._isNewRecord = true;
		// } else {
		// 	this._isNewRecord = false;
		// }
		if (this._info && info.maxHurt > this._info.maxHurt) {
			this._isNewRecord = true;
			if (info.targeted.length > this._info.targeted.length) {
				this._achieveNum = info.targeted.length - this._info.targeted.length;
			} else {
				this._achieveNum = 0;
			}
		} else {
			this._isNewRecord = false;
		}

		this._info = info;
		NoticeMgr.Ins.updateNotice(NoticeType.ServerBoss);
		RankModule.Ins.clearLocalRankList(RankingType_Ranking_Enum.RankingTypePlayerServerBossHurt);
		this.dispatchEvent(ServerBossType.InfoUpdate);
	}

	public get info() {
		return this._info;
	}

	public set guildInfo(guildInfo: ServerBossGuild_ServerBoss_S2C) {
		this._guildInfo = guildInfo;

		NoticeMgr.Ins.updateNotice(NoticeType.ServerBoss);
		RankModule.Ins.clearLocalRankList(RankingType_Ranking_Enum.RankingTypeGuildServerBossHurt);
		this.dispatchEvent(ServerBossType.InfoUpdate);
	}

	public get guildInfo() {
		return this._guildInfo;
	}

	public set bossInfo(bossInfo: ServerBossInfo_ServerBoss_S2C) {
		this._bossInfo = bossInfo;

		NoticeMgr.Ins.updateNotice(NoticeType.ServerBoss);
	}

	public get bossInfo(): ServerBossInfo_ServerBoss_S2C {
		return this._bossInfo;
	}

	public get isNewRecord() {
		return this._isNewRecord;
	}
	public set isNewRecord(isNewRecord: boolean) {
		this._isNewRecord = isNewRecord;
	}

	public get battleUuid() {
		return this._battleUuid;
	}
	public set battleUuid(battleUuid: string) {
		this._battleUuid = battleUuid;
	}

	public get achieveNum() {
		return this._achieveNum;
	}
	public set achieveNum(achieveNum: number) {
		this._achieveNum = achieveNum;
	}
}
