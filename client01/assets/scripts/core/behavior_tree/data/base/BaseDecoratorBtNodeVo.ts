import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { BaseBtNodeVo } from "./BaseBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
 @RefClass
export abstract class BaseDecoratorBtNodeVo extends BaseBtNodeVo
{
    public Child:BaseBtNodeVo;
    
    public find(className: string){
        if(ClassUtils.getClassName(this) == className){
            return this
        }else{
            if(this.Child && ClassUtils.getClassName(this.Child) == className ){
                return this.Child
            }
        }
    }

    public collectRes(outlist : List<string>){
        if(this.Child){
            this.Child.collectRes(outlist);
        }
    };
}