/**
 * @description: 技能效果
 * @author: chenxia
 */

import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EEffectStatus_Battle_Enum, PropAttr_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseCondition } from "./BattleAIBaseCondition";
import { IBattleAICondition } from "./IBattleAICondition";

//概率属性触发 [2, ETargetType, [PropAttr]]
 @RefClass 
export class BattleAICondition2 extends BattleAIBaseCondition implements IBattleAICondition {

    private _dic = {
        [PropAttr_Battle_Enum.Miss]: EEffectStatus_Battle_Enum.Miss,
        [PropAttr_Battle_Enum.BeCrit]: 8,
        [PropAttr_Battle_Enum.Parry]: EEffectStatus_Battle_Enum.Parry,
        [PropAttr_Battle_Enum.BeMiss]: 8,
        [PropAttr_Battle_Enum.Crit]: EEffectStatus_Battle_Enum.Crit,
        [PropAttr_Battle_Enum.BeParry]: 8,
    }

    checkStatus(status : number, e : PropAttr_Battle_Enum ){

        if(status & 1 << this._dic[e]){
            return true;
        }else{
            return false;
        }
    }


    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean {

        if (entity.isDead || !conditions) return false;
		let targets = this.getTargets(entity, triggerEntity, conditions[1], world, eventData);
        if(targets.length <= 0) return false;

        let list = conditions[2];
        for (let i = 0; i < list.length; i++) {
            let e = list[i];
            if(eventData && this.checkStatus(eventData.status, e)){
                return true;
            }
        }
        return false;
	}
}