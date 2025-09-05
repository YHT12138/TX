import { BaseActionBtNodeVo } from "../../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";


/**
 * 摄像头缩放
 * chenxia
 * @export
 * @class SCameraScaleBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraScaleBtNodeVo extends BaseActionBtNodeVo
{
    //缩放
    public Scale : number = 0.5;
}