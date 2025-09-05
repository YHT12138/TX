
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

 @RefClass
export class SetTimeScaleBtNodeVo extends BaseActionBtNodeVo
{
    //缩放值
    public TimeScale:number;
}