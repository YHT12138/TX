/**
 * @description: 
 * @author: Zeros
 */
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { BaseBtNodeVo } from "./BaseBtNodeVo";

@RefClass
export abstract class BaseCompositeBtNodeVo extends BaseBtNodeVo
{
    public Childs!:List<BaseBtNodeVo>;
    
    public find(className: string): BaseBtNodeVo | undefined{
        if(ClassUtils.getClassName(this) == className){
            return this
        }else{
            for(let i = 0; i < this.Childs.length; i++){
                const child = this.Childs.get(i);
                let ret = child.find(className);
                if(ret)
                    return ret;
            }
        }
    }

    public collectRes(outlist : List<string>){
        for(let i = 0; i < this.Childs.length; i++){
            const child = this.Childs.get(i);
            child.collectRes(outlist);
        }
    };

}