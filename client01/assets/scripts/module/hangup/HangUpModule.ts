import { HangUpCreepLO } from "../../config/HangUpCreepLO";
import { HangUpLO } from "../../config/HangUpLO";
import { HangUpTurretLO } from "../../config/HangUpTurretLO";
import { BattleEffectPool } from "../../core/behavior_tree/componets/effect/BattleEffectPool";
import { ON_SHOW_DATA_TYPE } from "../../core/constant/ClientEnum";
import { GameMgr } from "../../core/manager/GameMgr";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr, UnlockMgrLockType } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { ExclusiveGroup, UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { EAttrType_Battle_Enum, EBattleResult_Battle_Enum, EBattleSide_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { ChallengeInfo_HangUpSystem_S2C, DealBattleResult_HangUpSystem_C2S, DealOfflineHangUpR_HangUpSystem_S2C, HangUpInfo_HangUpSystem_S2C, TurretInfo_HangUpSystem_S2C } from "../../proxy/proto/HangUpSystemProto";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { HangUpSystemProxy } from "../../proxy/proxy/HangUpSystemProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { BattleAIUtils } from "../battle/ai/BattleAIUtils";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleUserCmdMgr } from "../battle/BattleUserCmdMgr";
import { AI_TORCH_ENTITY_ID, AI_TORCH_ENTITY_SKILL_ID, BattleAIMode, BattleCampPosType, BattleEnterSceneType, BattleEntityType, BattleUserCmdType, BATTLE_TORCH_GUIDE_POS, BattlePosConfigType } from "../battle/define/BattleClientDef";
import { BattleUtils } from "../battle/utils/BattleUtils";
import { BattleCustomParamsVo } from "../battle/vos/BattleCustomParamsVo";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleUserCmdVo } from "../battle/vos/BattleUserCmdVo";
import { CommonModule } from "../common/CommonModule";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { MutuallyExclusiveViewOrder } from "../common/types/MutuallyExclusiveViewOrder";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { HighPVPPopView } from "../higtPVP/HighPVPPopView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { HangupBattleData } from "./HangupBattleData";
import { HangupBattleOfflineRewardView } from "./HangupBattleOfflineRewardView";
import { HangupBattleResultView } from "./HangupBattleResultView";
import { HangupCacheVo } from "./HangupCacheVo";
import { HangUpModuleEventType } from "./HangUpModuleEventType";
import { HangupOfflineRewardView } from "./HangupOfflineRewardView";
import { HangupPathUtils } from "./HangupPathUtils";
import { HangupSectionPassView } from "./HangupSectionPassView";
import { HangupTodayCacheVo } from "./HangupTodayCacheVo";
import { HangUpView } from "./HangUpView";

@MVCRegister
@RefClass
export class HangUpModule extends BaseModule<HangUpModuleEventType> {

	private static m_Ins: HangUpModule;
	public static get Ins(): HangUpModule {
		if (!this.m_Ins) {
			this.m_Ins = new HangUpModule();
		}
		return this.m_Ins;
	}

	private constructor() {
		super();
	}
	// 挂机信息

	private _hangupInfo: HangUpInfo_HangUpSystem_S2C;
	private _challengeInfo: ChallengeInfo_HangUpSystem_S2C;
	private _torochAttack: number = 0;
	private _torochEnableCode: number = 0;
	public get torochEnableCode() {
		return this._torochEnableCode
	}

	private _torchDC;
	private _battleData: HangupBattleData;


	private _updateHandler = undefined

	onLoad() {
		this._onBackGround = false;
		UnlockMgr.Ins.registerGetKeyFunc(UnlockMgrLockType.HangUpSection, this.getHangUpSectionId, this)
	};

	getHangUpSectionId() {
		return this._challengeInfo?.sectionId || 0
	}

	onEnterGame() {
		this.loadCacheData();
		this.loadTodayCacheData()
		this._battleData = new HangupBattleData();

		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.HangUpSystem, this.jumpToHangUpView);
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Ranking, this.jumpToRankView);
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.HangUpSystemEarn, this.jumpToHangUpOffLineRewardView);
		NoticeMgr.Ins.setChildType(NoticeType.PVP_Play, NoticeType.World_King);
		NoticeMgr.Ins.setChildType(NoticeType.PVE_Play, [NoticeType.RaceTower, NoticeType.Downtown]);

		// start 战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = this.openAdventureMainView.bind(this);
		newBattleConfig.openView = this.openBattleView.bind(this);
		newBattleConfig.closeView = this.closeBattleView.bind(this);
		newBattleConfig.openResultView = this.openResultView.bind(this);
		newBattleConfig.viewPrefab = "battle/prefabs/view/battle_pve_view";
		newBattleConfig.name = i18n("冒险");

		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeHangUpSystem, newBattleConfig);
		SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this.onSummonerInfoUpdate, this);
		BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeHangUpSystem, this.battleRecived, this);
		HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this.onTeamUpdate, this);
		BagModule.Ins.addListener(BagModuleEventType.Update, this.bagItemUpdate, this);

		// start 注册红点
		NoticeMgr.Ins.setChildType(NoticeType.Hangup, [NoticeType.HangupAchievementRewards]);
		// NoticeMgr.Ins.setNoticeShowType(NoticeType.Hangup, { showNum: true, onlyCountOne: true })

		NoticeMgr.Ins.setChildType(NoticeType.HangupLeftBottomBtn, [NoticeType.Task_Main, NoticeType.MailMain, NoticeType.Friend]);
		//红点数据
		NoticeMgr.Ins.registerCB(NoticeType.HangupAchievementRewards, this.checkHangupAchievementRewards, this)

		this._clickNum = 0;

		UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [HangupBattleOfflineRewardView], MutuallyExclusiveViewOrder.HangupBattleOfflineRewardView)
		UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [HangupBattleResultView], MutuallyExclusiveViewOrder.HangupBattleResultView)
		UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [HangupSectionPassView], MutuallyExclusiveViewOrder.HangupSectionPassView)
		UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [HighPVPPopView], MutuallyExclusiveViewOrder.HighPVPPopView)

		this._updateHandler = {
			onUpdate: this._updateHandlerFunc.bind(this)
		}
		UpdateMgr.Ins.addUpdateHandler(this._updateHandler)

		HangUpModule.Ins.challenge();


		cc.game.on(cc.game.EVENT_HIDE, this.onBackGround, this);
		cc.game.on(cc.game.EVENT_SHOW, this.onForeGround, this);
	}

	onExitGame() {

		this._hasHangupTorchItem = false;
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.HangUpSystem, this.jumpToHangUpView);
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Ranking, this.jumpToRankView);
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.HangUpSystemEarn, this.jumpToHangUpOffLineRewardView);
		NoticeMgr.Ins.removeCB(NoticeType.PVP_Play);
		NoticeMgr.Ins.removeCB(NoticeType.PVE_Play);
		BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeHangUpSystem, this.battleRecived, this);
		HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this.onTeamUpdate, this);
		SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this.onSummonerInfoUpdate, this);
		if (this._torchDC > 0) {
			TimeMgr.Ins.remove(this._torchDC);
			this._torchDC = 0;
		}
		UIMgr.Ins.close(HangUpView, true);
		UIMgr.Ins.removeMutuallyExclusive(ExclusiveGroup.Group1, [HangupBattleOfflineRewardView])
		this._hangupInfo = undefined
		this._challengeInfo = undefined
		BagModule.Ins.removeListener(BagModuleEventType.Update, this.bagItemUpdate, this);
		UpdateMgr.Ins.removeUpdateHandler(this._updateHandler)
		this._updateHandler = undefined

		if (this._autoTorchHandle) {
			TimeMgr.Ins.remove(this._autoTorchHandle)
			this._autoTorchHandle = undefined;
		}
		this.clearCacheData();
		cc.game.off(cc.game.EVENT_HIDE, this.onBackGround, this);
		cc.game.off(cc.game.EVENT_SHOW, this.onForeGround, this);
	}

	onUpdateData(): void {
		//掉线重连或跨天，不主动计时
		this.loadTodayCacheData();

		let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
		if (runtime.isInBattle) {
			//恢复计时
			if (!this._onBackGround) {
				HangUpSystemProxy.Ins.RequestStartTurretRequest();
			}
		} else {
			this._battleData.reset();
			HangUpSystemProxy.Ins.GetHangUpSystemInfoRequest([]);
		}
	};

	private _onBackGround: boolean = false;

	private onForeGround() {
		this._onBackGround = false;
		//恢复计时
		HangUpSystemProxy.Ins.RequestStartTurretRequest();
		//恢复战斗
		// this.dispatchEvent(HangUpModuleEventType.PlayBattle)
	}

	private onBackGround() {

		//暂停计时
		this._onBackGround = true;
		HangUpSystemProxy.Ins.RequestStopTurretRequest();
		//暂停战斗
		// this.dispatchEvent(HangUpModuleEventType.PauseBattle)
	}

	private _hasHangupTorchItem: boolean = false;
	private bagItemUpdate() {
		let a = BagModule.Ins.hasBagItemByType(EPropType_Prop_Enum.EPropTypeHangUpSystemTurret);

		if (a != this._hasHangupTorchItem) {
			this._hasHangupTorchItem = a;
			this.dispatchEvent(HangUpModuleEventType.HangupTorchItemChanged)
		}
	}

	private _updateHandlerFunc(dt: number) {
		let _window: any = window
		if (_window && _window.onShowQuery && _window.onShowQuery[ON_SHOW_DATA_TYPE.HangUpBind]) {
			let data = _window.onShowQuery[ON_SHOW_DATA_TYPE.HangUpBind]
			_window.onShowQuery[ON_SHOW_DATA_TYPE.HangUpBind] = undefined
			let friendId = data.friendId
			HangUpSystemProxy.Ins.ClickWeChatHangUpLinkRequest({ playerId: friendId }, [])
		}

		//超时检测
		if (this._battleData.uuid == "") {
			this._battleData.timeout += dt;
			if (this._battleData.timeout > this._timeoutSecond) {
				this.doBattleTimeout();
			}
		} else {
			if (this._battleData.startDt) {
				if (TimeMgr.Ins.timestamp - this._battleData.startDt > 600) {
					this.reBattle()
				}
			}
		}
	}


	public updateInfo(info: HangUpInfo_HangUpSystem_S2C) {
		this._hangupInfo = info;
		this.dispatchEvent(HangUpModuleEventType.InfoUpdate);

	}

	public updateChallengeInfo(info: ChallengeInfo_HangUpSystem_S2C) {
		this._challengeInfo = info;
		UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.HangUpSection]);
		UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.ServerOpenDayAndHangUpSection]);
		UnlockMgr.Ins.onRelateDataUpdate(UnlockMgrLockType.HangUpSection)
		this.checkTurret();
		this.dispatchEvent(HangUpModuleEventType.ChallengeInfoUpdate);
		this.dispatchEvent(HangUpModuleEventType.TurretInfoUpdate);
		NoticeMgr.Ins.updateNotice(NoticeType.HangupAchievementRewards);
		HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.UpdateBtns)

		SDKMgr.Ins.SaveOpenContextData()
	}

	public updateTurretInfo(info: TurretInfo_HangUpSystem_S2C) {
		if (this._challengeInfo) {
			this._challengeInfo.turretList = info;
		}
		this.checkTurret();
		this.dispatchEvent(HangUpModuleEventType.TurretInfoUpdate);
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
		if (this._torochAttack != SummonerModule.Ins.clickAttack) {
			this._torochAttack = SummonerModule.Ins.clickAttack;
			this.sendBattleTorchCmd();
		}
	}

	private sendBattleTorchCmd() {
		//更新
		BattleUserCmdMgr.Ins.push(EBattleType_Battle_Enum.EBattleTypeHangUpSystem, new BattleUserCmdVo(BattleUserCmdType.TORCH_ATTACK_CHANGED,
			{
				entityID: AI_TORCH_ENTITY_ID,
				attack: SummonerModule.Ins.clickAttack,
				code: this._torochEnableCode,
			}))
	}

	public getRoundType(sectionID: number, round: number): number {
		let hangupCfg = HangUpLO.get(sectionID);
		let length = hangupCfg.round.length;
		if (length <= 1) {
			return 2;
		} else {
			if (sectionID <= 2) {
				return 1
			} else {
				if (length == round) {
					return 4;
				} else if (length - 1 == round) {
					return 3
				} else {
					return 1;
				}
			}
		}
	}

	private _rolePos = cc.v3(0, 0, 0);

	public get rolePos(): cc.Vec3 {
		return this._rolePos;
	}

	private battleRecived(target: any, args: any[]) {
		let uuid = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (battleVo) {

			//挑战埋点
			this.nodeReportBeforeChillange(this._challengeInfo.sectionId, this._challengeInfo.round);

			this._battleData.reset();
			this._battleData.uuid = uuid;
			this._battleData.startDt = TimeMgr.Ins.timestamp;
			let hangupCfg = HangUpLO.get(this._challengeInfo.sectionId);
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

			let creepConfig = HangUpCreepLO.get(hangupCfg.round[this._challengeInfo.round - 1]);
			battleVo.maxRound = creepConfig.battleRound;
			//创建虚拟的AI单位
			let speed = 0;
			let skillID = 0;
			if (this._torochEnableCode > 0) {
				let cfg = HangUpTurretLO.get(this._torochEnableCode);
				speed = cfg.frequence;
				skillID = cfg.skill;
			}
			let pid = PlayerModule.Ins.playerInfo.playerId;
			let entity = BattleAIUtils.createEntity(EBattleType_Battle_Enum.EBattleTypeHangUpSystem,BattlePosConfigType.Hangup, BattleCampPosType.Left, this._torochEnableCode, pid, AI_TORCH_ENTITY_ID, BattleEntityType.TORCH, {
				[EAttrType_Battle_Enum.Atk]: SummonerModule.Ins.clickAttack,
				[EAttrType_Battle_Enum.Life]: 1000,
				[EAttrType_Battle_Enum.Defence]: 1000,
				[EAttrType_Battle_Enum.Anger]: 50,
				[EAttrType_Battle_Enum.Speed]: speed,
			});

			if (entity) {
				entity.visible = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HangUpSystemTurret, false).allow;
				entity.enable = this._torochEnableCode > 0;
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

			//占位
			battleVo.posConfigType = BattlePosConfigType.Hangup;

			//进场方式 //血条
			if (creepConfig) {
				let roundType = this.getRoundType(this._challengeInfo.sectionId, this._challengeInfo.round);
				if (roundType == 1) {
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
						icon: HangupPathUtils.getPath("ui/common_icon_boss"),
					}
					params.bossTips = "battleSkillRes/ui/tm_img_jdd_boss.png"
					params.args.delayEnd = 0.5;
					//业务相关参数
					if (battleVo.teams[EBattleSide_Battle_Enum.EBattleSideDefence - 1]) {
						let entity = battleVo.teams[EBattleSide_Battle_Enum.EBattleSideDefence - 1].entities[0];
						params.bossDescCode = entity.code;
					}
					params.enterType = BattleEnterSceneType.LeftMove_RightDown;
					battleVo.posConfigType = BattlePosConfigType.HangupBoss;

				} else if (roundType == 3) {
					params.bossHpInfo = {
						name: i18n("魂塔"),
						icon: HangupPathUtils.getPath("ui/common_icon_fangyuta")
					}
					params.bossTips = "battleSkillRes/ui/tm_img_jdd_shenkan.png"
					params.enterType = BattleEnterSceneType.LeftMove_RightStand;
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

			BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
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

			//领取奖励
			let isBossBattle = this.isBossBattle(this._challengeInfo.sectionId, curRound);
			if (isBossBattle) {
				UIMgr.Ins.open(HangupBattleResultView, UILayerType.View, { sectionID: curSection, round: curRound, uuid: uuid, battleVo: curBattle });
				this._cache.passSectionID = curSection;
				this.saveCacheData();
				setTimeout(() => {
					UIMgr.Ins.open(HangupSectionPassView, UILayerType.View, { tip: i18n`恭喜通关第${curSection}关` })
				}, 100);
				// }else {
				// let hangupCfg = HangUpLO.get(curSection);
				// if( curRound == hangupCfg.round.length ){
				// 	this.popResultReward(curSection);
				// }
			}

			this.nodeReportChillangeSuccess(this._challengeInfo.sectionId, curRound)

			let c2s = new DealBattleResult_HangUpSystem_C2S();
			c2s.result = curBattle.result;
			c2s.clickNum = this._clickNum;
			c2s.battleUuid = uuid;
			c2s.livesList = livesList;
			HangUpSystemProxy.Ins.DealBattleResultRequest(c2s, []);

		} else {
			// if (this.viewOnForce) {
			// 	UIMgr.Ins.open(HangupBattleResultView, UILayerType.View, { sectionID: curSection, round: curRound, uuid: uuid, battleVo: curBattle });
			// } else {
			// MsgUtils.Ins.addMidMsg("关卡")
			// }
			let c2s = new DealBattleResult_HangUpSystem_C2S();
			c2s.result = curBattle.result;
			c2s.clickNum = this._clickNum;

			HangUpSystemProxy.Ins.DealBattleResultRequest(c2s, []);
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
		// UIMgr.Ins.closeByLayerType(UILayerType.View);
		// CommonModule.Ins.dispatchEvent(CommonModuleEventType.SwitchMainViewSubView, BottomMenuEnum.ADVENTURE);
	}

	private _autoTorchHandle = undefined;

	public autoTorch() {
		if (!this._autoTorchHandle) {
			this._autoTorchHandle = TimeMgr.Ins.callInterval(0.1, () => {
				BattleUserCmdMgr.Ins.push(EBattleType_Battle_Enum.EBattleTypeHangUpSystem, new BattleUserCmdVo(BattleUserCmdType.TORCH_ATTACK, { pos: cc.v3(0, 0, 0) }))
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
				this.dispatchEvent(HangUpModuleEventType.TipClickTimeout);
			}
		}
	}

	public isClickTimeout(): boolean {
		return this._clickTimestamp + this.CLICK_IDLE_TIME < TimeMgr.Ins.timestamp;
	}

	private popResultReward(sectionID: number) {
		let sectionInfo = HangUpLO.get(sectionID);
		if (sectionInfo && sectionInfo.passRewards) {
			//显示奖励
			let entites = sectionInfo.passRewards.entites;
			for (let i = 0; i < entites.length; i++) {
				let reward = entites[i];
				PopMgr.Ins.addRewardMsg(reward);
			}
		}
	}

	public get challengeInfo(): ChallengeInfo_HangUpSystem_S2C {
		return this._challengeInfo;
	}

	public get hangupInfo(): HangUpInfo_HangUpSystem_S2C {
		return this._hangupInfo;
	}

	public dealOfflineReward(s2c?: DealOfflineHangUpR_HangUpSystem_S2C) {
		if (s2c && s2c.clientReward && s2c.sectionId > 0) {
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, false);
			UIMgr.Ins.open(HangupBattleOfflineRewardView, UILayerType.View, { s2c: s2c, curSectionID: this.challengeInfo.sectionId });

			// UIMgr.Ins.open(HangupBattleOfflineRewardView, UILayerType.View, { s2c: s2c ,});
		}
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
		HangUpSystemProxy.Ins.ChallengeRequest([]);
	}

	public getNextRewardSectionID() {
		let curID = 1;//this._challengeInfo.sectionId;
		if (this._challengeInfo.targeted && this._challengeInfo.targeted.length > 0) {
			curID = this._challengeInfo.targeted[0];
		}
		curID++;
		let nextID = 0;
		while (true) {
			let info = HangUpLO.get(curID);
			if (info) {
				if (info.rewards && info.rewards.length > 0) {
					nextID = info.id;
					break
				} else {
					curID++;
				}
			} else {
				break;
			}
		}
		return nextID;
	}

	public checkHasTorchItem() {
		return this._hasHangupTorchItem
	}

	public checkHangupAchievementRewards() {
		return false
		if (!this._challengeInfo || !this.hangupInfo) return false;
		let id = this.getNextRewardSectionID();
		if (this._challengeInfo.sectionId >= id) {
			return true;
		} else {
			return false;
		}
	}

	public isOfflineFriendViewShowed() {
		return this._todayCache.offlineFriendShow;
	}

	public setOfflineFriendViewShowed() {

		if (!this._todayCache.offlineFriendShow) {
			this._todayCache.offlineFriendShow = true;
			this.saveTodayCacheData();
		}
	}


	public isBossBattle(sectionID: number, round: number) {
		let ret = false;
		ret = (this.getRoundType(sectionID, round) == 2);
		return ret;
	}

	////

	public getBuyRewardOffTimeGoods() {
		let buyInfo = undefined;
		let actInfo = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.HangUpGain);
		let actData = ActivityModule.Ins.getData(EActivityType_Activity_Enum.HangUpGain);
		let curTime = TimerManager.Ins.getServerTime();
		if (actInfo && actData && curTime < actInfo.endDt) {
			//当前档位
			let plevel = JSON.parse(actInfo.content);
			for (let i = 0; i < plevel.length; i++) {
				let canBuy = true;
				if (actData.targeted) {
					for (let j = 0; j < actData.targeted.length; j++) {
						let t = actData.targeted[j];
						if (t[0] == plevel[i][0]) {
							canBuy = false;
							break;
						}
					}
				}
				if (canBuy) {
					buyInfo = plevel[i];
				}
			}
		}
		return buyInfo;
	}

	///////////////////////////////////////////超时检测////////////////////////////////////////////////

	private _timeoutSecond: number = 8;

	public doBattleTimeout() {
		this._battleData.reset();
		this.challenge();
	}

	public get battleData(): HangupBattleData {
		return this._battleData;
	}

	///////////////////////////////////////////////////////////////////////////////////////////

	public closeBattleView() {
		this.dispatchEvent(HangUpModuleEventType.BattleEnd)
	}

	public openBattleView() {

		if (!UIMgr.Ins.isOpenAndShowed(HangUpView)) {
			let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
			if (runtime) {
				if (runtime.isLoaded) {
					runtime.start();
				}
			}
		} else {
			this.dispatchEvent(HangUpModuleEventType.BattleStart)
		}
	}

	private jumpToHangUpView() {
		// UIMgr.Ins.open(HangUpView, UILayerType.FullScreen);
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
	}

	private jumpToRankView() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
		JumpMgr.Ins.jumpTo(CommonRankAndRewardPanel, { configName: "GuajiRankView" });
	}

	private jumpToHangUpOffLineRewardView() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
		UIMgr.Ins.open(HangupOfflineRewardView, UILayerType.View);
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
			let roundLength = HangUpLO.get(sectionID).round.length;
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

	////////////////////////////////////////////持久化数据////////////////////////////////////////////////////

	//数据缓存
	private _cache!: HangupCacheVo;
	public get cacheVo(): HangupCacheVo {
		return this._cache;
	}

	private _todayCache !: HangupTodayCacheVo;

	/**
	 * @description: 加载持久化数据
	 */
	public loadCacheData() {
		let mVo = UserCacheMgr.Ins.getData<HangupCacheVo>("HangupCacheVo");
		if (mVo == undefined) {
			this._cache = new HangupCacheVo();
		} else {
			this._cache = mVo;
		}
	}


	/**
	 * @description: 加载持久化数据
	 */
	public loadTodayCacheData() {
		let dVo = UserCacheMgr.Ins.getTodayData<HangupTodayCacheVo>("HangupTodayCacheVo");
		if (dVo == undefined) {
			this._todayCache = new HangupTodayCacheVo();
		} else {
			this._todayCache = dVo;
		}
	}


	/**
	 * @description: 保存持久化数据
	 */
	public saveCacheData() {
		UserCacheMgr.Ins.saveData("HangupCacheVo", this._cache);
	}

	public saveTodayCacheData() {
		UserCacheMgr.Ins.saveTodayData("HangupTodayCacheVo", this._todayCache);
	}


	public clearCacheData() {
		this._todayCache = undefined;
		this._cache = undefined;
		super.clearCacheData();
	}



}
