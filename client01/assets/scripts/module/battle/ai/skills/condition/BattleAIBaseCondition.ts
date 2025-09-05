/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../../extension/log/BaseLog";
import { ETargetType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleUtils } from "../../../utils/BattleUtils";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { IBattleAICondition } from "./IBattleAICondition";

//索敌
@RefClass
export class BattleAIBaseCondition extends BaseLog implements IBattleAICondition {
	protected getTargets(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, targetType: ETargetType_Battle_Enum, world: BattleAIWorldData, eventData: BattleAISkillEventData): BattleAIEntityData[] {
		let ret = [];
		switch (targetType) {
			case ETargetType_Battle_Enum.Self: {
				if (entity.id == triggerEntity.id) {
					ret.push(entity);
				}
				break;
			}
			case ETargetType_Battle_Enum.Friend: {
				if (entity.id == triggerEntity.id) {
					break;
				}

				// 是否属于 相同阵营
				if (!this.checkIsTeammate(entity, triggerEntity)) {
					break;
				}

				ret.push(triggerEntity);
				break;
			}
			case ETargetType_Battle_Enum.Enemy: {
				if (entity.id == triggerEntity.id) {
					break;
				}

				// 是否属于 不同阵营
				if (this.checkIsTeammate(entity, triggerEntity)) {
					break;
				}

				ret.push(triggerEntity);
				break;
			}
			case ETargetType_Battle_Enum.Target: {
				if(eventData && eventData.damageType == BattleAIDamageType.SKILL_ATTACK){
					ret.push(triggerEntity);
				}
				break;
			}
			case ETargetType_Battle_Enum.All: {
				ret.push(triggerEntity);
				break;
			}
			case ETargetType_Battle_Enum.SelfDir: {
				// 是否属于 相同阵营
				if (this.checkIsTeammate(entity, triggerEntity)) {
					ret.push(triggerEntity);
				}
				break;
			}
			default: {
				console.log("不支持该目标类型", targetType);
				break;
			}
		}
		return ret;
	}

	/**
	 * 检查是否队友
	 * @param entity01
	 * @param entity02
	 * @returns
	 */
	protected checkIsTeammate(entity01: BattleAIEntityData, entity02: BattleAIEntityData): boolean {
		return BattleUtils.GetCampByID(entity01.id) == BattleUtils.GetCampByID(entity02.id);
	}

	check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: any): boolean {
		return !entity.isDead;
	}
}
