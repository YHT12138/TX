/**
 * @description: 技能效果
 * @author: chenxia
 */

import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../../extension/log/BaseLog";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { Buff_BattleDef_S2C, SBattleRes_BattleDef_S2C } from "../../../../../proxy/proto/BattleDefProto";
import { BattleNumberSource_Battle_Enum, EAttrType_Battle_Enum, EBuffType_Battle_Enum, EConditionType_Battle_Enum, EEffectStatus_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleUtils } from "../../../utils/BattleUtils";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIUtils } from "../../BattleAIUtils";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEffectData } from "../../data/BattleAISkillEffectData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBuffParserMgr } from "../buff/BattleAIBuffParserMgr";
import { BattleAITriggerMgr } from "../trigger/BattleAITriggerMgr";
import { IBattleAISkillEffect } from "./IBattleAISkillEffect";



//空 什么都不执行
@RefClass
export abstract class BattleAIBaseSkillEffect extends BaseLog implements IBattleAISkillEffect {


    protected getNumericalSource(sourceEntity: BattleAIEntityData, entity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, world: BattleAIWorldData) {
        //写死吧，一般不会那么多
        let value = 0;
        let status = 0;
        switch (skillEffect.numericalSource) {
            case BattleNumberSource_Battle_Enum.TMLife: {
                let maxHp = entity.getInitAttr(EAttrType_Battle_Enum.Life);
                let hp = entity.getAttr(EAttrType_Battle_Enum.Life);
                value = Math.ceil(Math.ceil(maxHp - hp) * skillEffect.coefficient / 1000);
                break;
            };
            case BattleNumberSource_Battle_Enum.AtkP: {
                value = Math.ceil(sourceEntity.getAttr(EAttrType_Battle_Enum.Atk) * skillEffect.coefficient / 1000);
                if (this.isAtkPCrit(sourceEntity)) {
                    status = BattleAIUtils.mergeEffectStatus(status, EEffectStatus_Battle_Enum.Crit);
                    value = Math.ceil(value * (1 + sourceEntity.getAttr(EAttrType_Battle_Enum.CritHurt) - entity.getAttr(EAttrType_Battle_Enum.CritHurtFree)));
                }
                break;
            }
            case BattleNumberSource_Battle_Enum.Damage: {
                value = world.hurtRecord[sourceEntity.id] || 0;
                value = Math.ceil(value * skillEffect.coefficient / 1000)
                break;
            }
            case BattleNumberSource_Battle_Enum.EffectorDiv: {
                let enemyCamp = BattleUtils.GetCampByID(entity.id)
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
                value = Math.ceil(sourceEntity.getAttr(EAttrType_Battle_Enum.Atk) * coefficient / 1000)
                break;
            }
        }
        return { value, status };
    }


    protected executeBuffList(entity: BattleAIEntityData, buffLst: List<number>, isTempBuff: boolean, world: BattleAIWorldData, res: SBattleRes_BattleDef_S2C, eventData: BattleAISkillEventData) {

        if (!buffLst) return res;

        let buffAdd: List<Buff_BattleDef_S2C> = new List<Buff_BattleDef_S2C>();
        for (let i = 0; i < buffLst.length; i++) {
            let code = buffLst[i];
            let id = world.generateBuffID();
            let buffData = new BattleAIBuffData(code, id);
            buffData.isTemp = isTempBuff;
            //检查buff条件
            if (!this.checkBuffCondition(buffData, world)) continue;

            let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(buffData.type);
            if (buffHelper) {
                if (buffHelper.onAdd(entity, buffData, world, eventData)) {
                    buffData.startRound = world.round;
                    entity.buffLst.push(buffData);
                    let buff = new Buff_BattleDef_S2C();
                    buff.type = buffData.type;
                    buff.xId = buffData.id;
                    buffAdd.push(buff);
                    let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
                    eventData1.init(BattleAIDamageType.BUFF, 0);
                    eventData1.sourceID = entity.id;
                    eventData1.buffType = buffData.type;
                    //触发被动
                    BattleAITriggerMgr.Ins.triggerEvent(EConditionType_Battle_Enum.BuffTrigger, world, eventData1)
                    BattleAITriggerMgr.Ins.triggerEvent(EConditionType_Battle_Enum.SignNum, world, eventData1)
                    PoolMgr.Ins.recover(eventData1);
                } else {
                    //
                }
            } else {
                console.log("尚未支持buff效果", buffData.type)
            }
        }
        res.buffAdd = buffAdd;
        res.life = entity.life;
        res.anger = entity.anger;
        return res;
    }

    protected exectBuffListBeforeDamage(entity: BattleAIEntityData, world: BattleAIWorldData, res: SBattleRes_BattleDef_S2C, eventData: BattleAISkillEventData) {

        for (let index = 0; index < entity.buffLst.length; index++) {
            let buff = entity.buffLst[index];
            let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(buff.type);
            if (buffHelper) {
                buffHelper.onDamage(entity, buff, world, eventData);
            }
        }
    }

    private checkBuffCondition(buff: BattleAIBuffData, world: BattleAIWorldData): boolean {
        let k = RandomUtils.getRandomNumber(0, 1);
        if (k * 1000 <= buff.cfg.tiggerRate) {
            return true;
        }
        return false;
    }


    protected isCrit(entityA: BattleAIEntityData, skill: BattleAISkillEffectData, entityB: BattleAIEntityData) {
        let critRate = entityA.getAttr(EAttrType_Battle_Enum.Crit) - entityB.getAttr(EAttrType_Battle_Enum.Toughness);
        critRate = Math.max(0, critRate);
        let k = RandomUtils.getRandomNumber(0, 1);
        if (critRate >= k) {
            return true;
        } else {
            return false;
        }
    }


    private isAtkPCrit(sourceEntity: BattleAIEntityData): boolean {
        let ret = false;
        for (let i = 0; i < sourceEntity.buffLst.length; i++) {
            let buff = sourceEntity.buffLst.get(i);
            if (buff.cfg.type == EBuffType_Battle_Enum.RealHurtCrit) {
                ret = true;
                break;
            }
        }
        return ret;
    }


    protected procressSockBlood(sourceEntity: BattleAIEntityData, damage: number, world: BattleAIWorldData) {
        //处理吸血
        let attr = sourceEntity.getAttr(EAttrType_Battle_Enum.SockBlood);
        if (damage > 0 && attr > 0) {
            let hpAdd = Math.ceil(attr * damage);
            if (hpAdd > 0) {
                BattleAIEntityProcess.changeEntityLife(sourceEntity, hpAdd);
                let res = BattleAIReportHelper.newRes(sourceEntity);
                res.life = sourceEntity.life;
                res.value = damage
                BattleAIReportHelper.postRes(res, world);
            }
        }
    }

    abstract execute(sourceEntity: BattleAIEntityData, skill: BattleAISkillEffectData, entities: List<BattleAIEntityData>, world: BattleAIWorldData): void;

    public exectueTimes(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, world: BattleAIWorldData, eventData?: BattleAISkillEventData): number {
        return 1;
    }

}