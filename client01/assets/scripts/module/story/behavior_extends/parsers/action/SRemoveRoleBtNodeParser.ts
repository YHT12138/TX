import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { StoryUtils } from "../../../StoryUtils";
import { SCreateRoleBtNodeVo } from "../../data/action/SCreateRoleBtNodeVo";

/**
 * 移除角色
 * chenxia
 * @export
 * @class SRemoveRoleBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SRemoveRoleBtNodeParser extends ActionBtNodeParser<SCreateRoleBtNodeVo>
{
    public doActionOnce()
    {
        this.blackboard.removeRole(StoryUtils.getPID(this._data.PID));
    }
}