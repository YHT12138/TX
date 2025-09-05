import { List } from "../../../../../extension/basecore/List";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEffectData } from "../../data/BattleAISkillEffectData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";

/**
 * @description: 
 * @author: chenxia
 */
export interface IBattleAISkillEffect
{
    execute(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, entities: List<BattleAIEntityData>, world : BattleAIWorldData, eventData?: BattleAISkillEventData): void;
    exectueTimes(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, world : BattleAIWorldData, eventData?: BattleAISkillEventData): number;
}