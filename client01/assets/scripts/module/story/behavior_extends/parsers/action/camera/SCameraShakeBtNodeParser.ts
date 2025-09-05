
import { ActionBtNodeParser } from "../../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";
import { SCameraShakeBtNodeVo } from "../../../data/action/camera/SCameraShakeBtNodeVo";

/**
 * 镜头震动
 * chenxia
 * @export
 * @class SCameraShakeBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraShakeBtNodeParser extends ActionBtNodeParser<SCameraShakeBtNodeVo>
{
    public doActionOnce()
    {
        console.log("SCameraShakeBtNodeParser", this._data);
    }
}