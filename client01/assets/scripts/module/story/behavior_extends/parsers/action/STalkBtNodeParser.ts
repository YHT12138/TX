import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { StoryUtils } from "../../../StoryUtils";
import { STalkBtNodeVo } from "../../data/action/STalkBtNodeVo";

/**
 * 角色说话
 * chenxia
 * @export
 * @class STalkBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class STalkBtNodeParser extends ActionBtNodeParser<STalkBtNodeVo>
{
    public doActionOnce()
    {
        console.log("STalkBtNodeParser", this._data);
    }
}