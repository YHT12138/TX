/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-09-01 17:36:09
 * @LastEditors: yf
 * @LastEditTime: 2023-09-07 11:48:01
 */
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//魔法圆环 吸收敌方主动或普攻伤害千分比  effect: 吸收千分比
@RefClass
export class BattleAIBuff174 extends BattleAIBaseBuff {

	onDamage(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): void {

		if (eventData.damageType == BattleAIDamageType.SKILL_ATTACK || eventData.damageType == BattleAIDamageType.NONE) {
			eventData.damage = eventData.damage - Math.floor(eventData.damage * buff.cfg.effect / 1000);
		}
	}
}
