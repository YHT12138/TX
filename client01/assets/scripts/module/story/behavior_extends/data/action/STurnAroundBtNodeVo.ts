import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 转向
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class STurnAroundBtNodeVo extends BaseActionBtNodeVo
{
    //角色ID
    public PID : string = "";
    //转向
    public Direction : number;
}