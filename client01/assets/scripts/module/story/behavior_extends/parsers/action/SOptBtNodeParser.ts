import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { SOptBtNodeVo } from "../../data/action/SOptBtNodeVo";

/**
 * 执行自定义指令
 * chenxia
 * @export
 * @class SOptBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SOptBtNodeParser extends ActionBtNodeParser<SOptBtNodeVo>
{
    public doActionOnce()
    {
        console.log("SOptBtNodeParser", this._data);
        // this.blackboard?.setBattleRound(this._data.round);
    }
}