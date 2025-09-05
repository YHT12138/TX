import { ConstLO } from "../../config/ConstLO";
import { HangUpCompetitionChapterLO } from "../../config/HangUpCompetitionChapterLO";
import { HangUpCompetitionCreepLO } from "../../config/HangUpCompetitionCreepLO";
import { HangUpCompetitionInspireLO } from "../../config/HangUpCompetitionInspireLO";
import { HangUpCompetitionLO } from "../../config/HangUpCompetitionLO";
import { HangUpCompetitionTurretLO } from "../../config/HangUpCompetitionTurretLO";
import { BattleEffectPool } from "../../core/behavior_tree/componets/effect/BattleEffectPool";
import { PerformType } from "../../core/constant/ClientEnum";
import { GameMgr } from "../../core/manager/GameMgr";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { Json } from "../../extension/basecore/Json";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ExclusiveGroup, UILayerType } from "../../extension/view/types/UILayerType";
import { BattleEntityType_Battle_Enum, EAttrType_Battle_Enum, EBattleResult_Battle_Enum, EBattleSide_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { ChallengeInfo_HangUpCompetition_S2C, CompetitionInfo_HangUpCompetition_S2C, DealBattleResult_HangUpCompetition_C2S, DealOfflineHangUpR_HangUpCompetition_S2C, EncounterBuff_HangUpCompetition_S2C, EncounterPrediction_HangUpCompetition_S2C, HangUpCompetitionAdInfo_HangUpCompetition_S2C, InspireInfo_HangUpCompetition_S2C, TurretInfo_HangUpCompetition_S2C } from "../../proxy/proto/HangUpCompetitionProto";
import { ChallengeInfo_HangUpSystem_S2C, DealBattleResult_HangUpSystem_C2S } from "../../proxy/proto/HangUpSystemProto";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { HangUpCompetitionProxy } from "../../proxy/proxy/HangUpCompetitionProxy";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleUserCmdMgr } from "../battle/BattleUserCmdMgr";
import { BattleAIUtils } from "../battle/ai/BattleAIUtils";
import { AI_TORCH_ENTITY_ID, AI_TORCH_ENTITY_SKILL_ID, BATTLE_TORCH_GUIDE_POS, BattleAIMode, BattleCampPosType, BattleEnterSceneType, BattleEntityType, BattlePosConfigType, BattleUserCmdType } from "../battle/define/BattleClientDef";
import { BattleUtils } from "../battle/utils/BattleUtils";
import { BattleCustomParamsVo } from "../battle/vos/BattleCustomParamsVo";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleUserCmdVo } from "../battle/vos/BattleUserCmdVo";
import { CommonModule } from "../common/CommonModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { MutuallyExclusiveViewOrder } from "../common/types/MutuallyExclusiveViewOrder";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HangupBattleData } from "../hangup/HangupBattleData";
import { HangupBattleOfflineRewardView } from "../hangup/HangupBattleOfflineRewardView";
import { HangupPathUtils } from "../hangup/HangupPathUtils";
import { HangupSectionPassView } from "../hangup/HangupSectionPassView";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { TournamentModuleEventType, TournamentStageTimeType, TournamentStageType } from "./TournamentModuleEventType";
import { TournamentEntranceView } from "./views/TournamentEntranceView";
import { TournamentPopView } from "./views/TournamentPopView";
import { TournamentView } from "./views/TournamentView";



export enum TournamentBattleType {
	Normal = 1,
	ChapterBoss = 2,
	Tower = 3,
	Box = 4
}

@MVCRegister
@RefClass
export class TournamentModule extends BaseModule<TournamentModuleEventType> {

	private static m_Ins: TournamentModule;
	public static get Ins(): TournamentModule {
		if (!this.m_Ins) {
			this.m_Ins = new TournamentModule();
		}
		return this.m_Ins;
	}
	private constructor() {
		super();
	}

	//private _hangupInfo: HangUpRewardP_HangUpCompetition_S2C;
	private _challengeInfo: ChallengeInfo_HangUpCompetition_S2C;
	private _torochAttack: number = 0;
	private _torochAttackAdd: number = 0;

	/** 报名信息 */
	private _competitionInfo: CompetitionInfo_HangUpCompetition_S2C;
	/** 是否已报名 */
	public get SignUpStage() {
		if (this._competitionInfo) {
			return this._competitionInfo.hadEnrolled;
		} else {
			return false;
		}
	}
	public set SetCompetitionInfo(arg: CompetitionInfo_HangUpCompetition_S2C) {
		this._competitionInfo = arg;
	}

	// 鼓舞信息
	private _inspireInfo: InspireInfo_HangUpCompetition_S2C;
	public get InspireInfo() {
		return this._inspireInfo;
	}

	// 河蟹buff列表
	private _buffInfos: List<EncounterBuff_HangUpCompetition_S2C>;
	public get BuffInfos() {
		return this._buffInfos;
	}

	/** 当前阶段 */
	private curStage: TournamentStageType;
	public get CurStage() {
		return this.curStage;
	}
	public setCurStage(stage: TournamentStageType) {
		this.curStage = stage;
	}

	private _torochEnableCode: number = 0;
	public get torochEnableCode() {
		return this._torochEnableCode
	}

	private _torchDC;
	private _battleData: HangupBattleData;

	// public get hangupInfo(): HangUpRewardP_HangUpCompetition_S2C {
	// 	return this._hangupInfo;
	// }
	public get challengeInfo(): ChallengeInfo_HangUpCompetition_S2C {
		return this._challengeInfo;
	}
	public get clickAttackAdd(): number {
		return this._torochAttackAdd;
	}

	private _rolePos = cc.v3(0, 0, 0);

	public get rolePos(): cc.Vec3 {
		return this._rolePos;
	}

	private beginMatchtimeout;

	public _hangUpRewardTimer;

	/**匹配失败保存本地的key */
	public static tournamentSaveDataKey = "tournamentSaveDataKey";

	//奖励配置改为对象，避免遍历
	public level_rewardObj: { [key: number]: number[][] } = {};

	onLoad(): void {
		this._onBackGround = false;
	}
	onEnterGame(): void {
		this._clearAdvTime();

		this._initLevelReward();
		this._battleData = new HangupBattleData();

		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.HangUpCompetition, this.jumpToTournamentView);

		//请求数据
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpCompetition, false).allow) {
			HangUpCompetitionProxy.Ins.GetHangUpCompetitionInfoRequest([]);
		}

		//设置弹出界面时的顺序
		UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [TournamentPopView], MutuallyExclusiveViewOrder.TournamentPopView);



		// start 战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this.openAdventureMainView.bind(this);
		newBattleConfig.openView = this.openBattleView.bind(this);
		newBattleConfig.closeView = this.closeBattleView.bind(this);
		newBattleConfig.openResultView = this.openResultView.bind(this);
		newBattleConfig.viewPrefab = "Tournament/prefabs/views/tournament_pve_view";
		newBattleConfig.name = i18n("巅峰赛");

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition, newBattleConfig);
		SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this.onSummonerInfoUpdate, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition, this.battleRecived, this);
		//队伍角色变更
		HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this.onTeamUpdate, this);
		BagModule.Ins.addListener(BagModuleEventType.Update, this.bagItemUpdate, this);
		TournamentModule.Ins.addListener(TournamentModuleEventType.OpenPopView, this.OpenPopView.bind(this), this);

		//红点
		NoticeMgr.Ins.setChildType(NoticeType.Tournament, [
			NoticeType.TournamentEntrance,
			NoticeType.TournamentInsprie,
			NoticeType.TournamentReward,
		]);
		NoticeMgr.Ins.registerCB(NoticeType.TournamentInsprie, this.checkInsprieRed, this, MODULE_Common_Enum.HangUpCompetition);
		NoticeMgr.Ins.registerCB(NoticeType.TournamentEntrance, this.checkTournamentRed, this, MODULE_Common_Enum.HangUpCompetition);
		NoticeMgr.Ins.registerCB(NoticeType.TournamentReward, this.tournamentRewardRed, this, MODULE_Common_Enum.HangUpCompetition);


		this._clearHangUpRewardRedTimer();
		this._hangUpRewardTimer = TimeMgr.Ins.callInterval(2, () => {
			let consts = ConstLO.get("HangUpCompetitionFirstStartTime");
			let value = consts.constValue;
			//标准比赛开始时间
			let Tournamnet_BeginTime = new Date(Number(value) * 1000);
			let serverTime = new Date(TimerManager.Ins.getServerTime(false) * 1000);
			if (serverTime < Tournamnet_BeginTime) {
				//比赛还没开始，特殊处理
				return false;
			}

			NoticeMgr.Ins.updateNotice(NoticeType.TournamentInsprie);
			NoticeMgr.Ins.updateNotice(NoticeType.TournamentEntrance);
			NoticeMgr.Ins.updateNotice(NoticeType.TournamentReward);
		});

		cc.game.on(cc.game.EVENT_HIDE, this.onBackGround, this);
		cc.game.on(cc.game.EVENT_SHOW, this.onForeGround, this);

	}
	onExitGame(): void {
		UIMgr.Ins.removeMutuallyExclusive(ExclusiveGroup.Group1, [TournamentPopView])
		SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this.onSummonerInfoUpdate, this);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition, this.battleRecived, this);
		HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this.onTeamUpdate, this);
		BagModule.Ins.removeListener(BagModuleEventType.Update, this.bagItemUpdate, this);
		TournamentModule.Ins.removeListener(TournamentModuleEventType.OpenPopView, this.OpenPopView.bind(this), this);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);

		if (this._torchDC > 0) {
			TimeMgr.Ins.remove(this._torchDC);
			this._torchDC = 0;
		}

		UIMgr.Ins.close(TournamentView, true);
		cc.game.off(cc.game.EVENT_HIDE, this.onBackGround, this);
		cc.game.off(cc.game.EVENT_SHOW, this.onForeGround, this);

		this._cacheOfflienRewardS2c = undefined;
		this.dispatchEvent(TournamentModuleEventType.ExitGame);

		NoticeMgr.Ins.removeCB(NoticeType.TournamentInsprie);
		NoticeMgr.Ins.removeCB(NoticeType.TournamentEntrance);
		NoticeMgr.Ins.removeCB(NoticeType.TournamentReward);

		this._clearHangUpRewardRedTimer();
		this.clearTimeout();

		this._stageInfo = false;
		this._advInfo = undefined;
		this._clearAdvTime();
	}
	onUpdateData(isPassDay: boolean): void {
		//掉线重连或跨天，不主动计时
		//this.loadTodayCacheData();

		let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition);
		if (runtime && runtime.isInBattle) {
			//恢复计时
			if (!this._onBackGround) {
				if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpCompetition, false).allow) {
					HangUpCompetitionProxy.Ins.RequestStartTurretRequest();
				}
			}
		} else {
			this._battleData.reset();
			HangUpCompetitionProxy.Ins.GetHangUpCompetitionInfoRequest([]);
		}
	}


	private _advTimer: NodeJS.Timer = undefined;
	private _clearAdvTime() {
		if (this._advTimer) {
			clearInterval(this._advTimer);
			this._advTimer = undefined;
		}
	}

	private setAdvTimer() {
		this._clearAdvTime();
		if (this._checkAdvTimesAndSdk()) {
			let constSpanTime = 2 * 60 * 60;
			if (ConstLO.get('HangUpCompetitionAdsBuffCD')?.constValue) {
				constSpanTime = JSON.parse(ConstLO.get('HangUpCompetitionAdsBuffCD').constValue);
			}

			let preSaveTime: any = UserCacheMgr.Ins.getData('save_key_adv');
			let curTime = TimerManager.Ins.getServerTime(false);
			let startTime = curTime;
			if (preSaveTime && preSaveTime?.time) {
				//读取缓存
				startTime = preSaveTime.time;
			}
			else {
				//缓存
				UserCacheMgr.Ins.saveData('save_key_adv', { time: startTime });
			}
			if (curTime - startTime > constSpanTime) {
				//超过了时间，可以显示
			}
			else {
				//倒计时，
				let leftTime = constSpanTime + startTime - curTime;
				this._advTimer = setInterval(() => {
					leftTime--;
					if (leftTime <= 0) {
						//显示按钮
						this.dispatchEvent(TournamentModuleEventType.updateAdvBtn);
						this._clearAdvTime();
					}
				}, 2000)
			}
		}
		this.dispatchEvent(TournamentModuleEventType.updateAdvBtn);
	}

	//判断广告功能和广告次数能不能开（战斗阶段才开始算）
	private _checkAdvTimesAndSdk(): boolean {
		let configMaxNum: number = 0;
		if (ConstLO.get('HangUpCompetitionAdsTimes') && ConstLO.get('HangUpCompetitionAdsTimes').constValue) {
			configMaxNum = JSON.parse(ConstLO.get('HangUpCompetitionAdsTimes').constValue);
		}
		let advData = TournamentModule.Ins.advInfo;
		let hasLookNum = advData?.watchAdTimes ?? 0;
		let haveUseNum = configMaxNum - hasLookNum;

		let curStage = TournamentModule.Ins.GetTournamentStage();

		//玩法跨渠道， 按钮不需要判断是否开启广告功能（一个开了其他全都要开 mdzz）
		if (haveUseNum > 0 && curStage == TournamentStageType.matchStage) {
			return true;
		}
		return false;
	}

	public saveAdvTimer(needSave = true) {
		if (needSave) {
			UserCacheMgr.Ins.saveData('save_key_adv', { time: TimerManager.Ins.getServerTime(false) });
		}
		this.setAdvTimer();
	}

	//获取广告按钮能不能显示
	public getAdvBtnCanShow(): boolean {
		if (this._checkAdvTimesAndSdk()) {
			let constSpanTime = 2 * 60 * 60;
			if (ConstLO.get('HangUpCompetitionAdsBuffCD')?.constValue) {
				constSpanTime = JSON.parse(ConstLO.get('HangUpCompetitionAdsBuffCD').constValue);
			}
			let preSaveTime: any = UserCacheMgr.Ins.getData('save_key_adv');
			let curTime = TimerManager.Ins.getServerTime(false);
			let startTime = curTime;
			if (preSaveTime && preSaveTime?.time) {
				//读取缓存
				startTime = preSaveTime.time;
			}
			else {
				//缓存
				UserCacheMgr.Ins.saveData('save_key_adv', { time: startTime });
			}
			if (curTime - startTime > constSpanTime) {
				return true;
			}
		}
		return false;
	}



	private _initLevelReward() {
		this.level_rewardObj = {};
		let store = HangUpCompetitionLO.store;
		for (let i = 0; i < store.length; i++) {
			let value = store.getValueByIndex(i);
			if (value.rewards && value.rewards.length > 0) {
				let rewUse: number[][] = [];
				for (let j = 0; j < value.rewards.entites.length; j++) {
					let info = value.rewards.entites.get(j);
					let c = [info.type, info.code, info.num];
					rewUse.push(c);
				}
				this.level_rewardObj[value.id] = rewUse;
			}
		}
	}

	public _clearHangUpRewardRedTimer() {
		if (this._hangUpRewardTimer) {
			TimeMgr.Ins.remove(this._hangUpRewardTimer);
			this._hangUpRewardTimer = undefined;
		}
	}

	//红点
	public checkTournamentRed() {
		let curStage = TournamentModule.Ins.GetTournamentStage();
		let signUp = TournamentModule.Ins.SignUpStage;
		if (curStage == TournamentStageType.signUpStage || curStage == TournamentStageType.matchStage) {
			if (!signUp) {
				//未报名
				return true;
			}
		}
		return false;
	}
	public checkInsprieRed() {
		let curStage = TournamentModule.Ins.GetTournamentStage();
		let signUp = TournamentModule.Ins.SignUpStage;

		if (curStage == TournamentStageType.matchStage && signUp) {
			let info = TournamentModule.Ins.InspireInfo;
			if (!info) return false;
			let Level = info.level;
			let next = HangUpCompetitionInspireLO.get(Level + 1);
			if (!next) return false;
			let nextCostConfig = Json.parse(next.costs);
			let nextCost = nextCostConfig[0];
			let need = nextCost[2];

			let instance = EntityDataLoader.Ins.getDataLoaderByTypeCode(nextCost[0], nextCost[1]);
			let has = instance.hasNum;

			//鼓舞可升级
			if (has >= need) {
				return true;
			}
		}
		return false;
	}
	private tournamentRewardRed(): boolean {
		let info = TournamentModule.Ins.challengeInfo;
		if (!info) return false;

		let curStage = TournamentModule.Ins.GetTournamentStage();
		let signUp = TournamentModule.Ins.SignUpStage;

		if (curStage == TournamentStageType.matchStage && signUp) {
			let nextRewardSectionID = TournamentModule.Ins.getMinCanProxyId();
			return nextRewardSectionID != 999999
		}
		return false;

	}

	private _stageInfo = false;
	/**
	 * 监听挂机数据更新
	 */
	private ChallengeInfoUpdate() {
		if (this._stageInfo) {
			return;
		}

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpCompetition, false).allow) {
			HangUpCompetitionProxy.Ins.GetHangUpCompetitionInfoRequest([]);
		}
	}


	private _onBackGround: boolean = false;

	private onForeGround() {
		this._onBackGround = false;
		//恢复计时
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpCompetition, false).allow) {
			HangUpCompetitionProxy.Ins.RequestStartTurretRequest();
		}

		//恢复战斗
		// this.dispatchEvent(HangUpModuleEventType.PlayBattle)
	}

	private onBackGround() {
		//暂停计时
		this._onBackGround = true;
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpCompetition, false).allow) {
			HangUpCompetitionProxy.Ins.RequestStopTurretRequest();
		}

		//暂停战斗
		// this.dispatchEvent(HangUpModuleEventType.PauseBattle)
	}

	private _hasHangupTorchItem: boolean = false;
	private bagItemUpdate() {
		let a = BagModule.Ins.hasBagItemByType(EPropType_Prop_Enum.EPropTypeHangUpSystemTurret);

		if (a != this._hasHangupTorchItem) {
			this._hasHangupTorchItem = a;
			this.dispatchEvent(TournamentModuleEventType.HangupTorchItemChanged)
		}
	}

	// private _updateHandlerFunc(dt: number) {
	// 	let _window: any = window
	// 	if (_window && _window.onShowQuery && _window.onShowQuery[ON_SHOW_DATA_TYPE.HangUpBind]) {
	// 		let data = _window.onShowQuery[ON_SHOW_DATA_TYPE.HangUpBind]
	// 		_window.onShowQuery[ON_SHOW_DATA_TYPE.HangUpBind] = undefined
	// 		let friendId = data.friendId
	// 		HangUpSystemProxy.Ins.ClickWeChatHangUpLinkRequest({ playerId: friendId }, [])
	// 	}

	// 	//超时检测
	// 	if (this._battleData.uuid == "") {
	// 		this._battleData.timeout += dt;
	// 		if (this._battleData.timeout > this._timeoutSecond) {
	// 			this.doBattleTimeout();
	// 		}
	// 	}else{
	// 		if(this._battleData.startDt){
	// 			if(TimeMgr.Ins.timestamp - this._battleData.startDt > 600){
	// 				this.reBattle()
	// 			}
	// 		}
	// 	}
	// }

	// public updateInfo(info: HangUpInfo_HangUpSystem_S2C) {
	// 	this._hangupInfo = info;
	// 	this.dispatchEvent(HangUpModuleEventType.InfoUpdate);
	// }

	//更新竞赛信息
	public updateCompetitionInfo(info: CompetitionInfo_HangUpCompetition_S2C) {

		let cur_stage = this.GetTournamentStage();
		// if(cur_stage != TournamentStageType.matchStage){
		// 	TournamentModule.Ins.clearMatchingFailData();
		// }
		TournamentModule.Ins.clearMatchingFailData();

		this._competitionInfo = info;
		if (!this.SignUpStage) {
			let isFail = UserCacheMgr.Ins.getData(TournamentModule.tournamentSaveDataKey);
			//@ts-ignore
			if (isFail && isFail.isMatchingFail) {
				//比赛阶段匹配失败了，无法参加比赛
			} else {
				TournamentModule.Ins.dispatchEvent(TournamentModuleEventType.OpenPopView);
			}

		} else {
			let cur_stage = this.GetTournamentStage();
			if (cur_stage == TournamentStageType.matchStage) {
				let isFail = UserCacheMgr.Ins.getData(TournamentModule.tournamentSaveDataKey);
				//@ts-ignore
				if (isFail && isFail.isMatchingFail) {
					//比赛阶段匹配失败了，无法参加比赛
				} else {
					//开启挑战
					this.tournamentChallenge();
				}
			}
			else {
				//已报名，等待比赛开始
				this.waitMatchStart();
			}

		}
	}

	//等待战斗开始计时器
	public waitMatchStart() {
		let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		//比赛开始时间
		let matchBeginTime = this.getStageTime(TournamentStageTimeType.matchBeginTime);
		if (curDate < matchBeginTime) {
			let time = (matchBeginTime.getTime() - curDate.getTime()) / 1000;
			this.clearTimeout();
			this.beginMatchtimeout = TimeMgr.Ins.callLater(time + 3, () => {
				let isFail = UserCacheMgr.Ins.getData(TournamentModule.tournamentSaveDataKey);
				//@ts-ignore
				if (isFail && isFail.isMatchingFail) {
					//比赛阶段匹配失败了，无法参加比赛
				} else {
					//开启挑战
					this.tournamentChallenge();
				}
				this.clearTimeout();
			});
		}
		else {
			this.clearTimeout();
		}

	}

	//更新鼓舞信息
	public updateinspireInfo(info: InspireInfo_HangUpCompetition_S2C) {
		this._inspireInfo = info;
	}

	private _advInfo: HangUpCompetitionAdInfo_HangUpCompetition_S2C = undefined;
	public updateAdvInfo(info: HangUpCompetitionAdInfo_HangUpCompetition_S2C, needEvent = true) {
		this._advInfo = info;
		if (needEvent) {
			this.dispatchEvent(TournamentModuleEventType.updateBuffList);
			//登录的时候不需要存
			this.saveAdvTimer(false);
		}

	}
	get advInfo(): HangUpCompetitionAdInfo_HangUpCompetition_S2C {
		return this._advInfo;
	}


	private buffpedid = 0;
	public get Buffpedid() {
		return this.buffpedid;
	}

	//更新河蟹buff列表
	public updatebuffInfos(lists: List<EncounterBuff_HangUpCompetition_S2C>, ped?: EncounterPrediction_HangUpCompetition_S2C) {
		this._buffInfos = lists;
		if (!this.buffpedid) {
			if (ped && ped.curId) {
				this.buffpedid = ped.curId;
			}
		}
		else {
			TournamentModule.Ins.dispatchEvent(TournamentModuleEventType.showBuffTip);
			this.buffpedid = 0;
		}
		this.dispatchEvent(TournamentModuleEventType.updateBuffList);
	}

	/** 当前波河道蜥，0为无 */
	private prediction_curId: number;
	/** 下一波河道蜥 0为无*/
	private prediction_nextId: number;
	public get PredictionCurId() {
		return this.prediction_curId;
	}
	public get PredictionNextId() {
		return this.prediction_nextId;
	}

	//更新战斗数据
	public updateChallengeInfo(info: ChallengeInfo_HangUpSystem_S2C, prediction?: EncounterPrediction_HangUpCompetition_S2C) {
		this._stageInfo = true;
		// 通关打点
		let oldSectionId = this._challengeInfo?.sectionId || 0;
		this._challengeInfo = info;

		if (info.sectionId != oldSectionId) {

			// SDKMgr.Ins.nodeRecord()
			// NodeRecordMgr.Ins.dispatchEvent(NodeRecordEventType.ChallengeLevel, oldSectionId);
		}

		//河道蜥相关
		if (prediction) {
			this.prediction_curId = prediction.curId;
			this.prediction_nextId = prediction.nextId;
		}

		UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.HangUpSection]);
		this.checkTurret();
		this.dispatchEvent(TournamentModuleEventType.ChallengeInfoUpdate);
		this.dispatchEvent(TournamentModuleEventType.TurretInfoUpdate);
		//CFC_TODO:
		//NoticeMgr.Ins.updateNotice(NoticeType.HangupAchievementRewards);
		TournamentModule.Ins.dispatchEvent(TournamentModuleEventType.UpdateBtns)
		this.updateSummonerAttackAdd()
		SDKMgr.Ins.SaveOpenContextData()

		this.dispatchEvent(TournamentModuleEventType.StageInfoUpdate);
	}

	public updateTurretInfo(info: TurretInfo_HangUpCompetition_S2C) {
		if (this._challengeInfo) {
			this._challengeInfo.turretList = info;
		}
		this.checkTurret();
		this.dispatchEvent(TournamentModuleEventType.TurretInfoUpdate);
	}

	public checkTurret() {
		let code = 0;
		if (this._challengeInfo && this._challengeInfo.turretList) {
			let t = GameMgr.Ins.serverTime();
			if (this._challengeInfo.turretList.endDt > t) {
				code = this._challengeInfo.turretList.code;
			}
		}
		if (this._torochEnableCode != code) {
			this._torochEnableCode = code;
			if (this._torochEnableCode > 0) {
				//需要重新刷数据
				this.reBattle();
				if (this._torchDC > 0) {
					TimeMgr.Ins.remove(this._torchDC);
					this._torchDC = 0;
				}
				this._torchDC = TimeMgr.Ins.callInterval(1, this.checkTurret.bind(this));
			} else {
				//过期的话，直接修改数据
				this.sendBattleTorchCmd();
			}
		} else {
			this.sendBattleTorchCmd();
		}
	}

	private onSummonerInfoUpdate() {
		// if (this._torochAttack != SummonerModule.Ins.clickAttack) {
		// 	this._torochAttack = SummonerModule.Ins.clickAttack;
		// 	this.sendBattleTorchCmd();
		// }
	}

	// public get clickAttackAddAttr() : Dictionary<number, number>{
	// 	let cfgs = SummonerEmojiLO.store;
	// 	let curAttrAdd: Dictionary<number, number> = new Dictionary<number, number>();
	// 	let sectionId = this.challengeInfo?.sectionId || 0;

	// 	for (let i = 0; i < cfgs.length; i++) {
	// 		let cfg = cfgs.getValueByIndex(i);
	// 		if(sectionId > cfg.unlockLevel && this.hangupInfo.activatedEmoji && this.hangupInfo.activatedEmoji.indexOf(cfg.code) >= 0){
	// 			(<number[][]>JSON.parse(cfg.buff))?.forEach((attr: [number, number]) => {
	// 				curAttrAdd.add(attr[0], attr[1]);
	// 			});
	// 		}
	// 	}
	// 	return curAttrAdd;
	// }

	private sendBattleTorchCmd() {
		let em = 0;
		// let hangUpinfo = HangUpModule.Ins.hangupInfo;
		// if(hangUpinfo && hangUpinfo.emoji){
		// 	em = hangUpinfo.emoji;
		// }
		//更新
		// BattleUserCmdMgr.Ins.push(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition, new BattleUserCmdVo(BattleUserCmdType.TORCH_ATTACK_CHANGED,
		// 	{
		// 		entityID: AI_TORCH_ENTITY_ID,
		// 		attack: SummonerModule.Ins.clickAttack,
		// 		//emoji: this.hangupInfo?.emoji || 0,
		// 		emoji: em,
		// 		code: this._torochEnableCode,
		// 	}))
	}

	// public onChangedEmoji(){
	// 	this.sendBattleTorchCmd();
	// }

	/** 获得关卡类型 */
	public getRoundType(sectionID: number, round: number): TournamentBattleType {
		let hangupCfg = HangUpCompetitionLO.get(sectionID);
		let length = hangupCfg.round.length;
		if (length <= 1) {
			//章节boss
			return TournamentBattleType.ChapterBoss;
		} else {
			if (sectionID <= 2) {
				return TournamentBattleType.Normal;
			} else {
				if (length == round) {
					//宝箱
					return TournamentBattleType.Box;
				} else if (length - 1 == round) {
					//boss
					return TournamentBattleType.Tower;
				} else {
					//普通关卡
					return TournamentBattleType.Normal;
				}
			}
		}
	}

	/** 接到战报*/
	private battleRecived(target: any, args: any[]) {
		let uuid = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (battleVo) {

			//挑战埋点
			//this.nodeReportBeforeChillange(this._challengeInfo.sectionId, this._challengeInfo.round);

			this._battleData.reset();
			this._battleData.uuid = uuid;
			this._battleData.startDt = TimeMgr.Ins.timestamp;
			let hangupCfg = HangUpCompetitionLO.get(this._challengeInfo.sectionId);
			if (hangupCfg.sectionType == 0) {
				//正常服务器战报
				battleVo.aiMode = BattleAIMode.ONLY_TORCH;
			} else {
				//AI
				this.bagItemUpdate()
				if (battleVo.teams[0].entities.length <= 0) {
					battleVo.aiMode = BattleAIMode.GUIDE;
				} else {
					battleVo.aiMode = BattleAIMode.NORMAL;
				}
			}

			//章节背景
			let chapterInfo = HangUpCompetitionChapterLO.get(hangupCfg.chapterID);
			// battleVo.bgPath = ResPathUtils.getShuzhiPath(chapterInfo.background)

			let creepConfig = HangUpCompetitionCreepLO.get(hangupCfg.round[this._challengeInfo.round - 1]);
			battleVo.maxRound = creepConfig.battleRound;
			//创建虚拟的AI单位
			let speed = 0;
			let skillID = 0;
			if (this._torochEnableCode > 0) {
				let cfg = HangUpCompetitionTurretLO.get(this._torochEnableCode);
				speed = cfg.frequence;
				skillID = cfg.skill;
			}
			let pid = PlayerModule.Ins.playerInfo.playerId;
			let entity = BattleAIUtils.createEntity(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition, BattlePosConfigType.Hangup, BattleCampPosType.Left, this._torochEnableCode, pid, AI_TORCH_ENTITY_ID, BattleEntityType.TORCH, {
				[EAttrType_Battle_Enum.Atk]: SummonerModule.Ins.clickAttack,
				[EAttrType_Battle_Enum.Life]: 1000,
				[EAttrType_Battle_Enum.Defence]: 1000,
				[EAttrType_Battle_Enum.Anger]: 50,
				[EAttrType_Battle_Enum.Speed]: speed,
			});

			if (entity) {
				//entity.emoji = this.hangupInfo?.emoji || 0;
				// entity.emoji = 0;
				// let hangUpinfo = HangUpModule.Ins.hangupInfo;
				// if(hangUpinfo && hangUpinfo.emoji){
				// 	entity.emoji = hangUpinfo.emoji;
				// }
				entity.visible = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpSystemTurret, false).allow;
				entity.enable = false//this._torochEnableCode > 0;
				entity.endTime = this._challengeInfo.turretList.endDt;
				entity.skillLst.push(AI_TORCH_ENTITY_SKILL_ID);
				if (skillID > 0) {
					entity.skillLst.push(skillID);
				}
				let summonInfo = SummonerModule.Ins.info
				entity.dermaCode = summonInfo.dermaCode || 0;
				entity.model = SummonerUtils.getSummonerModel();
				battleVo.aiEntitys.clear();
				battleVo.aiEntitys.push(entity)

				if (battleVo.aiMode == BattleAIMode.GUIDE) {
					this._rolePos.x = BATTLE_TORCH_GUIDE_POS[0]
					this._rolePos.y = BATTLE_TORCH_GUIDE_POS[1]
				} else {
					this._rolePos = BattleUtils.GetPosByID(entity.entityId, BattlePosConfigType.Hangup, BattleCampPosType.Left, this._rolePos);
				}
			}

			let params = new BattleCustomParamsVo();
			params.battleType = battleVo.battleType;
			params.bossDescCode = 0;
			params.args = {
				sectionType: hangupCfg.sectionType,
				sectionId: hangupCfg.id,
				round: this._challengeInfo.round,
			}

			//站位
			battleVo.posConfigType = BattlePosConfigType.Hangup;

			//进场方式 //血条
			if (creepConfig) {
				let roundType = this.getRoundType(this._challengeInfo.sectionId, this._challengeInfo.round);
				if (roundType == TournamentBattleType.Normal) {
					//小怪
					if (this._challengeInfo.round <= 1) {
						params.enterType = BattleEnterSceneType.LeftStand_RightMove;
					} else {
						params.enterType = BattleEnterSceneType.LeftStand_RightMove;
					}
					let entities = battleVo.teams[EBattleSide_Battle_Enum.EBattleSideAttack - 1]?.entities;

					if (entities && entities.length > 0) {
						params.args.delayEnd = -0.5;
					} else {
						params.args.delayEnd = 0;
					}

				} else if (roundType == 2) {
					//
					params.bossHpInfo = {
						name: "BOSS",
						icon: HangupPathUtils.getUIPath("common_icon_boss"),
					}
					params.bossTips = ""
					//业务相关参数
					if (battleVo.teams[EBattleSide_Battle_Enum.EBattleSideDefence - 1]) {
						let entites = battleVo.teams[EBattleSide_Battle_Enum.EBattleSideDefence - 1].entities;
						for (let i = 0; i < entites.length; i++) {
							let entity = entites[i];
							if (entity.type == BattleEntityType_Battle_Enum.Boss) {
								params.bossDescCode = entity.code;
								params.args.delayEnd = 0.5;
								break;
							}
						}
					}
					// params.enterType = BattleEnterSceneType.LeftMove_RightDown;
					params.enterType = BattleEnterSceneType.LeftStand_RightMove;
					battleVo.posConfigType = BattlePosConfigType.HangupBoss;
				} else if (roundType == 3) {
					params.bossHpInfo = {
						name: i18n("魂塔"),
						icon: HangupPathUtils.getPath("ui/common_icon_fangyuta")
					}
					params.bossTips = '';// "ui_BOSSlaixi_1_01"
					// params.enterType = BattleEnterSceneType.LeftMove_RightStand;
					params.enterType = BattleEnterSceneType.LeftStand_RightMove;
					params.args.delayEnd = 0.5;
				} else if (roundType == 4) {
					params.bossHpInfo = {
						name: i18n("魂火"),
						icon: HangupPathUtils.getPath("ui/common_icon_shuijing")
					}
					params.enterType = BattleEnterSceneType.Normal;
					params.args.delayEnd = 0.5;
				} else {
					params.enterType = BattleEnterSceneType.Normal;
					params.args.icon = ""
				}
			}

			let id = BattleModule.Ins.cacheCustomParams(params);
			battleVo.clientKey = id;

			BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition);
		}
	}

	private openResultView(uuid: string) {
		if (this.debugReplay) {
			BattleMgr.Ins.replayBattle(uuid)
			return true;
		}

		let curBattle = BattleModule.Ins.getBattleByUUID(uuid);
		// console.log("挑战结束",curBattle.result);
		let curSection = this._challengeInfo.sectionId
		let curRound = this._challengeInfo.round

		let livesList = new Dictionary<number, number>();
		for (let i = 0; i < curBattle.entityLifeResult.length; i++) {
			let entityID = curBattle.entityLifeResult.getKeyByIndex(i);
			let camp = BattleUtils.GetCampByID(entityID);
			if (camp == EBattleSide_Battle_Enum.EBattleSideAttack) {
				let hp = curBattle.entityLifeResult.getValueByIndex(i);
				livesList.setValue(entityID, hp);
			}
		}

		//显示奖励
		if (curBattle.result == EBattleResult_Battle_Enum.EBattleResultWin) {
			//显示通关

			let nextBattle = () => {
				let c2s = new DealBattleResult_HangUpCompetition_C2S();
				c2s.result = curBattle.result;
				c2s.clickNum = this._clickNum;
				c2s.battleUuid = uuid;
				c2s.livesList = livesList;
				HangUpCompetitionProxy.Ins.DealBattleResultRequest(c2s, []);
			}

			//领取奖励
			let isBossBattle = this.isBossBattle(this._challengeInfo.sectionId, curRound);
			if (isBossBattle) {
				//UIMgr.Ins.open(HangupBattleResultView, UILayerType.View, { sectionID: curSection, round: curRound, uuid: uuid, battleVo: curBattle });
				//CFC_TODO:
				//this._cache.passSectionID = curSection;
				this.saveCacheData();
				let info = HangUpCompetitionLO.get(curSection);
				let chapInfo = HangUpCompetitionChapterLO.get(info.chapterID);

				if (chapInfo.img != "") {
					setTimeout(() => {
						UIMgr.Ins.open(HangupSectionPassView, UILayerType.View, {
							sectionID: curSection, cb: () => {
								// UIMgr.Ins.open(HangupSectionPassEffect, UILayerType.Post)
								setTimeout(() => {
									nextBattle();
								}, 400);
							}
						})
					}, 100);
				} else {
					//UIMgr.Ins.open(HangupSectionPassEffect, UILayerType.Post)
					// setTimeout(() => {
					// 	nextBattle();
					// }, 400);
					nextBattle();
				}

				// }else {
				// let hangupCfg = HangUpLO.get(curSection);
				// if( curRound == hangupCfg.round.length ){
				// 	this.popResultReward(curSection);
				// }
			} else {
				nextBattle();
			}

			this.nodeReportChillangeSuccess(this._challengeInfo.sectionId, curRound)
		} else {
			// if (this.viewOnForce) {
			// 	UIMgr.Ins.open(HangupBattleResultView, UILayerType.View, { sectionID: curSection, round: curRound, uuid: uuid, battleVo: curBattle });
			// } else {
			// MsgUtils.Ins.addMidMsg("关卡")
			// }
			let c2s = new DealBattleResult_HangUpSystem_C2S();
			c2s.result = curBattle.result;
			c2s.clickNum = this._clickNum;

			let curStage = TournamentModule.Ins.GetTournamentStage();
			if (curStage == TournamentStageType.matchStage) {
				//在比赛阶段
				HangUpCompetitionProxy.Ins.DealBattleResultRequest(c2s, []);
			}

		}

		this._clickNum = 0;
		this._battleData.reset();

	}

	private _debug_replay: boolean = false;
	public set debugReplay(v: boolean) {
		this._debug_replay = v;
	}

	public get debugReplay(): boolean {
		return this._debug_replay;
	}

	public openAdventureMainView() {
		this.jumpToTournamentView();
	}

	private _autoTorchHandle = undefined;

	public autoTorch() {
		if (!this._autoTorchHandle) {
			this._autoTorchHandle = TimeMgr.Ins.callInterval(0.1, () => {
				BattleUserCmdMgr.Ins.push(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition, new BattleUserCmdVo(BattleUserCmdType.TORCH_ATTACK, { pos: cc.v3(0, 0, 0) }))
			})
		} else {
			TimeMgr.Ins.remove(this._autoTorchHandle)
			this._autoTorchHandle = undefined;
		}
	}

	private _teamString = "";
	private onTeamUpdate() {
		let str = ""
		let team = HeroModule.Ins.getOnPosHerosInfo();
		team.sort((a, b) => {
			return a.pos - b.pos;
		})
		for (let i = 0; i < team.length; i++) {
			const hero = team[i];
			str += `${hero.code}_${hero.pos}_`
		}
		if (this._teamString != str) {
			this._teamString = str;
			BattleEffectPool.Ins.customClear();
			this.reBattle();
		}
	}

	public reBattle() {
		let curBattle = BattleModule.Ins.getBattleByUUID(this._battleData.uuid);
		if (curBattle) {
			this._battleData.reset();
			this.challenge();
		}
	}


	public closeBattleView() {
		this.dispatchEvent(TournamentModuleEventType.BattleEnd)
	}

	public openBattleView() {
		if (!UIMgr.Ins.isOpenAndShowed(TournamentView)) {
			let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition);
			if (runtime) {
				if (runtime.isLoaded) {
					runtime.start();
				}
				else {
					runtime.startLoadResource(() => {
						runtime.setLayer(BattleMgr.Ins.liveRoot, false);
						runtime.start();
					});
				}
			}
		} else {
			this.dispatchEvent(TournamentModuleEventType.BattleStart)
		}
	}




	//点击次数
	private _clickNum: number = 0;
	//点击记录计时器id
	private _clickRecordTimer: number = 0;
	//空闲的时间戳
	private _idleTimestamp: number = 0;
	//空闲状态的定义时间
	private readonly CLICK_IDLE_TIME: number = 2;
	//点击的时间戳
	private _clickTimestamp: number = -this.CLICK_IDLE_TIME;

	private _report: boolean = false;

	private _emojiMaxCode: number;

	public addClickNum() {
		this._clickNum++;
		//这里做点击提示检查
		this._clickTimestamp = TimeMgr.Ins.timestamp;
		if (this._clickRecordTimer <= 0 && SummonerModule.Ins.level < 50) {
			//50级以上不再处理
			this._clickRecordTimer = TimeMgr.Ins.callInterval(3, this.checkClickRecord.bind(this));
		}

		if (!this._report) {
			this.nodeReportTouchAttack()
			this._report = true;
		}
	}
	private checkClickRecord() {
		if (this.isClickTimeout()) {
			//超过5秒没有点击，发送空闲状态
			if (this._idleTimestamp != this._clickTimestamp) {
				this._idleTimestamp = this._clickTimestamp;
				this.dispatchEvent(TournamentModuleEventType.TipClickTimeout);
			}
		}
	}

	public isClickTimeout(): boolean {
		return this._clickTimestamp + this.CLICK_IDLE_TIME < TimeMgr.Ins.timestamp;
	}

	// public onUpdateActivityEmoji(activatedEmoji : List<number>){
	// 	// HangUpModule.Ins.hangupInfo.activatedEmoji = activatedEmoji;
	// 	// this.updateSummonerAttackAdd()
	// 	// this.dispatchEvent(HangUpModuleEventType.EmojiActiveInfoChanged);
	// }

	private _torchAttackAddRed = false;

	private updateSummonerAttackAdd() {
		let sectionId = this.challengeInfo.sectionId;
		// let cfgs = SummonerEmojiLO.store;
		let torochAttackAdd = 0;
		let maxCode = 0;

		let checkRed = false;
		// for (let i = 0; i < cfgs.length; i++) {
		// 	let cfg = cfgs.getValueByIndex(i);
		// 	if(sectionId > cfg.unlockLevel){
		// 		//CFC_TODO:
		// 		// if(this.hangupInfo.activatedEmoji && this.hangupInfo.activatedEmoji.indexOf(cfg.code)>= 0){
		// 		// 	maxCode = Math.max(this._emojiMaxCode, sectionId);
		// 		// 	torochAttackAdd += cfg.Click_damage;
		// 		// }else{
		// 		// 	checkRed = true;
		// 		// }
		// 		checkRed = true;
		// 	}
		// }


		if (this._torchAttackAddRed != checkRed) {
			this._torchAttackAddRed = checkRed;
			//CFC_TODO:
			//NoticeMgr.Ins.updateNotice(NoticeType.HangupEmojiLock)
		}

		if (this._torochAttackAdd != torochAttackAdd) {
			this._torochAttackAdd = torochAttackAdd;
			this.onSummonerInfoUpdate()
		}
	}

	private checkEmojiRed() {
		return this._torchAttackAddRed
	}



	private _cacheOfflienRewardS2c: DealOfflineHangUpR_HangUpCompetition_S2C;
	private _cacheOfflineRewardSectionID: number;

	public dealOfflineReward(s2c?: DealOfflineHangUpR_HangUpCompetition_S2C) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, false);
		if (s2c && s2c.clientReward && s2c.sectionId > 0) {
			this._cacheOfflienRewardS2c = s2c;
			this._cacheOfflineRewardSectionID = this.challengeInfo?.sectionId || 0;
		}
	}


	public showOfflineRewardView() {

		if (this._cacheOfflienRewardS2c) {
			let curSectionID = this._cacheOfflineRewardSectionID == 0 ? this.challengeInfo?.sectionId : this._cacheOfflineRewardSectionID;
			//挂机回来的奖励界面
			UIMgr.Ins.open(HangupBattleOfflineRewardView, UILayerType.View, { s2c: this._cacheOfflienRewardS2c, curSectionID: curSectionID });
			this._cacheOfflienRewardS2c = undefined;
		}
		// UIMgr.Ins.open(HangupBattleOfflineRewardView, UILayerType.View);
	}



	private _viewOnForce: boolean = false;
	public set viewOnForce(v: boolean) {
		this._viewOnForce = v;
	}
	public get viewOnForce(): boolean {
		return this._viewOnForce && UIMgr.Ins.getLayer(UILayerType.View).children.length <= 0;
	}


	///////////////////////////////////////////////////////////////////////////////////////////

	public challenge() {
		let curStage = TournamentModule.Ins.GetTournamentStage();
		if (curStage != TournamentStageType.matchStage) {
			//不在比赛阶段
			return;
		}
		HangUpCompetitionProxy.Ins.ChallengeRequest([]);
	}

	/**获取可以领取中，没有领取的最小的关卡 ,返回999999代表无奖励可以领取*/
	public getMinCanProxyId(): number {
		let passId = TournamentModule.Ins.challengeInfo?.record ?? 0;
		let hasGet = []
		if (TournamentModule.Ins.challengeInfo.targeted && TournamentModule.Ins.challengeInfo.targeted.length > 0) {
			TournamentModule.Ins.challengeInfo.targeted.forEach((value) => {
				hasGet.push(value);
			})
		}
		let useConfig = TournamentModule.Ins.level_rewardObj;
		let keys = Object.keys(useConfig);
		let min = 999999;
		keys.forEach((value) => {
			let level = Number(value);
			if (passId >= level && !hasGet.includes(level)) {
				if (level < min) {
					min = level;
				}
			}
		})
		return min;
	}

	//获取最小未领取的奖励关卡id
	public getMinUnPassRewId(): number {
		let passId = TournamentModule.Ins.challengeInfo?.record ?? 0;
		let useConfig = TournamentModule.Ins.level_rewardObj;
		let keys = Object.keys(useConfig);
		let min = 999999;
		keys.forEach((value) => {
			let level = Number(value);
			if (level > passId) {
				if (level < min) {
					min = level;
				}
			}
		})
		return min;
	}

	/** 有没有火把 */
	public checkHasTorchItem() {
		return this._hasHangupTorchItem
	}

	public checkHangupAchievementRewards() {
		return false
	}

	public clearCacheData() {

		super.clearCacheData();
	}



	public isBossBattle(sectionID: number, round: number) {
		let ret = false;
		ret = (this.getRoundType(sectionID, round) == TournamentBattleType.ChapterBoss);
		return ret;
	}


	///////////////////////////////////////////超时检测////////////////////////////////////////////////

	private _timeoutSecond: number = 30;

	public doBattleTimeout() {
		this._battleData.reset();
		this.challenge();
	}

	public get battleData(): HangupBattleData {
		return this._battleData;
	}

	///////////////////////////////////////////////////////////////////////////////////////////

	/** 跳转 */
	public jumpToTournamentView() {
		UIMgr.Ins.closeAllViewAndPanel();

		//let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		//console.log("当前服务器时间：" + curDate.toString());
		let cur_stage = TournamentModule.Ins.GetTournamentStage();
		// if(cur_stage != TournamentStageType.matchStage){
		//	TournamentModule.Ins.clearMatchingFailData();
		// }
		TournamentModule.Ins.clearMatchingFailData();

		switch (cur_stage) {
			case TournamentStageType.signUpStage:
			case TournamentStageType.readyStage:
			case TournamentStageType.endStage:
				CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);
				UIMgr.Ins.open(TournamentEntranceView, UILayerType.FullScreen);

				break;
			case TournamentStageType.matchStage:
				CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign);
				let SignUpStage = TournamentModule.Ins.SignUpStage;
				if (SignUpStage) {
					let isFail = UserCacheMgr.Ins.getData(TournamentModule.tournamentSaveDataKey);
					//@ts-ignore
					if (isFail && isFail.isMatchingFail) {
						//比赛阶段匹配失败了，无法参加比赛
						UIMgr.Ins.open(TournamentEntranceView, UILayerType.FullScreen);
					} else {
						//已报名，同时匹配成功了
						UIMgr.Ins.open(TournamentView, UILayerType.FullScreen);
					}
				} else {
					//未报名
					UIMgr.Ins.open(TournamentEntranceView, UILayerType.FullScreen);
				}
				break;
		}
		// UIMgr.Ins.close(CommonEntranceView);
	}


	private timeouts2: number;

	/** 报名请求 */
	public EnrolRequest() {
		if (!this.SignUpStage) {
			let curstage = TournamentModule.Ins.GetTournamentStage();
			if (curstage == TournamentStageType.matchStage) {
				//比赛正在进行时报名
				this.curStage = TournamentStageType.waitStage;
				this.clearTimeout2();
				this.timeouts2 = TimeMgr.Ins.callLater(5, () => {
					let cur = TournamentModule.Ins.GetTournamentStage();
					TournamentModule.Ins.setCurStage(cur);
					this.clearTimeout2();
				});
			}
			HangUpCompetitionProxy.Ins.EnrolRequest([]);
		}
		else {
			PopMgr.Ins.show(i18n`已报名`);
		}
	}

	public clearTimeout2() {
		if (this.timeouts2) {
			TimeMgr.Ins.remove(this.timeouts2);
			this.timeouts2 = 0;
		}
	}

	/**报名回调 */
	public EnrolRResponse(info: CompetitionInfo_HangUpCompetition_S2C, isSuss: boolean) {
		if (info) {
			TournamentModule.Ins.SetCompetitionInfo = info;
		}
		let cur = TournamentModule.Ins.GetTournamentStage();
		if (info && info.hadEnrolled && cur != TournamentStageType.matchStage) {
			//已报名了，比赛未开始
			TournamentModule.Ins.waitMatchStart();
		}
		TournamentModule.Ins.dispatchEvent(TournamentModuleEventType.UpdateSignUpBtn, isSuss);
	}



	/** 鼓舞升级 */
	public InspireRequest(level: number) {
		HangUpCompetitionProxy.Ins.InspireRequest({ count: level });
	}
	/** 鼓舞升级回调 */
	public InspireRResponse(info: InspireInfo_HangUpCompetition_S2C) {
		TournamentModule.Ins.updateinspireInfo(info);
		TournamentModule.Ins.dispatchEvent(TournamentModuleEventType.updateInspireLevel);
		TournamentModule.Ins.dispatchEvent(TournamentModuleEventType.updateInspireView);
	}

	private matchtimeout: number = 0;

	public tournamentChallenge() {
		let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition);
		if (runtime && runtime.isInBattle) {
			//JumpMgr.Ins.jumpTo(MODULE_Common_Enum.HangUpCompetition)
			// UIMgr.Ins.open(TournamentView, UILayerType.FullScreen);
		} else {
			//请求战斗
			this.challgeBattle();
			this.clearMatchTimeout();
			this.matchtimeout = TimeMgr.Ins.callInterval(1, () => {
				let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
				let matchEndTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchEndTime);
				if (curDate >= matchEndTime) {
					TournamentModule.Ins.closeTournamentBattle();
				}
			});
		}
	}

	public clearMatchTimeout() {
		if (this.matchtimeout) {
			TimeMgr.Ins.remove(this.matchtimeout);
			this.matchtimeout = 0;
		}
	}

	/** 调战斗 */
	public challgeBattle() {
		TournamentModule.Ins.doBattleTimeout();
	}

	////////////////////////////////////////////数据上报////////////////////////////////////////////////////
	private nodeReportBeforeChillange(sectionID: number, round: number) {
		if (sectionID == 1 && round == 1) {
			SDKMgr.Ins.nodeRecord(ReportType.Challenge1_1);
		}
	}

	private nodeReportChillangeSuccess(sectionID: number, round: number) {
		if (sectionID < 4) {
			let name = `Challenge${sectionID}_${round}Succ`
			//@ts-ignore
			let value = ReportType[name]
			if (value) {
				SDKMgr.Ins.nodeRecord(value);
			}
		} else if (sectionID == 4) {
			let roundLength = HangUpCompetitionLO.get(sectionID).round.length;
			if (roundLength == round) {
				SDKMgr.Ins.nodeRecord(ReportType.Challenge4Succ);
			}
		} else {
			SDKMgr.Ins.nodeRecord(ReportType.ChallengeSucc, { section: this._challengeInfo.sectionId });
		}
	}

	private nodeReportTouchAttack() {
		SDKMgr.Ins.nodeRecord(ReportType.ClickAttackFirst);
	}

	/** 获得比赛阶段 */
	public GetTournamentStage(): TournamentStageType {
		//当前时间
		let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		//报名开始时间
		let signUpBeginTime = this.getStageTime(TournamentStageTimeType.signUp_BeginTime);
		//报名结束时间
		let signUpEndTime = this.getStageTime(TournamentStageTimeType.signUp_EndTime);
		//比赛开始时间
		let matchBeginTime = this.getStageTime(TournamentStageTimeType.matchBeginTime);
		//比赛结束时间
		let matchEndTime = this.getStageTime(TournamentStageTimeType.matchEndTime);

		if (curDate >= signUpBeginTime && curDate <= signUpEndTime) {
			return TournamentStageType.signUpStage;
		}
		else if (curDate > signUpEndTime && curDate < matchBeginTime) {
			return TournamentStageType.readyStage;
		}
		else if (curDate >= matchBeginTime && curDate <= matchEndTime) {
			return TournamentStageType.matchStage;
		}
		else if (curDate > matchEndTime) {
			return TournamentStageType.endStage;
		}
		else {
			return TournamentStageType.endStage;
		}

	}

	/** 获得阶段时间 */
	public getStageTime(type: TournamentStageTimeType): Date {
		//confgTime 的数据[[1,10,0,0],[2,22,0,0],[3,10,0,0],[7,22,0,0]]
		let confgTime = ConstLO.get('HangUpCompetitionRoundTime');
		if (confgTime && confgTime.constValue) {
			let useConfig = JSON.parse(confgTime.constValue);
			switch (type) {
				case TournamentStageTimeType.signUp_BeginTime:
					return this.StageTime(useConfig[0]);
				case TournamentStageTimeType.signUp_EndTime:
					return this.StageTime(useConfig[1]);
				case TournamentStageTimeType.matchBeginTime:
					return this.StageTime(useConfig[2]);
				case TournamentStageTimeType.matchEndTime:
					return this.StageTime(useConfig[3]);
				case TournamentStageTimeType.nextSignUpTime:
					return this.getNextSignUpTime();
			}
		}
		return undefined;
	}

	/** 时间计算 */
	private StageTime(arg) {
		let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		let curDay = curDate.getDay() || 7;
		//当天的零点
		let zero = curDate.setHours(0, 0, 0, 0);
		let chaSec = zero - ((curDay - 1) * 24 * 60 * 60) * 1000;
		//当前周的周一0点
		let chaDate = new Date(chaSec);
		let t_s = chaDate.getTime();
		if (arg.length < 4) return undefined;
		let time = ((arg[0] - 1) * 24 * 60 * 60) + (arg[1] * 60 * 60) + (arg[2] * 60) + (arg[3]);
		chaDate.setTime(t_s + time * 1000);
		return chaDate;
	}

	/** 下次报名时间 */
	public getNextSignUpTime(): Date {
		let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		let signUpBeginTime = this.getStageTime(TournamentStageTimeType.signUp_BeginTime);
		let matchEndTime = this.getStageTime(TournamentStageTimeType.matchEndTime);


		let CurWeekSun = this.getCurWeekSun();
		//console.log("当前周周日：" + CurWeekSun.toString());

		if (curDate <= signUpBeginTime) {
			return signUpBeginTime;
		}
		else if (curDate >= matchEndTime && curDate <= CurWeekSun) {
			let chaDate = new Date();
			let times = signUpBeginTime.getTime();
			//下周时间
			let diff_value = 7 * 24 * 60 * 60 * 1000;
			chaDate.setTime(times + diff_value);
			return chaDate;
		}
	}

	public getCurWeekSun() {
		let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		let curDay = curDate.getDay() || 7;
		//当前天的23:59:59
		let zero = curDate.setHours(23, 59, 59, 0);
		let chaSec = zero + ((7 - curDay) * 24 * 60 * 60) * 1000;
		//当前周的周日23:59:59
		let chaDate = new Date(chaSec);
		return chaDate;
	}

	/* 关闭战斗 */
	public closeTournamentBattle() {
		if (UIMgr.Ins.isOpen(TournamentView)) {
			CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
			UIMgr.Ins.close(TournamentView);
			UIMgr.Ins.open(TournamentEntranceView, UILayerType.FullScreen);
		}
		let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpCompetition);
		if (runtime) {
			runtime.reset();
		}
	}

	/** 弹窗 */
	public OpenPopView() {

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpCompetition, false).allow) {
			let cur_stage = this.GetTournamentStage();
			let pop = UserCacheMgr.Ins.getTodayData("TournamentPop");
			if (cur_stage == TournamentStageType.signUpStage || cur_stage == TournamentStageType.matchStage) {
				if (!this.SignUpStage) {
					//@ts-ignore
					if (pop && pop.isChecked) {

					} else {
						let consts = ConstLO.get("HangUpCompetitionFirstStartTime");
						let value = consts.constValue;
						//标准比赛开始时间
						let Tournamnet_BeginTime = new Date(Number(value) * 1000);
						//服务器当前时间
						let serverTime = new Date(TimerManager.Ins.getServerTime(false) * 1000);
						if (serverTime < Tournamnet_BeginTime) {
							return;
						}


						//没报名，并且比赛阶段，不弹出
						if (cur_stage == TournamentStageType.matchStage && !this.SignUpStage) {
							return
						}

						//审核服配置 百人巅峰赛弹窗
						if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
							return
						}

						UIMgr.Ins.open(TournamentPopView, UILayerType.View);
					}
				}
			}
		}


	}

	public clearTimeout() {
		if (this.beginMatchtimeout) {
			TimeMgr.Ins.remove(this.beginMatchtimeout);
			this.beginMatchtimeout = 0;
		}
	}

	/**处理匹配失败保存的数据 */
	public clearMatchingFailData() {
		let serverTime = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		let isFail = UserCacheMgr.Ins.getData(TournamentModule.tournamentSaveDataKey);
		//@ts-ignore
		if (isFail && isFail.endTime && serverTime.getTime() > isFail.endTime) {
			UserCacheMgr.Ins.removaData(TournamentModule.tournamentSaveDataKey);
		}
	}

	/**保存匹配失败数据 */
	public saveTournamentSaveData(isFail: boolean) {
		let timedata = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchEndTime);
		let t = timedata.getTime();
		UserCacheMgr.Ins.saveData(TournamentModule.tournamentSaveDataKey, { endTime: t, isMatchingFail: isFail });
		TournamentModule.Ins.dispatchEvent(TournamentModuleEventType.StageInfoUpdate);
		if (UIMgr.Ins.isOpenAndShowed(TournamentView)) {
			UIMgr.Ins.close(TournamentView);
		}
	}

}
