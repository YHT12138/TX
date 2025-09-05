import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 播放人物动作
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SPlayActionBtNodeVo extends BaseActionBtNodeVo
{
    //角色ID
    public PID : string = "";
    //动画名
    public Action : string;
    //速率
    public TimeScale : number = 1;
    //是否循环·
    public IsLoop : boolean = false;
    //是否重置
    public IsReset : boolean = true;
}