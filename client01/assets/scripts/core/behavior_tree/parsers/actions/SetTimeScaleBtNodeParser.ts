/**
 * @description: 
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { SetTimeScaleBtNodeVo } from "../../data/action/SetTimeScaleBtNodeVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class SetTimeScaleBtNodeParser extends ActionBtNodeParser<SetTimeScaleBtNodeVo>
{
    public doActionOnce(){
        // this.log("SetTimeScaleBtNodeParser", this._data.TimeScale)
        this.blackboard?.setTimeScale(this._data.TimeScale)
    };
} 