/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { SBattleRes_BattleDef_S2C } from "../../../../../proxy/proto/BattleDefProto";
import { BattleNumberSource_Battle_Enum, EAttrType_Battle_Enum, EEffectStatus_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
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



//chenxia
@RefClass
export class BattleAISkillEffect19 extends BattleAIBaseSkillEffect implements IBattleAISkillEffect {

    public execute(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, entities: List<BattleAIEntityData>, world: BattleAIWorldData, eventData?: BattleAISkillEventData) {

        for (let i = 0; i < entities.length; i++) {
            let enemy = entities[i];
            let res = BattleAIReportHelper.newRes(enemy, sourceEntity, skillEffect);
            BattleAIReportHelper.postRes(res, world);
        }
    };
}