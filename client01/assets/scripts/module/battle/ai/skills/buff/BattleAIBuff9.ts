import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { AccountBuff_BattleDef_S2C } from "../../../../../proxy/proto/BattleDefProto";
import { BuffData } from "../../../data/BattleDataDefine";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";
import { BattleAIBuffParserMgr } from "./BattleAIBuffParserMgr";

//指定驱散 effectEx [buffType,buffType]
@RefClass
export class BattleAIBuff9 extends BattleAIBaseBuff {
    onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
        let res = BattleAIReportHelper.newRes(entity);
        let removeBuff = new List<number>();
        let excIDS = buff.cfg.effectEx;
        for (let i = entity.buffLst.length - 1 ; i >=0 ; i--) {
            let entityBuff = entity.buffLst.get(i);
            if (excIDS && excIDS.indexOf(entityBuff.type) >= 0) {
                entity.buffLst.removeAt(i);
                let buffHelper = BattleAIBuffParserMgr.Ins.getBufferHelper(entityBuff.type);
                if (buffHelper) buffHelper.onRemove(entity, entityBuff, world);
                removeBuff.push(entityBuff.id);
            }
        }
        if(removeBuff.length>0){
            res.buffRemove = removeBuff;
            BattleAIReportHelper.postRes(res, world);
        }
        return true;
    }
}