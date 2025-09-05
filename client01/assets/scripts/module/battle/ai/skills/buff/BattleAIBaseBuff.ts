/*
 * @Author: yg
 * @Date: 2022/06/13
 * @Description: buff基类
 */

import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../../extension/log/BaseLog";
import { EBuffType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { IBattleAIBuffParser } from "./IBattleAIBuffParser";

@RefClass
export class BattleAIBaseBuff extends BaseLog implements IBattleAIBuffParser {

    //加进去的时候
    onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean { return true;};
    
    //回合开始
    onRoundStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void { };

    //回合结束
    onDamage(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): void {};
    
    //回合结束
    onRoundEnd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) { };

    //移除的时候
    onRemove(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) { };

    //出手前的时候
    onActionStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) { };
    
    onTrigger(entity: BattleAIEntityData, tiggerEntity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData,  eventData: BattleAISkillEventData) {};

    onDead(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData){};
}