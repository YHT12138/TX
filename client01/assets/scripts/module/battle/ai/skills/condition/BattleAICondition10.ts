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

// 怒气技能 [10, ETargetType]
 @RefClass 
 export class BattleAICondition10 extends BattleAIBaseCondition implements IBattleAICondition {

    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean { 
        if(entity.isDead || !conditions) return false;
        
        let targets = this.getTargets(entity, triggerEntity, conditions[1], world, eventData);
        return targets.length > 0;
    }
}