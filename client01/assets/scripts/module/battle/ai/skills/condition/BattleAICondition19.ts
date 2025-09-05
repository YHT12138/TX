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

//触发指定buff [19, ETargetType, [EBuffType]]
 @RefClass 
 export class BattleAICondition19 extends BattleAIBaseCondition implements IBattleAICondition {

    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean {
        if(entity.isDead || !conditions) return false;
     
        let curAddBuff = eventData.buffType;
        if (!curAddBuff) return false;
        let tempEntity = world.entites.getValue(eventData.sourceID);
        if (!tempEntity) return false;

        let targets = this.getTargets(entity, tempEntity, conditions[1], world, eventData);
        let target = targets[0];
        if(!target)return false;
        let buffTypes = conditions[2];

        for (let j = 0; j < buffTypes.length; j++) {
            let buffType = buffTypes[j];
            if (buffType != curAddBuff) continue;
            for (let i = 0; i < target.buffLst.length; i++) {
                let buffData = target.buffLst[i];
                if(buffData.type == buffType){
                    return true;
                }
            }
        }
        return false;
    }
}