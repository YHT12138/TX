import { EffectActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/actions/EffectActionBtNodeParser";
import { RoundStartBtNodeVo } from "../../data/action/RoundStartBtNodeVo";
const { ccclass, property } = cc._decorator;

/**
 * 回合开始行为
 * chenxia
 * @export
 * @class RoundStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@ccclass("RoundStartNodeParser")
export class RoundStartNodeParser extends EffectActionBtNodeParser<RoundStartBtNodeVo>
{
    public doActionOnce()
    {
        // this.log("设置回合数")
        this.blackboard?.setBattleRound(this._data.round);
        
        if(this._data.round == 1){
            // //播放回合开始
        }
    }
}