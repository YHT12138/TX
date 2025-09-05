import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIEntityStatusFlag } from "../../../define/BattleClientDef";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";


////火元素(印记)  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]] 不支持，仅表现
@RefClass
export class BattleAIBuff43 extends BattleAIBaseBuff {

}