/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEffectData } from "../../data/BattleAISkillEffectData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseSkillEffect } from "./BattleAIBaseSkillEffect";
import { IBattleAISkillEffect } from "./IBattleAISkillEffect";

//chenxia
@RefClass
export class BattleAISkillEffect21 extends BattleAIBaseSkillEffect implements IBattleAISkillEffect {


    public execute(sourceEntity: BattleAIEntityData, skill: BattleAISkillEffectData, entities: List<BattleAIEntityData>, world: BattleAIWorldData): void {
        
    }

    //下一个Effect的执行次数
    public exectueTimes(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, world: BattleAIWorldData, eventData?: BattleAISkillEventData): number {
        
        let ret = skillEffect.typeEx[1];
        let buffID = skillEffect.typeEx[0];
        for (let i = 0; i < sourceEntity.buffLst.length; i++) {
            let buffData = sourceEntity.buffLst.get(i);
            if(buffData.type == buffID){
                ret+= (buffData.stack || 1);
            }
        }
        return ret;
    }
}