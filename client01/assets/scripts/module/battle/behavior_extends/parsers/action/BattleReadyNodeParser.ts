import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleReadyBtNodeVo } from "../../data/action/BattleReadyBtNodeVo";


/**
 * 准备OK
 * chenxia
 * @export
 * @class BattleReadyNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class BattleReadyNodeParser extends ActionBtNodeParser<BattleReadyBtNodeVo>
{
    public doActionOnce()
    {

    }
    
    public onDestory(){
        if(this._blackboard){
            this._blackboard.playBattleStart();
        }
        super.onDestory();
    }
}