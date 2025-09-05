import { ChampionLO } from "../../config/ChampionLO";
import { ConstLO } from "../../config/ConstLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UnlockMgr, UnlockMgrLockType } from "../../core/utils/UnlockMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { ChallengeInfo_Champion_S2C, ChampionInfo_Champion_S2C } from "../../proxy/proto/ChampionProto";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { ChampionProxy } from "../../proxy/proxy/ChampionProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleShellView } from "../battle/view/BattleShellView";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { CommonModule } from "../common/CommonModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { RankModule } from "../rank/RankModule";
import { ChampionView } from "./ChampionView";
import { ChampionModuleEventType } from "./types/ChampionModuleEventType";

@RefClass
@MVCRegister
export class ChampionModule extends BaseModule<ChampionModuleEventType> {

	private static _ins: ChampionModule;
	public static get Ins(): ChampionModule {
		if (!this._ins) {
			this._ins = new ChampionModule();
		}
		return this._ins;
	}

	/**是否已请求过模块数据 */
	private _requiredModuleData: boolean;

	/**当前挑战关卡id */
	public curChallengeId: number;

	/**继续挑战下一关 */
	private _challengeNext: boolean = false;

	private _timer: number;
	private readonly SameChallengeMaxGetDataTimes = 3;
	private _lastChallenge = 0;
	private _tryGetDataTimes = 0;

	onLoad(): void {
		UnlockMgr.Ins.registerGetKeyFunc(UnlockMgrLockType.ChampionNum, this.getChampionNum, this)
	}

	getChampionNum() {
		return this.championInfo?.id || 0
	}

	onUpdateData(): void {
		this._requiredModuleData = false;
		this._getModuleData();
	}

	public onEnterGame(): void {
		NoticeType.makeActivityType(EActivityType_Activity_Enum.ChampionWarOrder);

		this._clear();
		this._getModuleData();

		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Champion, this._openChampionView);

		//战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this._onBattleEndReturn.bind(this);
		newBattleConfig.name = i18n("鼓屋敷");
		newBattleConfig.frameClass = 'ChampionBattleFrame';
		newBattleConfig.viewPrefab = 'champion/prefabs/gufuwuBattleView';
		newBattleConfig.getCampFightCap = (camp) => {
			return ChampionLO.get(this.curChallengeId)?.fightCapacity ?? 0;
		}
		newBattleConfig.closeView = this._closeBattleView.bind(this);
		newBattleConfig.isResultShowNextBattleBtn = this._isShowNextBattleBtn.bind(this);
		newBattleConfig.resultClickNextBattleBtnHandle = this._onNextBattleClick.bind(this);
		newBattleConfig.openView = this._openBattleView.bind(this);
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeChampion, newBattleConfig);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeChampion, this.battleStar, this);

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

		NoticeMgr.Ins.setChildType(NoticeType.TowerEntrance, [NoticeType.Champion]);
		NoticeMgr.Ins.setChildType(NoticeType.Champion, [NoticeType.ChampionChallengeTimes]);
		NoticeMgr.Ins.registerCB(NoticeType.ChampionChallengeTimes, this._checkChampionRed, this, MODULE_Common_Enum.Champion);

		this._lastChallenge = 0;
		this._tryGetDataTimes = 0;
		this._clearTimer();
		this._timer = TimeMgr.Ins.callInterval(1, this._onTimeUpdate.bind(this));
	}

	public onExitGame(): void {
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Champion, this._openChampionView);
		BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeChampion);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeChampion, this.battleStar, this);

		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

		this._clearTimer();
	}

	private _clear(): void {
		this._requiredModuleData = false;
		this._championInfo = undefined;
	}

	private _clearTimer(): void {
		if (this._timer) {
			TimeMgr.Ins.remove(this._timer);
		}
	}

	private _onTimeUpdate(): void {
		let info = this.championInfo;
		if (info) {
			let curCanChallengeNum = info.challengeInfo?.count ?? 0;
			if (curCanChallengeNum < this.maxChallengeCount) {
				if (this._tryGetDataTimes < this.SameChallengeMaxGetDataTimes) {
					let serverTime = TimerManager.Ins.getServerTime();
					let lrcd = info.challengeInfo?.lRCD ?? 0;
					let left = this.championRecoveryCD - (serverTime - lrcd);
					if (left < 0) {
						let curChallenge = info.challengeInfo?.count ?? 0;
						if (this._lastChallenge == curChallenge) {
							this._tryGetDataTimes++;
						} else {
							this._lastChallenge = curChallenge;
							this._tryGetDataTimes = 0;
						}
						this._requiredModuleData = false;
						this._getModuleData();
					}
				}
			}
		}
	}

	private _getModuleData(): void {
		if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Champion, false).allow) {
			ChampionProxy.Ins.ChampionRequest([]);
			this._requiredModuleData = true;
		}
	}

	private battleStar(target: any, args: any[]) {
		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeChampion);
	}

	private _championInfo: ChampionInfo_Champion_S2C;
	public get championInfo() {
		return this._championInfo;
	}

	private _maxFloorId: number;
	public get maxFloorId() {
		if (!this._maxFloorId) {
			let allCfgs = ChampionLO.store;
			this._maxFloorId = allCfgs.getKeyByIndex(allCfgs.length - 1);
		}
		return this._maxFloorId;
	}

	/**是否已通关 */
	public get isPassAllFloor(): boolean {
		let curId = this.championInfo?.id ?? 1;
		return curId > this.maxFloorId;
	}

	/**爬塔可恢复最大挑战次数 */
	private _maxChallengeCount: number;
	public get maxChallengeCount(): number | undefined {
		if (!this._maxChallengeCount) {
			this._maxChallengeCount = +ConstLO.get("ChampionMaxCount").constValue || 10;
		}
		return this._maxChallengeCount;
	}

	/**爬塔恢复挑战次数cd */
	private _championRecoveryCD: number;
	public get championRecoveryCD(): number | undefined {
		if (!this._championRecoveryCD) {
			this._championRecoveryCD = +ConstLO.get("ChampionRecoveryCD").constValue || 1800;
		}
		return this._championRecoveryCD;
	}

	private constructor() {
		super();
	}

	public updateInfo(info: ChampionInfo_Champion_S2C): void {
		this._championInfo = info;
		UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.ChampionNum]);
		UnlockMgr.Ins.onRelateDataUpdate(UnlockMgrLockType.ChampionNum);
		this.dispatchEvent(ChampionModuleEventType.ChampionInfoUpdate);
		NoticeMgr.Ins.updateNotice(NoticeType.ChampionChallengeTimes);
		NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.ChampionWarOrder], EActivityType_Activity_Enum.ChampionWarOrder);
		RankModule.Ins.clearLocalRankList(RankingType_Ranking_Enum.RankingTypeChampion);
	}

	public updateChallengeInfo(info: ChallengeInfo_Champion_S2C): void {
		if (!this._championInfo) {
			return;
		}
		this._championInfo.challengeInfo = info;
		RankModule.Ins.clearLocalRankList(RankingType_Ranking_Enum.RankingTypeChampion);
		this.dispatchEvent(ChampionModuleEventType.ChampionInfoUpdate);
		NoticeMgr.Ins.updateNotice(NoticeType.ChampionChallengeTimes);
		NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.ChampionWarOrder], EActivityType_Activity_Enum.ChampionWarOrder);
	}

	/**检查当前是否有宝箱奖励可领取 */
	public checkCurLayerCanGet(): boolean {
		// 上一id有奖励且未领取时返回true
		let id = this.championInfo?.id ?? 1;
		id = id > this.maxFloorId ? this.maxFloorId : (id - 1);
		let result = false;
		let cfg = ChampionLO.get(id);
		if (cfg && cfg.achievementReward != "") {
			result = !this.isRewardReveiced(id);
		}
		return result;
	}

	/**判断对应关卡奖励是否已领取宝箱奖励 */
	public isRewardReveiced(id: number): boolean {
		let result = false;
		let cfg = ChampionLO.get(id);
		let targetedInfo = this.championInfo?.targeted;
		if (targetedInfo?.length) {
			for (let i = 0; i < targetedInfo.length; ++i) {
				let reward = targetedInfo.get(i);
				if (reward.id == cfg.id) {
					if (reward.num >= 1) result = true;
					break;
				}
			}
		}
		return result;
	}

	private _openChampionView() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);
		UIMgr.Ins.open(ChampionView, UILayerType.FullScreen);
	}

	private _onBattleEndReturn(): void {
		JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Champion);
	}

	private _closeBattleView(): void {
		let normalClose = true;

		if (this._challengeNext) {
			this._challengeNext = false;
			if (!this.isPassAllFloor) {
				normalClose = false;

				let curId = this.championInfo?.id ?? 1;
				if (this.checkCurLayerCanGet()) {
					ChampionProxy.Ins.ChampionAchievementRequest({ id: curId });
				} else {
					ChampionModule.Ins.curChallengeId = curId
					ChampionProxy.Ins.ChampionBattleRequest();
				}
			}
		}

		if (normalClose) {
			let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeChampion);
			if (runtime) {
				if (runtime.isFocus) {
					UIMgr.Ins.close(BattleShellView, true);
				} else {
					runtime.destory();
				}
			}
		}
	}

	private _isShowNextBattleBtn(uuid: string): boolean {
		if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ChampionNextBattle, false).allow) return false;

		let vo = BattleModule.Ins.getBattleByUUID(uuid);
		if (vo?.result != EBattleResult_Battle_Enum.EBattleResultWin) return false;
		
		if (this.isPassAllFloor) return false;

		if (this.checkCurLayerCanGet()) return false;

		let challengeTimes = this.championInfo?.challengeInfo?.count ?? 0;
		if (challengeTimes <= 0) return false;

		return true;
	}

	private _onNextBattleClick(): void {
		if (this.isPassAllFloor) {
			PopMgr.Ins.show('已通关');
		}
		if (this.checkCurLayerCanGet()) {
			PopMgr.Ins.show('请先领取奖励');
		}
		if (this.championInfo?.challengeInfo?.count > 0) {
			this._challengeNext = true;
		} else {
			PopMgr.Ins.show('挑战次数不足');
		}
	}

	private _openBattleView(): void {
		let battleType = EBattleType_Battle_Enum.EBattleTypeChampion;
		if (!UIMgr.Ins.isOpenAndShowed(BattleShellView)) {
			let config = BattleModule.Ins.getConfig(battleType);
			if (config.isModal) {
				UIMgr.Ins.open(BattleShellView, UILayerType.View, { battleType: battleType});
			} else {
				UIMgr.Ins.open(BattleShellView, UILayerType.Battle, { battleType: battleType});
			}
		} else {
			let runtime = BattleModule.Ins.getRuntime(battleType);
			if (runtime) {
				if (runtime.isLoaded) {
					runtime.start();
				}
			}
			this.dispatchEvent(ChampionModuleEventType.RefreshBattleTowerInfo);
		}
	}

	private _checkChampionRed(): number {
		if ((!this.isPassAllFloor && this._checkChampionCanChallenge() > 0) || this._checkChampionCanGetReward() > 0) {
			return 1;
		}
		return 0;
	}

	private _checkChampionCanChallenge(): number {
		if (this.championInfo?.challengeInfo) {
			return this.championInfo.challengeInfo.count >= this.maxChallengeCount ? 1 : 0;
		}
		return 0;
	}

	private _checkChampionCanGetReward(): number {
		if (this.championInfo && this.checkCurLayerCanGet()) {
			return 1;
		}
		return 0;
	}
}