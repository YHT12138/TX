import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { EConditionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIConditionMgr } from "../condition/BattleAIConditionMgr";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//FreeHurt = 30; 
// 概率免疫伤害低于生命上限或高于生命上限百分比的伤害 effect: 生命百分比, effectEx: [EConditionType(11/17), 概率]

@RefClass
export class BattleAIBuff30 extends BattleAIBaseBuff {

	onDamage(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): void {
		
		if(eventData.damageType == BattleAIDamageType.SKILL_ATTACK){

			let condition = buff.cfg.effectEx;
			let k = RandomUtils.getRandomNumber(0,1);
			if (k * 1000 <= condition[1]){
				let newCondition : number[];
				if(condition[0] == EConditionType_Battle_Enum.HurtResultUpperTotalLife){	
					newCondition = [condition[0], 1, buff.cfg.effect]
				}else{
					newCondition = condition;
				}
				if(condition && BattleAIConditionMgr.Ins.check(entity, entity, newCondition, world,eventData)){
					eventData.damage = 0;
				}
			};
		}
	}
}
