import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EConditionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAITriggerEntityType } from "../../../define/BattleClientDef";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAITriggerMgr } from "../trigger/BattleAITriggerMgr";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//NormalTargetPlus = 149,		//普攻目标+n  effect:n   effectEx:[EConditionType] 触发条件

@RefClass
export class BattleAIBuff149 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		BattleAITriggerMgr.Ins.registerTiggerEvent(EConditionType_Battle_Enum.NormalSkill, entity.id, buff.type, BattleAITriggerEntityType.BUFF);
		return true;
	}

	onRemove(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
		BattleAITriggerMgr.Ins.unregisterTiggerEvent(EConditionType_Battle_Enum.NormalSkill, entity.id, buff.type, BattleAITriggerEntityType.BUFF);
	}

	onTrigger(entity: BattleAIEntityData, tiggerEntity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData){
		if(eventData){
			eventData.extendTargetNum += buff.cfg.effect;
		}
	};
}
