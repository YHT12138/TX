import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseCompositeBtNodeVo } from "./BaseCompositeBtNodeVo";
/**
 * @description: 
 * @author: Zeros
 */

 @RefClass
export class SkillBtVo
{
    public SkillId:string;
    public Node:BaseCompositeBtNodeVo;
}