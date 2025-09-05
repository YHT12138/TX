/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../../extension/log/BaseLog";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { EAttrType_Battle_Enum, ETargetType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseCondition } from "./BattleAIBaseCondition";
import { IBattleAICondition } from "./IBattleAICondition";

// 受到伤害结果高于最大生命数值/比例时 [17, ETargetType]
 @RefClass 
 export class BattleAICondition17 extends BattleAIBaseCondition implements IBattleAICondition {

    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean { 
        if(entity.isDead || !conditions) return false;

        if(!eventData || eventData.damageType != BattleAIDamageType.SKILL_ATTACK) return false;

        let p = conditions[2];
        
        let targets = this.getTargets(entity, triggerEntity, conditions[1], world, eventData);
        let target = targets[0];
        if(!target)return false;

        let maxLife = target.getInitAttr(EAttrType_Battle_Enum.Life);
        let damage = eventData.damage;
        if((damage * 1000 / maxLife) < p) return false;
        
        return true;
    }
}