/**
 * @description: 
 * @author: Zeros
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class CameraShakeBtNodeVo extends BaseActionBtNodeVo
{
    //震动幅度
    public Range:number;
    //震动次数
    public Count:number;
    //衰减系数(值范围 0 - 5，值越大衰减幅度越大)
    public Decay:number;
}