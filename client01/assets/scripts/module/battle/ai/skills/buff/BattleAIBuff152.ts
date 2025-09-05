import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//护盾 （是用施法者攻击）
@RefClass
export class BattleAIBuff152 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		let sourceID = eventData.sourceID;
		if (sourceID) {
			let sourceEntity = world.entites[sourceID];
			if (sourceEntity) {
				//护盾生命值 = 释法者攻击* buff的effect值 / 1000
				let atk = sourceEntity.getInitAttr(EAttrType_Battle_Enum.Atk);
				let ret = atk * buff.cfg.effect / 1000;
				buff.value = Math.ceil(ret);
			}
		}
		return true;
	}

	onDamage(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): void {
		
		if(eventData.damageType == BattleAIDamageType.SKILL_ATTACK){
			let curDamage = eventData.damage
			let value = Math.min(curDamage, buff.value);
			eventData.damage -= value;
			eventData.shield += value;
			buff.value -= value;
			if(buff.value <= 0){
				buff.isValid = false;
			}
		}
	}
}
