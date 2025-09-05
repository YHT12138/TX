import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseBtNodeVo } from "./BaseBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
 @RefClass
export abstract class BaseActionBtNodeVo extends BaseBtNodeVo
{
    //持续时间(毫秒)
    public Duration:number;
}