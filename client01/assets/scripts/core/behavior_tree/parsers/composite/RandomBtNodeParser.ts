/**
 * @description: 
 * @author: Zeros
 */
import { CompositeBtNodeParser } from "../base/CompositeBtNodeParser";
import { RandomBtNodeVo } from "../../data/composite/RandomBtNodeVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { RandomUtils } from "../../../../extension/utils/RandomUtils";
import { SkillVo } from "../../BehaviorGloableDef";
import { BtParserStatusType } from "../../types/BtParserStatusType";

@RefClass
export class RandomBtNodeParser extends CompositeBtNodeParser<RandomBtNodeVo>
{ 
    /**
    * 生成的随机索引
    * @type {number}
    * @memberof RandomBtNodeParser
    */
    _randomIndex : number = 0;

    public init(data:RandomBtNodeVo, skillVo: SkillVo ) {
        super.init(data, skillVo);
        if(this._children.length > 0){
            this._randomIndex = RandomUtils.getRandomInt(0, this._children.length - 1);
        }else{
            this._randomIndex = 0;
        }
    }

    public play() {
        if(this._status == BtParserStatusType.Inactive)
        {
            if (this._randomIndex > 0)
            {
                let parser = this._children[this._randomIndex];
                parser.blackboard = this.blackboard;
                parser.play();
            }
         }
         this._status = BtParserStatusType.Active;
     }
 
     public pause() {
         if(this._status == BtParserStatusType.Active)
         {
             if (this._randomIndex > 0)
             {
                let parser = this._children[this._randomIndex];
                parser.pause();
             }
         }
         this._status = BtParserStatusType.Inactive;
     }
 
    public onUpdate(deltaTime: number){
        if(this._status == BtParserStatusType.Active)
        {
            if (this._children.length > 0)
            {
                let parser = this._children[this._randomIndex];
                parser.onUpdate(deltaTime);
                if(parser.isComplete){
                    this._status = BtParserStatusType.Complete;
                    this._isSuccess = parser.isSuccess;
                    this.onDestory()
                }
            }
        }
    }
 
    public stop() {
        if(this._status != BtParserStatusType.Complete){
            if (this._children.length > 0)
            {
                let parser = this._children[this._randomIndex];
                parser.stop();
            }
            this._status = BtParserStatusType.Complete;
            this._isSuccess = false;
            this.onDestory()
        }
    }
 
    public onDestory(){
        this._randomIndex = 0;
        super.onDestory();
    }
}