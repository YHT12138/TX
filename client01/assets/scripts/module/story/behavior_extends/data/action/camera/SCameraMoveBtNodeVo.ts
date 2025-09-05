import { BaseActionBtNodeVo } from "../../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";


/**
 * 摄像头移动
 * chenxia
 * @export
 * @class SCameraMoveBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraMoveBtNodeVo extends BaseActionBtNodeVo
{
    //坐标
    public Position : cc.Vec2 = cc.v2(0,0);
}