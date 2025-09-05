/**
 * @description: 
 * @author: chenxia
 */

import { IBtNodeParser } from "../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { BattleResVo } from "../vos/res/BattleResVo";

export interface IBattleAgency
{
    startOneRound(round: number): void;
    
    endEndRound(round: number): void;

    battleEnd(result: number): void;

    pushBattleRes( res: BattleResVo) : void;

    pushBattleCmdRes( res: BattleResVo) : void;

    executeRes(res: BattleResVo, mulDamageConfig ?: { TiggerTimes: number; TriggerInterval: number; }): void;
}