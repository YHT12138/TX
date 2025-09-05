import { commonProgressBar } from "../../../component/ui/progressBar/commonProgressBar";
import { CanyonLO } from "../../../config/CanyonLO";
import { CreepLO } from "../../../config/CreepLO";
import { HeroLO } from "../../../config/HeroLO";
import { SKILL_CODE } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { List } from "../../../extension/basecore/List";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { BattleBaseWidget } from "../../battle/component/widget/BattleBaseWidget";
import { BattleTrialBossInfoData } from "../../battle/component/widget/BattleTrialBossInfo";
import { BattleData, BattleEntityData, BattleTeamData } from "../../battle/data/BattleDataDefine";
import { ISkillItemData, SkillItemComponent } from "../../common/component/SkillItemComponent";
import { CanyonBattleView } from "../CanyonBattleView";
import { CanyonModule } from "../CanyonModule";
import { CanyonEventType } from "../types/CanyonEventType";

const { ccclass, property, menu } = cc._decorator;

@ccclass()
@menu("业务组件/Battle/CanyonBattleTrialBossInfo")
export class CanyonBattleTrialBossInfo extends BattleBaseWidget {
	@property(commonProgressBar)
	boss_blood_bar: commonProgressBar = undefined;

	@property(cc.Label)
	boss_blood_lb: cc.Label = undefined;

	// @property(commonProgressBar)
	// trial_boss_anger_pro_bar: commonProgressBar = undefined;

	@property(cc.Label)
	boss_tip_lb: cc.Label = undefined;

	@property(cc.Node)
	skill_gp: cc.Node = undefined;

	@property(cc.Node)
	skillItem_01: cc.Node = undefined;

	@property(cc.Node)
	skillItem_02: cc.Node = undefined;

	@property(cc.Node)
	skillItem_03: cc.Node = undefined;

	@property(cc.Node)
	skillItem_04: cc.Node = undefined;

	@property(GameSprite)
	boss_icon: GameSprite = undefined;

	@property(cc.Label)
	RuondLabel: cc.Label = undefined;

	_data?: BattleTrialBossInfoData;

	// 当前关是否是boss关
	private _isCurBoss: boolean = false;

	protected onEnter(): void {
		this.node.opacity = 0;
		this.updateWhenDataChanged();
		this._updateBossInfo();

		TimeMgr.Ins.callLater(0.5, () => {
			this.node.getComponent(cc.Widget).updateAlignment();
			cc.tween(this.node).to(0.3, { opacity: 255 }).start();
			this._updateBossInfo();
		});

		CanyonModule.Ins.addListener(CanyonEventType.StageInfoUpdate, this._onStageInfoUpdateHandler, this);
		UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpenHandler, this);
	}

	onExit() {
		CanyonModule.Ins.removeListener(CanyonEventType.StageInfoUpdate, this._onStageInfoUpdateHandler, this);
		UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpenHandler, this);
		this.node.stopAllActions();
	}

	private _onStageInfoUpdateHandler() {
		this._updateBossInfo();
	}

	/**
	 * 界面打开
	 */
	private _onViewOpenHandler(target: UIMgr, args: any[]): void {
		// 领取获得奖励后关闭界面
		let name: string = args[0];
		if (name === ClassUtils.getClassName(CanyonBattleView)) {
			this.node.opacity = 0;
			TimeMgr.Ins.callLater(0.5, () => {
				this.node.getComponent(cc.Widget).updateAlignment();
				cc.tween(this.node).to(0.3, { opacity: 255 }).start();
			});
			this.updateWhenDataChanged();
			this._updateBossInfo();
		}
	}
	/**
	 * 更新boss信息
	 */
	private _updateBossInfo() {
		if (!this._data || !this.isEnable) {
			return;
		}
		let curStageId = CanyonModule.Ins.stageInfo.stageId;
		let bossCfg: CanyonLO = null;

		for (let i = curStageId || 1, lenI = CanyonLO.store.length; i <= lenI; i++) {
			let cfg = CanyonLO.store.getValue(i);
			let creeps: any[] = JSON.parse(cfg.creeps);
			for (let j = 0, lenj = creeps.length; j < lenj; j++) {
				let creep = creeps[j];
				if (creep[1] == 1) {
					bossCfg = cfg;
					break;
				}
			}

			if (bossCfg) {
				break;
			}
			// if (creeps.length == 1 && creeps[0][1] == 1) {
			// 	bossCfg = cfg;
			// 	break;
			// }
		}

		if (!bossCfg) {
			return;
		}

		if (curStageId == bossCfg.id) {
			this._isCurBoss = true;
			this.boss_tip_lb.string = ``;
		} else {
			this._isCurBoss = false;
			this.boss_tip_lb.string = i18n`BOSS即将来袭 第${bossCfg.id}波`;
		}

		let creeps: any[] = JSON.parse(bossCfg.creeps);
		let creepCfg = null;
		creeps.forEach((creep: [number, number]) => {
			if (creep[1] == 1) {
				creepCfg = CreepLO.get(creep[0]);
			}
		})

		if (!creepCfg) {
			return;
		}

		let heroCfg = HeroLO.get(creepCfg.heroId);
		if (!heroCfg) {
			return;
		}

		// 技能展示
		Object.keys(SKILL_CODE).forEach((pos) => {
			let skillItemNode = this[`skillItem_0${Number(pos)}`];
			let skillComp: SkillItemComponent = <SkillItemComponent>skillItemNode?.getComponent(SkillItemComponent);
			if (Number(pos) != 0 && skillComp) {
				let skillCode = heroCfg[SKILL_CODE[pos]];
				if (skillCode) {
					skillItemNode.active = true;
					let skillItemData: ISkillItemData = {
						code: skillCode,
					};
					skillComp.data = skillItemData;
				} else {
					skillItemNode.active = false;
				}
			}
		});

		// 头像
		this.boss_icon.source = `ext-res/shuzhi/${bossCfg.avatar}`;
	}

	setData(data: BattleTrialBossInfoData) {
		this._data = data;
		this.updateWhenDataChanged();
	}

	updateWhenDataChanged() {
		if (this._data && this.isEnable) {
			if (this._isCurBoss) {
				// 血条
				this.boss_blood_bar.maxValue = this._data.maxHp;
				this.boss_blood_bar.curValue = this._data.curHp;

				// // 怒气
				// this.trial_boss_anger_pro_bar.maxValue = this._data.maxAnger;
				// this.trial_boss_anger_pro_bar.curValue = this._data.curAnger;

				// 血量
				this.boss_blood_lb.string = `${NumberFormatUtils.formatNumStyle1(this._data.curHp)}HP`;
			} else {
				this.boss_blood_bar.init(1, 1);
				this.boss_blood_lb.string = "";
			}
		}
	}

	public onEntitiesDataChanged(entityDatas: List<BattleEntityData>): void {
		// for (let i = 0; i < entityDatas.length; i++) {
		// 	const data = entityDatas[i];
		// 	if (data.camp == EBattleSide_Battle_Enum.EBattleSideDefence) {
		// 		this._entityID = data.entityId;
		// 		break;
		// 	}
		// }
		this.setData(this._data);
	}

	onTeamInfoChanged(teamDatas: List<BattleTeamData>) {
		let teaminfo = teamDatas.get(1);
		if (teaminfo) {
			let maxHp = teaminfo.sumMaxHp;
			let curHp = teaminfo.sumHp;
			let maxAnger = teaminfo.sumMaxAnger;
			let curAnger = teaminfo.sumAnger;

			let info: BattleTrialBossInfoData = {
				maxHp,
				curHp,
				maxAnger,
				curAnger,
			};
			this.setData(info);
		}
	}

	public onBattleDataChanged(battleData: BattleData) {
		this._updateRound(battleData);
	}

	_updateRound(battleData: BattleData) {
		if (this.isEnable && battleData) {
			if (this.RuondLabel) {
				let roundTxt = i18n`回合${battleData.round}`;
				if (battleData.maxRound > 0) {
					roundTxt += `/${battleData.maxRound}`;
				}
				this.RuondLabel.string = roundTxt;
			}
		}
	}

	public reset(): void { }

	public clear(): void { }
}
