/**
 * @description: 
 * @author: chenxia
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { SkillVo } from "../../BehaviorGloableDef";
import { CheckBlackBoardStringDataBtNodeVo } from "../../data/condition/CheckBlackBoardStringDataBtNodeVo";
import { ConditionBtNodeParser } from "../base/ConditionBtNodeParser";

@RefClass
export class CheckBlackBoardStringDataBtNodeParser extends ConditionBtNodeParser<CheckBlackBoardStringDataBtNodeVo>
{
    private _time = 10;
    public init(node:CheckBlackBoardStringDataBtNodeVo, skillVo: SkillVo):void
    {
        super.init(node, skillVo);
        this._time = 10;
    }

    public doCondition(dt: number):boolean{
        this._time -= dt;
        if(this.blackboard.readStringData(this._data.key) == this._data.value || this._time < 0){
            // this.log("SY:结果 true", this._data.key, this._data.value);
            return true;
        }else{
            // this.log("SY:结果 false", this._data.key, this._data.value);
            return false;
        }
    }

}