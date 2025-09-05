
import { ActionBtNodeParser } from "../../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";
import { StoryUtils } from "../../../../StoryUtils";
import { SCameraForceBtNodeVo } from "../../../data/action/camera/SCameraForceBtNodeVo";

/**
 * 镜头聚焦
 * chenxia
 * @export
 * @class SCameraForceBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraForceBtNodeParser extends ActionBtNodeParser<SCameraForceBtNodeVo>
{
    public doActionOnce()
    {
        console.log("SCameraForceBtNodeParser", this._data);
    }
}