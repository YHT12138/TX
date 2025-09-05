/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { BattleNumberSource_Battle_Enum, EAttrType_Battle_Enum, EEffectStatus_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleUtils } from "../../../utils/BattleUtils";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIUtils } from "../../BattleAIUtils";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEffectData } from "../../data/BattleAISkillEffectData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseSkillEffect } from "./BattleAIBaseSkillEffect";
import { IBattleAISkillEffect } from "./IBattleAISkillEffect";



//伤害 
@RefClass
export class BattleAISkillEffect1 extends BattleAIBaseSkillEffect implements IBattleAISkillEffect {


    //伤害计算公式
    public calculate(entityA: BattleAIEntityData, coefficient: number, entityB: BattleAIEntityData): number {

        //defV(英雄防御) atk(英雄攻击力) coefficient(技能.xlsx表配)
        //防御减伤率=防御值/(防御值+85*武将等级+400）
        let defV = entityB.getAttr(EAttrType_Battle_Enum.Defence);
        let defK = defV / (defV + 85 * entityA.level + 400);
        if (defK > 0.7) {
            defK = 0.7;
        }
        //伤害=释放者攻击*技能系数*（1-防御减伤率）
        let atk = entityA.getAttr(EAttrType_Battle_Enum.Atk)
        let ret = atk * coefficient * (1 - defK) / 1000;

        return Math.ceil(ret);
    }


    public isHit(entityA: BattleAIEntityData, skill: BattleAISkillEffectData, entityB: BattleAIEntityData): boolean {

        //计算命中
        let hitRate = 1 + entityA.getAttr(EAttrType_Battle_Enum.Hit) - entityB.getAttr(EAttrType_Battle_Enum.Miss);
        hitRate = Math.max(0, hitRate);
        let k = RandomUtils.getRandomNumber(0, 1);
        if (hitRate >= k) {
            return true;
        } else {
            return false;
        }
    }

    public isParry(entityA: BattleAIEntityData, skill: BattleAISkillEffectData, entityB: BattleAIEntityData) {
        let parryRate = entityB.getAttr(EAttrType_Battle_Enum.Parry) - entityA.getAttr(EAttrType_Battle_Enum.Precise);
        parryRate = Math.max(0, parryRate);
        let k = RandomUtils.getRandomNumber(0, 1);
        if (parryRate >= k) {
            return true;
        } else {
            return false;
        }
    }

    public execute(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, entities: List<BattleAIEntityData>, world: BattleAIWorldData, eventData?: BattleAISkillEventData) {

        for (let i = 0; i < entities.length; i++) {
            let enemy = entities[i];

            let res = BattleAIReportHelper.newRes(enemy, sourceEntity, skillEffect);

            //伤害执行前触发
            res = this.executeBuffList(enemy, skillEffect.tmpBuff, true, world, res, eventData);
            res = this.executeBuffList(enemy, skillEffect.buffLstBeforeSkill, false, world, res, eventData);

            let value = 0;
            let status = 0;

            if (skillEffect.numericalSource == BattleNumberSource_Battle_Enum.Atk || skillEffect.numericalSource == BattleNumberSource_Battle_Enum.EffectorDiv2) {
                if (this.isHit(sourceEntity, skillEffect, enemy)) {
                    //命中

                    //初始伤害
                    let orignValue = 0
                    if (skillEffect.numericalSource == BattleNumberSource_Battle_Enum.EffectorDiv2) {
                        let enemyCamp = BattleUtils.GetCampByID(enemy.id)
                        let allEntity = world.entites
                        let targetCount = 0
                        allEntity.foreach((key, e) => {
                            if (BattleUtils.GetCampByID(e.id) == enemyCamp) {
                                targetCount++
                            }
                        })
                        let coefficient = skillEffect.coefficient
                        if (targetCount > 0) {
                            let maxCoefficient = skillEffect.typeEx.get(0)
                            //目标均分技能系数 但不超过上限
                            coefficient = Math.min(maxCoefficient, coefficient / targetCount)
                        }
                        orignValue = this.calculate(sourceEntity, coefficient, enemy);
                    } else {
                        orignValue = this.calculate(sourceEntity, skillEffect.coefficient, enemy);
                    }



                    //计算暴击
                    let critValue = 0;
                    if (this.isCrit(sourceEntity, skillEffect, enemy)) {
                        status = BattleAIUtils.mergeEffectStatus(status, EEffectStatus_Battle_Enum.Crit);
                        critValue = Math.ceil(orignValue * (1 + sourceEntity.getAttr(EAttrType_Battle_Enum.CritHurt) - enemy.getAttr(EAttrType_Battle_Enum.CritHurtFree)));
                    }

                    //计算格挡
                    let parryValue = 0;
                    if (this.isParry(sourceEntity, skillEffect, enemy)) {
                        status = BattleAIUtils.mergeEffectStatus(status, EEffectStatus_Battle_Enum.Parry);
                        parryValue = Math.ceil(orignValue * sourceEntity.getAttr(EAttrType_Battle_Enum.ParryCoff));

                    }
                    value = orignValue + critValue - parryValue;

                } else {
                    //闪避
                    status = BattleAIUtils.mergeEffectStatus(status, EEffectStatus_Battle_Enum.Miss);
                    value = 0;
                }
            } else {
                let sRet = this.getNumericalSource(sourceEntity, enemy, skillEffect, world);
                value = sRet.value;
                status = sRet.status;
            }

            let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
            eventData1.init(BattleAIDamageType.SKILL_ATTACK, value);
            eventData1.sourceID = sourceEntity.id;
            eventData1.skillID = skillEffect.skillID;
            eventData1.status = status;

            //buff处理伤害值
            this.exectBuffListBeforeDamage(enemy, world, res, eventData1);

            value = eventData1.damage;

            world.hurtRecord[sourceEntity.id] = (world.hurtRecord[sourceEntity.id] || 0) + value

            if(eventData1.initDamage != eventData1.damage && eventData1.damage == 0 && eventData1.shield == 0){
                status = BattleAIUtils.mergeEffectStatus(status, EEffectStatus_Battle_Enum.Lose);
                eventData1.status = status;
            }

            res.value = -value;

            //处理血量
            BattleAIEntityProcess.changeEntityLife(enemy, res.value);
            res.life = enemy.life
            if (enemy.life <= 0) {
                world.checkResult = true;
            }
            //处理怒气
            if (res.value < 0) {
                enemy.attrChanged(EAttrType_Battle_Enum.Anger, 10);
            }
            res.anger = enemy.anger;
            res.status = status;

            //伤害执行后触发
            res = this.executeBuffList(enemy, skillEffect.buffLstAfterSkill, false, world, res, eventData1);

            res.shield = BattleAIUtils.getShield(enemy);

            BattleAIReportHelper.postRes(res, world);

            BattleAIEntityProcess.onLifeChanged(enemy, -value, world, eventData1);

            //吸血
            this.procressSockBlood(sourceEntity, value, world);

            PoolMgr.Ins.recover(eventData1);
        }
    };
}
