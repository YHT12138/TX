/**
 * @description: 
 * @author: Zeros
 */
import { BaseEffect } from "./BaseEffect";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
@RefClass
export class SkillEffect extends BaseEffect
{
    public usedTime : number;
}