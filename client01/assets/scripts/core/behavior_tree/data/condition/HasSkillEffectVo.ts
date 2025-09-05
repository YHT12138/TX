/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseBtNodeVo } from "../base/BaseBtNodeVo";

@RefClass
export class HasSkillEffectVo extends BaseBtNodeVo
{
    public SkillEffect : string = "";
}