/**
 * @description: 
 * @author: chenxia
 */

import { BattleResVo } from "../vos/res/BattleResVo";

export interface IBattleAIListener
{
    onExecuteRes(res: BattleResVo): void;
    onExecuteResFor2(res: BattleResVo): void;
    onSetMulDamageInfo(effectID: number, data: { TiggerTimes: number, TriggerInterval: number})
    onSkillPlayDone(entityID: number, skillID: number): void
}