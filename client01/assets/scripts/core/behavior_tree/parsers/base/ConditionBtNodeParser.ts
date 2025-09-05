/**
 * @description: 
 * @author: Zeros
 */

import { BaseBtNodeParser } from "./BaseBtNodeParser";
import { IBtNodeParser } from "./IBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { SkillVo } from "../../BehaviorGloableDef";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { BaseBtNodeVo } from "../../data/base/BaseBtNodeVo";

@RefClass
export abstract class ConditionBtNodeParser<T extends BaseBtNodeVo> extends BaseBtNodeParser<T>
{
    /**
     * 初始化
     * @param {T} node 节点数据
     * @memberof DecoratorBtNodeParser
     */
    public init(node:T, skillVo: SkillVo):void
    {
        super.init(node, skillVo);
    }

    public abstract doCondition(dt: number):boolean;

    public play()
    {
        if(this._status == BtParserStatusType.Inactive){
            this._status = BtParserStatusType.Active;
            this._isSuccess = this.doCondition(0)
        }
    }
    
    public pause(){
        if(this._status == BtParserStatusType.Active){
            this._status = BtParserStatusType.Inactive;
        }
    }

    public stop()
    {
        if(!this.isComplete){
            this._status = BtParserStatusType.Complete;
            this._isSuccess = false;
        }
    }

    public getCostTime():number{
        return 0;
    }

    public onUpdate(deltaTime: number){
        if(this._status == BtParserStatusType.Active){
            this._status = BtParserStatusType.Complete;
            this._isSuccess = this.doCondition(deltaTime)
        }
    }

    public addChild(parser: IBtNodeParser){
        if(this._status == BtParserStatusType.Inactive){

        }
    }

    public onDestory(){
        this._status = BtParserStatusType.Complete;
    }

}