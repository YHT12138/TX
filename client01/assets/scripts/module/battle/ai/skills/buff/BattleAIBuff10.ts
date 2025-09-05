/**
 * @description: 技能效果
 * @author: chenxia
 */

import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIEntityStatusFlag } from "../../../define/BattleClientDef";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//冰冻
@RefClass
export class BattleAIBuff10 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		entity.status |= BattleAIEntityStatusFlag.FROZEN;
		return true;
	}

	onRoundStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void {
		entity.status |= BattleAIEntityStatusFlag.FROZEN;
	}

	//出手前的时候
	onActionStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
		entity.status |= BattleAIEntityStatusFlag.FROZEN;
	}
}
