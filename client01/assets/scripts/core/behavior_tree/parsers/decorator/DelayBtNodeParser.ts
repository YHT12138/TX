/**
 * @description: 
 * @author: Zeros
 */
import { DelayBtNodeVo } from "../../data/decorator/DelayBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { SkillVo } from "../../BehaviorGloableDef";
import { DecoratorBtNodeParser } from "../base/DecoratorBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class DelayBtNodeParser extends DecoratorBtNodeParser<DelayBtNodeVo>
{
    /**
     * 时间单位s
     * @protected
     * @type {number}
     * @memberof ActionBtNodeParser
     */
    protected _duration:number = 0;
    
    /**
     * 初始化
     * @param {T} node 节点数据
     * @memberof DecoratorBtNodeParser
     */
    public init(node:DelayBtNodeVo, skillVo: SkillVo):void
    {
        super.init(node, skillVo);
        if (this._data != null)
        {
            this._duration = this._data.Duration || 0;
        }
        console.log("this._duration ",this._duration);
    }

    public play(){
        this._status = BtParserStatusType.Active;

        if(this._data.DurationExpression != ""){
            let t = (this.blackboard.doExpress(this._data.DurationExpression, {"skillVoList": this._skillVoList, "blackboard": this.blackboard}) || 0)
            // console.log("hit_brance_num2", this.blackboard.readStringData("hit_brance_num"), t);
            this._duration = this._duration + t;
        }
    }

    public onUpdate(deltaTime:number){
        if(this._status == BtParserStatusType.Active){
            this._duration -= deltaTime;
            if(this._duration < 0){
                this._duration = 0
                if(this._parser){
                    if(this._parser.status == BtParserStatusType.Inactive){
                        this._parser.blackboard = this.blackboard
                        this._parser.play()
                    }else{
                        this._parser.onUpdate(deltaTime);
                        if(this._parser.isComplete){
                            this._status = BtParserStatusType.Complete;
                            this._isSuccess = true;
                            this.onDestory();
                        }
                    }
                }else{
                    this._status = BtParserStatusType.Complete;
                    this._isSuccess = true;
                    this.onDestory();
                }
            }
        }
    }

    public getCostTime(){
        return  super.getCostTime() + (this._data.Duration || 0);
    }

    public pause(){
        this._status = BtParserStatusType.Inactive;
    }

    public stop(){
        this._status = BtParserStatusType.Inactive;
        this.onDestory()
    }

    public onDestory(){
        this._duration = 0;
        super.onDestory();
    }
}