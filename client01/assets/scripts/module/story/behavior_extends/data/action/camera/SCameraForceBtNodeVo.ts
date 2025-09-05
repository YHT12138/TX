import { BaseActionBtNodeVo } from "../../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";


/**
 * 摄像头聚焦
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraForceBtNodeVo extends BaseActionBtNodeVo
{
    //pID
    public PID : string = "";
    //事件ID
    public EID : string = "";
    //坐标
    public Position : cc.Vec2 = cc.v2(0,0);
    //移动时间
    public MoveTime : number  = 0.5;
    //是否缩放
    public IsScale : boolean = false;
    //缩放
    public Scale : number = 1.0;
    //缩放时间
    public ScaleTime : number  = 0.5;

}