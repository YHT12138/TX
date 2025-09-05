/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../../extension/log/BaseLog";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { IBattleAITargetFilter } from "./IBattleAITargetFilter";



// 按顺位
 @RefClass
 export class BattleAITargetFilter0 extends BaseLog implements IBattleAITargetFilter {
 
    public filter(entities: List<BattleAIEntityData>, targetNum: number = -1, eventData ?: BattleAISkillEventData) : List<BattleAIEntityData>{
        let ret = new List<BattleAIEntityData>();
        for (let i = 0; i < entities.length; i++) {
            const element = entities[i];
            if(targetNum >= 0 && i >= targetNum){
                break
            }
            ret.push(element);
        }
        return ret;
    }
}