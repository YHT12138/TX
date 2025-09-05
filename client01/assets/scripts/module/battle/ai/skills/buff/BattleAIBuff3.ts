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

//沉默
@RefClass
export class BattleAIBuff3 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		entity.status |= BattleAIEntityStatusFlag.SILENCE;
		return true;
	}

	onRoundStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void {
		entity.status |= BattleAIEntityStatusFlag.SILENCE;
	}

	//出手前的时候
	onActionStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
		entity.status |= BattleAIEntityStatusFlag.SILENCE;
	}
}
