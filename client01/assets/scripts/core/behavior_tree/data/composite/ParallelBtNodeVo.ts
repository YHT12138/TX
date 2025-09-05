
import { BaseCompositeBtNodeVo } from "../base/BaseCompositeBtNodeVo";
import { ParallelResultBtType } from "../../types/ParallelResultBtType";
import { RefClass } from "../../../../extension/basecore/RefDecorator";

/**
 * @description: 
 * @author: Zeros
 */
 @RefClass
export class ParallelBtNodeVo extends BaseCompositeBtNodeVo
{
    public Type:ParallelResultBtType;
}