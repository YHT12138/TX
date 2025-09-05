import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { ServerBossBossLO } from "../../config/ServerBossBossLO";
import { ServerBossTargetLO } from "../../config/ServerBossTargetLO";
import { TrialBossBossLO } from "../../config/TrialBossBossLO";
import { TrialBossTargetLO } from "../../config/TrialBossTargetLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { SceenRecordMgr } from "../../core/screen_record/SceenRecordMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../extension/game/GameSpine";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleVo } from "../battle/vos/BattleVo";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ServerRewardList } from "../common/entites/base/ServerRewardList";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { ProfBossModule } from "../profBoss/ProfBossModule";
import { ServerBossModule } from "../server_boss/ServerBossModule";
import { TrialBossModule } from "./TrialBossModule";
import { TrialBossChallSuccViewVo } from "./vos/TrialBossChallSuccViewVo";

@RefClass
export class TrialBossChallSuccView extends BasePanel {
	private static PRO_BAR_ROLLBACK_DT = 0.2;
	private static PRO_BAR_DO_DT = 0.4;
	private btn_record: CommonButtonComponent;
	private confirm_btn: CommonButtonComponent;
	private damage_pro_bar: commonProgressBar;
	private reward_list: ScrollerListComponent<any>;
	private tip_lb: cc.Label;
	private pro_lb: cc.Label;
	private box_img: cc.Node;
	private box_num_lb: cc.Label;
	private eff_01: GameSpine;
	private eff_02: GameSpine;
	private eff_03: GameSpine;

	private _isClose: boolean = false;
	private _module: TrialBossModule = TrialBossModule.Ins;
	// 玩法开启结算时间
	private _entranceTime = undefined;
	// 当前开启的boss
	private _curBossCfg: TrialBossBossLO | ServerBossBossLO = undefined;
	// 当前时间
	private _curDate: Date = new Date();
	// 箱子抖动缓动
	private _boxTw: cc.Tween = undefined;
	//
	private _params: TrialBossChallSuccViewVo = undefined;

	private _battleVo?: BattleVo;
	private _replay: boolean = false;

	constructor() {
		super();
		this.skinName = "trial_boss/prefabs/view/trial_boss_chall_succ_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.confirm_btn = this.ResBase.getComponent("confirm_btn", CommonButtonComponent);
		this.damage_pro_bar = this.ResBase.getComponent("damage_pro_bar", commonProgressBar);
		this.reward_list = this.ResBase.getComponent("reward_list", ScrollerListComponent);
		this.reward_list.setItemComponent(BaseItem);
		this.tip_lb = this.ResBase.getComponent("tip_lb", cc.Label);
		this.pro_lb = this.ResBase.getComponent("pro_lb", cc.Label);
		this.box_img = this.ResBase.getNode("box_img");
		this.box_num_lb = this.ResBase.getComponent("box_num_lb", cc.Label);
		this.eff_01 = this.ResBase.getComponent("eff_01", GameSpine);
		this.eff_02 = this.ResBase.getComponent("eff_02", GameSpine);
		this.eff_03 = this.ResBase.getComponent("eff_03", GameSpine);

		this._entranceTime = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.TrialBoss).timeConfig);
		this.btn_record = this.ResBase.getComponent("btn_record", CommonButtonComponent);
		// if (SDKMgr.Ins.getPerformConfig(PerformType.SceneRecord, 0) == 1) {
		// 	this.btn_record.node.active = true;
		// } else {
		this.btn_record.node.active = false;
		// }
	}

	public initRunData(args: TrialBossChallSuccViewVo) {
		super.initRunData(args);
		this._isClose = false;
		this._replay = false;

		// if (SceenRecordMgr.Ins.isRecording) {
		// 	SceenRecordMgr.Ins.stopRecord();
		// }

		this._params = args;

		if (args.module == MODULE_Common_Enum.TrialBoss) {
			this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
			let curDay = this._curDate.getDay() == 0 ? 7 : this._curDate.getDay();
			if (this._entranceTime[0][2].indexOf(curDay) > -1) {
				this._curBossCfg = TrialBossBossLO.get(curDay);
			}
		} else if (args.module == MODULE_Common_Enum.ServerBoss) {
			this._curBossCfg = ServerBossBossLO.get(ServerBossModule.Ins.bossInfo.code);
		}

		this._boxTw = cc
			.tween(this.box_img)
			.repeat(3, cc.tween(this.box_img).to(0.05, { rotation: 10 }).to(0.05, { rotation: -10 }))
			.to(0, { rotation: 0 });

		// 2024年8月6日 屏蔽特效
		// this._playEff();
	}

	private onRecord() {
		this._replay = true;
		this.close();
		if (this._battleVo) {
			BattleMgr.Ins.replayBattle(this._battleVo.uuid);
			SceenRecordMgr.Ins.startRecord();
		}
	}

	protected addEvents() {
		super.addEvents();
		this.confirm_btn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandler, this);
		this.btn_record.addListener(BtnEventType.OnTouchEnd, this.onRecord, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.confirm_btn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandler, this);
		this.btn_record.removeListener(BtnEventType.OnTouchEnd, this.onRecord, this);
	}

	private _onConfirmBtnTouchEndHandler() {
		this.close();
	}

	public updateView(args?: any) {
		super.updateView(args);

		if (!this._curBossCfg && this._params.module != MODULE_Common_Enum.ProfBoss) {
			this.close();
			return;
		}

		///////// 计算伤害所处当前阶段 /////////
		// let curTargetCfg = this._module.getTrialBossTragetCfgByBossCode(this._module.curBossCfg.code);
		// // 预处理配置
		// let curTargetCfgMapCode = new Dictionary<number, TrialBossTargetLO>();
		// curTargetCfg.forEach((cfg: TrialBossTargetLO) => {
		// 	curTargetCfgMapCode.add(cfg.code, cfg);
		// });

		// let maxHurt = this._module.info.maxHurt;

		// if (this._module.info.targeted.length >= curTargetCfg.length) {
		// 	maxHurt = curTargetCfg.get(this._module.info.targeted.length - 1)?.hurt;
		// } else {
		// 	maxHurt = curTargetCfg.get(this._module.info.targeted.length)?.hurt;
		// }
		////////////////////////////////////

		// 初始化进度条
		// this.damage_pro_bar.init(0, 0);

		// if (TrialBossModule.Ins.achieveNum > 0) {
		// 	/**有新奖励的情况下 */

		// 	// 已达成阶段
		// 	let newAchieveCodes = this._module.info.targeted.getValues(this._module.info.targeted.length - TrialBossModule.Ins.achieveNum, this._module.info.targeted.length);
		// 	newAchieveCodes.forEach((code: number, index: number) => {
		// 		let cfg = curTargetCfgMapCode.getValue(code);
		// 		if (index == 0) {
		// 			this._playProBarAni(cfg.hurt, cfg.hurt, TrialBossChallSuccView.PRO_BAR_DO_DT);
		// 			this.box_num_lb.string = (index + 1).toString();
		// 		} else {
		// 			let delay = TrialBossChallSuccView.PRO_BAR_DO_DT * 1000;
		// 			if (index > 1) {
		// 				delay += (TrialBossChallSuccView.PRO_BAR_ROLLBACK_DT + TrialBossChallSuccView.PRO_BAR_DO_DT) * 1000 * (index - 1);
		// 			}

		// 			let timeout01 = setTimeout(() => {
		// 				// 先回退进度条
		// 				// this._playProBarAni(0, cfg.hurt, TrialBossChallSuccView.PRO_BAR_ROLLBACK_DT, false);
		// 				this.damage_pro_bar.init(0, 0);

		// 				// 在设置进度
		// 				let timeout = setTimeout(() => {
		// 					this.box_num_lb.string = (index + 1).toString();
		// 					this._playProBarAni(cfg.hurt, cfg.hurt, TrialBossChallSuccView.PRO_BAR_DO_DT);
		// 					this._timeoutList.remove(timeout);
		// 				}, TrialBossChallSuccView.PRO_BAR_ROLLBACK_DT * 1000);

		// 				this._timeoutList.add(timeout);
		// 				this._timeoutList.remove(timeout01);
		// 			}, delay);

		// 			this._timeoutList.add(timeout01);
		// 		}
		// 	});

		// 	// 未达成阶段
		// 	let timeout01 = setTimeout(() => {
		// 		// this._playProBarAni(0, maxHurt, TrialBossChallSuccView.PRO_BAR_ROLLBACK_DT, false);
		// 		this.damage_pro_bar.init(0, 0);

		// 		let timeout = setTimeout(() => {
		// 			this._playProBarAni(this._module.info.maxHurt, maxHurt, TrialBossChallSuccView.PRO_BAR_DO_DT, false);
		// 			this._timeoutList.remove(timeout);
		// 		}, TrialBossChallSuccView.PRO_BAR_ROLLBACK_DT * 1000);

		// 		this._timeoutList.add(timeout);
		// 		this._timeoutList.remove(timeout01);
		// 	}, newAchieveCodes.length * (TrialBossChallSuccView.PRO_BAR_ROLLBACK_DT + TrialBossChallSuccView.PRO_BAR_DO_DT) * 1000 - TrialBossChallSuccView.PRO_BAR_ROLLBACK_DT * 1000);
		// 	this._timeoutList.add(timeout01);
		// } else {
		// 	/**没有新奖励，直接显示进度条即可 */
		// 	this._playProBarAni(this._module.info.maxHurt, maxHurt, TrialBossChallSuccView.PRO_BAR_DO_DT, false);
		// }

		// 初始化进度条
		this.damage_pro_bar.init(0, 0);

		let maxHurt = 0;
		let curTargetCfg: List<TrialBossTargetLO> | List<ServerBossTargetLO> = null;
		let battleVo: BattleVo = null;

		//战斗胜利
		AudioMgr.Ins.playSound(AudioConfig.Battle_Win);

		if (this._params.module == MODULE_Common_Enum.TrialBoss) {
			///////// 计算伤害所处当前阶段 /////////
			curTargetCfg = this._module.getTrialBossTragetCfgByBossCode(this._module.curBossCfg.code);
			battleVo = BattleModule.Ins.getBattleByUUID(this._module.battleUuid);

			// 达成的箱子
			this.box_num_lb.string = TrialBossModule.Ins.achieveNum + "";
			this.box_img.active = true;

			this.tip_lb.string = i18n('未达成奖励档位暂无奖励');
			this.damage_pro_bar.node.x = -22;
			this.pro_lb.node.x = -22;
		} else if (this._params.module == MODULE_Common_Enum.ServerBoss) {
			curTargetCfg = ServerBossModule.Ins.getServerBossTragetCfgByBossCode(ServerBossModule.Ins.bossInfo.code);
			battleVo = BattleModule.Ins.getBattleByUUID(ServerBossModule.Ins.battleUuid);

			// 达成的箱子
			this.box_num_lb.string = ServerBossModule.Ins.achieveNum + "";
			this.box_img.active = true;

			this.tip_lb.string = i18n('未达成奖励档位暂无奖励');
			this.damage_pro_bar.node.x = -22;
			this.pro_lb.node.x = -22;
		} else if (this._params.module == MODULE_Common_Enum.ProfBoss) {
			battleVo = BattleModule.Ins.getBattleByUUID(ProfBossModule.Ins.battleUuid);

			// 达成的箱子
			this.box_num_lb.string = "";
			this.box_img.active = false;

			this.tip_lb.string = i18n('暂无奖励');
			this.damage_pro_bar.node.x = 0;
			this.pro_lb.node.x = 0;
		}

		if (maxHurt == 0) {
			maxHurt = curTargetCfg?.get(curTargetCfg?.length - 1)?.hurt ?? 0;
		}

		this._battleVo = battleVo;

		// 进度条
		for (let i = 0, len = curTargetCfg?.length; i < len; i++) {
			let cfgTmp = curTargetCfg.get(i);
			if (cfgTmp.hurt > battleVo?.hurt) {
				maxHurt = cfgTmp.hurt;
				break;
			}
		}

		this._playProBarAni(battleVo?.hurt ?? maxHurt, maxHurt || 1, TrialBossChallSuccView.PRO_BAR_DO_DT, false);

		// 奖励内容
		this.tip_lb.node.active = false;
		this.reward_list.scrollerView.node.active = false;
		if (battleVo?.clientReward) {
			this.reward_list.scrollerView.node.active = true;
			let serverRewardList: ServerRewardList = EntityDataParser.Ins.getRewardFromSClientReward(battleVo.clientReward);
			if (serverRewardList?.rewardList) {
				this.reward_list.dataProvider = serverRewardList.rewardList.entites.getArray();
			}
		} else {
			this.tip_lb.node.active = true;
		}
	}

	private _timeoutList: List<NodeJS.Timeout> = new List<NodeJS.Timeout>();

	private _playProBarAni(value: number, maxValue: number, dt: number, boxShake: boolean = true) {
		this.damage_pro_bar.aniDuration = dt;
		this.damage_pro_bar.maxValue = maxValue;
		this.damage_pro_bar.curValue = value;
		if (this._params.module == MODULE_Common_Enum.ProfBoss) {
			this.pro_lb.string = `${NumberFormatUtils.formatNumStyle1(value)}`;
		} else {
			this.pro_lb.string = `${NumberFormatUtils.formatNumStyle1(value)}/${NumberFormatUtils.formatNumStyle1(maxValue)}`;
		}

		if (boxShake) {
			let timeout = setTimeout(() => {
				this._boxTw.stop();
				this._boxTw.start();
				this._timeoutList.remove(timeout);
			}, dt * 1000);
			this._timeoutList.add(timeout);
		}
	}

	private _playEff() {

		let playEff01 = () => {
			this.eff_02.node.active = false;
			this.eff_03.node.active = false;
			this.eff_01.setCompleteListener(() => {
				this.eff_01.setCompleteListener(null);

				let playEff0203 = () => {
					this.eff_02.play(this.eff_02.animation, true, true);
					this.eff_03.play(this.eff_03.animation, true, true);
				}

				this.eff_02.node.active = true;
				this.eff_03.node.active = true;
				if (this.eff_02.isLoaded && this.eff_03.isLoaded) {
					playEff0203();
				} else if (this.eff_02.isLoaded && !this.eff_03.isLoaded) {
					this.eff_03.setLoadCompletedHandle(() => {
						this.eff_03.setLoadCompletedHandle(null);
						playEff0203();
					})
				} else if (!this.eff_02.isLoaded && this.eff_03.isLoaded) {
					this.eff_02.setLoadCompletedHandle(() => {
						this.eff_02.setLoadCompletedHandle(null);
						playEff0203();
					})
				}

			});
			this.eff_01.play(this.eff_01.animation, false, true);
		}

		this.eff_01.node.active = true;
		if (this.eff_01.isLoaded) {
			playEff01();
		} else {
			this.eff_01.setLoadCompletedHandle(() => {
				this.eff_01.setLoadCompletedHandle(null);
				playEff01();
			});
		}
	}

	protected onClose(): void {
		super.onClose();

		if (this._isClose) {
			return;
		}

		this._isClose = true;

		if (!this._replay) {
			let battleUuid = "";
			if (this._params.module == MODULE_Common_Enum.TrialBoss) {
				battleUuid = TrialBossModule.Ins.battleUuid;
			} else if (this._params.module == MODULE_Common_Enum.ServerBoss) {
				battleUuid = ServerBossModule.Ins.battleUuid;
			} else if (this._params.module == MODULE_Common_Enum.ProfBoss) {
				battleUuid = ProfBossModule.Ins.battleUuid;
			}

			let battleVo = BattleModule.Ins.getBattleByUUID(battleUuid);
			if (battleVo) {
				BattleModule.Ins.dispatchEvent(BattleModuleEventType.BattleViewClose, battleVo);
				BattleMgr.Ins.endBattle(battleVo.uuid);
			}

			TrialBossModule.Ins.battleUuid = "";
			ServerBossModule.Ins.battleUuid = "";
			ProfBossModule.Ins.battleUuid = "";
		}

		TrialBossModule.Ins.isNewRecord = false;
		TrialBossModule.Ins.achieveNum = 0;

		ServerBossModule.Ins.isNewRecord = false;
		ServerBossModule.Ins.achieveNum = 0;

		ProfBossModule.Ins.isNewRecord = false;

		if (this._boxTw) {
			this._boxTw.stop();
		}
		this._boxTw = null;

		while (this._timeoutList.length > 0) {
			clearTimeout(this._timeoutList.shift());
		}

		if (this.eff_01) {
			this.eff_01.setCompleteListener(null);
			this.eff_01.node.active = false;
		}

		if (this.eff_02) {
			this.eff_02.setCompleteListener(null);
			this.eff_02.node.active = false;
		}

		if (this.eff_03) {
			this.eff_03.setCompleteListener(null);
			this.eff_03.node.active = false;
		}

		if (this.box_num_lb) {
			this.box_num_lb.string = "0";
		}
	}
}
