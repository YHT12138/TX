import { AgentConfig } from "../../../AgentConfig";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR, PerformType } from "../../../core/constant/ClientEnum";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { UIMgr } from "../../../core/manager/UIMgr";
import { SceenRecordMgr } from "../../../core/screen_record/SceenRecordMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { AudioConfig } from "../../../extension/audio/AudioConfig";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SBattleEntity_BattleDef_S2C, SEntityResult_BattleDef_S2C } from "../../../proxy/proto/BattleDefProto";
import { EBattleResult_Battle_Enum, EBattleSide_Battle_Enum, EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BattleRecord_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { AbattoirModule } from "../../abattoir/AbattoirModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { EliminationArenaModule } from "../../higtPVP/EliminationArenaModule";
import { PowerSaveDescView } from "../../login/PowerSaveDescView";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";
import { QualifyingModule } from "../../qualifying/QualifyingModule";
import { QualifyingBlockArrestTips, QualifyingRecordKeyStr } from "../../qualifying/types/QualifyingEnum";
import { QualifyingUtils } from "../../qualifying/utils/QualifyingUtils";
import { SeasonArenaModule } from "../../season_arena/SeasonArenaModule";
import { SeasonBattleExtInfo } from "../../season_arena/types/SeasonBattleExtInfo";
import { ServerArenaModule } from "../../serverArena/ServerArenaModule";
import { BattleMgr } from "../BattleMgr";
import { BattleModule } from "../BattleModule";
import { BattleModuleEventType } from "../types/BattleModuleEventType";
import { BattleUtils } from "../utils/BattleUtils";
import { BattleStrongWayItemVo } from "../vos/BattleStrongWayItemVo";
import { BattleVo } from "../vos/BattleVo";
import { BattleStatisticsView, IBattleStatisticsViewData } from "./BattleStatisticsView";

export interface BattleResultDataType {
	uuid: string; // 战报uuid
}

@RefClass
export class BattleResultView extends BaseView {
	private black_bg_node: cc.Node;
	private content: cc.Node;
	private playerHead_l: PlayerHeadDataComponent;
	private playerHead_r: PlayerHeadDataComponent;
	private name_lb_l: cc.Label;
	private name_lb_r: cc.Label;
	// 竞技场
	private season_arena_grade_gp: cc.Node;
	private grade_lb_l: cc.Label;
	private grade_lb_r: cc.Label;
	// 输出总伤害
	private all_damage_gp: cc.Node;
	private all_damage_lb: cc.Label;
	//
	private gp_reward!: cc.Node;
	private ScrollView_reward!: ListView;
	private gp_strong!: cc.Node;
	private ScrollView_up!: ListView;
	private btn_statistics!: GameButton;
	private _mask: cc.Node;
	private twList: List<cc.Tween> = new List<cc.Tween>();
	private _node_bg_root: cc.Node;
	private win_eff: GameSpine;
	private win_add_eff: GameSpine;
	private lose_eff: GameSpine;
	private lose_add_eff: GameSpine;
	private _player_head_gp: cc.Node;

	private _qualifyingLevelGp: cc.Node;
	private _leftQualifyingLevel: cc.Label;
	private _rightQualifyingLevel: cc.Label;

	private _gp_next_battle: cc.Node;
	private _nextBattleBtn: CommonButtonComponent;

	private _highPVPNode: cc.Node;
	private _highPVPDamage1: GameLabel;

	private _highPVPDamage2: GameLabel;

	private _abattoirGp: cc.Node;
	private _leftAbattoirScore: GameLabel;
	private _rightAbattoirScore: GameLabel;
	private _rightAbattoirAddScore: GameLabel;
	private _abattoirWinTxtTips: GameLabel;
	private _abattoirWinTxt: GameLabel;


	private _canShowGameClubBtn = false


	private _battleVo?: BattleVo;
	private _starTween: List<cc.Tween> = new List<cc.Tween>();
	private lb_print: cc.Node;
	private btn_replay: GameButton;
	private _timeId: number = -1;
	private btn_record: CommonButtonComponent;
	private btn_list: cc.Node;
	private lb_cd!: cc.Label;
	private _cd: number = 2;
	private _countdownHandle = undefined;

	private _isWin: boolean = true;

	constructor() {
		super();
		this.skinName = "battle/prefabs/view/battle_result_view";
		this.ignoreWidgetTopAdjust = true;
		this.ignoreWidgetBottomAdjust = true;
	}

	public init(root: cc.Node) {
		super.init(root);
		this.black_bg_node = this.ResBase.getNode("black_bg_node");
		this.content = this.ResBase.getNode("content");
		this.playerHead_l = this.ResBase.getComponent("playerHead_l", PlayerHeadDataComponent);
		this.playerHead_r = this.ResBase.getComponent("playerHead_r", PlayerHeadDataComponent);
		this.name_lb_l = this.ResBase.getComponent("name_lb_l", cc.Label);
		this.name_lb_r = this.ResBase.getComponent("name_lb_r", cc.Label);
		this.btn_list = this.ResBase.getNode("btn_list")
		this.lb_cd = this.ResBase.getComponent("lb_cd", cc.Label) as cc.Label;

		// 竞技场
		this.season_arena_grade_gp = this.ResBase.getNode("season_arena_grade_gp");
		this.grade_lb_l = this.ResBase.getComponent("grade_lb_l", cc.Label);
		this.grade_lb_r = this.ResBase.getComponent("grade_lb_r", cc.Label);

		// 输出总伤害
		this.all_damage_gp = this.ResBase.getNode("all_damage_gp");
		this.all_damage_lb = this.ResBase.getComponent("all_damage_lb", cc.Label);

		this.gp_strong = this.ResBase.getNode("gp_strong") as cc.Node;
		this.ScrollView_up = this.ResBase.getComponent("ScrollView_up", ListView) as ListView;

		this.btn_statistics = this.ResBase.getComponent("btn_statistics", GameButton) as GameButton;

		this.gp_reward = this.ResBase.getNode("gp_reward");
		this.ScrollView_reward = this.ResBase.getComponent("ScrollView_reward", ListView);
		this.ScrollView_reward.setItemComponent(BaseItem);

		this._mask = this.ResBase.getNode("mask");

		this._node_bg_root = this.ResBase.getNode("node_bg_root");
		this.win_eff = this.ResBase.getComponent("win_eff", GameSpine);
		this.win_add_eff = this.ResBase.getComponent("win_add_eff", GameSpine);
		this.lose_eff = this.ResBase.getComponent("lose_eff", GameSpine);
		this.lose_add_eff = this.ResBase.getComponent("lose_add_eff", GameSpine);

		let base_reward_item = this.ResBase.getComponent("base_reward_item", BaseItem);
		base_reward_item.touchEnable = true;
		base_reward_item.actionType = EntityActionType.Detial;

		this.lb_print = this.ResBase.getNode("lb_print");

		this._player_head_gp = this.ResBase.getNode("player_head_gp");
		this.btn_replay = this.ResBase.getComponent("btn_replay", GameButton);

		this.btn_record = this.ResBase.getComponent("btn_record", CommonButtonComponent);

		this._qualifyingLevelGp = this.ResBase.getNode("qualifyingLevelGp");
		this._leftQualifyingLevel = this.ResBase.getComponent("leftQualifyingLevel", cc.Label);
		this._rightQualifyingLevel = this.ResBase.getComponent("rightQualifyingLevel", cc.Label);

		this._gp_next_battle = this.ResBase.getNode("gp_next_battle");
		this._nextBattleBtn = this.ResBase.getComponent("nextBattleBtn", CommonButtonComponent);

		if (SDKMgr.Ins.getPerformConfig(PerformType.OpenGM, 0) == 1) {
			this.lb_print.active = true;
		} else {
			this.lb_print.active = false;
		}

		// if (SDKMgr.Ins.getPerformConfig(PerformType.SceneRecord, 0) == 1) {
		// 	this.btn_record.node.active = true;
		// } else {
		this.btn_record.node.active = false;
		// }

		this._highPVPNode = this.ResBase.getNode("highPVPNode");
		this._highPVPDamage1 = this.ResBase.getComponent("highPVPDamage1", GameLabel);
		this._highPVPDamage2 = this.ResBase.getComponent("highPVPDamage2", GameLabel);

		this._abattoirGp = this.ResBase.getNode("abattoirGp");
		this._leftAbattoirScore = this.ResBase.getComponent("leftAbattoirScore", GameLabel);
		this._rightAbattoirScore = this.ResBase.getComponent("rightAbattoirScore", GameLabel);
		this._rightAbattoirAddScore = this.ResBase.getComponent("rightAbattoirAddScore", GameLabel);
		this._abattoirWinTxtTips = this.ResBase.getComponent("abattoirWinTxtTips", GameLabel);
		this._abattoirWinTxt = this.ResBase.getComponent("abattoirWinTxt", GameLabel);

	}

	//在此处初始化界面数据
	public initRunData() {
		//得把东西都还原到初始状态 不然再次打开会混乱
		this.ScrollView_reward.dataProvider = [];

		this.btn_record.node.opacity = 0;
		this.btn_statistics.node.opacity = 0;
		// if (SceenRecordMgr.Ins.isRecording) {
		// 	SceenRecordMgr.Ins.stopRecord();
		// }

	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	public addEvents() {
		this.black_bg_node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this.endBattle, this);
		this.btn_statistics.addListener(BtnEventType.OnTouchEnd, this.showStatistics, this);
		this.lb_print.on(cc.Node.EventType.TOUCH_END, this.printlog, this);
		this.btn_replay.addListener(BtnEventType.OnTouchEnd, this.onReplay, this);
		this.btn_record.addListener(BtnEventType.OnTouchEnd, this.onRecord, this);
		this._nextBattleBtn.addListener(BtnEventType.OnTouchTap, this._onNextBattleBtnClick, this);

		BattleModule.Ins.addListener(BattleModuleEventType.ForceCloseBattleResultView, this.endBattle, this);



		UIMgr.Ins.addListener(UIEventType.Open, this._onViewStackChange, this)
		UIMgr.Ins.addListener(UIEventType.Close, this._onViewStackChange, this)
	}

	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		if (this._countdownHandle) {
			clearInterval(this._countdownHandle);
			this._countdownHandle = undefined;
		}
		this.black_bg_node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this.endBattle, this);
		this.btn_statistics.removeListener(BtnEventType.OnTouchEnd, this.showStatistics, this);
		this.lb_print.off(cc.Node.EventType.TOUCH_END, this.printlog, this);
		this.btn_replay.removeListener(BtnEventType.OnTouchEnd, this.onReplay, this);
		this.btn_record.removeListener(BtnEventType.OnTouchEnd, this.onRecord, this);
		this._nextBattleBtn.removeListener(BtnEventType.OnTouchTap, this._onNextBattleBtnClick, this);
		BattleModule.Ins.removeListener(BattleModuleEventType.ForceCloseBattleResultView, this.endBattle, this);


		UIMgr.Ins.removeListener(UIEventType.Open, this._onViewStackChange, this)
		UIMgr.Ins.removeListener(UIEventType.Close, this._onViewStackChange, this)

	}

	public updateView(args: BattleResultDataType) {
		this.reset();

		let uuid = args.uuid;
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		this._battleVo = battleVo;

		let config = BattleModule.Ins.getConfig(battleVo.battleType);
		let runtime = BattleModule.Ins.getRuntime(battleVo.battleType);

		this._isWin = false;
		//播放声音
		if (battleVo) {

			//判断阵容显示位置类型
			let campPosChanged = BattleUtils.isBattleCampPosChanged(battleVo);

			if ((!campPosChanged && battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin) || (campPosChanged && battleVo.result == EBattleResult_Battle_Enum.EBattleResultLose)) {
				this._isWin = true;
			} else {
				this._isWin = false;
			}

			if (this._isWin) {
				this.win_eff.node.active = true;
				this.win_add_eff.node.active = true;
				this.lose_eff.node.active = false;
				this.lose_add_eff.node.active = false;
				//战斗胜利
				AudioMgr.Ins.playSound(AudioConfig.Battle_Win);
			} else {
				this.win_eff.node.active = false;
				this.win_add_eff.node.active = false;
				this.lose_eff.node.active = true;
				this.lose_add_eff.node.active = true;
				//战斗失败
				AudioMgr.Ins.playSound(AudioConfig.Battle_Fail);
			}

			//-------------------玩家信息-------------------//
			let showPlayerTypes = [
				EBattleType_Battle_Enum.EBattleTypeSeasonArena,
				EBattleType_Battle_Enum.EBattleTypeServerArena,
				EBattleType_Battle_Enum.EBattleTypeQualifying,
			]
			if (showPlayerTypes.findIndex((type) => battleVo.battleType == type) >= 0 && battleVo?.teams?.length > 0) {
				let blockArrestMap: { [type: number]: string } = {
					[EBattleType_Battle_Enum.EBattleTypeQualifying]: QualifyingBlockArrestTips,
				}
				let blockArrest = !!blockArrestMap[battleVo.battleType];
				let blockArrestTips = blockArrestMap[battleVo.battleType];
				this._player_head_gp.active = true;
				let teamInfo1 = battleVo.teams.get(0);
				if (teamInfo1) {
					let playerHeadInfoAttacker: PlayerHeadInfo = {
						baseInfo: teamInfo1.baseInfo,
					};
					this.playerHead_l.data = playerHeadInfoAttacker;
					this.playerHead_l.blockArrest = blockArrest;
					this.playerHead_l.blockArrestTips = blockArrestTips;
					this.name_lb_l.string = teamInfo1.baseInfo.name;
				}
				let teamInfo2 = battleVo.teams.get(1);
				if (teamInfo2) {
					let playerHeadInfoAttacker: PlayerHeadInfo = {
						baseInfo: teamInfo2.baseInfo,
					};
					this.playerHead_r.data = playerHeadInfoAttacker;
					this.playerHead_r.blockArrest = blockArrest;
					this.playerHead_r.blockArrestTips = blockArrestTips;
					this.name_lb_r.string = teamInfo2.baseInfo.name;
				}
			} else {
                this._player_head_gp.active = false;
			}
			//############################################

			//-------------------奖励-------------------//
			let list;
			if (battleVo.clientReward) {
				let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(battleVo.clientReward);
				if (rewardList && rewardList.rewardList) {
					list = rewardList.rewardList.entites.cloneJsList();
				}
			}
			this.ScrollView_reward.dataProvider = list || [];
			if (!list || list.length <= 0) {
				this.gp_reward.active = false;
			}
			//############################################

			//-------------------变强-------------------//
			if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultLose && config.showStrongWay) {
				//战败
				this.gp_strong.active = true;
				this.ScrollView_up.dataProvider = this.getStrongWay();
			} else {
				this.gp_strong.active = false;
			}
			//############################################

			//-------------------竞技场积分-------------------//
			let extInfo: SeasonBattleExtInfo;
			if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeSeasonArena) {
				extInfo = SeasonArenaModule.Ins.extInfo;
			} else if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeServerArena) {
				extInfo = ServerArenaModule.Ins.extInfo;
			}
			if (extInfo) {
				this.season_arena_grade_gp.active = true;

				this.grade_lb_l.string = i18n`积分：${extInfo.grade >= 0 ? "+" + extInfo.grade : extInfo.grade}`;
				this.grade_lb_r.string = i18n`积分：${extInfo.tGrade >= 0 ? "+" + extInfo.tGrade : extInfo.tGrade}`;
				this.grade_lb_l.node.color = extInfo.grade > 0 ? ColorUtils.hexToCCColor(0x48B7A4) : ColorUtils.hexToCCColor(0xE42B47);
				this.grade_lb_r.node.color = extInfo.tGrade > 0 ? ColorUtils.hexToCCColor(0x48B7A4) : ColorUtils.hexToCCColor(0xE42B47);
			} else {
				this.season_arena_grade_gp.active = false;
			}
			//############################################

			//-------------------排位赛段位-------------------//
			let qualifyingBattleRecord: BattleRecord_GameDef_S2C;
			if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeQualifying) {
				let recordList = QualifyingModule.Ins.info?.battleRecordL;
				qualifyingBattleRecord = recordList?.get(recordList.length - 1);
			}
			if (qualifyingBattleRecord) {
				this._qualifyingLevelGp.active = true;

				let attackKeyStr: QualifyingRecordKeyStr = JSON.parse(qualifyingBattleRecord.attackKeyStr);
				let defenceKeyStr: QualifyingRecordKeyStr = JSON.parse(qualifyingBattleRecord.defenceKeyStr);
				this._leftQualifyingLevel.string = QualifyingUtils.getLevelName(attackKeyStr.oldLevel);
				this._rightQualifyingLevel.string = QualifyingUtils.getLevelName(defenceKeyStr.oldLevel);
			} else {
				this._qualifyingLevelGp.active = false;
			}
			//############################################

			//-------------------最强鬼杀-------------------//
			if (battleVo.resultDraw) {
				let replayInfo = EliminationArenaModule.Ins.getBattleReplayInfo()
				if (replayInfo) {
					this._highPVPNode.active = true;
					//根据胜负
					if (replayInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
						this._highPVPDamage1.string = NumberFormatUtils.formatNumStyle1(replayInfo.challengerHurt)
						this._highPVPDamage2.string = NumberFormatUtils.formatNumStyle1(replayInfo.beChallengerHurt)
					}
					else if (replayInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
						this._highPVPDamage2.string = NumberFormatUtils.formatNumStyle1(replayInfo.challengerHurt)
						this._highPVPDamage1.string = NumberFormatUtils.formatNumStyle1(replayInfo.beChallengerHurt)
					}
				}
				else {
					this._highPVPNode.active = false
				}
			}
			else {
				this._highPVPNode.active = false
			}


			//############################################

			//-------------------角斗场-------------------//
			if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeAbattoir) {
				this._abattoirGp.active = true;

				let challengeInfo = AbattoirModule.Ins.challengeInfo;
				if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
					this._abattoirWinTxtTips.string = `失败场次:`;
					this._abattoirWinTxt.string = `${challengeInfo.loseCount}/${AbattoirModule.Ins.AbattoirMaxLoseCount}`;
				} else {
					this._abattoirWinTxtTips.string = `连胜场次:`;
					this._abattoirWinTxt.string = `${challengeInfo.cWinCount}`;
				}

				let oldGrade = AbattoirModule.Ins.lastScore;
				let newGrade = AbattoirModule.Ins.countInfo?.score ?? 0;
				this._leftAbattoirScore.string = oldGrade.toString();
				this._rightAbattoirScore.string = newGrade.toString();
				this._rightAbattoirAddScore.string = `(+${newGrade - oldGrade})`;
			} else {
				this._abattoirGp.active = false;
			}
			//############################################

			// 总伤害
			this.all_damage_gp.active = false;
			if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeGuildTranscript) {
				let beforeLife = 0;
				for (let i = 0, len = battleVo.teams.length; i < len; i++) {
					let team = battleVo.teams.get(i);
					if (team.camp == EBattleSide_Battle_Enum.EBattleSideDefence) {
						team.entities.forEach((entity: SBattleEntity_BattleDef_S2C) => {
							beforeLife += entity.life;
						});
						break;
					}
				}

				let afterLife = 0;
				battleVo.entityResults.forEach((entity: SEntityResult_BattleDef_S2C) => {
					if (BattleUtils.GetCampByID(entity.entityId) == EBattleSide_Battle_Enum.EBattleSideDefence) {
						afterLife += entity.life;
					}
				});

				this.all_damage_gp.active = true;
				this.all_damage_lb.string = i18n`本次累积输出伤害：${NumberFormatUtils.formatNumStyle1(beforeLife - afterLife)}`;
			}

			// 下一关按钮
			let showNextBattleBtnGp = config.isResultShowNextBattleBtn?.(battleVo.uuid) ?? false;
			this._gp_next_battle.active = showNextBattleBtnGp;

			// 延迟更新位置
			this._timeId = TimeMgr.Ins.callFew(() => {
				this.content.getComponent(cc.Layout).updateLayout();
				this._timeId = TimeMgr.Ins.callFew(() => {
					this._timeId = -1;

					// 以 this.content.height * 1/2 为居中点
					/**
					 * 当 content 显示时，以 this.content.height * 1/2 为居中点
					 * 当 content 隐藏且 gp_strong 显示时，this.gp_strong.height * 1/2 为居中点
					 * 当 content 和 gp_strong 同时隐藏时，以 某个固定值 为居中点
					 */
					let centerY = 0;
					let isContentShow = false;
					let isStrongShow = false;

					for (let i = 0, len = this.content.children.length; i < len; i++) {
						let chi = this.content.children[i];
						if (chi.active) {
							isContentShow = true;
							break;
						}
					}

					isStrongShow = this.gp_strong.active;
					//this.content.active = false;

					if (isContentShow) {
						//this.content.active = true;
						//centerY = this.content.height / 2;
						this._mask.y = centerY;
						this._node_bg_root.y = centerY + 160;
						// this.btn_statistics.node.y = 50;
					} else if (isStrongShow) {
						// this.gp_strong.active = true;
						//centerY = this.gp_strong.height / 2;
						this._mask.y = centerY;
						this._node_bg_root.y = centerY + 220;
						// this.btn_statistics.node.y = 60;
					} else {
						// 固定值
						//centerY = -120;
						this._mask.y = centerY;
						this._node_bg_root.y = 120;
						// this.btn_statistics.node.y = -130;
					}

					this.playMask();
				});
			});

			if (AgentConfig.Ins.AGENT_CODE == "test") {
				this.ResBase.getNode("gp_test").active = true;
			} else {
				this.ResBase.getNode("gp_test").active = false;
			}

			if (config.autoNext > 0 && runtime.nextBattle() != "") {
				this._cd = config.autoNext;
				this.lb_cd.string = i18n`${this._cd}秒后自动进入下一场`
				// 自动关闭相关
				this._countdownHandle = setInterval(() => {
					this._cd = this._cd - 1;
					if (this._cd < 0) {
						clearInterval(this._countdownHandle);
						this._countdownHandle = undefined
						this.endBattle();
					} else {
						this.lb_cd.string = i18n`${this._cd}秒后自动进入下一场`
					}
				}, 1000);
			}

			this._canShowGameClubBtn = false
			if (SDKMgr.Ins.getPerformConfig(PerformType.GameClubBtnOnFightResult, false)) {
				if (this._isWin) {
					SDKMgr.Ins.sdk.cmd({
						type: "updateGameClubButton",
						visible: false
					})
				} else {
					SDKMgr.Ins.sdk.cmd({
						type: "updateGameClubButton",
						visible: true
					})
					this._canShowGameClubBtn = true
				}
			}

		} else {
			this.endBattle();
		}

	}



	/**
	 * 播放内容展示动画
	 */
	public playMask() {
		//是否胜利
		if (this._isWin) {
			this.content.getComponent(GameSprite).source = "resources/ui/common/common_frame/common_img_xinxik1.png";
		} else {
			this.content.getComponent(GameSprite).source = "resources/ui/common/common_frame/common_img_xinxik2.png";
		}
		// if (this._isWin) {
		// 	let playWinEff = () => {
		// 		this.win_eff.setCompleteListener(() => {
		// 			this.win_eff.setCompleteListener(null);
		// 			if (this.win_add_eff.isLoaded) {
		// 				this.win_add_eff.play(this.win_add_eff.animation, true, true);
		// 			} else {
		// 				this.win_add_eff.setLoadCompletedHandle(() => {
		// 					this.win_add_eff.setLoadCompletedHandle(null);
		// 					this.win_add_eff.play(this.win_add_eff.animation, true, true);
		// 				});
		// 			}
		// 		});
		// 		this.win_eff.play(this.win_eff.animation, false, true);
		// 	}

		// 	if (this.win_eff.isLoaded) {
		// 		playWinEff();
		// 	} else {
		// 		this.win_eff.setLoadCompletedHandle(() => {
		// 			this.win_eff.setLoadCompletedHandle(null);
		// 			playWinEff();
		// 		});
		// 	}

		// } else {
		// 	let playLoseEff = () => {
		// 		this.lose_eff.setCompleteListener(() => {
		// 			this.lose_eff.setCompleteListener(null);
		// 			this.lose_add_eff.play(this.lose_add_eff.animation, true, true);
		// 		});
		// 		this.lose_eff.play(this.lose_eff.animation, false, true);
		// 	}

		// 	if (this.lose_eff.isLoaded) {
		// 		playLoseEff();
		// 	} else {
		// 		this.lose_eff.setLoadCompletedHandle(() => {
		// 			this.lose_eff.setLoadCompletedHandle(null);
		// 			playLoseEff();
		// 		});
		// 	}
		// }

		// while (this.twList.length > 0) {
		// 	this.twList.shift().stop();
		// }

		// let maskTw = cc
		// 	.tween(this._mask)
		// 	.set({ scaleY: 0 })
		// 	.delay(0.2)
		// 	.to(0.3, { scaleY: 1 })
		// 	.call(() => {
		// 		this.twList.remove(maskTw);
		// 	})
		// 	.start();
		// this.twList.add(maskTw);

		this.btn_statistics.node.opacity = 255;
		// let staticBtnTw = cc
		// 	.tween(this.btn_statistics.node)
		// 	.set({ opacity: 0 })
		// 	.delay(0.2)
		// 	.to(0.3, { opacity: 255 })
		// 	.call(() => {
		// 		this.twList.remove(staticBtnTw);
		// 	})
		// 	.start();
		// this.twList.add(staticBtnTw);


		this.btn_record.node.opacity = 255;
		// let staticBtnTw2 = cc
		// 	.tween(this.btn_record.node)
		// 	.set({ opacity: 0 })
		// 	.delay(0.2)
		// 	.to(0.3, { opacity: 255 })
		// 	.call(() => {
		// 		this.twList.remove(staticBtnTw2);
		// 	})
		// 	.start();
		// this.twList.add(staticBtnTw2);

	}

	/**
	 * 获取变强途径数据
	 * @returns
	 */
	private getStrongWay(): BattleStrongWayItemVo[] {
		let config: BattleStrongWayItemVo[] = [
			{
				module: MODULE_Common_Enum.Hero,
				buttonData: {
					label: i18n("角色"),
					color: BTN_COLOR.YELLOW,
					// icon: "resources/ui/common/common_frame/icon_jspy.png",
				},
				clickFunc: () => {
					this.endBattle();
					UIMgr.Ins.closeByLayerType(UILayerType.View, false);
					JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Hero);
				},
			},
			{
				module: MODULE_Common_Enum.Equip,
				buttonData: {
					label: i18n("装备"),
					color: BTN_COLOR.YELLOW,
					// icon: "resources/ui/common/common_frame/icon_zbpy.png",
				},
				clickFunc: () => {
					this.endBattle();
					UIMgr.Ins.closeByLayerType(UILayerType.View, false);
					JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Equip);
				},
			},
		];

		let ret: BattleStrongWayItemVo[] = [];

		for (let index in config) {
			let c = config[index];
			if (UnlockMgr.Ins.checkPass(c.module, false)) {
				ret.push(c);
			}
		}
		return ret;
	}

	public showStatistics() {
		let viewData: IBattleStatisticsViewData = {
			battleVo: this._battleVo
		}
		UIMgr.Ins.open(BattleStatisticsView, UILayerType.View, viewData);
	}

	private onReplay() {
		this.close();
		BattleMgr.Ins.replayBattle(this._battleVo.uuid);
	}

	private onRecord() {
		this.close();
		BattleMgr.Ins.replayBattle(this._battleVo.uuid);
		SceenRecordMgr.Ins.startRecord();
	}

	private _onNextBattleBtnClick(): void {
		if (this._battleVo) {
			let config = BattleModule.Ins.getConfig(this._battleVo.battleType);
			config?.resultClickNextBattleBtnHandle?.();
		}

		this.endBattle();
	}

	public endBattle() {
		//先结算奖励 再关闭界面 不然下面的onClose先调拿不到需要展示的数据

		if (!this._battleVo) {
			this.close();
			return
		}

		let uuid = this._battleVo.uuid;
		let curBattle = BattleModule.Ins.getBattleByUUID(uuid);
		if (!curBattle) {
			this.close();
			return;
		}
		// 该事件发送不能放在onClose函数中，否则在界面自动销毁时也会发送该事件，与预期（战斗结束后发送事件）不符
		BattleModule.Ins.dispatchEvent(BattleModuleEventType.BattleViewClose, this._battleVo);
		this.close();
		// BattleModule.Ins.removeFormResultCache(uuid);
		BattleMgr.Ins.endBattle(uuid);
	}

	private printlog() {
		BattleMgr.Ins.debugPrint(this._battleVo.uuid);
	}

	private _clearStarTw() {
		while (this._starTween?.length) {
			this._starTween.shift().stop();
		}
	}

	private reset() {
		this.gp_reward.active = true;
		this.gp_strong.active = false;
		if (this._countdownHandle) {
			clearInterval(this._countdownHandle);
			this._countdownHandle = undefined;
		}
		this.lb_cd.string = ""
	}

	public onClose() {
		this._clearStarTw();

		if (this._timeId > 0) {
			TimeMgr.Ins.remove(this._timeId);
		}

		while (this.twList.length > 0) {
			this.twList.shift().stop();
		}


		SDKMgr.Ins.sdk.cmd({
			type: "updateGameClubButton",
			visible: false
		})

		super.onClose();
	}

	onOpenAnimationCompleted() {
		super.onOpenAnimationCompleted()
		if (SDKMgr.Ins.getPerformConfig(PerformType.GameClubBtnOnFightResult, false)) {
			let posX = this._nextBattleBtn.node.convertToWorldSpaceAR(new cc.Vec2(-this._nextBattleBtn.node.width / 2, 0)).x
			// let posY = this._lb_goGameClub.node.convertToWorldSpaceAR(new cc.Vec2(0, -this._lb_goGameClub.node.height / 2 - 20)).y
			SDKMgr.Ins.sdk.cmd({
				type: "initGameClubButton",
				x: posX,
				y: 550,
				imgPath: "img/sq_btn_anniu2.png"
			})
		}
	}

	private _onViewStackChange() {
		if (UIMgr.Ins.getTopView(UILayerType.View).name != "BattleResultView" || UIMgr.Ins.isOpen(PowerSaveDescView)) {
			SDKMgr.Ins.sdk.cmd({
				type: "updateGameClubButton",
				visible: false
			})
		} else {
			if (this._canShowGameClubBtn) {
				SDKMgr.Ins.sdk.cmd({
					type: "updateGameClubButton",
					visible: true
				})
			} else {
				SDKMgr.Ins.sdk.cmd({
					type: "updateGameClubButton",
					visible: false
				})
			}
		}
	}

}
