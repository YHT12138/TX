import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";
import { BattleModule } from "../battle/BattleModule";
import { EBattleSide_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { List } from "../../extension/basecore/List";
import { TrialBossModule } from "./TrialBossModule";
import { UIMgr } from "../../core/manager/UIMgr";
import { TrialBossNewRecordView } from "./TrialBossNewRecordView";
import { TrialBossChallSuccView } from "./TrialBossChallSuccView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { TrialBossType } from "./types/TrialBossType";
import { BattleUtils } from "../battle/utils/BattleUtils";
import { TrialBossTargetLO } from "../../config/TrialBossTargetLO";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleShellController } from "../battle/view/BattleShellController";
import { IBattleShellView } from "../battle/view/IBattleShellView";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { ServerBossModule } from "../server_boss/ServerBossModule";
import { ServerBossTargetLO } from "../../config/ServerBossTargetLO";
import { TrialBossChallSuccViewVo } from "./vos/TrialBossChallSuccViewVo";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ProfBossModule } from "../profBoss/ProfBossModule";

@RefClass
export class TrialBossBattleShellView extends BaseView implements IBattleShellView {
	private _battle_layer: cc.Node;
	private box: cc.Node;
	private box_num_lb: cc.Label;
	private gp_02: cc.Node;

	private _isClose: boolean = false;
	private _trialModule: TrialBossModule = TrialBossModule.Ins;
	private _serverModule: ServerBossModule = ServerBossModule.Ins;
	// 箱子原位置、目标位置
	private originPos = [245, 174];
	private targetPos = [274, 0];
	//
	private _twList: List<cc.Tween> = new List<cc.Tween>();
	private _boxList: List<cc.Node> = new List<cc.Node>();
	// 伤害档位
	private _damageValueSection: number[] = [];
	// 总伤害
	private _allDamage: number = 0;
	// 已弹出的箱子数量
	private _boxPopNum: number = 0;
	// 需要弹出箱子数目
	private _boxNum: number = 0;
	// 当前模块
	private _curModuleId: MODULE_Common_Enum;

	private _shellController: BattleShellController;

	public constructor() {
		super();
		this.skinName = `trial_boss/prefabs/view/trial_boss_battle_shell_view`;
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);
		this._battle_layer = this.ResBase.getNode("battle_layer");
		this.box = this.ResBase.getNode("trial_boss_box");
		this.gp_02 = this.ResBase.getNode("gp_02");
		this.box_num_lb = this.ResBase.getComponent("box_num_lb", cc.Label);
	}

	public initRunData(args?: any): void {
		super.initRunData(args);
		this._isClose = false;

		// 计算箱子目标位置
		this.targetPos[1] = this.root.height / 2 - 83;
		this.box.x = this.targetPos[0];
		this.box.y = this.targetPos[1];
		this.box_num_lb.node.x = this.targetPos[0] + 26;
		this.box_num_lb.node.y = this.targetPos[1] - 20;
		this.box_num_lb.string = "0";

		let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeTrialBoss);
		if (runtime.hasBattle()) {
			this._shellController = new BattleShellController(runtime);

			// 缓存伤害档位
			let curTargetCfg = this._trialModule.getTrialBossTragetCfgByBossCode(this._trialModule.curBossCfg.code);
			curTargetCfg.forEach((cfg: TrialBossTargetLO) => {
				this._damageValueSection.push(cfg.hurt);
			});

			this._boxNum = TrialBossModule.Ins.achieveNum;

			this._curModuleId = MODULE_Common_Enum.TrialBoss;

			this.box.active = true;
		} else if (BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeServerBoss).hasBattle()) {
			runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeServerBoss);
			this._shellController = new BattleShellController(runtime);

			// 缓存伤害档位
			let curTargetCfg = this._serverModule.getServerBossTragetCfgByBossCode(this._serverModule.bossInfo.code);
			curTargetCfg.forEach((cfg: ServerBossTargetLO) => {
				this._damageValueSection.push(cfg.hurt);
			});

			this._boxNum = ServerBossModule.Ins.achieveNum;

			this._curModuleId = MODULE_Common_Enum.ServerBoss;

			this.box.active = true;
		} else if (BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeProfessionBoss).hasBattle()) {
			runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeProfessionBoss);
			this._shellController = new BattleShellController(runtime);

			this._damageValueSection.length = 0;
			this._boxNum = 0;
			this._curModuleId = MODULE_Common_Enum.ProfBoss;

			this.box_num_lb.string = "";
			this.box.active = false;
		}
	}

	protected addEvents() {
		BattleModule.Ins.addListener(BattleModuleEventType.CustomResultView, this._onCustomResultViewHandler, this);
		TrialBossModule.Ins.addListener(TrialBossType.DamageUpdate, this._onDamageUpdateHandler, this);
		setTimeout(() => {
			this._shellController.link(this, this._battle_layer);
		}, 1);

		CommonModule.Ins.addListener(CommonModuleEventType.SwitchMainViewSubView, this.onSwitchBtn, this);
	}

	protected removeEvents() {
		this._shellController.unlink(this, BattleMgr.Ins.liveRoot);
		BattleModule.Ins.removeListener(BattleModuleEventType.CustomResultView, this._onCustomResultViewHandler, this);
		TrialBossModule.Ins.removeListener(TrialBossType.DamageUpdate, this._onDamageUpdateHandler, this);
		CommonModule.Ins.removeListener(CommonModuleEventType.SwitchMainViewSubView, this.onSwitchBtn, this);
	}

	private onSwitchBtn() {
		if (this.isPlayAnimation && this._shellController) {
			if (this._shellController.isFocus) {
				this.close();
			}
		}
	}

	/**
	 * 打开自定义战斗结算界面
	 * @param target
	 * @param args
	 */
	private _onCustomResultViewHandler(target: BattleModule, args: [string]) {
		let uuid = args[0];

		let battleUuid = "";
		if (this._curModuleId == MODULE_Common_Enum.TrialBoss) {
			battleUuid = TrialBossModule.Ins.battleUuid;
		} else if (this._curModuleId == MODULE_Common_Enum.ServerBoss) {
			battleUuid = ServerBossModule.Ins.battleUuid;
		} else if (this._curModuleId == MODULE_Common_Enum.ProfBoss) {
			battleUuid = ProfBossModule.Ins.battleUuid;
		}

		if (!battleUuid || battleUuid != uuid) {
			return;
		}

		if (this._boxNum > 0) {
			for (let i = 0; i < this._boxNum; i++) {
				this._playBoxAni(++this._boxPopNum, i == this._boxNum - 1);
			}
		} else {
			this._openResuleView();
		}
	}

	private _onDamageUpdateHandler(target: TrialBossModule, args: [number, number]) {
		if (this._curModuleId == MODULE_Common_Enum.ProfBoss) return;

		let entityID = args[0];
		let damage = args[1];

		const camp = BattleUtils.GetCampByID(entityID);
		if (camp == EBattleSide_Battle_Enum.EBattleSideAttack) {
			return;
		}

		this._allDamage += Math.abs(damage);

		// 伤害达到每个档位时弹出奖励
		if (this._boxNum > 0 && this._allDamage >= this._damageValueSection[0]) {
			this._damageValueSection.splice(0, 1);
			this._playBoxAni(++this._boxPopNum, false);
			this._boxNum--;
		}
	}

	/**
	 * 播放箱子飘动动画
	 */
	private _playBoxAni(i: number, isShowRewardView: boolean) {
		if (this._curModuleId == MODULE_Common_Enum.ProfBoss) return;

		let num = i;
		let box = cc.instantiate(this.box);
		box.opacity = 100;
		this.gp_02.addChild(box);
		let tw = cc
			.tween(box)
			.set({ x: this.originPos[0], y: this.originPos[1] })
			.delay(0.2 * i)
			.parallel(cc.tween(box).bezierTo(0.3, cc.v2(this.originPos[0], this.originPos[1]), cc.v2(0, this.originPos[1]), cc.v2(0, 0)), cc.tween(box).set({ scale: 0.7, opacity: 100 }).to(0.3, { scale: 1.5, opacity: 255 }))
			.delay(0.2)
			.parallel(cc.tween(box).bezierTo(0.4, cc.v2(0, 0), cc.v2(this.targetPos[0] / 2 - 80, this.targetPos[1] / 2 + 80), cc.v2(this.targetPos[0], this.targetPos[1])), cc.tween(box).set({ scale: 1.5 }).to(0.4, { scale: 0.7 }))
			.call(() => {
				this.box_num_lb.string = num + "";

				this._twList.remove(tw);
				if (isShowRewardView) {
					setTimeout(() => {
						this._openResuleView();
					}, 500);
				}
			})
			.start();

		this._twList.add(tw);
		this._boxList.add(box);
	}

	private _openResuleView() {
		if (TrialBossModule.Ins.isNewRecord || ServerBossModule.Ins.isNewRecord || ProfBossModule.Ins.isNewRecord) {
			let viewVo = new TrialBossChallSuccViewVo();
			viewVo.module = this._curModuleId;
			UIMgr.Ins.open(TrialBossNewRecordView, UILayerType.View, viewVo);
		} else {
			let viewVo = new TrialBossChallSuccViewVo();
			viewVo.module = this._curModuleId;
			UIMgr.Ins.open(TrialBossChallSuccView, UILayerType.View, viewVo);
		}
	}

	//实现即可，不用自己调用
	public onStartLoadResources(): void {}

	public onFinishLoadResources(): void {}

	public onBattleFrameShow() {}

	public onBattleFrameHide() {}

	protected onClose(): void {
		super.onClose();

		if (this._isClose) {
			return;
		}

		this._isClose = true;

		while (this._twList.length > 0) {
			this._twList.shift().stop();
		}

		while (this._boxList.length > 0) {
			this._boxList.shift().destroy();
		}

		this._allDamage = 0;
		this._boxPopNum = 0;
		this._boxNum = 0;
		this._damageValueSection.length = 0;
	}
}
