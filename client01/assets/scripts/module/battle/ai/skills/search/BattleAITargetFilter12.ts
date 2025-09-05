import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../../extension/log/BaseLog";
import { EAttrType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { IBattleAITargetFilter } from "./IBattleAITargetFilter";

// EHurtTargetType_Battle_Enum.MaxAttack = 12,		//攻击最高
@RefClass
export class BattleAITargetFilter12 extends BaseLog implements IBattleAITargetFilter {
	public filter(entities: List<BattleAIEntityData>, targetNum: number = -1, eventData ?: BattleAISkillEventData): List<BattleAIEntityData> {
		let ret = new List<BattleAIEntityData>();

		if (!entities || entities.length == 0) {
			return ret;
		}

		let maxLifeEntity = entities.get(0);
		for (let i = 1, len = entities.length; i < len; i++) {
			let entityTmp = entities.get(i);
			if (entityTmp.getAttr(EAttrType_Battle_Enum.Atk) > maxLifeEntity.getAttr(EAttrType_Battle_Enum.Atk)) {
				maxLifeEntity = entityTmp;
			}
		}

		ret.push(maxLifeEntity);
		return ret;
	}
}
