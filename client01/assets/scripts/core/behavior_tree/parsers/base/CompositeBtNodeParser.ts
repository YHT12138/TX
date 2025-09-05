
import { BaseBtNodeParser } from "./BaseBtNodeParser";
import { BaseCompositeBtNodeVo } from "../../data/base/BaseCompositeBtNodeVo";
import { IBtNodeParser } from "./IBtNodeParser";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { SkillVo } from "../../BehaviorGloableDef";
import { BehaviorTreeParserFactory } from "../../BehaviorTreeParserFactory";
import { BtParserStatusType } from "../../types/BtParserStatusType";

/**
 * 组合节点
 * chenxia
 * @export
 * @abstract
 * @class CompositeBtNodeParser
 * @extends {BaseBtNodeParser<T>}
 * @template T
 */
@RefClass
export abstract class CompositeBtNodeParser<T extends BaseCompositeBtNodeVo> extends BaseBtNodeParser<T>
{
    protected _children:IBtNodeParser[] = []
    /**
     * 初始化
     * @param {T} 节点数据
     * @memberof CompositeBtNodeParser
     */
    public init(data:T, skillVo: SkillVo):void
    {
        super.init(data, skillVo);

        if (this._data && this._data.Childs != null && this._data.Childs.length > 0)
        {
            for (let i = 0; i < this._data.Childs.length; i++)
            {
                let subData = this._data.Childs[i];
                let parser = BehaviorTreeParserFactory.instance.createParser(subData, skillVo);
                this._children.push(parser);
            }
        }
    }

    public play(){
        if(this._status == BtParserStatusType.Inactive)
        {
            if (this._children.length > 0)
            {
                for (let i = 0; i < this._children.length; i++)
                {
                    let parser = this._children[i];
                    parser.blackboard = this.blackboard;
                    parser.play();
                }
            }
        }
        this._status = BtParserStatusType.Active;
    }

    public pause(){
        if(this._status == BtParserStatusType.Active)
        {
            for (let i = 0; i < this._children.length; i++)
            {
                let parser = this._children[i];
                parser.pause();
            }
        }
        this._status = BtParserStatusType.Inactive;
    }

    public onUpdate(deltaTime: number){
        if(this._status == BtParserStatusType.Active)
        {
            let allDone = true;
            let allSuccess = true;
            if (this._children.length > 0)
            {
                for (let i = 0; i < this._children.length; i++)
                {
                    let parser = this._children[i];
                    parser.onUpdate(deltaTime);
                    if(!parser.isComplete){
                        allDone = false;
                    }else{
                        if(!parser.isSuccess){
                            allSuccess = false
                        }
                    }
                }
            }
            if(allDone){
                this._status = BtParserStatusType.Complete;
                this._isSuccess = allDone;
                this.onDestory()
            }
        }
    }

    public getCostTime() : number{

        let t = 0;
        if (this._children.length > 0)
        {
            for (let i = 0; i < this._children.length; i++)
            {
                let parser = this._children[i];
                t = Math.max(t, parser.getCostTime())
            }
        }
        return t;
        
    };

    public stop()
    {
        if(this._status != BtParserStatusType.Complete){
            if (this._children.length > 0)
            {
                for (let i = 0; i < this._children.length; i++)
                {
                    let parser = this._children[i];
                    parser.stop();
                }
            }
            this._status = BtParserStatusType.Complete;
            this._isSuccess = false;
            this.onDestory()
        }
    }

    public addChild(parser: IBtNodeParser){
        if(this._status == BtParserStatusType.Inactive){
            this._children.push(parser);
        }
    }


    
    public mergeSkillVo(skillVos : List<SkillVo>){
        super.mergeSkillVo(skillVos);
        for (let i = 0; i < this._children.length; i++){
            let parser = this._children[i];
            parser.mergeSkillVo(skillVos);
        }
    }

    public find(className: string) :  IBtNodeParser | undefined{
        if(ClassUtils.getClassName(this) == className){
            return this
        }else{
            for(let i = 0; i < this._children.length; i++){
                let child = this._children[i];
                let ret = child.find(className);
                if(ret)
                    return ret;
            }
        }
    }

    public onDestory(){
        if(this._children.length > 0){
            for (let i = 0; i < this._children.length; i++)
            {
                let parser = this._children[i];
                if(!parser.isComplete){
                    parser.onDestory();
                }
                
            }
            this._children.length = 0;
        }
        super.onDestory();
    }
}