import { EffectManager } from "../../../../core/behavior_tree/componets/effect/EffectManager";
import { IBTPlayerObjts } from "../../../../core/behavior_tree/componets/render/IBTPlayerObj";
import { BattleEntityModel } from "../../component/BattleEntityModel";

/**
 * @description: 
 * @author: chenxia
 */
export interface IBattleExpressionBuff extends IBTPlayerObjts
{
    initAndPlay(entity: cc.Node) : void;

    update(dt: number):void;

    reset(): void;
}