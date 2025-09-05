import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { AccountBuff_BattleDef_S2C } from "../../../../../proxy/proto/BattleDefProto";
import { EAttrType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillData } from "../../data/BattleAISkillData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";
import { BattleAIBuffParserMgr } from "./BattleAIBuffParserMgr";

//护身符 抵挡一次伤害,然后触发skillId effectEx: [skillId]
@RefClass
export class BattleAIBuff157 extends BattleAIBaseBuff {

	onDamage(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): void {
		if(eventData.damageType == BattleAIDamageType.SKILL_ATTACK){
			eventData.damage = 0;
			buff.isValid = false;
			let skillID = buff.cfg.effectEx[0];

			if(!entity.pSkills[skillID]){
				//写入技能
				entity.pSkills[skillID] = new BattleAISkillData(skillID);
			}
			let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
			eventData1.init(BattleAIDamageType.BUFF, 0);
			BattleAIEntityProcess.triggerPassSkill(entity.id, entity.id, skillID, world, eventData1);
			PoolMgr.Ins.recover(eventData1);
		}
	}
}
