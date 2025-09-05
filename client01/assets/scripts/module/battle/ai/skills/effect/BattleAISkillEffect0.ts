/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIUtils } from "../../BattleAIUtils";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEffectData } from "../../data/BattleAISkillEffectData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseSkillEffect } from "./BattleAIBaseSkillEffect";
import { IBattleAISkillEffect } from "./IBattleAISkillEffect";



//空 什么都不执行
 @RefClass 
 export class BattleAISkillEffect0 extends BattleAIBaseSkillEffect implements IBattleAISkillEffect {


    public execute(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, entities: List<BattleAIEntityData>, world : BattleAIWorldData, eventData?: BattleAISkillEventData){
       
        for (let i = 0; i < entities.length; i++) {
            let enitty = entities[i];

            let eventData = PoolMgr.Ins.impl(BattleAISkillEventData);
            eventData.init(BattleAIDamageType.SKILL_ATTACK, 0);
            eventData.sourceID = sourceEntity.id;
            eventData.skillID = skillEffect.skillID;
            eventData.effectID = skillEffect.effectID;
            
            let res = BattleAIReportHelper.newRes(enitty, sourceEntity, skillEffect);
            res = this.executeBuffList(enitty, skillEffect.tmpBuff, true, world, res, eventData);
            res = this.executeBuffList(enitty, skillEffect.buffLstBeforeSkill, false, world, res, eventData);

            res.status = 0;
            res.value = 0;
            res.life = enitty.life;
            res.anger = enitty.anger;
            
            res = this.executeBuffList(enitty, skillEffect.buffLstAfterSkill, false, world, res, eventData);

            PoolMgr.Ins.recover(eventData);


            res.shield = BattleAIUtils.getShield(enitty);
            // console.log("回血血量", res.life, res.value)
            BattleAIReportHelper.postRes(res, world);
        }

    };
}