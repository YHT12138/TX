/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { DirectionType } from "../../types/DirectionType";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";
@RefClass
export class LookAtDirectionVo extends BaseActionBtNodeVo
{
    public Direction: DirectionType.Front;
}