/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseBtNodeVo } from "../base/BaseBtNodeVo";

@RefClass
export class HasValidTargetBtNodeVo extends BaseBtNodeVo
{
    public express : string = "";
}