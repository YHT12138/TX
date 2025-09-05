/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { SBattleRes_BattleDef_S2C } from "../../../../../proxy/proto/BattleDefProto";
import { BattleNumberSource_Battle_Enum, EAttrType_Battle_Enum, EEffectStatus_Battle_Enum, ESkillActionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIUtils } from "../../BattleAIUtils";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEffectData } from "../../data/BattleAISkillEffectData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseSkillEffect } from "./BattleAIBaseSkillEffect";
import { IBattleAISkillEffect } from "./IBattleAISkillEffect";



//打一次普攻
@RefClass
export class BattleAISkillEffect4 extends BattleAIBaseSkillEffect implements IBattleAISkillEffect {


    public execute(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, entities: List<BattleAIEntityData>, world: BattleAIWorldData, eventData?: BattleAISkillEventData) {

        // //发送执行前的战报
        let res = BattleAIReportHelper.newRes(sourceEntity);
        BattleAIReportHelper.postRes(res, world);
        for (let i = 0; i < sourceEntity.skillLst.length; i++) {
            let skillData = sourceEntity.skillLst[i];
            //触发一次普攻
            if(skillData.actionType == ESkillActionType_Battle_Enum.Normal){
                let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
                eventData1.init(BattleAIDamageType.SKILL_ATTACK, 0);
                eventData1.sourceID = sourceEntity.id;
                eventData1.skillID = skillData.skillID;
                BattleAIEntityProcess.doActionSkill(sourceEntity, skillData, world, eventData1);
                break;
            }
        }
    };
}