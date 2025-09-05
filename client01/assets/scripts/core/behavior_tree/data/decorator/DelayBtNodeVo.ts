/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseDecoratorBtNodeVo } from "../base/BaseDecoratorBtNodeVo";

@RefClass
export class DelayBtNodeVo extends BaseDecoratorBtNodeVo
{
    public Duration:number;
    public DurationExpression:string = "";
}