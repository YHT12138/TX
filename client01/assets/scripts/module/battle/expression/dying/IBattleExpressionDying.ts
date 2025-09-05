import { EffectManager } from "../../../../core/behavior_tree/componets/effect/EffectManager";
import { IBTPlayerObjts } from "../../../../core/behavior_tree/componets/render/IBTPlayerObj";
import { BattleEntityModel } from "../../component/BattleEntityModel";

/**
 * @description: 
 * @author: chenxia
 */
export interface IBattleExpressionDying extends IBTPlayerObjts
{
    initAndPlay(entity: BattleEntityModel, effectMgr: EffectManager) : void;

    update(dt: number):void;

    readonly isCompleted: boolean;

    reset(): void;

    clear(): void;
}