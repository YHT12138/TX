import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 设置人物可见
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SSetVisibleBtNodeVo extends BaseActionBtNodeVo
{
    //角色ID
    public PID : string = "";
    //可见
    public Value : boolean = true;
}