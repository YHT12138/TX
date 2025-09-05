import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 技能缺失表现
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SOptBtNodeVo extends BaseActionBtNodeVo
{
    //执行表达式
    public Express : string = "";
}