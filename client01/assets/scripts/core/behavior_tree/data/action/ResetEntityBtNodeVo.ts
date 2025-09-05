import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class ResetEntityBtNodeVo extends BaseActionBtNodeVo
{
    //复活表现时间
    public Time:number;
}