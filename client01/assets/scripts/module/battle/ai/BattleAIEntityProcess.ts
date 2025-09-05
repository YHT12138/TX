import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { Buff_BattleDef_S2C } from "../../../proxy/proto/BattleDefProto";
import { EAttrType_Battle_Enum, EBattleSide_Battle_Enum, EConditionType_Battle_Enum, EHurtTargetType_Battle_Enum, ESkillActionType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleAIDamageType, BattleAIEntityStatus, BattleEntityType } from "../define/BattleClientDef";
import { BattleUtils } from "../utils/BattleUtils";
import { BattleResVo } from "../vos/res/BattleResVo";
import { BattleAIReportHelper } from "./BattleAIReportHelper";
import { BattleAIUtils } from "./BattleAIUtils";
import { BattleAIBuffData } from "./data/BattleAIBuffData";
import { BattleAIDoingSkillInfo } from "./data/BattleAIDoingSkillInfo";
import { BattleAIEntityData } from "./data/BattleAIEntityData";
import { BattleAISkillData } from "./data/BattleAISkillData";
import { BattleAISkillEffectData } from "./data/BattleAISkillEffectData";
import { BattleAISkillEventData } from "./data/BattleAISkillEventData";
import { BattleAIWorldData } from "./data/BattleAIWorldData";
import { BattleAIBuffParserMgr } from "./skills/buff/BattleAIBuffParserMgr";
import { BattleAIConditionMgr } from "./skills/condition/BattleAIConditionMgr";
import { BattleAISkillEffectParser } from "./skills/effect/BattleAISkillEffectMgr";
import { BattleAITargetFilterMgr } from "./skills/search/BattleAITargetFilterMgr";
import { BattleAITriggerMgr } from "./skills/trigger/BattleAITriggerMgr";
import { BattleAIEntityStage } from "./types/BattleAIEntityStage";


@RefClass
export class BattleAIEntityProcess {
    //回合开始结算buff
    public static procressOnRoundStart(world: BattleAIWorldData, dt: number) {
        for (let i = 0; i < world.doList.length; i++) {
            let entityId = world.doList[i];
            let entity = world.entites.getValue(entityId);

            world.lastHurtRecord[entity.id] = world.hurtRecord[entity.id] || 0;
            world.hurtRecord[entity.id] = 0

            entity.status = BattleAIEntityStatus.NORMAL;
            //buff检查
            BattleAIEntityProcess.doBuffLstOnRoundStart(entity, world, dt);
        }
    }

    public static procress(world: BattleAIWorldData, dt: number) {
        //获取当前执行单位
        let entityId = world.doList[0];
        if (entityId) {
            let entity = world.entites.getValue(entityId);

            //执行前
            BattleAIEntityProcess.stage1BeforeAction(entity, world, dt);

            //处理技能
            BattleAIEntityProcess.stage3DoSkill(entity, world, dt);

            //结束行动
            BattleAIEntityProcess.stage5AfterAction(entity, world, dt);

        }
    }


    //回合末结算buff
    public static procressOnRoundEnd(world: BattleAIWorldData, dt: number) {

        //【被动触发】
        BattleAITriggerMgr.Ins.triggerEvent(EConditionType_Battle_Enum.RoundClosing, world);

        let entites = BattleAIUtils.getAlivedEntitesByType(world, BattleEntityType.HERO);
        for (let i = 0; i < entites.length; i++) {
            let entity = entites[i];
            BattleAIEntityProcess.doBuffLstOnRoundEnd(entity, world, false, dt);
        }
    }


    public static tiggerSkillEffect(world: BattleAIWorldData, res: BattleResVo) {
        let sourceEntity = world.entites.getValue(res.sourceId);
        let entity = world.entites.getValue(res.entityId);
        if (sourceEntity && entity && res.skillId && res.effectId) {
            let eventData = PoolMgr.Ins.impl(BattleAISkillEventData);
            eventData.init(BattleAIDamageType.SKILL_ATTACK, 0);
            let skillData = sourceEntity.pSkills.getValue(res.skillId);
            if (skillData) {
                //被动
                for (let j = 0; j < skillData.effectLst.length; j++) {
                    let effectData = skillData.effectLst[j];
                    if (effectData.effectID == res.effectId) {
                        BattleAIEntityProcess.doSkillEffect(sourceEntity, effectData, entity, world, eventData);
                        return;
                    }
                }
            } else {
                //主动
                for (let i = 0; i < sourceEntity.skillLst.length; i++) {
                    let skillData = sourceEntity.skillLst[i];
                    if (skillData.skillID == res.skillId) {
                        for (let j = 0; j < skillData.effectLst.length; j++) {
                            let effectData = skillData.effectLst[j];
                            if (effectData.effectID == res.effectId) {
                                BattleAIEntityProcess.doSkillEffect(sourceEntity, effectData, entity, world, eventData);
                                return;
                            }
                        }
                    }
                }
            }
            PoolMgr.Ins.recover(eventData);//哪里创建哪里回收
        }
    }

    public static tiggerCmdSkillEffect(world: BattleAIWorldData, res: BattleResVo) {
        //非同一场战斗不执行
        if (res.battleUUID != world.uuid) {
            return
        }
        let sourceEntity = world.entites.getValue(res.sourceId);
        let entity = world.entites.getValue(res.entityId);
        if (sourceEntity && entity && res.skillId && res.effectId) {
            let eventData = PoolMgr.Ins.impl(BattleAISkillEventData);
            eventData.init(BattleAIDamageType.FORCH_ATTACK, 0);
            for (let i = 0; i < sourceEntity.skillLst.length; i++) {
                let skillData = sourceEntity.skillLst[i];
                if (skillData.skillID == res.skillId) {
                    for (let j = 0; j < skillData.effectLst.length; j++) {
                        let effectData = skillData.effectLst[j];
                        if (effectData.effectID == res.effectId) {
                            BattleAIReportHelper.realyTimeReport = true;
                            let res = BattleAIReportHelper.newRes(entity, sourceEntity, effectData);
                            let value = sourceEntity.getAttr(EAttrType_Battle_Enum.Atk);
                            res.value = -value
                            res.status = 0;
                            //处理血量
                            BattleAIEntityProcess.changeEntityLife(entity, -value);
                            res.life = entity.life
                            if (entity.life <= 0) {
                                world.checkResult = true;
                            }
                            res.anger = entity.anger;
                            BattleAIReportHelper.postRes(res, world);
                            BattleAIReportHelper.realyTimeReport = false;
                            return;
                        }
                    }
                }
            }
            PoolMgr.Ins.recover(eventData);
        }
    }

    //TODO 这个有一天一定要服务器处理掉
    public static triggerBuffList(entity: BattleAIEntityData, buffLst: List<number>, world: BattleAIWorldData, eventData?: BattleAISkillEventData) {

        if (!buffLst) return;


        let res = BattleAIReportHelper.newRes(entity);
        let buffAdd: List<Buff_BattleDef_S2C> = new List<Buff_BattleDef_S2C>();
        for (let i = 0; i < buffLst.length; i++) {
            let code = buffLst[i];
            let id = world.generateBuffID();
            let buffData = new BattleAIBuffData(code, id);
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
        BattleAIReportHelper.postRes(res, world);
    }

    //又是一个奇怪的技能机制
    public static doActionSkill(sourceEntity: BattleAIEntityData, skillData: BattleAISkillData, world: BattleAIWorldData, eventData?: BattleAISkillEventData) {

        skillData.useTimes++;
        //发送执行前的战报
        let res = BattleAIReportHelper.newRes(sourceEntity);
        BattleAIReportHelper.postRes(res, world);
        for (let i = 0; i < skillData.effectLst.length; i++) {
            const effect = skillData.effectLst[i];
            // console.log("处理effect", sourceEntity.id, skillData.skillID, effect.effectID);
            BattleAIEntityProcess.doSkillEffect2OnPreparation(sourceEntity, effect, world, eventData);
        }
    }

    public static onSkillDoneEvent(sourceEntityID: number, skillID: number, world: BattleAIWorldData) {


        let passSkillData = world.entites[sourceEntityID].pSkills[skillID];
        if (!passSkillData) {
            // console.log("触发事件", sourceEntityID, skillID);
            let eventData = PoolMgr.Ins.impl(BattleAISkillEventData);
            eventData.init(BattleAIDamageType.SKILL_ATTACK, 0);
            eventData.sourceID = sourceEntityID;
            eventData.skillID = skillID;
            BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.NormalOrAction, sourceEntityID, world, eventData);
        }


    }

    //////////////////////////////////////阶段执行//////////////////////////////////////////////

    private static stage1BeforeAction(entity: BattleAIEntityData, world: BattleAIWorldData, dt: number) {

        if (entity.stage == BattleAIEntityStage.Normal) {

            // 出手前计算 buff造成的状态
            entity.status = BattleAIEntityStatus.NORMAL;
            BattleAIEntityProcess.doBuffLstOnActionStart(entity, world, dt)

            //检查是否可动
            if (BattleAIEntityProcess._checkMoveable(entity)) {
                //获取技能逻辑
                for (let i = entity.skillLst.length - 1; i >= 0; i--) {
                    let skillData = entity.skillLst[i];
                    //检查是否可以执行
                    if (BattleAIEntityProcess.checkSkillCondition(entity, skillData, world)) {


                        let eventData = PoolMgr.Ins.impl(BattleAISkillEventData);
                        eventData.init(BattleAIDamageType.SKILL_ATTACK, 0);
                        eventData.sourceID = entity.id;
                        eventData.skillID = skillData.skillID;

                        //确定执行当前技能
                        //版本3 前摇后摇绑定行为树版本-------------------------------
                        entity.curSkillIdx = i;
                        entity.stage_time = 0;
                        //消耗怒气
                        // console.log("===================11111 value", -skillData.costAnger, entity.anger);
                        entity.attrChanged(EAttrType_Battle_Enum.Anger, -skillData.costAnger);
                        // console.log("===================22222 value", -skillData.costAnger, entity.anger);
                        skillData.useTimes++;
                        switch (skillData.actionType) {
                            case ESkillActionType_Battle_Enum.Normal: {
                                //普攻加怒气
                                entity.attrChanged(EAttrType_Battle_Enum.Anger, 50);
                                //【被动触发】
                                BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.NormalSkill, entity.id, world, eventData);
                                // BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.NormalOrAction, entity.id, world, eventData);
                                break;
                            }
                            case ESkillActionType_Battle_Enum.Action: {
                                //【触发被动】
                                BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.AngerSkill, entity.id, world, eventData);
                                // BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.NormalOrAction, entity.id, world, eventData);
                                break;
                            }
                        }


                        //发送执行前的战报
                        let res = BattleAIReportHelper.newRes(entity);
                        BattleAIReportHelper.postRes(res, world);

                        let nextTime = 1;//SB逻辑 TODO, 执行次数为什么写到外层
                        for (let i = 0; i < skillData.effectLst.length; i++) {
                            const effect = skillData.effectLst[i];
                            for (let j = 0; j < nextTime; j++) {
                                BattleAIEntityProcess.doSkillEffect2OnPreparation(entity, effect, world, eventData);
                            }
                            let effectHelper = BattleAISkillEffectParser.Ins.getHelper(effect.type);
                            if (effectHelper) {
                                nextTime = effectHelper.exectueTimes(entity, effect, world, eventData);
                            }
                        }

                        //切换状态
                        entity.stage = BattleAIEntityStage.Skill;
                        //版本3 前摇后摇绑定行为树版本-------------------------------

                        break;
                    }
                }
            } else {
                entity.stage = BattleAIEntityStage.End;
            }
        }
    }

    private static stage3DoSkill(entity: BattleAIEntityData, world: BattleAIWorldData, dt: number) {
        if (entity.stage == BattleAIEntityStage.Skill && entity.curSkillIdx >= 0) {
            //版本3 前摇后摇绑定行为树版本-------------------------------
            // //进入后摇
            entity.curSkillIdx = -1;
            entity.stage_time = 0;
            entity.stage = BattleAIEntityStage.End;
            //版本3 前摇后摇绑定行为树版本-------------------------------
        }
    }

    private static stage5AfterAction(entity: BattleAIEntityData, world: BattleAIWorldData, dt: number) {
        if (entity.stage == BattleAIEntityStage.End) {

            //结束临时buff
            this.procressOnEntityEnd(entity, world, dt);

            //结束行为, 移除
            world.doList.shift();
            // console.log("结束",world.doList)
            entity.stage = BattleAIEntityStage.Normal;
        }
    }

    /////////////////////////////////////////////////////////////////////////////////////////////

    public static triggerPassSkill(entityID: number, triggerEntityID: number, passSkillID: number, world: BattleAIWorldData, eventData: BattleAISkillEventData) {

        let entity = world.entites[entityID];
        let triggerEntity = world.entites[triggerEntityID];

        if (!entity || !triggerEntity) {
            console.log("被动结算对象不存在", entityID, triggerEntityID);
            return;
        }

        //获取技能逻辑
        let skillData = entity.pSkills.getValue(passSkillID);
        if (skillData) {
            if (BattleAIEntityProcess.checkPassiveSkillCondition(entity, triggerEntity, skillData, world, eventData)) {
                skillData.useTimes++;
                for (let i = 0; i < skillData.effectLst.length; i++) {
                    const effect = skillData.effectLst[i];
                    BattleAIEntityProcess.doSkillEffect2OnPreparation(entity, effect, world, eventData);
                }
                // console.log("触发被动技能", entityID, passSkillID, eventData);
            }
        } else {
            console.log("被动不存在", entityID, passSkillID);
        }

    }

    //触发buff
    public static triggerBuff(entityID: number, triggerEntityID: number, buffType: number, world: BattleAIWorldData, eventData: BattleAISkillEventData) {

        let entity = world.entites[entityID];
        let triggerEntity = world.entites[triggerEntityID];

        if (!entity || !triggerEntity) {
            console.log("被动结算对象不存在", entityID, triggerEntityID);
            return;
        }

        //获取buff
        for (let i = 0; i < entity.buffLst.length; i++) {
            let buffData = entity.buffLst[i];
            if (buffData.type == buffType) {
                let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(buffData.type);
                if (buffHelper) {
                    buffHelper.onTrigger(entity, triggerEntity, buffData, world, eventData);
                } else {
                    console.log("尚未支持buff效果", buffData.type)
                }
            }
        }
    }

    //触发事件
    public static onLifeChanged(entity: BattleAIEntityData, value: number, world: BattleAIWorldData, eventData: BattleAISkillEventData) {

        //【触发被动】
        if (value < 0 && eventData.damageType == BattleAIDamageType.SKILL_ATTACK) {
            BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.Damage, entity.id, world, eventData);
            if(eventData.status != 0){
                BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.PropEffect, eventData.sourceID, world, eventData);
            }
        }

        if (value < 0) {
            //【触发被动】
            BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.HurtResultLowerTotalLife, entity.id, world, eventData);
            BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.LifeLowerTotalLife, entity.id, world, eventData);
            BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.LifeUpperTotalLife, entity.id, world, eventData);


        }

        if (entity.life <= 0) {
            //击杀回怒
            BattleAIEntityProcess.onDeadRecoverAnger(entity, world, eventData);

            BattleAIEntityProcess.onDead(entity, world);
        }
    }

    //
    public static onDead(entity: BattleAIEntityData, world: BattleAIWorldData) {
        //【触发被动】
        BattleAITriggerMgr.Ins.triggerEventWithEntityID(EConditionType_Battle_Enum.Death, entity.id, world);

        //触发buff死亡
        BattleAIEntityProcess.doBuffLstOnDead(entity, world);

        world.checkResult = true;
    }

    /**实体血量变化接口 */
    public static changeEntityLife(entity: BattleAIEntityData, add: number, mul: number = 0): void {
        entity.attrChanged(EAttrType_Battle_Enum.Life, add, mul);
    }


    /////////////////////////////////////////////////////////////////////////////////////////////
    private static _checkMoveable(entity: BattleAIEntityData): boolean {

        if (entity.isDead || entity.skillLst.length <= 0) return false;
        //检查状态
        if (entity.status & BattleAIEntityStatus.NO_ATTACK) {
            return false
        }

        return true;
    }


    private static checkSkillCondition(entity: BattleAIEntityData, skillData: BattleAISkillData, world: BattleAIWorldData): boolean {
        //无法普攻
        if ((entity.status & BattleAIEntityStatus.NO_NORMAL) && skillData.actionType == ESkillActionType_Battle_Enum.Normal) {
            entity.stage_time = 0;
            entity.stage = BattleAIEntityStage.End;
            return false
        }

        //无法使用技能
        if ((entity.status & BattleAIEntityStatus.NO_SKILL) && skillData.actionType == ESkillActionType_Battle_Enum.Action) {
            return false;
        }

        if (skillData.maxUseTimes > 0 && skillData.useTimes >= skillData.maxUseTimes) {
            //超过使用次数
            return false;
        }

        if (entity.anger >= skillData.costAnger) {
            return true;
        } else {
            return false;
        }
    }

    private static checkNormalCondition(entity: BattleAIEntityData, skillData: BattleAISkillData, world: BattleAIWorldData): boolean {

        return true;
    }


    private static checkPassiveSkillCondition(entity: BattleAIEntityData, triggerEntity: BattleAIEntityData, skillData: BattleAISkillData, world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean {

        //无法使用技能
        if (skillData.maxUseTimes > 0 && skillData.useTimes >= skillData.maxUseTimes) {
            //超过使用次数
            return false;
        }

        //检查条件
        if (skillData.tiggerCondition) {
            return BattleAIConditionMgr.Ins.check(entity, triggerEntity, skillData.tiggerCondition, world, eventData);
        } else {
            //没有条件不执行

            if (eventData && eventData.damageType == BattleAIDamageType.BUFF) {
                //buff触发的，就执行吧。
                return true;
            }

            return false;
        }
    }

    private static checkSkillEffectCondition(entity: BattleAIEntityData, skillData: BattleAISkillEffectData, world: BattleAIWorldData): boolean {
        return true;
    }

    private static checkBuffCondition(buff: BattleAIBuffData, world: BattleAIWorldData): boolean {
        let k = RandomUtils.getRandomNumber(0, 1);
        if (k * 1000 <= buff.cfg.tiggerRate) {
            return true;
        }
        return false;
    }



    private static doSkillEffect2OnPreparation(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, world: BattleAIWorldData, eventData?: BattleAISkillEventData) {
        //检查技能效果
        if (!BattleAIEntityProcess.checkSkillEffectCondition(sourceEntity, skillEffect, world)) return;

        let allAlivedTarget = BattleAIUtils.getAlivedEntitesByType(world, BattleEntityType.HERO);
        //获取索敌目标
        let entites1 = BattleAITargetFilterMgr.getEntitesByTargetType(sourceEntity, allAlivedTarget, skillEffect.targetType);

        let expandNum = eventData?.extendTargetNum || 0;

        let entites;
        if (skillEffect.hurtTarget >= 0) {
            let filter = BattleAITargetFilterMgr.Ins.getFilter(skillEffect.hurtTarget);
            if (filter) {
                entites = filter.filter(entites1, skillEffect.hurtTargetNum + expandNum, eventData);
            } else {
                console.log("尚未支持索敌类型", skillEffect.hurtTarget);
                filter = BattleAITargetFilterMgr.Ins.getFilter(EHurtTargetType_Battle_Enum.Random);
                entites = filter.filter(entites1, (skillEffect.hurtTargetNum > 0 ? skillEffect.hurtTargetNum : 1) + expandNum, eventData);
            }
        } else {
            entites = entites1;
        }

        if (entites.length <= 0) return; //没有目标

        //发送行动战报，无真实伤害
        for (let i = 0; i < entites.length; i++) {
            let entity = entites[i];

            let preState = BattleAIReportHelper.realyTimeReport;
            BattleAIReportHelper.realyTimeReport = false;
            let res = BattleAIReportHelper.newRes(entity, sourceEntity, skillEffect);
            let resID = BattleAIReportHelper.postRes(res, world, true);
            BattleAIReportHelper.realyTimeReport = preState;
            let key = BattleAIUtils.getSkillDoingKey(res.sourceId, res.skillId);
            let info = world.waitSkills.getValue(key);
            if (!info) {
                info = new BattleAIDoingSkillInfo();
                info.sourceID = res.sourceId;
                info.skillID = res.skillId;
                world.waitSkills.setValue(key, info);
            }

            let skillVo = SkillBaseLO.get(skillEffect.skillID);
            info.quick = false;
            if (skillVo.action == ESkillActionType_Battle_Enum.Normal) {
                let curID = world.doList[0];
                let nextID = world.doList[1];
                if (curID && nextID) {
                    let camp1 = BattleUtils.GetCampByID(curID);
                    let camp2 = BattleUtils.GetCampByID(nextID);
                    if (camp1 == camp2 && camp2 == EBattleSide_Battle_Enum.EBattleSideAttack) {
                        info.quick = true;
                    }
                }
                // }else if(skillVo.action == ESkillActionType_Battle_Enum.Passive){
                // 被动不卡时间
                // info.quick = true;
            }
            info.timeout = 5;
            info.resIDs.push(resID);
            // console.log("触发AI战报", sourceEntity.id, res.skillId, resID);
        }
    }

    private static doSkillEffect(sourceEntity: BattleAIEntityData, skillEffect: BattleAISkillEffectData, entity: BattleAIEntityData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {

        //检查技能效果
        if (!BattleAIEntityProcess.checkSkillEffectCondition(sourceEntity, skillEffect, world)) return;
        if (entity.isDead) return;
        let entites = new List<BattleAIEntityData>();
        entites.push(entity);
        //效果执行器
        BattleAIReportHelper.realyTimeReport = true;
        let effectHelper = BattleAISkillEffectParser.Ins.getHelper(skillEffect.type);
        if (effectHelper) {
            effectHelper.execute(sourceEntity, skillEffect, entites, world, eventData);
        } else {
            console.log("尚未支持技能效果", skillEffect.type)
        }
        BattleAIReportHelper.realyTimeReport = false;
    }

    private static doBuffLstOnRoundStart(sourceEntity: BattleAIEntityData, world: BattleAIWorldData, dt: number) {

        let buffLst = sourceEntity.buffLst;
        for (let i = 0; i < buffLst.length; i++) {
            let buffData = buffLst[i];
            let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(buffData.type);
            if (buffHelper) {
                buffHelper.onRoundStart(sourceEntity, buffData, world);
            } else {
                console.log("尚未支持buff效果", buffData.type)
            }
        }
    }

    //单位行动结束结算临时buff
    private static procressOnEntityEnd(entity: BattleAIEntityData, world: BattleAIWorldData, dt: number) {

        BattleAIEntityProcess.doBuffLstOnRoundEnd(entity, world, true, dt);
    }

    private static doBuffLstOnRoundEnd(sourceEntity: BattleAIEntityData, world: BattleAIWorldData, isTempBuff: boolean, dt: number) {

        let buffLst = sourceEntity.buffLst;
        let res = BattleAIReportHelper.newRes(sourceEntity);

        let removeBuff = new List<number>();
        for (let i = buffLst.length - 1; i >= 0; i--) {
            let buffData = buffLst[i];

            if (buffData.isTemp != isTempBuff) continue;

            let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(buffData.type);
            if (buffHelper) {
                buffHelper.onRoundEnd(sourceEntity, buffData, world);
            } else {
                console.log("尚未支持buff效果", buffData.type)
            }

            if ((buffData.cfg.totalTimes > 0 && world.round >= buffData.startRound + buffData.cfg.totalTimes) || !buffData.isValid || buffData.isTemp) {
                buffLst.removeAt(i);
                if (buffHelper) {
                    buffHelper.onRemove(sourceEntity, buffData, world);
                } else {
                    console.log("尚未支持buff效果", buffData.type)
                }
                removeBuff.push(buffData.id);
                let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
                eventData1.init(BattleAIDamageType.BUFF, 0);
                eventData1.sourceID = sourceEntity.id;
                eventData1.buffType = buffData.type;
                BattleAITriggerMgr.Ins.triggerEvent(EConditionType_Battle_Enum.SignNum, world, eventData1)
                PoolMgr.Ins.recover(eventData1);
            }
        }

        if (removeBuff.length > 0) {
            res.buffRemove = removeBuff;
            BattleAIReportHelper.postRes(res, world);
        }
    }

    private static doBuffLstOnActionStart(sourceEntity: BattleAIEntityData, world: BattleAIWorldData, dt: number) {

        let buffLst = sourceEntity.buffLst;
        for (let i = 0; i < buffLst.length; i++) {
            let buffData = buffLst[i];
            let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(buffData.type);
            if (buffHelper) {
                buffHelper.onActionStart(sourceEntity, buffData, world);
            } else {
                console.log("尚未支持buff效果", buffData.type)
            }
        }
    }

    private static doBuffLstOnDead(sourceEntity: BattleAIEntityData, world: BattleAIWorldData) {

        let buffLst = sourceEntity.buffLst;
        for (let i = 0; i < buffLst.length; i++) {
            let buffData = buffLst[i];
            let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(buffData.type);
            if (buffHelper) {
                buffHelper.onDead(sourceEntity, buffData, world);
            } else {
                console.log("尚未支持buff效果", buffData.type)
            }
        }
    }


    private static onDeadRecoverAnger(entity: BattleAIEntityData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {

        if (eventData && eventData.damageType == BattleAIDamageType.SKILL_ATTACK) {

            let sourceEntity = world.entites[eventData.sourceID];
            if (sourceEntity) {

                for (let i = 0; i < sourceEntity.skillLst.length; i++) {
                    let s = sourceEntity.skillLst[i];
                    if (s.skillID == eventData.skillID && s.killRecover > 0) {
                        sourceEntity.attrChanged(EAttrType_Battle_Enum.Anger, s.killRecover);
                        //恢复怒气
                        BattleAIReportHelper.realyTimeReport = true;
                        let res = BattleAIReportHelper.newRes(entity, sourceEntity);
                        res.anger = entity.anger;
                        BattleAIReportHelper.postRes(res, world);
                        BattleAIReportHelper.realyTimeReport = false;
                    }
                }
            }
        }
    }
}