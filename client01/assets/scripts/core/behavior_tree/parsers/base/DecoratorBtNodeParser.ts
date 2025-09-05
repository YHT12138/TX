/**
 * @description: 
 * @author: Zeros
 */

import { BaseBtNodeParser } from "./BaseBtNodeParser";
import { BaseDecoratorBtNodeVo } from "../../data/base/BaseDecoratorBtNodeVo";
import { IBtNodeParser } from "./IBtNodeParser";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { LogMgr } from "../../../../extension/log/LogMgr";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { SkillVo } from "../../BehaviorGloableDef";
import { BehaviorTreeParserFactory } from "../../BehaviorTreeParserFactory";
import { BtParserStatusType } from "../../types/BtParserStatusType";

@RefClass
export abstract class DecoratorBtNodeParser<T extends BaseDecoratorBtNodeVo> extends BaseBtNodeParser<T>
{
    protected _parser?:IBtNodeParser;

    /**
     * 初始化
     * @param {T} node 节点数据
     * @memberof DecoratorBtNodeParser
     */
    public init(node:T, skillVo: SkillVo):void
    {
        super.init(node, skillVo);
        if (this._data && this._data.Child != undefined)
        {
            this._parser = BehaviorTreeParserFactory.instance.createParser(this._data.Child, skillVo);
        }
    }

    public play()
    {
        if(this._status == BtParserStatusType.Inactive){
            if (this._parser != undefined)
            {
                this._parser.blackboard = this.blackboard;
                this._parser.play();
                this._status = BtParserStatusType.Active;
            }else{
                this._status = BtParserStatusType.Complete;
                this._isSuccess = false
                this.onDestory()
            }
        }
    }
    
    public pause(){
        if(this._status == BtParserStatusType.Active){
            if (this._parser != undefined)
            {
                this._parser.pause();
            }
            this._status = BtParserStatusType.Inactive;
        }
    }


    public stop()
    {
        if(!this.isComplete){
            if (this._parser != undefined)
            {
                this._parser.stop();
            }
            this._status = BtParserStatusType.Complete;
            this._isSuccess = false;
            this.onDestory();
        }
    }

    public getCostTime():number{
        if(this._parser){
            return this._parser.getCostTime();
        }else{
            return 0;
        }
    }

    public onUpdate(deltaTime: number){
        if(this._status == BtParserStatusType.Active){
            if(this._parser != undefined){
                this._parser.onUpdate(deltaTime);
                if(this._parser.isComplete){
                    this._status = BtParserStatusType.Complete;
                    this._isSuccess = this._parser.isSuccess;
                }
            }else{
                this._status = BtParserStatusType.Complete;
                this._isSuccess = false;
            }
        }
    }

    public addChild(parser: IBtNodeParser){
        if(this._status == BtParserStatusType.Inactive){
            if(this._parser == undefined){
                this._parser = parser
            }else{
                LogMgr.logError("DecoratorBtNodeParser is exist a child")
            }
        }else{
            LogMgr.logError("DecoratorBtNodeParser cannot add child in running")
        }
    }


    public mergeSkillVo(skillVos : List<SkillVo>){
        super.mergeSkillVo(skillVos);
        if(this._parser){
            this._parser.mergeSkillVo(skillVos);
        }
    }

    public find(className: string) : IBtNodeParser | undefined{
        if(ClassUtils.getClassName(this) == className){
            return this;
        }else{
            if(this._parser){
                return this._parser.find(className);
            }
        }
    }

    public onDestory(){
        if(this._parser != undefined){
            if(!this._parser.isComplete){
                this._parser.onDestory()
            }
        }
        this._parser = undefined;
    }
}