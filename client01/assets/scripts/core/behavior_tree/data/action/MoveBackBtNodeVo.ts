/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class MoveBackBtNodeVo extends BaseActionBtNodeVo
{
    //移动速度
    public Speed:number;
}