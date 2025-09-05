/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseBtNodeVo } from "../base/BaseBtNodeVo";

@RefClass
export class CheckBlackBoardStringDataBtNodeVo extends BaseBtNodeVo
{
    public key : string = "";
    public value : string = "";
}