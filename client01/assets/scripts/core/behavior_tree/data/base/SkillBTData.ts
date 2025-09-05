import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { SkillBtVo } from "./SkillBtVo";

/**
 * @description: 
 * @author: Zeros
 */

 @RefClass
export class SkillBTData
{
    public Store:Dictionary<string, SkillBtVo>;
}