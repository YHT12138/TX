import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { SeasonArenaType } from "./types/SeasonArenaType";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { PlayerModule } from "../player/PlayerModule";
import { List } from "../../extension/basecore/List";
import { SeasonArenaProxy } from "../../proxy/proxy/SeasonArenaProxy";
import { SChalInfo_SeasonArena_S2C, SSeasonArenaInfo_SeasonArena_S2C } from "../../proxy/proto/SeasonArenaProto";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleModule } from "../battle/BattleModule";
import { UIMgr } from "../../core/manager/UIMgr";
import { SeasonArenaMainView } from "./SeasonArenaMainView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleRecord_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { RankModule } from "../rank/RankModule";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { ConstLO } from "../../config/ConstLO";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { BagModule } from "../bag/BagModule";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { CommonEntranceView } from "../entrance/CommonEntranceView";
import { BattleResultView } from "../battle/view/BattleResultView";
import { SeasonBattleExtInfo } from "./types/SeasonBattleExtInfo";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { CreepLO } from "../../config/CreepLO";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { CommonModule } from "../common/CommonModule";

@RefClass
@MVCRegister
export class SeasonArenaModule extends BaseModule<SeasonArenaType> {
	private static _instance: SeasonArenaModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!SeasonArenaModule._instance) {
			SeasonArenaModule._instance = new SeasonArenaModule();
		}
		return SeasonArenaModule._instance;
	}

	onEnterGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.SeasonArena, this.jumpToSeasonArenaView);

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SeasonArena, false).allow) {
			SeasonArenaProxy.Ins.GetSeasonArenaInfoRequest([]);
			SeasonArenaProxy.Ins.RefreshRequest([]);
		}

		// start 战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this.openSeasonArenaMainView.bind(this);
		newBattleConfig.name = i18n("竞技场");
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeSeasonArena, newBattleConfig);
		// end

		PlayerModule.Ins.addListener(PlayerModuleEventType.LevelUp, this.onPLayerLevelUp, this);
		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);

		// start 注册红点
		NoticeMgr.Ins.setChildType(NoticeType.ArenaMain, [NoticeType.seasonArena]);
		NoticeMgr.Ins.registerCB(NoticeType.seasonArena, this.checkSeasonArenaRed, this, MODULE_Common_Enum.SeasonArena);
		// end 注册红点

		// 挑战消耗
		let SeasonArenaChallengeCosts: Array<Array<number>> = JSON.parse(ConstLO.get("SeasonArenaChallengeCosts").constValue);
		this.costLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(SeasonArenaChallengeCosts[0][0], SeasonArenaChallengeCosts[0][1]);
		if (this.costLoader) {
			BagModule.Ins.addItemListen(this.costLoader.code, this._onCostUpdate, this);
		} else {
			this.log("找不到竞技场挑战消耗配置！！！");
		}
	}

	onExitGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.SeasonArena, this.jumpToSeasonArenaView);

		PlayerModule.Ins.removeListener(PlayerModuleEventType.LevelUp, this.onPLayerLevelUp, this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeSeasonArena);

		NoticeMgr.Ins.removeCB(NoticeType.seasonArena);
		if (this.costLoader) {
			BagModule.Ins.removeItemListen(this.costLoader.code, this._onCostUpdate, this);
			this.costLoader = null;
		}

		this._info = null;
		this._chalList = null;
		this._records = null;
		this.isSkipBatle = false;
		this.costLoader = null;
		this.extInfo = null;
		this.fighting = false;
		this._useCreepCfgLastDt = 0;
		if (this._cfgTimer > 0) {
			TimeMgr.Ins.remove(this._cfgTimer);
			this._cfgTimer = -1;
		}
	}

	onLoad() { }

	onUpdateData(): void {
		this._onOnNewDayPushHandler();
	}

	/////////////////////////////事件监听////////////////////////////////
	private jumpToSeasonArenaView() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);
		UIMgr.Ins.open(SeasonArenaMainView, UILayerType.FullScreen);
	}

	/**
	 * 升级
	 */
	private onPLayerLevelUp() {
		if (this._info) {
			return;
		}
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SeasonArena, false).allow) {
			SeasonArenaProxy.Ins.GetSeasonArenaInfoRequest([]);
			SeasonArenaProxy.Ins.RefreshRequest([]);
		}
	}

	/**
	 * 监听挂机数据更新
	 */
	private ChallengeInfoUpdate() {
		if (this._info) {
			return;
		}
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SeasonArena, false).allow) {
			SeasonArenaProxy.Ins.GetSeasonArenaInfoRequest([]);
			SeasonArenaProxy.Ins.RefreshRequest([]);
		}
	}

	/**
	 * 跨天
	 */
	private _onOnNewDayPushHandler() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SeasonArena, false).allow) {
			SeasonArenaProxy.Ins.GetSeasonArenaInfoRequest([]);
			SeasonArenaProxy.Ins.RefreshRequest([]);
		}
	}

	/**
	 * 打开竞技场主界面
	 */
	private openSeasonArenaMainView() {
		if (!UIMgr.Ins.isOpen(SeasonArenaMainView)) {
			UIMgr.Ins.closeByLayerType(UILayerType.View);
			UIMgr.Ins.close(CommonEntranceView);
			UIMgr.Ins.open(SeasonArenaMainView, UILayerType.FullScreen);
		}
	}

	/**
	 * 消耗道具更新
	 */
	private _onCostUpdate() {
		NoticeMgr.Ins.updateNotice(NoticeType.seasonArena);
	}

	//-----------------------------------------------------------------

	/////////////////////////////变量、常量生命////////////////////////////////
	// 玩法基本信息
	private _info: SSeasonArenaInfo_SeasonArena_S2C = null;
	// 挑战列表
	private _chalList: List<SChalInfo_SeasonArena_S2C> = null;
	// 挑战记录列表
	private _records: List<BattleRecord_GameDef_S2C> = null;
	// 是否跳过战斗
	public isSkipBatle: boolean = false;
	// 挑战消耗
	public costLoader: IEntityDataLoader = null;
	// 挑战回调附带的额外信息 "{"grade":-62,"battleUuid":"6295ea553e2ded8a9d680b8f"}"
	private _extInfo: SeasonBattleExtInfo = null;
	// 战斗中
	public fighting: boolean = false;
	// 小怪表数据
	private _creepCfg: Dictionary<number, CreepLO> = new Dictionary<number, CreepLO>();
	// 配置清除定时器
	private _cfgTimer: number = -1;
	// 最后一次使用小怪配置的时间
	private _useCreepCfgLastDt: number = 0;

	//-----------------------------------------------------------------

	/////////////////////////////对外接口////////////////////////////////
	public getCreepCfg(): Dictionary<number, CreepLO> {
		if (this._creepCfg.length == 0) {
			CreepLO.store.foreach((creepCode: number, cfg: CreepLO) => {
				this._creepCfg.add(cfg.heroId, cfg);
			});
		}

		// 记录使用时间
		this._useCreepCfgLastDt = TimerManager.Ins.getServerTime();
		// 开启定时器
		if (this._cfgTimer < 0) {
			this._cfgTimer = TimeMgr.Ins.callInterval(10, () => {
				// N分钟后不使用则清除配置
				if (TimerManager.Ins.getServerTime() > this._useCreepCfgLastDt + 60 * 5) {
					this._creepCfg.clear();
					TimeMgr.Ins.remove(this._cfgTimer);
					this._cfgTimer = -1;
				}
			});
		}

		return this._creepCfg;
	}

	//-----------------------------------------------------------------

	/////////////////////////////对内接口////////////////////////////////
	private createCfgTimer() { }
	//-----------------------------------------------------------------

	/////////////////////////////红点检测////////////////////////////////
	private checkSeasonArenaRed() {
		if (!this._info) {
			return false;
		}

		if (this._info.dailyCount < 1) {
			// 今天首次免费
			return true;
		}

		// if (this.costLoader.hasNum > 0) {
		// 	// 有挑战次数
		// 	return true;
		// }

		return false;
	}
	//-----------------------------------------------------------------

	public set info(info: SSeasonArenaInfo_SeasonArena_S2C) {
		this._info = info;
		NoticeMgr.Ins.updateNotice(NoticeType.seasonArena);
		this.dispatchEvent(SeasonArenaType.InfoUpdate);
		RankModule.Ins.clearLocalRankList(RankingType_Ranking_Enum.RankingTypeSeasonArenaDaily);
	}

	public get info() {
		return this._info;
	}

	public set chalList(chalList: List<SChalInfo_SeasonArena_S2C>) {
		this._chalList = chalList;
		this.dispatchEvent(SeasonArenaType.ChalListUpdate);
	}
	public get chalList() {
		return this._chalList;
	}

	public set records(records: List<BattleRecord_GameDef_S2C>) {
		this._records = records;
		this.dispatchEvent(SeasonArenaType.RecordsUpdate);
	}
	public get records() {
		return this._records;
	}

	public set extInfo(extInfo: SeasonBattleExtInfo) {
		this._extInfo = extInfo;
		if (!this._extInfo) {
			return;
		}

		if (this.isSkipBatle && BattleModule.Ins.getBattleByUUID(this._extInfo.battleUuid)) {
			UIMgr.Ins.open(BattleResultView, UILayerType.View, { uuid: this._extInfo.battleUuid });
		}
	}

	public get extInfo() {
		return this._extInfo;
	}
}
