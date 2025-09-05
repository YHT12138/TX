/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseCondition } from "./BattleAIBaseCondition";
import { IBattleAICondition } from "./IBattleAICondition";

//[3, 2], 每两个回合触发一次
 @RefClass 
export class BattleAICondition3 extends BattleAIBaseCondition implements IBattleAICondition {
    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean {
		// if (entity.isDead || !conditions) return false;
        let roundNum = conditions[1];
        let round = world.round;
        if(roundNum > 0 && round > 0 && round % roundNum == 0){
            return true;
        }else{
            return false;
        }
	}
}