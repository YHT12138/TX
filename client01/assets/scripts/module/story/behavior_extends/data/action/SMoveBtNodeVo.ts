import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 人物移动
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SMoveBtNodeVo extends BaseActionBtNodeVo
{
    //角色id
    public PID : string = "";
    //坐标
    public Position: cc.Vec2 = cc.v2(0,0);
}