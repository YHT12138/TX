/**
 * @description: 
 * @author: Zeros
 */
import { CompositeBtNodeParser } from "../base/CompositeBtNodeParser";
import { SequenceBtNodeVo } from "../../data/composite/SequenceBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { SkillVo } from "../../BehaviorGloableDef";
import { RefClass } from "../../../../extension/basecore/RefDecorator";


@RefClass
export class SequenceBtNodeParser extends CompositeBtNodeParser<SequenceBtNodeVo>
{
    /**
     * 当前下标
     * @type {number}
     * @memberof SequenceBtNodeParser
     */
    _curIndex : number = 0;
    
    public init(data:SequenceBtNodeVo, skillVo: SkillVo):void
    {
        super.init(data, skillVo);
        this._curIndex = 0;
    }

    public play() {
        if(this._status == BtParserStatusType.Inactive)
        {
            if (this._children.length > 0 && this._curIndex < this._children.length)
            {
                let parser = this._children[this._curIndex];
                parser.blackboard = this.blackboard;
                parser.play();
            }
        }
        this._status = BtParserStatusType.Active;
    }

    public pause(){
        if(this._status == BtParserStatusType.Active)
        {
            if (this._children.length > 0 && this._curIndex < this._children.length)
            {
                let parser = this._children[this._curIndex];
                parser.pause();
            }
        }
        this._status = BtParserStatusType.Inactive;
    }

    public onUpdate(deltaTime: number){
        if(this._status == BtParserStatusType.Active)
        {
            if(this._children.length > 0){
                while(this._curIndex < this._children.length){
                    let parser = this._children[this._curIndex];
                    parser.onUpdate(deltaTime);
                    if(parser.isComplete){
                        if(this._curIndex + 1>= this._children.length){
                            //结束了
                            this._status = BtParserStatusType.Complete;
                            this._isSuccess = parser.isSuccess;
                            this.onDestory()
                        }else{
                            if(parser.isSuccess){
                                this._curIndex ++;
                                let next_parser = this._children[this._curIndex];
                                next_parser.blackboard = this.blackboard;
                                next_parser.play();
                            }else{
                                this._status = BtParserStatusType.Complete;
                                this._isSuccess = false;
                                this.onDestory()
                            }
                        }
                    }else{
                        break
                    }
                }
            }else{
                this._status = BtParserStatusType.Complete;
                this._isSuccess = true;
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
                t += parser.getCostTime();
            }
        }
        return t;
    };

}