/**
 * @description: 
 * @author: Zeros
 */
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";
import { MoveToBtType } from "../../types/MoveToBtType";
import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class MoveToBtNodeVo extends BaseActionBtNodeVo
{
    //移动速度
    public Speed:number;
    //目标类型
    public Type:MoveToBtType;
    //偏移
    public Offset:cc.Vec3;
    //指定的效果ID
    public TargetAffectId:string;
}