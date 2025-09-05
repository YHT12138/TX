import { CanyonLO } from "../../config/CanyonLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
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
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EAttrType_Battle_Enum, EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { CanyonHeroInfo_CanyonHero_S2C } from "../../proxy/proto/CanyonHeroProto";
import { BuffPool_Canyon_S2C, CanyonBuff_Canyon_S2C, CanyonStatusType_Canyon_Enum, ChallengeInfo_Canyon_S2C, GetCanyonInfoR_Canyon_S2C, StageInfo_Canyon_S2C } from "../../proxy/proto/CanyonProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { SReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CanyonHeroProxy } from "../../proxy/proxy/CanyonHeroProxy";
import { CanyonProxy } from "../../proxy/proxy/CanyonProxy";
import { BattleAIUtils } from "../battle/ai/BattleAIUtils";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { AI_CANYON_ENTITY_ID, BattleCampPosType, BattleEnterSceneType, BattleEntityType, BattlePosConfigType } from "../battle/define/BattleClientDef";
import { BattleExpressionDyingType } from "../battle/expression/dying/BattleExpressionDyingType";
import { BattleCustomParamsVo } from "../battle/vos/BattleCustomParamsVo";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleVo } from "../battle/vos/BattleVo";
import { CommonModule } from "../common/CommonModule";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CommonEntranceView } from "../entrance/CommonEntranceView";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { CanyonBattleResultView } from "./CanyonBattleResultView";
import { CanyonBattleView } from "./CanyonBattleView";
import { CanyonBuffListView } from "./CanyonBuffListView";
import { CanyonFormationView } from "./CanyonFormationView";
import { CanyonHeroBagView } from "./CanyonHeroBagView";
import { CanyonMagicalListView } from "./CanyonMagicalListView";
import { CanyonMainView } from "./CanyonMainView";
import { CanyonSelectBuffView } from "./CanyonSelectBuffView";
import { CanyonEventType } from "./types/CanyonEventType";
import { CanyonBattleResultViewVo } from "./vos/CanyonBattleResultViewVo";
import { CanyonSelectBuffViewVo } from "./vos/CanyonSelectBuffViewVo";

@RefClass
@MVCRegister
export class CanyonModule extends BaseModule<CanyonEventType> {
	private static _instance: CanyonModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!CanyonModule._instance) {
			CanyonModule._instance = new CanyonModule();
		}
		return CanyonModule._instance;
	}

	public static EnterIntoCanyon: string = "EnterIntoCanyon";

	onEnterGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Canyon, this.jumpToCanyonView);

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Canyon, false).allow) {
			this.clearHero();
			CanyonProxy.Ins.GetCanyonInfoRequest([]);
			CanyonHeroProxy.Ins.GetCanyonHeroInfoRequest([]);
		}

		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this.openCanyonMainView.bind(this);
		newBattleConfig.openView = this.openBattleView.bind(this);
		newBattleConfig.closeView = this.closeBattleView.bind(this);
		newBattleConfig.openResultView = this.openResultView.bind(this);
		newBattleConfig.viewPrefab = "canyon/prefabs/view/canyon_battle_view";
		newBattleConfig.name = i18n("无限列车");
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeCanyon, newBattleConfig);

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeCanyon, this._onReceiveNewBattleHandler, this);

		// start 注册红点
		NoticeMgr.Ins.registerCB(NoticeType.Canyon, this.checkCanyonRed, this, MODULE_Common_Enum.Canyon);
		// end 注册红点

		this.addListener(CanyonEventType.ChallengeRResponse, this._onChallengeRResponse, this);
		this.addListener(CanyonEventType.ChallengeRErr, this._onChallengeRErr, this);
		this.addListener(CanyonEventType.DealBattleResultRErr, this._onDealBattleResultRErr, this);
	}

	onExitGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Canyon, this.jumpToCanyonView);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.ChallengeInfoUpdate, this);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeCanyon, this._onReceiveNewBattleHandler, this);
		BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeTrialBoss);
		NoticeMgr.Ins.removeCB(NoticeType.Canyon);

		this.removeListener(CanyonEventType.ChallengeRResponse, this._onChallengeRResponse, this);
		this.removeListener(CanyonEventType.ChallengeRErr, this._onChallengeRErr, this);
		this.removeListener(CanyonEventType.DealBattleResultRErr, this._onDealBattleResultRErr, this);

		this._stageInfo = null;
		this._heroStore.clear();
		this._buffPool.clear();
		this._buffList.clear();
		this.isFirstInBattle = true;
		this._inDealBattleResultRequest = false;

		this._clearDealTimer();
		this._clearChallengeTimer();
	}

	onLoad() {}

	onUpdateData(): void {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Canyon, false).allow) {
			this.clearHero();
			this._isNewDay = true;
			CanyonProxy.Ins.GetCanyonInfoRequest([]);
			CanyonHeroProxy.Ins.GetCanyonHeroInfoRequest([]);

			// 当前时间
			let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
			let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();

			let entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.Canyon).timeConfig);

			let isOpen = false;
			for (let i = 0, len = entranceTime.length; i < len; i++) {
				let entranceCfgTmp = entranceTime[i];
				if (curDay >= entranceCfgTmp[2][0] && curDay <= entranceCfgTmp[2][1]) {
					isOpen = true;
					break;
				}
			}

			// // 跨天结束玩法时剔出玩家
			// if (!isOpen) {
			// 	if (UIMgr.Ins.isOpenAndShowed(CanyonBattleView)) {
			// 		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
			// 		UIMgr.Ins.close(CanyonBattleView, true);
			// 	}
			// 	if (UIMgr.Ins.isOpenAndShowed(CanyonFormationView)) {
			// 		UIMgr.Ins.close(CanyonFormationView, true);
			// 	}
			// 	if (UIMgr.Ins.isOpenAndShowed(CanyonBattleResultView)) {
			// 		UIMgr.Ins.close(CanyonBattleResultView, true);
			// 	}
			// 	if (UIMgr.Ins.isOpenAndShowed(CanyonBuffListView)) {
			// 		UIMgr.Ins.close(CanyonBuffListView, true);
			// 	}
			// 	if (UIMgr.Ins.isOpenAndShowed(CanyonHeroBagView)) {
			// 		UIMgr.Ins.close(CanyonHeroBagView, true);
			// 	}
			// 	if (UIMgr.Ins.isOpenAndShowed(CanyonMagicalListView)) {
			// 		UIMgr.Ins.close(CanyonMagicalListView, true);
			// 	}
			// 	if (UIMgr.Ins.isOpenAndShowed(CanyonMainView)) {
			// 		UIMgr.Ins.close(CanyonMainView, true);
			// 	}
			// 	if (UIMgr.Ins.isOpenAndShowed(CanyonSelectBuffView)) {
			// 		UIMgr.Ins.close(CanyonSelectBuffView, true);
			// 	}
			// }
		}
	}

	private _clearDealTimer(): void {
		if (this.dealTimer > 0) {
			TimeMgr.Ins.remove(this.dealTimer);
			this.dealTimer = 0;
		}
	}

	private _clearChallengeTimer(): void {
		if (this.challengeTimer > 0) {
			TimeMgr.Ins.remove(this.challengeTimer);
			this.challengeTimer = 0;
		}
	}

	private _tryNextChallenge(): void {
		this._clearChallengeTimer();
		this.challengeTimer = TimeMgr.Ins.callLater(6, () => {
			// 可能是丢包或者其他特殊情况导致的接口没有返回，重新请求下
			this.challengeTimer = 0;
			this.log('重新请求首场战斗');
			CanyonProxy.Ins.ChallengeRequest([{requestSource: 'challengeTimer'}]);
			this._tryNextChallenge();
		});
	}

	private _onChallengeRResponse(target: CanyonModule, args: any[]): void {
		let param: { requestSource: string } = args[0][0];
		if (param?.requestSource == 'challengeTimer') {
			this._clearChallengeTimer();
		} else if (param?.requestSource == 'dealTimer') {
			this._clearDealTimer();
		}
	}

	private _onChallengeRErr(target: CanyonModule, args: any[]): void {
		let param: { requestSource: string } = args[0][0];
		if (param?.requestSource == 'challengeTimer') {
			this._clearChallengeTimer();
		} else if (param?.requestSource == 'dealTimer') {
			this._clearDealTimer();
		}
	}

	private _onDealBattleResultRErr(target: CanyonModule, args: any[]): void {
		this._clearDealTimer();
	}

	/////////////////////////////事件监听////////////////////////////////
	private jumpToCanyonView() {
		UIMgr.Ins.closeAllViewAndPanel();

		if (CanyonModule.Ins.stageInfo.isNewRound) {
			UIMgr.Ins.close(CommonEntranceView);
			UIMgr.Ins.open(CanyonMainView, UILayerType.FullScreen);
		} else {
			let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
			let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();

			let stageLen = CanyonLO.store.length;
			// if (!CanyonModule.Ins.stageInfo.isNewRound && curDay != 7 && CanyonModule.Ins.stageInfo.status == CanyonStatusType_Canyon_Enum.Challenging) {
			if (!CanyonModule.Ins.stageInfo.isNewRound && curDay != 7 && CanyonModule.Ins.stageInfo.status == CanyonStatusType_Canyon_Enum.Challenging && CanyonModule.Ins.stageInfo.stageId <= stageLen) {
				UIMgr.Ins.open(CanyonBattleView, UILayerType.View);
			} else {
				UIMgr.Ins.close(CommonEntranceView);
				UIMgr.Ins.open(CanyonMainView, UILayerType.FullScreen);
			}
		}
	}

	/**
	 * 监听挂机数据更新
	 */
	private ChallengeInfoUpdate() {
		if (this._stageInfo) {
			return;
		}

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Canyon, false).allow) {
			CanyonProxy.Ins.GetCanyonInfoRequest([]);
			CanyonHeroProxy.Ins.GetCanyonHeroInfoRequest([]);
		}
	}

	/**
	 * 接收到战报
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onReceiveNewBattleHandler(target: BattleModule, args: [string]) {
		let uuid = args[0];
		let battleVo: BattleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (!battleVo || battleVo.battleType != EBattleType_Battle_Enum.EBattleTypeCanyon) {
			return;
		}

		// 回合数
		battleVo.maxRound = CanyonLO.get(this._stageInfo.stageId).battleRound;

		/////// 飘奖励数据 ///////

		let params = new BattleCustomParamsVo();
		params.battleType = battleVo.battleType;
		params.bossDescCode = 0;
		params.args = {
			ext: {},
		};

		if (this.isBossStage(this._stageInfo.stageId)) {
			params.bossTips = "ui_BOSSlaixi_1_01";
		}

		/////// 进场方式 ///////
		let enterType = BattleEnterSceneType.LeftStand_RightMove;
		if (this.isFirstInBattle) {
			this.isFirstInBattle = false;
			enterType = BattleEnterSceneType.LeftMove_RightMove;
		}
		///////////////////////////////////

		params.enterType = enterType;
		params.args.delayEnd = -0.5;

		if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
			params.args.ext.dyingEntityID = AI_CANYON_ENTITY_ID;
		}

		let pid = PlayerModule.Ins.playerInfo.playerId;
		// let entity = BattleAIUtils.createEntity(EBattleType_Battle_Enum.EBattleTypeCanyon,BattlePosConfigType.Canyon, BattleCampPosType.Left, 42009999, pid, AI_CANYON_ENTITY_ID, BattleEntityType.HERO, {
		// 	[EAttrType_Battle_Enum.Atk]: 0,
		// 	[EAttrType_Battle_Enum.Life]: 1000,
		// 	[EAttrType_Battle_Enum.Defence]: 1000,
		// 	[EAttrType_Battle_Enum.Anger]: 50,
		// 	[EAttrType_Battle_Enum.Speed]: 0,
		// });

		// if (entity) {
		// 	battleVo.aiEntitys.clear();
		// 	entity.exitWay = BattleExpressionDyingType.CanyonTower;
		// 	battleVo.posConfigType = BattlePosConfigType.Canyon;
		// 	battleVo.aiEntitys.push(entity);
		// }

		battleVo.posConfigType = BattlePosConfigType.Canyon;

		let id = BattleModule.Ins.cacheCustomParams(params);
		battleVo.clientKey = id;

		BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeCanyon);
	}

	private openCanyonMainView() {
		this.jumpToCanyonView();
	}

	public openBattleView() {
		if (!UIMgr.Ins.isOpenAndShowed(CanyonBattleView)) {
			let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeCanyon);
			if (runtime) {
				if (runtime.isLoaded) {
					runtime.start();
				} else if (!UIMgr.Ins.isOpenAndShowed(CanyonFormationView)) {
					runtime.startLoadResource(() => {
						runtime.setLayer(BattleMgr.Ins.liveRoot, false);
						runtime.start();
					});
				}
			}
		} else {
			this.dispatchEvent(CanyonEventType.BattleStart);
		}
	}

	public closeBattleView() {
		this.dispatchEvent(CanyonEventType.BattleEnd);
	}

	// 是否正在调用 DealBattleResultRequest 接口中，避免调多次
	private _inDealBattleResultRequest: boolean = false;

	/**
	 * 挑战结束
	 * @param uuid
	 */
	private openResultView(uuid: string) {
		let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();
		if (this._stageInfo.isNewRound || curDay == 7) {
			return;
		}

		let curBattle = BattleModule.Ins.getBattleByUUID(uuid);

		if (this._inDealBattleResultRequest) {
			return;
		}

		this._inDealBattleResultRequest = true;

		this._clearDealTimer();
		this.dealTimer = TimeMgr.Ins.callLater(6, () => {
			// 可能是丢包或者其他特殊情况导致的接口没有返回，重新请求下
			this.dealTimer = 0;
			this._inDealBattleResultRequest = false;
			this.log('重新请求下一场战斗');
			CanyonProxy.Ins.ChallengeRequest([{requestSource: 'dealTimer'}]);
			// this.openResultView(uuid);
		});

		CanyonProxy.Ins.DealBattleResultRequest([
			() => {
				this._inDealBattleResultRequest = false;
				this._clearDealTimer();

				//显示奖励
				let stageLen = CanyonLO.store.length;
				if (curBattle?.result == EBattleResult_Battle_Enum.EBattleResultLose || this._stageInfo.stageId > stageLen || this._stageInfo.isNewRound) {
					// 失败或者打通关了。显示通关、领取奖励
					if (UIMgr.Ins.isOpenAndShowed(CanyonBattleView)) {
						// 处于战斗场景中，直接打开
						let rewardList: List<IEntityData> = new List<IEntityData>();
						if (this.stageInfo?.totalRewards?.rewards?.length) {
							this.stageInfo?.totalRewards?.rewards.forEach((reward: SReward_GameDef_S2C) => {
								rewardList.add({
									type: reward.type,
									code: reward.code,
									num: reward.num,
								});
							});
						}
						this.showResultview(this.stageInfo.stageId - 1, rewardList);
					} else {
					}

					this.clearHero();
				}
			},
		]);
	}

	// /**测试数据 */
	// public saveData() {
	// 	let testReward = new List<SReward_GameDef_S2C>();
	// 	testReward.add({
	// 		code: 34200004,
	// 		expiredDt: 0,
	// 		num: 1,
	// 		playerLevel: 0,
	// 		type: 3,
	// 	});
	// 	testReward.add({
	// 		code: 34200005,
	// 		expiredDt: 0,
	// 		num: 4,
	// 		playerLevel: 0,
	// 		type: 3,
	// 	});
	// 	testReward.add({
	// 		code: 34200003,
	// 		expiredDt: 0,
	// 		num: 1,
	// 		playerLevel: 0,
	// 		type: 3,
	// 	});
	// 	testReward.add({
	// 		code: 34200002,
	// 		expiredDt: 0,
	// 		num: 3,
	// 		playerLevel: 0,
	// 		type: 3,
	// 	});

	// 	let clientReward: SClientReward_GameDef_S2C = {
	// 		items: testReward,
	// 	};

	// 	let serverRewardList: ServerRewardList = new ServerRewardList();
	// 	let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(clientReward);
	// 	rewardList.parsers.forEach((parser: IEntityParser) => {
	// 		serverRewardList.addParser(parser);
	// 	});

	// 	// let sweepStageNum = 10;

	// 	// if (serverRewardList?.rewardList?.length > 0) {
	// 	// 	// 打开奖励界面
	// 	// 	let viewData: ICommonRewardData = {
	// 	// 		entityList: serverRewardList.rewardList,
	// 	// 		sweepTip: `扫荡结束，共通关${sweepStageNum}波关卡，获得以下奖励`,
	// 	// 	};
	// 	// 	UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
	// 	// }

	// 	// // 入背包
	// 	// serverRewardList.handleClientReward(false);

	// 	let viewVo: CanyonMagicalListViewVo = {
	// 		clientReward: clientReward,
	// 	};
	// 	UIMgr.Ins.open(CanyonMagicalListView, UILayerType.View, viewVo);
	// }

	//-----------------------------------------------------------------

	/////////////////////////////变量、常量生命////////////////////////////////
	//
	private dealTimer: number = 0;
	private challengeTimer: number = 0;
	// 玩法基本信息
	private _stageInfo: StageInfo_Canyon_S2C = null;
	// 英雄数据
	private _heroStore: Dictionary<string, CanyonHeroInfo_CanyonHero_S2C> = new Dictionary<string, CanyonHeroInfo_CanyonHero_S2C>();
	// 上阵英雄
	public heroInPos: List<string> = new List<string>();
	// 可选buff卡池
	private _buffPool: List<BuffPool_Canyon_S2C> = new List<BuffPool_Canyon_S2C>();
	// 已选buff
	private _buffList: List<CanyonBuff_Canyon_S2C> = new List<CanyonBuff_Canyon_S2C>();
	// 是否第一次进战场
	public isFirstInBattle: boolean = true;
	// 当前时间
	private _curDate: Date = new Date();
	// 是否跨天
	private _isNewDay: boolean = false;

	public set stageInfo(stageInfo: StageInfo_Canyon_S2C) {
		let stageLen = CanyonLO.store.length;
		this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
		let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();

		if ((this._stageInfo == null || this._isNewDay) && curDay != 7 && stageInfo.status == CanyonStatusType_Canyon_Enum.Ready && stageInfo.stageId <= stageLen && !stageInfo.isNewRound) {
			// 进游戏时自动请求战斗
			CanyonProxy.Ins.ChallengeRequest([{requestSource: 'challengeTimer'}]);
			this._tryNextChallenge();
		}

		this._stageInfo = stageInfo;

		if (this._isNewDay && (stageInfo.isNewRound || curDay == 7) && UIMgr.Ins.isOpenAndShowed(CanyonBattleView) && stageInfo.status == CanyonStatusType_Canyon_Enum.Challenging) {
			// 处理跨天还在战斗中的情况
			let rewardList: List<IEntityData> = new List<IEntityData>();
			if (stageInfo?.totalRewards?.rewards?.length) {
				stageInfo?.totalRewards?.rewards.forEach((reward: SReward_GameDef_S2C) => {
					rewardList.add({
						type: reward.type,
						code: reward.code,
						num: reward.num,
					});
				});
			}
			this.showResultview(stageInfo.stageId - 1, rewardList);
			this.clearHero();
		}

		if (this._isNewDay) {
			this._isNewDay = false;
		}

		this.dispatchEvent(CanyonEventType.StageInfoUpdate);

		NoticeMgr.Ins.updateNotice(NoticeType.Canyon);
	}

	public get stageInfo() {
		return this._stageInfo;
	}

	public set heroList(heroList: List<CanyonHeroInfo_CanyonHero_S2C>) {
		heroList = heroList ?? new List<CanyonHeroInfo_CanyonHero_S2C>();

		heroList.forEach((hero: CanyonHeroInfo_CanyonHero_S2C) => {
			if (this._heroStore.contains(hero.hero.uuid)) {
				this._heroStore.overlay(hero.hero.uuid, hero);
			} else {
				this._heroStore.add(hero.hero.uuid, hero);
			}
		});

		this.heroInPos.clear();
		this._heroStore.foreach((uuid: string, heroInfo: CanyonHeroInfo_CanyonHero_S2C) => {
			if (heroInfo.hero.pos > 0) {
				this.heroInPos.add(heroInfo.hero.uuid);
			}
		});

		this.dispatchEvent(CanyonEventType.HeroListUpdate);
	}

	public get heroList() {
		return this._heroStore.getValues();
	}

	public set buffPool(buffPool: List<BuffPool_Canyon_S2C>) {
		buffPool = buffPool ?? new List<BuffPool_Canyon_S2C>();
		this._buffPool = buffPool;

		if (this._buffPool.length > 0 && (UIMgr.Ins.isOpenAndShowed(CanyonBattleView) || UIMgr.Ins.isOpenAndShowed(CanyonMainView))) {
			let viewVo: CanyonSelectBuffViewVo = new CanyonSelectBuffViewVo();
			viewVo.isShowQuickSelectBtn = false;
			UIMgr.Ins.open(CanyonSelectBuffView, UILayerType.View, viewVo);
		}
	}
	public get buffPool() {
		return this._buffPool;
	}

	public set buffList(buffList: List<CanyonBuff_Canyon_S2C>) {
		buffList = buffList ?? new List<CanyonBuff_Canyon_S2C>();
		this._buffList = buffList;
	}
	public get buffList() {
		return this._buffList;
	}

	/**
	 * 更新buff数据
	 * @param buffInfo buff数据
	 * @param buff 服务端自动选择的buff
	 */
	public updateBuff(buffInfo: ChallengeInfo_Canyon_S2C, buff: CanyonBuff_Canyon_S2C = null) {
		let buffPool = buffInfo.poolList ?? new List<BuffPool_Canyon_S2C>();
		let buffList = buffInfo.buffList ?? new List<CanyonBuff_Canyon_S2C>();

		this._buffPool = buffPool;
		this._buffList = buffList;

		if (UIMgr.Ins.isOpenAndShowed(CanyonBattleView) || UIMgr.Ins.isOpenAndShowed(CanyonMainView)) {
			if (this._buffPool.length > 0 && !buff) {
				let viewVo: CanyonSelectBuffViewVo = new CanyonSelectBuffViewVo();
				viewVo.isShowQuickSelectBtn = this._buffPool.length > 1;
				UIMgr.Ins.open(CanyonSelectBuffView, UILayerType.View, viewVo);
			} else if (buff) {
				this.dispatchEvent(CanyonEventType.AutoSelectBuff, buff);
			}
		}
	}

	//-----------------------------------------------------------------

	/////////////////////////////对外接口////////////////////////////////
	public getHeroByUuid(uuid: string): CanyonHeroInfo_CanyonHero_S2C {
		return this._heroStore.getValue(uuid);
	}

	/**
	 * 清除英雄缓存
	 */
	public clearHero() {
		this._heroStore.clear();
		this.heroInPos.clear();
	}

	//-----------------------------------------------------------------

	/////////////////////////////对内接口////////////////////////////////
	public isBossStage(stageId: number): boolean {
		return JSON.parse(CanyonLO.get(stageId).creeps)?.length == 1;
	}

	/**
	 * 打开战斗结算界面
	 * @param stageId
	 * @param rewardList
	 */
	public showResultview(stageId: number, rewardList: List<IEntityData>) {
		if (UIMgr.Ins.isOpenAndShowed(CanyonFormationView)) {
			UIMgr.Ins.close(CanyonFormationView, true);
		}
		if (UIMgr.Ins.isOpenAndShowed(CanyonBuffListView)) {
			UIMgr.Ins.close(CanyonBuffListView, true);
		}
		if (UIMgr.Ins.isOpenAndShowed(CanyonHeroBagView)) {
			UIMgr.Ins.close(CanyonHeroBagView, true);
		}
		if (UIMgr.Ins.isOpenAndShowed(CanyonMagicalListView)) {
			UIMgr.Ins.close(CanyonMagicalListView, true);
		}
		if (UIMgr.Ins.isOpenAndShowed(CanyonSelectBuffView)) {
			UIMgr.Ins.close(CanyonSelectBuffView, true);
		}

		UserCacheMgr.Ins.saveData(CanyonModule.EnterIntoCanyon, { EnterIntoCanyon: false });

		let viewVo: CanyonBattleResultViewVo = new CanyonBattleResultViewVo();
		viewVo.stageId = stageId;
		viewVo.reward = rewardList;

		UIMgr.Ins.open(CanyonBattleResultView, UILayerType.View, viewVo);
	}

	//-----------------------------------------------------------------

	/////////////////////////////红点检测////////////////////////////////
	private checkCanyonRed() {
		let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
		let curDay = curDate.getDay();

		if (!this._stageInfo || curDay == 0) {
			return false;
		}

		// 是否有次数
		let hasTime = this._stageInfo.cTimes > 0;

		// 是否有结算
		let isOpenResultView = UserCacheMgr.Ins.getData(CanyonModule.EnterIntoCanyon);
		let hasResult = this._stageInfo.stageId != CanyonStatusType_Canyon_Enum.Challenging && isOpenResultView?.[CanyonModule.EnterIntoCanyon];

		// 是否有武器可以领取
		let hasSq = this._stageInfo?.specialRewards?.rewards?.length ?? 0;

		return hasTime || hasResult || hasSq;
	}
	//-----------------------------------------------------------------
}
