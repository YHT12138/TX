import { PBType } from "./PBType";
import { PFType } from "./PFType";
import { PWType } from "./PWType";

/**
 * @description: 
 * @author: Zeros
 */
export interface IProtoDefine {
    n:string;           //名字
    ft:PFType;       //ProtoFlagType
    wt:PWType;       //ProtoWireType, 当前是普通类型或数组时，表示自身或数组值类型，是字典时，该值没有含义
    bt:PBType;       //ProtoBaseType
    refCls?:any;

    vft?:PFType;        //valueFlagType
    vwt?:PWType;   //valueWireType
    vbt?:PBType;   //valueBaseType
}