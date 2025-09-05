
import { ActionBtNodeParser } from "../../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";
import { SCameraMoveBtNodeVo } from "../../../data/action/camera/SCameraMoveBtNodeVo";

/**
 * 镜头移动
 * chenxia
 * @export
 * @class SCameraMoveBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraMoveBtNodeParser extends ActionBtNodeParser<SCameraMoveBtNodeVo>
{
    public doActionOnce()
    {
        console.log("SCameraMoveBtNodeParser", this._data);
    }
}