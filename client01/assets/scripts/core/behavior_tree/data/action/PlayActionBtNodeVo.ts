import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class PlayActionBtNodeVo extends BaseActionBtNodeVo
{
    //动作类型
    public Action:string;
    //动作速率
    public TimeScale:number;
    //混合系数
    public Mix:number;
    //是否循环
    public IsLoop:boolean;
    //结束后重置
    public IsReset:boolean;
}