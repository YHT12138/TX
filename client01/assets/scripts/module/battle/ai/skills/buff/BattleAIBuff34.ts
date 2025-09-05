import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//	DeathSign = 34,		//死亡标记
@RefClass
export class BattleAIBuff34 extends BattleAIBaseBuff {

    onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean {
		
		if(eventData && eventData.sourceID > 0){
			buff.tempData = {
				sourceID: eventData.sourceID,
			}
			return true;
		}else{
			return false;
		}
	}

	onDead(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void {

		let lst = buff.cfg.effectEx as number[]
		let buffLst = new List<number>();
		buffLst.addArray(lst);

		if(buff.tempData.sourceID){
			let sourceEntity = world.entites.getValue(buff.tempData.sourceID)
			if(sourceEntity && !sourceEntity.isDead){
				BattleAIEntityProcess.triggerBuffList(sourceEntity, buffLst, world)
			}
		}



	}
}
