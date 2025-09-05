import { List } from "../../../../../extension/basecore/List";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";

/**
 * @description: 
 * @author: chenxia
 */
export interface IBattleAITargetFilter
{
    filter(entities: List<BattleAIEntityData>, targetNum: number, eventData ?: BattleAISkillEventData): List<BattleAIEntityData>;
}