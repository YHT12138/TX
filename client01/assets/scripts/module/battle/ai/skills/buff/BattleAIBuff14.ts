import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { ESkillActionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillData } from "../../data/BattleAISkillData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//普攻替换
@RefClass
export class BattleAIBuff14 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		for (let i = 0; i < entity.skillLst.length; ++i) {
			let skill = entity.skillLst.get(i);
			if (skill.actionType == ESkillActionType_Battle_Enum.Normal &&  buff.cfg.effectEx) {
				buff.tempData = { originSkillIndex: i, originSkill: skill };
				let replaceSkillId: number = buff.cfg.effectEx[0];
				if(replaceSkillId > 0){
					entity.skillLst.set(i, new BattleAISkillData(replaceSkillId));
				}
				break;
			}
		}
		return true;
	}

	onRemove(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
		let idx = buff.tempData?.originSkillIndex;
		let skill = buff.tempData?.originSkill;
		if (idx && skill) {
			entity.skillLst.set(idx, skill);
		}
	}
}
