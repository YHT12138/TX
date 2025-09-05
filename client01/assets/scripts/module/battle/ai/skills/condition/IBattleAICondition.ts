import { List } from "../../../../../extension/basecore/List";;
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";

/**
 * @description: 
 * @author: chenxia
 */
export interface IBattleAICondition
{
    //条件检测
    check(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, conditions: any[], world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean;
}