import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { StoryUtils } from "../../../StoryUtils";
import { SCreateRoleBtNodeVo } from "../../data/action/SCreateRoleBtNodeVo";

/**
 * 创建角色
 * chenxia
 * @export
 * @class SCreateRoleBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCreateRoleBtNodeParser extends ActionBtNodeParser<SCreateRoleBtNodeVo>
{
    public doActionOnce()
    {
        this.blackboard.createRole(StoryUtils.getPID(this._data.PID), this._data.Name, this._data.Prefab, this._data.Position, this._data.Direction, this._data.Visible, this._data.Block);
    }
}