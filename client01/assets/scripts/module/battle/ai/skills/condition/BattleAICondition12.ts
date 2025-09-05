/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../../extension/log/BaseLog";
import { EAttrType_Battle_Enum, ETargetType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseCondition } from "./BattleAIBaseCondition";
import { IBattleAICondition } from "./IBattleAICondition";

// 生命值低于总生命值数值/比例时 [12, ETargetType]
 @RefClass 
 export class BattleAICondition12 extends BattleAIBaseCondition implements IBattleAICondition {

    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean { 
        if(entity.isDead || !conditions) return false;
        
        let p = conditions[2];
        let targets = this.getTargets(entity, triggerEntity, conditions[1], world, eventData);
        let target = targets[0];
        if(!target)return false;
        let life = target.life;
        let maxLife = target.getInitAttr(EAttrType_Battle_Enum.Life);
        if((life * 1000 / maxLife) <= p){
            return true;
        }else{
            return false;
        }
    }
}