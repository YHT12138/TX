import { RefClass } from "../../../extension/basecore/RefDecorator";
import { SBattleRes_BattleDef_S2C } from "../../../proxy/proto/BattleDefProto";
import { BattleResTypes } from "../types/BattleResTypes";
import { BattleResVo } from "../vos/res/BattleResVo";
import { BattleUserCmdResVo } from "../vos/res/BattleUserCmdResVo";
import { BattleAIUtils } from "./BattleAIUtils";
import { BattleAIEntityData } from "./data/BattleAIEntityData";
import { BattleAISkillEffectData } from "./data/BattleAISkillEffectData";
import { BattleAIWorldData } from "./data/BattleAIWorldData";

@RefClass
export class BattleAIReportHelper
{
    //
    public static realyTimeReport: boolean = false;

    public static resID : number = 1;

    //创建一个服务器战报
    public static newRes(entity: BattleAIEntityData, sourceEntity ?: BattleAIEntityData, skillEffect?: BattleAISkillEffectData ) : SBattleRes_BattleDef_S2C {
        let res = new SBattleRes_BattleDef_S2C();
        res.entityId = entity.id;
        res.value = 0;
        res.status = 0;
        res.life = entity.life;
        res.shield = BattleAIUtils.getShield(entity);
        res.anger = entity.anger;
        if(sourceEntity && skillEffect){
            res.sourceId = sourceEntity.id;
            res.skillId = skillEffect.skillID;
            res.effectId = skillEffect.effectID;
        }
        return res;
    }

    //模拟服务器发战报
    public static postRes(res :SBattleRes_BattleDef_S2C, world: BattleAIWorldData, isEvent: boolean = false) {
        let resVo = new BattleResVo(res, this.resID ++,  world.uuid);

        if(resVo.resType == BattleResTypes.Skill){
            resVo.resType = BattleResTypes.SkillAI;
        }
        resVo.isEventRes = isEvent;
        if(this.realyTimeReport){
            let multConcig = undefined
            if(resVo.skillId > 0 && resVo.effectId > 0){
                //多段伤害处理
                multConcig =  world.mulDamageConfig[res.effectId]
            }
            world.agency.executeRes(resVo, multConcig);
            // console.log("时时战报战报", resVo);
        }else{
            // console.log("发送战报", resVo);
            world.agency.pushBattleRes(resVo);
        }
        return resVo.idxID
    }

    //模拟服务器发战报
    public static postCmdRes(res :SBattleRes_BattleDef_S2C, world: BattleAIWorldData, cmdVo ?: BattleUserCmdResVo, isSham: boolean = false, isEvent: boolean = true) {
        let resVo = new BattleResVo(res, this.resID ++);
        resVo.resType = BattleResTypes.Cmd;
        resVo.isEventRes = isEvent;
        resVo.cmdVo = cmdVo;
        resVo.battleUUID = world.uuid;
        resVo.isSham = isSham;
        world.agency.pushBattleCmdRes(resVo);
        return resVo
    }
}