/**
 * @description: 
 * @author: Zeros
 */
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { SkillVo } from "../../BehaviorGloableDef";
import { DecoratorBtNodeParser } from "../base/DecoratorBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ReplaceUntilSuccessBtNodeVo } from "../../data/decorator/ReplaceUntilSuccessBtNodeVo";

@RefClass
export class ReplaceUntilSuccessBtNodeParser extends DecoratorBtNodeParser<ReplaceUntilSuccessBtNodeVo>
{   
    /**
     * 初始化
     * @param {T} node 节点数据
     * @memberof DecoratorBtNodeParser
     */
    public init(node:ReplaceUntilSuccessBtNodeVo, skillVo: SkillVo):void
    {
        super.init(node, skillVo);
    }

    public play()
    {
        this._status = BtParserStatusType.Active;
        if(this._parser){
            this._parser.blackboard = this.blackboard;
        }
    }

    public pause(){
        if(this._status == BtParserStatusType.Active){
            this._status = BtParserStatusType.Inactive;
        }
    }

    public onUpdate(deltaTime:number){
        if(this._status == BtParserStatusType.Active){
            if(this._parser){
                this._parser.status = BtParserStatusType.Active;
                this._parser.onUpdate(deltaTime);
                if( this._parser.isComplete && this._parser.isSuccess){
                    this._status = BtParserStatusType.Complete;
                    this._isSuccess = true;
                    this.onDestory();
                }
            }else{
                this._status = BtParserStatusType.Complete;
                this._isSuccess = true;
                this.onDestory();
            }
        }
    }
    
    
    public getCostTime(){
        return 0;
    }
}