/**
 * @description: 技能效果
 * @author: chenxia
 */

import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//属性减益
@RefClass
export class BattleAIBuff2000 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData:BattleAISkillEventData) {
		let attrType = buff.type % 500;
		let buffSubType = buff.type % 1000;
		let add = 0,
			mul = 0;
		if (buffSubType >= 500) {
			//百分比加成
			mul = -buff.cfg.effect / 10000;
		} else {
			//值加成
			add = -buff.cfg.effect / 100;
		}
		// let oldValue = entity.getAttr(attrType);
		entity.attrChanged(attrType, add, mul);
		// console.log("属性变化 onAdd", attrType, entity.getInitAttr(attrType), oldValue, entity.getAttr(attrType), add, mul);
		return true;
	}

	onRemove(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
		let attrType = buff.type % 500;
		let buffSubType = buff.type % 1000;
		let add = 0,
			mul = 0;
		if (buffSubType >= 500) {
			//百分比加成
			mul = buff.cfg.effect / 10000;
		} else {
			//值加成
			add = buff.cfg.effect;
		}
		// let oldValue = entity.getAttr(attrType);
		entity.attrChanged(attrType, add, mul);
		// console.log("属性变化 onRemove", attrType, entity.getInitAttr(attrType), oldValue, entity.getAttr(attrType), add, mul);
	}
}
