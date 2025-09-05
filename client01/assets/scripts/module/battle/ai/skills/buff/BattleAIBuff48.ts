import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum, ESkillActionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAITriggerEntityType } from "../../../define/BattleClientDef";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillData } from "../../data/BattleAISkillData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIConditionMgr } from "../condition/BattleAIConditionMgr";
import { BattleAITriggerMgr } from "../trigger/BattleAITriggerMgr";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//条件属性增加 effectEx [attrType, [EConditionType, ...]]
@RefClass
export class BattleAIBuff48 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		let conditions = buff.cfg.effectEx[1];
		buff.value = 0;
		BattleAITriggerMgr.Ins.registerTiggerEvent(conditions[0], entity.id, buff.type, BattleAITriggerEntityType.BUFF);
		return true;
	}

	onRemove(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
		let conditions = buff.cfg.effectEx[1];
		let buffType = buff.cfg.effectEx[0];
		if(buff.value>0){
			this.removeAttr(entity,buffType, buff.value);
			buff.value = 0;
		}
		buff.value = 0;
		BattleAITriggerMgr.Ins.unregisterTiggerEvent(conditions[0], entity.id, buff.type, BattleAITriggerEntityType.BUFF);
	}

	onTrigger(entity: BattleAIEntityData, tiggerEntity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData){

		let conditions = buff.cfg.effectEx[1];
		let buffType = buff.cfg.effectEx[0];
		if(BattleAIConditionMgr.Ins.check(entity, tiggerEntity, conditions, world, eventData)){
			if(buff.value<= 0){
				let value = conditions[4] || 0;
				buff.value = value
				this.addAttr(entity,buffType, buff.value);
			}
		}else{
			if(buff.value > 0){
				this.removeAttr(entity,buffType, buff.value);
				buff.value = 0;
			}
		}
	};

	addAttr(entity: BattleAIEntityData,  type: number, value: number) {
		let buffSubType = type % 1000;
		let attrType = type % 500;
		let add = 0,
			mul = 0;
		if (buffSubType >= 500) {
			//百分比加成
			mul = value / 10000;
		} else {
			//值加成
			add = value / 100;
		}

		let oldValue = entity.getAttr(attrType);
		entity.attrChanged(attrType, add, mul);
		// console.log("属性变化 onAdd", attrType, entity.getInitAttr(attrType), oldValue, entity.getAttr(attrType), add, mul);
		return true;
	}

	removeAttr(entity: BattleAIEntityData,  type: number, value: number) {
		let buffSubType = type % 1000;
		let attrType = type % 500;
		let add = 0,
			mul = 0;
		if (buffSubType >= 500) {
			//百分比加成
			mul = -value / 10000;
		} else {
			//值加成
			add = -value;
		}
		let oldValue = entity.getAttr(attrType);
		entity.attrChanged(attrType, add, mul);
		// console.log("属性变化 onRemove", attrType, entity.getInitAttr(attrType), oldValue, entity.getAttr(attrType), add, mul);
	}
}
