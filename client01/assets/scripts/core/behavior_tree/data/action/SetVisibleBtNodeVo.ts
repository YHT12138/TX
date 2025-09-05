/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";
@RefClass
export class SetVisibleBtNodeVo extends BaseActionBtNodeVo
{
    public Visible:boolean;
}