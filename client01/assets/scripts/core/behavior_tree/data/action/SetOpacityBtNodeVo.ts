/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";
@RefClass
export class SetOpacityBtNodeVo extends BaseActionBtNodeVo
{
    public Opacity: number;
}