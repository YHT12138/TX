
import { ActionBtNodeParser } from "../../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";
import { SCameraScaleBtNodeVo } from "../../../data/action/camera/SCameraScaleBtNodeVo";

/**
 * 镜头缩放
 * chenxia
 * @export
 * @class SCameraScaleBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraScaleBtNodeParser extends ActionBtNodeParser<SCameraScaleBtNodeVo>
{
    public doActionOnce()
    {
        console.log("SCameraScaleBtNodeParser", this._data);
    }
}