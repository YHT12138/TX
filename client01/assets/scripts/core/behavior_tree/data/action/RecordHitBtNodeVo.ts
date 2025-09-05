import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class RecordHitBtNodeVo extends BaseActionBtNodeVo
{
    //是否记录
    public IsRecord:boolean = false;
    public SkillEffect : string = "";

}