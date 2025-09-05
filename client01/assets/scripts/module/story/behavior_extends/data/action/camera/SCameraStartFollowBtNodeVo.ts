import { BaseActionBtNodeVo } from "../../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";


/**
 * 摄像头抖动
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraStartFollowBtNodeVo extends BaseActionBtNodeVo
{
    //pID
    public PID : string = "";
}