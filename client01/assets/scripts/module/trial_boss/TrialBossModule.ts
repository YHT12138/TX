import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { TrialBossType } from "./types/TrialBossType";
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
import { TrialBossProxy } from "../../proxy/proxy/TrialBossProxy";
import { TrialBossPlayer_TrialBoss_S2C } from "../../proxy/proto/TrialBossProto";
import { TrialBossMainView } from "./TrialBossMainView";
import { TimerManager } from "../../core/manager/TimerManager";
import { TrialBossBossLO } from "../../config/TrialBossBossLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { RankShowRewardDataInfo } from "../rank/components/RankShowRewardDataComponent";
import { TrialBossTargetLO } from "../../config/TrialBossTargetLO";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { TrialBossBattleShellView } from "./TrialBossBattleShellView";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { TrialBossNewRecordView } from "./TrialBossNewRecordView";
import { TrialBossChallSuccView } from "./TrialBossChallSuccView";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { TrialBossMainViewVo } from "./vos/TrialBossMainViewVo";
import { TrialBossChallSuccViewVo } from "./vos/TrialBossChallSuccViewVo";
import { TrialBossNewRecordViewVo } from "./vos/TrialBossNewRecordViewVo";
import { GameMgr } from "../../core/manager/GameMgr";
import { JumpMgr } from "../../core/manager/JumpMgr";

@RefClass
@MVCRegister
export class TrialBossModule extends BaseModule<TrialBossType> {
	public static readonly BATTLE_DT = "BATTLE_DT";

	private static _instance: TrialBossModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!TrialBossModule._instance) {
			TrialBossModule._instance = new TrialBossModule();
		}
		return TrialBossModule._instance;
	}

	onEnterGame() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.TrialBoss, false).allow) {
			TrialBossProxy.Ins.GetTrialBossInfoRequest([]);
		}

		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.TrialBoss, this.openSeasonArenaMainView);
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ServerBoss, this.openSeasonArenaMainView1);
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ProfBoss, this.openSeasonArenaMainView2);



		//  战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this.openSeasonArenaMainView.bind(this);
		newBattleConfig.name = i18n("野外boss");
		newBattleConfig.openView = this.openBattleView.bind(this);
		newBattleConfig.closeView = this.closeBattleView.bind(this);
		newBattleConfig.viewPrefab = "trial_boss/prefabs/view/trial_boss_battle_view";

		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeTrialBoss, newBattleConfig);

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeHangUpSystem, this.battleRecived, this);
		BattleModule.Ins.addListener(BattleModuleEventType.CustomResultView, this._onCustomResultViewHandler, this);

		//  注册红点
		NoticeMgr.Ins.setChildType(NoticeType.trailBoss, [NoticeType.ServerBoss, NoticeType.ProfBoss]);
		NoticeMgr.Ins.registerCB(NoticeType.trailBoss, this.checkSeasonArenaRed, this);

		TrialBossTargetLO.store.foreach((code: number, cfg: TrialBossTargetLO) => {
			if (this._cfgStore.contains(cfg.bossCode)) {
				this._cfgStore.getValue(cfg.bossCode).add(cfg);
			} else {
				this._cfgStore.add(cfg.bossCode, new List<TrialBossTargetLO>().add(cfg));
			}
		});
	}

	onExitGame() {
		BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeTrialBoss);

		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeHangUpSystem, this.battleRecived, this);
		BattleModule.Ins.removeListener(BattleModuleEventType.CustomResultView, this._onCustomResultViewHandler, this);

		NoticeMgr.Ins.removeCB(NoticeType.trailBoss);

		// 清除数据
		this._info = null;
		this._isNewRecord = false;
		this._achieveNum = 0;
		this._battleUuid = "";
		this._curBossCfg = undefined;
		this._cfgStore?.clear();
	}

	onLoad() { }

	onUpdateData(): void {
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
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.TrialBoss, false).allow) {
			TrialBossProxy.Ins.GetTrialBossInfoRequest([]);
		}
	}

	/**
	 * 跨天
	 */
	private _onOnNewDayPushHandler() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.TrialBoss, false).allow) {
			TrialBossProxy.Ins.GetTrialBossInfoRequest([]);
		}
	}

	/**
	 * 打开自定义战斗结算界面
	 * @param target
	 * @param args
	 */
	private _onCustomResultViewHandler(target: BattleModule, args: [string]) {
		let uuid = args[0];
		let battleUuid = TrialBossModule.Ins.battleUuid;
		if (!battleUuid || battleUuid != uuid) {
			return;
		}

		let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeTrialBoss);
		if (runtime.isFocus) {
			return;
		}

		if (TrialBossModule.Ins.isNewRecord) {
			let viewVo = new TrialBossNewRecordViewVo();
			viewVo.module = MODULE_Common_Enum.TrialBoss;
			UIMgr.Ins.open(TrialBossNewRecordView, UILayerType.View, viewVo);
		} else {
			let viewVo = new TrialBossChallSuccViewVo();
			viewVo.module = MODULE_Common_Enum.TrialBoss;
			UIMgr.Ins.open(TrialBossChallSuccView, UILayerType.View, viewVo);
		}
	}

	/**
	 * 野外boss
	 */
	private openSeasonArenaMainView() {
		if (!UIMgr.Ins.isOpen(TrialBossMainView)) {
			UIMgr.Ins.closeByLayerType(UILayerType.View);
			let vo: TrialBossMainViewVo = new TrialBossMainViewVo();
			vo.module = MODULE_Common_Enum.TrialBoss;
			UIMgr.Ins.open(TrialBossMainView, UILayerType.FullScreen, vo);
		}
	}

	/**
	 * 秘境boss
	 */
	private openSeasonArenaMainView2() {
		if (!UIMgr.Ins.isOpen(TrialBossMainView)) {
			UIMgr.Ins.closeByLayerType(UILayerType.View);
			let vo: TrialBossMainViewVo = new TrialBossMainViewVo();
			vo.module = MODULE_Common_Enum.ProfBoss;
			UIMgr.Ins.open(TrialBossMainView, UILayerType.FullScreen, vo);
		}
	}


	/**
	 * 世界boss
	 */
	private openSeasonArenaMainView1() {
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
		console.trace("打开战斗界面");
		UIMgr.Ins.open(TrialBossBattleShellView, UILayerType.Battle);
	}

	private battleRecived(target: any, args: any[]) {
		let uuid = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (battleVo.battleType != EBattleType_Battle_Enum.EBattleTypeTrialBoss) {
			return;
		}

		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeTrialBoss);
	}

	//-----------------------------------------------------------------

	/////////////////////////////变量、常量生命////////////////////////////////
	// 玩法基本信息
	private _info: TrialBossPlayer_TrialBoss_S2C = null;
	// 上一场战斗是否打出新纪录
	private _isNewRecord: boolean = false;
	// 上一场战斗新达成多少阶段
	private _achieveNum: number = 0;
	// 当前战斗uuid
	private _battleUuid: string = "";
	// 当前boss配置
	private _curBossCfg: TrialBossBossLO = undefined;
	// 预处理 bossTarget 配置
	private _cfgStore: Dictionary<number, List<TrialBossTargetLO>> = new Dictionary<number, List<TrialBossTargetLO>>();
	// 是否正在战斗中
	public isFighting: boolean = false;
	//-----------------------------------------------------------------

	/////////////////////////////对外接口////////////////////////////////
	/**获取挂机奖励展示数据 */
	public getShowRewardList() {
		let dataList: Array<RankShowRewardDataInfo> = [];

		let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
		let curBossCfg: TrialBossBossLO = null;
		let entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.TrialBoss).timeConfig);
		if (entranceTime[0][2].indexOf(curDay) > -1) {
			curBossCfg = TrialBossBossLO.get(curDay);
		}

		if (!curBossCfg) {
			return dataList;
		}

		let curDayTargetCfg: List<TrialBossTargetLO> = new List<TrialBossTargetLO>();
		TrialBossTargetLO.store.foreach((code: number, cfg: TrialBossTargetLO) => {
			if (cfg.bossCode == curBossCfg.code) {
				curDayTargetCfg.add(cfg);
			}
		});

		curDayTargetCfg.forEach((cfg: TrialBossTargetLO) => {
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

	public getTrialBossTragetCfgByBossCode(code: number) {
		return this._cfgStore.getValue(code);
	}

	//-----------------------------------------------------------------

	/////////////////////////////对内接口////////////////////////////////
	//-----------------------------------------------------------------

	/////////////////////////////红点检测////////////////////////////////
	private checkSeasonArenaRed() {
		let battleDt: { battleDt: number } = UserCacheMgr.Ins.getData(TrialBossModule.BATTLE_DT);

		if (!battleDt) {
			return true;
		}

		let leftTime = TimerManager.Ins.getLeftTime2(GameMgr.Ins.changeLocalTime(GameMgr.Ins.changeLocalTime), [24, 0, 0]);
		if (TimerManager.Ins.getServerTime() > battleDt.battleDt + leftTime) {
			return true;
		}

		return false;
	}
	//-----------------------------------------------------------------

	public set info(info: TrialBossPlayer_TrialBoss_S2C) {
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
		NoticeMgr.Ins.updateNotice(NoticeType.trailBoss);
		RankModule.Ins.clearLocalRankList(RankingType_Ranking_Enum.RankingTypeTrialBossHurt);
		this.dispatchEvent(TrialBossType.InfoUpdate);
	}

	public get info() {
		return this._info;
	}

	public get isNewRecord() {
		return this._isNewRecord;
	}
	public set isNewRecord(isNewRecord: boolean) {
		this._isNewRecord = isNewRecord;
	}

	public get achieveNum() {
		return this._achieveNum;
	}
	public set achieveNum(achieveNum: number) {
		this._achieveNum = achieveNum;
	}

	public get battleUuid() {
		return this._battleUuid;
	}
	public set battleUuid(battleUuid: string) {
		this._battleUuid = battleUuid;
	}

	public get curBossCfg(): TrialBossBossLO {
		return this._curBossCfg;
	}

	public set curBossCfg(curBossCfg: TrialBossBossLO) {
		this._curBossCfg = curBossCfg;
	}
}
