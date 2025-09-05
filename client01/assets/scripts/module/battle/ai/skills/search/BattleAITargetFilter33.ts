import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../../extension/log/BaseLog";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { IBattleAITargetFilter } from "./IBattleAITargetFilter";

// EHurtTargetType_Battle_Enum.PSkillEffectorA = 33,		//导致被动触发者A (一般是攻击者) [33]
@RefClass
export class BattleAITargetFilter33 extends BaseLog implements IBattleAITargetFilter {
	public filter(entities: List<BattleAIEntityData>, targetNum: number = -1, eventData ?: BattleAISkillEventData): List<BattleAIEntityData> {
		let ret = new List<BattleAIEntityData>();
		if (!entities || entities.length == 0) {
			return ret;
		}
		if(eventData && eventData.damageType == BattleAIDamageType.PASSIVE_ATTACK){
			for (let i = 0, len = entities.length; i < len; i++) {
				let entityTmp = entities.get(i);
				if (entityTmp.id == eventData.entityID) {
					ret.push(entityTmp);
					break;
				}
			}
		}
		return ret;
	}
}
