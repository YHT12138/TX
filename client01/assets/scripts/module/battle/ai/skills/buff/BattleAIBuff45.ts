/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-09-01 17:39:33
 * @LastEditors: yf
 * @LastEditTime: 2023-11-16 16:51:47
 */
import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { ESkillActionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";
import { BattleAIBuffParserMgr } from "./BattleAIBuffParserMgr";


//雷元素(印记)  effectEx: [增加属性, 减少属性]  增减属性:[[attrType, value]]
@RefClass
export class BattleAIBuff45 extends BattleAIBaseBuff {



    //加进去的时候
    onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean {
        let curBuff = entity.buffLst
        let count = 0
        curBuff?.forEach(e => {
            if (e.type == buff.type) {
                count++
            }
        })
        //这时候还没加上
        if (count + 1 >= 4) {
            //下面释放的那个技能加的 
            let res = BattleAIReportHelper.newRes(entity);
            let removeBuff = new List<number>();
            for (let i = entity.buffLst.length - 1; i >= 0; i--) {
                let entityBuff = entity.buffLst.get(i);
                if (entityBuff.type == buff.type) {
                    entity.buffLst.removeAt(i);
                    let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(entityBuff.type);
                    if (buffHelper) buffHelper.onRemove(entity, entityBuff, world);
                    removeBuff.push(entityBuff.id);
                }
            }
            if (removeBuff.length > 0) {
                res.buffRemove = removeBuff;
                BattleAIReportHelper.postRes(res, world);
            }
            //触发的技能不加buff
            return false
        } else if (count + 1 >= 3) {
            {   // //发送执行前的战报
                let res = BattleAIReportHelper.newRes(entity);
                BattleAIReportHelper.postRes(res, world);
                for (let i = 0; i < entity.skillLst.length; i++) {
                    let skillData = entity.skillLst[i];
                    //触发一次普攻
                    if (skillData.actionType == ESkillActionType_Battle_Enum.Action) {
                        let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
                        eventData1.init(BattleAIDamageType.SKILL_ATTACK, 0);
                        eventData1.sourceID = entity.id;
                        eventData1.skillID = skillData.skillID;
                        BattleAIEntityProcess.doActionSkill(entity, skillData, world, eventData1);
                        break;
                    }
                }
            }
            return true;
        }

        return true;
    };

}