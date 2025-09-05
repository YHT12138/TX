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



// 前排
 @RefClass
 export class BattleAITargetFilter3 extends BaseLog implements IBattleAITargetFilter {
 
    public filter(entities: List<BattleAIEntityData>, targetNum: number = -1, eventData ?: BattleAISkillEventData) : List<BattleAIEntityData>{
        let ret = new List<BattleAIEntityData>();

        let fL = new List<BattleAIEntityData>();
        let bL = new List<BattleAIEntityData>();

        for (let i = 0; i < entities.length; i++) {
            let entity = entities[i];
            if(entity.pos <= 2){
                fL.push(entity);
            }else{
                bL.push(entity);
            }
        }

        if(fL.length > 0){
            while(ret.length < targetNum && fL.length > 0 ){
                let e = fL.getRandomThenRemove();
                ret.push(e);
            }
        }else{
            while(ret.length < targetNum && bL.length > 0 ){
                let e = bL.getRandomThenRemove();
                ret.push(e);
            }
        }
    
        return ret;
    }
}