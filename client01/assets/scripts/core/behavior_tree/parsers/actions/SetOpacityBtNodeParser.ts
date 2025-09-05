/**
 * @description: 
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { SetOpacityBtNodeVo } from "../../data/action/SetOpacityBtNodeVo";
@RefClass
export class SetOpacityBtNodeParser extends ActionBtNodeParser<SetOpacityBtNodeVo>
{
    public doActionOnce(){
        let sourceID = BehaviorTreeUtils.getSourceId(this._skillVoList);
        this.blackboard?.setEntityOpatity(sourceID, this._data.Opacity);
    };
}