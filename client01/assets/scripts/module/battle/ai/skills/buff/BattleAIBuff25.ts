import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { ESkillActionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillData } from "../../data/BattleAISkillData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//主动技能替换 effectEx: [[原技能id,技能id]]
@RefClass
export class BattleAIBuff25 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		
		if ( buff.cfg.effectEx[0]) {
			let originSkill =  buff.cfg.effectEx[0][0]
			let replaceSkillId =  buff.cfg.effectEx[0][1]
			for (let i = 0; i < entity.skillLst.length; ++i) {
				let skill = entity.skillLst.get(i);
				if (skill.skillID == originSkill) {
					buff.tempData = { replaceSkillId: replaceSkillId, originSkill: skill };
					if(replaceSkillId > 0){
						entity.skillLst.set(i, new BattleAISkillData(replaceSkillId));
					}
					break;
				}
			}
		}
		return true;
	}

	onRemove(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
		let replaceSkillId = buff.tempData?.replaceSkillId;
		let originSkill = buff.tempData?.originSkill;

		for (let i = 0; i < entity.skillLst.length; ++i) {
			let skill = entity.skillLst.get(i);
			if (skill.skillID == replaceSkillId) {
				entity.skillLst.set(i, originSkill);
				break;
			}
		}
	}
}
