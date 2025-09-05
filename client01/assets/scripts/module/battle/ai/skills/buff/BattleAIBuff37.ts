import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleAIEntityStatusFlag } from "../../../define/BattleClientDef";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

@RefClass
export class BattleAIBuff37 extends BattleAIBaseBuff {
    //加进去的时候
    onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
        entity.status |= BattleAIEntityStatusFlag.IMPRISONED;
        return true;
    }

    onRoundStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData): void {
        entity.status |= BattleAIEntityStatusFlag.IMPRISONED;
    }

    //出手前的时候
    onActionStart(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
        entity.status |= BattleAIEntityStatusFlag.IMPRISONED;
    }
}