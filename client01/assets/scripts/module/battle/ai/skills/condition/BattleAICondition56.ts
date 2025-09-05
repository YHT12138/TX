/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseCondition } from "./BattleAIBaseCondition";
import { IBattleAICondition } from "./IBattleAICondition";

//  普攻或主动时 [56, ETargetType]
 @RefClass 
 export class BattleAICondition56 extends BattleAIBaseCondition implements IBattleAICondition {

    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean { 
        if(entity.isDead || !conditions) return false;
           
        let targets = this.getTargets(entity, triggerEntity, conditions[1], world, eventData);
        if(targets.length > 0){
            return true;
        }else{
            return false;
        }
    }
}