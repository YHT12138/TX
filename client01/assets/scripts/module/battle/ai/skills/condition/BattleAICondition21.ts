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

//身上存在印记 [21, ETargetType, 印记buffType, 印记层数, effect]
 @RefClass 
 export class BattleAICondition21 extends BattleAIBaseCondition implements IBattleAICondition {

    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean {
        if(entity.isDead || !conditions) return false;
     
        let targets = this.getTargets(entity, triggerEntity, conditions[1], world, eventData);
        let target = targets[0];
        if(!target)return false;

        let buffType = conditions[2];
        let buffLevel = conditions[3];
        let curLevel = 0;
        for (let i = 0; i < target.buffLst.length; i++) {
            let buffData = target.buffLst[i];
            if(buffData.type == buffType && buffData.isValid){
                curLevel++
            }
        }
        if(curLevel >= buffLevel){
            return true;
        }else{
            return false;
        }
    }
}