/**
 * @description: 
 * @author: Zeros
 */
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { SystemIdVo } from "./SystemIdVo";
@RefClass
export class SystemModuleVo
{
    //ID堆叠
    public IdStore:Dictionary<string, SystemIdVo>;
}