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
export class SCameraShakeBtNodeVo extends BaseActionBtNodeVo
{
    public Range : number = 50;
    public Count : number = 3;
    public Decay : number = 2;
}