/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { BattleNumberSource_Battle_Enum, EAttrType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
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



//回血
@RefClass
export class BattleAISkillEffect2 extends BattleAIBaseSkillEffect implements IBattleAISkillEffect {


    //伤害计算公式
    public calculate(entityA: BattleAIEntityData, skillEffect: BattleAISkillEffectData, entityB: BattleAIEntityData, world: BattleAIWorldData): number {
        //治疗值=施法者攻击*技能系数*（1+施法者治疗效果提升属性类型525+受击者被治疗加成属性类型526）
        let ret = 0;
        if(skillEffect.numericalSource != BattleNumberSource_Battle_Enum.Atk){
            let sRet = this.getNumericalSource(entityA, entityB, skillEffect, world);
            ret = sRet.value;
        }else{
            ret = entityA.getAttr(EAttrType_Battle_Enum.Atk) * skillEffect.coefficient / 1000 * (1 + entityA.getAttr(EAttrType_Battle_Enum.Crue) + entityB.getAttr(EAttrType_Battle_Enum.BeCrue));
        }
        return Math.ceil(ret);
    }

    public execute(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, entities: List<BattleAIEntityData>, world: BattleAIWorldData, eventData?: any) {

        for (let i = 0; i < entities.length; i++) {
            let enemy = entities[i];

            let res = BattleAIReportHelper.newRes(enemy, sourceEntity, skillEffect);
            //伤害执行前触发
            res = this.executeBuffList(enemy, skillEffect.tmpBuff, true, world, res, eventData);
            res = this.executeBuffList(enemy, skillEffect.buffLstBeforeSkill, false, world, res, eventData);

            let value = this.calculate(sourceEntity, skillEffect, enemy, world);
            let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
            eventData1.init(BattleAIDamageType.CURE, value);
            res.value = value;
            res.status = 0;

            if(skillEffect.typeEx  && skillEffect.typeEx.length > 0){
                let eventData0 = PoolMgr.Ins.impl(BattleAISkillEventData);
                eventData0.init(BattleAIDamageType.CURE, value);
                res = this.executeBuffList(enemy, skillEffect.typeEx, false, world, res, eventData0);
                PoolMgr.Ins.recover(eventData0);
            }

            //处理血量
            BattleAIEntityProcess.changeEntityLife(enemy, res.value);
            res.life = enemy.life;

            if (enemy.life <= 0) {
                world.checkResult = true;
            }

            res.anger = enemy.anger;

            //伤害执行后触发
            res = this.executeBuffList(enemy, skillEffect.buffLstAfterSkill, false, world, res, eventData1);

            res.shield = BattleAIUtils.getShield(enemy);
            
            // console.log("回血血量", res.life, res.value, BattleAIReportHelper.realyTimeReport)
            BattleAIReportHelper.postRes(res, world);

            BattleAIEntityProcess.onLifeChanged(enemy, value, world, eventData1);
            PoolMgr.Ins.recover(eventData1);
        }
    };
}