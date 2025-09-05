import { SBattleRes_BattleDef_S2C } from "../../../../../proxy/proto/BattleDefProto";
import { EBuffType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";

/**
 * @description: 
 * @author: chenxia
 */
export interface IBattleAIBuffParser {

    //加进去的时候
    onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): boolean;
    
    //回合开始
    onRoundStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void;

    //收到伤害时
    onDamage(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): void;

    //回合结束
    onRoundEnd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void;

    //移除的时候
    onRemove(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void;

    //出手前的时候
    onActionStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void;

    //被动生效
    onTrigger(entity: BattleAIEntityData, tiggerEntity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData,  eventData: BattleAISkillEventData): void;

    //死亡时
    onDead(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void;
}