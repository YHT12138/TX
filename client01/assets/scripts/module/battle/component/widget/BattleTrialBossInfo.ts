import { commonProgressBar } from "../../../../component/ui/progressBar/commonProgressBar";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { List } from "../../../../extension/basecore/List";
import { EBattleSide_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleEntityData, BattleTeamData } from "../../data/BattleDataDefine";
import { BattleBaseWidget } from "./BattleBaseWidget";

const { ccclass, property, menu } = cc._decorator;

export interface BattleTrialBossInfoData {
	maxHp: number;
	curHp: number;
	maxAnger: number;
	curAnger: number;
}

@ccclass
@menu("业务组件/Battle/BattleTrialBossInfo")
export class BattleTrialBossInfo extends BattleBaseWidget {
	@property(commonProgressBar)
	trial_boss_pro_bar: commonProgressBar = undefined;

	@property(cc.Label)
	trial_boss_blood_lb: cc.Label = undefined;

	@property(commonProgressBar)
	trial_boss_anger_pro_bar: commonProgressBar = undefined;

	@property(cc.Node)
	trial_boss_box: cc.Node = undefined;

	_data?: BattleTrialBossInfoData;

	private _entityID : number = 0;

	protected onEnter(): void {	
		this.updateWhenDataChanged();
	}

	setData(data: BattleTrialBossInfoData) {
		this._data = data;
		this.updateWhenDataChanged();
	}

	updateWhenDataChanged() {
		if (this._data && this.isEnable) {
			// 血条
			this.trial_boss_pro_bar.maxValue = this._data.maxHp;
			this.trial_boss_pro_bar.curValue = this._data.curHp;

			// 怒气
			this.trial_boss_anger_pro_bar.maxValue = this._data.maxAnger;
			this.trial_boss_anger_pro_bar.curValue = this._data.curAnger;

			// 血量
			this.trial_boss_blood_lb.string = i18n`${NumberFormatUtils.formatNumStyle1(this._data.curHp)} 血量`;
		}
	}

    public onEntitiesDataChanged(entityDatas: List<BattleEntityData> ): void {
		for (let i = 0; i < entityDatas.length; i++) {
			const data = entityDatas[i];
			if ((data.camp == EBattleSide_Battle_Enum.EBattleSideDefence)) {
				this._entityID = data.entityId;
				break;
			}
		}
		this.setData(this._data);
	}

	onTeamInfoChanged(teamDatas: List<BattleTeamData>){
		let teaminfo = teamDatas.get(1);
		if(teaminfo){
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

	public reset(): void {
		
	}

	public clear(): void {
		
	}
}
