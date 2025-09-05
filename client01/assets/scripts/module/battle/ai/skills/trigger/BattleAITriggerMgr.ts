/**
 * @description: 战斗画幅
 * @author: chenxia
 */

import { Dictionary } from "../../../../../extension/basecore/Dictionary";
import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { EConditionType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType, BattleAITriggerEntityType } from "../../../define/BattleClientDef";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";

@RefClass
export class BattleAITriggerMgr {

    private static _ins: BattleAITriggerMgr;

    private dict: Dictionary<EConditionType_Battle_Enum, List<string>>;

    /**
     * static Instance:BattleMgr
     */
    public static get Ins(): BattleAITriggerMgr {
        if (this._ins == null) {
            this._ins = new BattleAITriggerMgr();
            this._ins.init();
        }
        return this._ins;
    }

    private init() {
        this.dict = new Dictionary<EConditionType_Battle_Enum, List<string>>();
    }

    public registerTiggerEvent(conditionType: EConditionType_Battle_Enum, entityID: number, id: number, type: BattleAITriggerEntityType) {
        let str = `${type}_${entityID}_${id}`
        let list;
        if (this.dict.contains(conditionType)) {
            list = this.dict.getValue(conditionType);
        } else {
            list = new List<string>();
            this.dict.setValue(conditionType, list);
        }
        if (list.indexOf(str) < 0) {
            list.push(str);
        }
    }

    public unregisterTiggerEvent(conditionType: EConditionType_Battle_Enum, entityID: number, id: number, type: BattleAITriggerEntityType) {
        let str = `${type}_${entityID}_${id}`
        if (this.dict.contains(conditionType)) {
            let list = this.dict.getValue(conditionType);
            if (list) {
                list.remove(str)
            }
        }
    }

    public triggerEvent(conditionType: EConditionType_Battle_Enum, world: BattleAIWorldData, eventData?: BattleAISkillEventData) {
        let list = this.dict.getValue(conditionType);
        if (!list) return;
        for (let i = 0; i < list.length; i++) {
            let info = list[i].split('_');
            let type = Number(info[0]);
            let entity = Number(info[1]);
            let id = Number(info[2]);

            if (type == BattleAITriggerEntityType.SKILL) {
                BattleAIEntityProcess.triggerPassSkill(entity, entity, id, world, eventData);
            } else {
                BattleAIEntityProcess.triggerBuff(entity, entity, id, world, eventData);
            }
        }
    }

    public triggerEventWithEntityID(conditionType: EConditionType_Battle_Enum, triggerEntityID: number, world: BattleAIWorldData, eventData?: BattleAISkillEventData) {
        let list = this.dict.getValue(conditionType);
        if (!list) return;

        for (let i = 0; i < list.length; i++) {
            let info = list[i].split('_');
            let type = Number(info[0]);
            let entity = Number(info[1]);
            let id = Number(info[2]);
            if (type == BattleAITriggerEntityType.SKILL) {
                let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
                eventData1.init(BattleAIDamageType.PASSIVE_ATTACK, 0);
                eventData1.skillID = id;
                eventData1.sourceID = entity;
                eventData1.entityID = triggerEntityID;
                eventData1.status = eventData?.status || 0;
                BattleAIEntityProcess.triggerPassSkill(entity, triggerEntityID, id, world, eventData1);
                PoolMgr.Ins.recover(eventData1);
            } else {
                BattleAIEntityProcess.triggerBuff(entity, entity, id, world, eventData);
            }
        }
    }

    public clear() {
        this.dict.clear();
    }
}