import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { EBuffType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//普攻替换
@RefClass
export class BattleAIBuff18 extends BattleAIBaseBuff {


	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData:BattleAISkillEventData) {
		let excIDS = buff.cfg.effectEx;
		if(excIDS && excIDS.indexOf(buff.type) >= 0){
			return false;
		}else{
			return true;
		}
	}
	
}
