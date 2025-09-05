import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 移除人物角色
 * chenxia
 * @export
 * @class SRemoveRoleBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SRemoveRoleBtNodeVo extends BaseActionBtNodeVo
{
    //pID
    public PID : string = "";
}