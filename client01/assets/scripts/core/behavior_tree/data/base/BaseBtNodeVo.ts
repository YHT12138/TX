import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../extension/log/BaseLog";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";

/**
 * @description: 
 * @author: Zeros
 */
 @RefClass
export abstract class BaseBtNodeVo
{
    public Id:number = 0;
    public find(className:string):BaseBtNodeVo|undefined{
        if(ClassUtils.getClassName(this) == className){
            return this;
        }
    };
    public collectRes(outlist : List<string>){};
}
