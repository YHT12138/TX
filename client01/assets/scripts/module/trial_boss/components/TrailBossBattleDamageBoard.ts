import { BattleBaseWidget } from "../../battle/component/widget/BattleBaseWidget";
import { TrialBossModule } from "../TrialBossModule";
import { TrialBossType } from "../types/TrialBossType";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleDamageBoard")
export class TrailBossBattleDamageBoard extends BattleBaseWidget {
	onDamaged(idx: number, sourceID: number, entityID: number, pos: cc.Vec3, skillID: number, value: number, status: number, buffType: number): void {
		TrialBossModule.Ins.dispatchEvent(TrialBossType.DamageUpdate, entityID, value);
	}
}