/**
 * @description: 技能效果
 * @author: chenxia
 */

import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIBaseCondition } from "./BattleAIBaseCondition";
import { IBattleAICondition } from "./IBattleAICondition";

//开始战斗时 [5]
 @RefClass 
 export class BattleAICondition5 extends BattleAIBaseCondition implements IBattleAICondition {
}