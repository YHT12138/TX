import { HeroLO } from "../../../config/HeroLO";
import { PosUtils } from "../../../core/utils/PosUtils";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum, EBattleType_Battle_Enum, EBuffType_Battle_Enum, EEffectStatus_Battle_Enum, ESkillActionType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { BattleEntityData } from "../data/BattleDataDefine";
import { BattleEntityType, BATTLE_NORMAL_SCALE, BattleUpdateFlowFlag, BattleAITriggerEntityType, BattleCampPosType, BattlePosConfigType } from "../define/BattleClientDef";
import { BattleUtils } from "../utils/BattleUtils";
import { BattleAIAttrData } from "./data/BattleAIAttrData";
import { BattleAIBuffData } from "./data/BattleAIBuffData";
import { BattleAIEntityData } from "./data/BattleAIEntityData";
import { BattleAISkillData } from "./data/BattleAISkillData";
import { BattleAIWorldData } from "./data/BattleAIWorldData";
import { BattleAITriggerMgr } from "./skills/trigger/BattleAITriggerMgr";
import { BattleAIEntityStage } from "./types/BattleAIEntityStage";

@RefClass
export class BattleAIUtils
{
    public static sortEntitesByAttrType(entites: List<BattleAIEntityData>, attrType: EAttrType_Battle_Enum, increase = true){
        entites.sort((a, b)=>{
            let sa = a.getAttr(attrType);
            let sb = b.getAttr(attrType);
            return increase ? sb - sa : sa - sb;
        })
        return entites;
    }

    public static getAlivedEntitesByType(world: BattleAIWorldData, type: BattleEntityType) : List<BattleAIEntityData> {
        let entites = new List<BattleAIEntityData>();
        for (let i = 0; i < world.entites.length; i++) {
            let entity = world.entites.getValueByIndex(i);
            if(!entity.isDead && entity.entityType == type){
                entites.push(entity)
            }
        }
        return entites;
    }


    public static createEntity( battleType: EBattleType_Battle_Enum,  posConfigType: BattlePosConfigType,campPos: BattleCampPosType, code:  number, pid: number, entityID: number, entityType: BattleEntityType ,attr: any): BattleEntityData | undefined {

        const camp = BattleUtils.GetCampByID(entityID);
        let data = new BattleEntityData();
        data.entityType = entityType;
        data.camp = camp
        data.campPosType = campPos;
        data.playerId = pid
        data.anger = 0
        data.code = code
        data.entityId = entityID;
        data.isFake = true;
        data.level = 1
        data.active = true;
        data.life = attr[EAttrType_Battle_Enum.Life] || 100;
        data.lifeMax = attr[EAttrType_Battle_Enum.Life] || 100;
        data.anger = attr[EAttrType_Battle_Enum.Anger] || 50;
        data.scale = BATTLE_NORMAL_SCALE
        let pos = BattleUtils.GetPosByID(entityID, posConfigType, campPos);
        data.pos = pos.clone();
        data.initPos = pos.clone();
        data.updateFlag = BattleUpdateFlowFlag.ALL;
        data.battleType = battleType;

        
        if(entityType == BattleEntityType.HERO){
            let config = HeroLO.get(code)
            if (!config) {
                console.log(`单位id有误:${code},请检查配置`)
                return;
            }
            let avatarCfg =  BattleUtils.getAvatarCfg(code, battleType);
            if(!avatarCfg){
                console.warn("未配置外观", code, battleType);
            }
            
            data.heroRace = BattleUtils.getHeroCfg(data.code, battleType).race;
            data.model = avatarCfg.model;
            data.skinType = avatarCfg.type;
            data.isModelMulTex = (avatarCfg.isMulTex == 1);
            data.modelScale = avatarCfg.size / 100;
            data.angerMax = config.maxEnergy

        }else if(entityType == BattleEntityType.TORCH){
            data.angerMax = 100;
            data.heroRace = 0
            data.model =  ""
        }
        PosUtils.Ins.recover(pos);

        data.attr = JSON.stringify(attr)
        return data;
    }

    public static createAIEntityByData(entity: BattleEntityData) :  BattleAIEntityData{
        let data = new BattleAIEntityData();
        data.id  = entity.entityId;
        data.code  = entity.code;
        data.type  = entity.entityType; 

        data.pos = BattleUtils.getPosTagByID(data.id);
        data.buffLst = new List<BattleAIBuffData>();
        data.skillLst = new List<BattleAISkillData>();// { 普通攻击, 主动技能, 被动, 被动, 被动 }
        data.pSkills = new Dictionary<number, BattleAISkillData>();


        let addSkill = function(data: BattleAIEntityData, skillID: number){
            let skillData = new BattleAISkillData(skillID);
            if(!skillData.isValid){
                return skillData;
            }
            if(skillData.actionType == ESkillActionType_Battle_Enum.Passive){
                data.pSkills.setValue(skillData.skillID, skillData);
                //注册被动触发时机
                if(skillData.tiggerCondition){
                    let conditionType = skillData.tiggerCondition[0];
                    if(conditionType){
                        BattleAITriggerMgr.Ins.registerTiggerEvent(conditionType, data.id, skillData.skillID, BattleAITriggerEntityType.SKILL);
                    }
                }
            }else{
                data.skillLst.push(skillData);
            }
            return skillData
        }
    


        for (let i = 0; i < entity.skillLst.length; i++) {
            let skillData = addSkill(data, entity.skillLst[i]);
            //特殊规则 初始化触发技能
            if(skillData && skillData.subskills){
                for (let j = 0; j < skillData.subskills.length; j++) {
                    addSkill(data, skillData.subskills[j])
                }
            }
        }


        data.skillLst.sort((skillInfo01: BattleAISkillData, skillInfo02: BattleAISkillData) => {
            return skillInfo01.actionType - skillInfo02.actionType;
        });

        data.attr = {}
        let initAttr  = JSON.parse(entity.attr);

        //TODO服务器数据不对
        initAttr[EAttrType_Battle_Enum.Anger] = entity.angerMax;
        initAttr[EAttrType_Battle_Enum.Life] = entity.lifeMax;

        for (const key in initAttr) {
            let type = Number(key);
            data.attr[type] = new BattleAIAttrData(type, initAttr[type]);
        }
        
        //属性修正
        data.attr[EAttrType_Battle_Enum.Life].add(entity.life - entity.lifeMax, 0);
        data.attr[EAttrType_Battle_Enum.Anger].add(entity.anger - entity.angerMax, 0);

        //客户端自己的
        data.playerId = entity.playerId
        data.entityType = entity.entityType;
        data.stage = BattleAIEntityStage.Normal;
        data.stage_time = 0

        return data;
    }


    public static mergeEffectStatus(status: number, statusType:EEffectStatus_Battle_Enum) : number{
        status = status | (1 << statusType);
        return status;
    }

    public static torchFakeAttack(world: BattleAIWorldData, pos?: cc.Vec3){

        if( world.lastTorchCmd){
            if(world.lastTorchCmd.isEventRes){
                let newCmd = world.lastTorchCmd.clone();
                world.lastTorchCmd = newCmd
            }
            world.lastTorchCmd.isEventRes = false;
            world.lastTorchCmd.battleUUID = ""
            world.lastTorchCmd.isSham = true;
            if(world.lastTorchCmd.cmdVo && pos){
                world.lastTorchCmd.cmdVo.touchPos.x = pos.x;
                world.lastTorchCmd.cmdVo.touchPos.y = pos.y;
                world.lastTorchCmd.cmdVo.touchPos.z = pos.z;
            }
            world.agency.pushBattleCmdRes(world.lastTorchCmd);
        }
    }


    public static getShield( data: BattleAIEntityData) : number{
        let ret = 0;

        for (let i = 0; i < data.buffLst.length; i++) {
            let buff = data.buffLst.get(i);
            if(buff.type == EBuffType_Battle_Enum.Shield
            || buff.type == EBuffType_Battle_Enum.Shield8
            // || buff.type == EBuffType_Battle_Enum.Shield2
            // || buff.type == EBuffType_Battle_Enum.Shield3
            || buff.type == EBuffType_Battle_Enum.Shield4
            || buff.type == EBuffType_Battle_Enum.Shield5
            // || buff.type == EBuffType_Battle_Enum.Shield6
            // || buff.type == EBuffType_Battle_Enum.Shield7
            ){
                if(buff.value){
                    ret += buff.value
                }
            }
        }
        return ret;
    }

    public static getSkillDoingKey(sourceId: number, skillID: number){
        return `${sourceId}_${skillID}`
    }
}