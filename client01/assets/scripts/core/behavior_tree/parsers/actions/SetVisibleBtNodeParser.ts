/**
 * @description: 
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { SetVisibleBtNodeVo } from "../../data/action/SetVisibleBtNodeVo";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
@RefClass
export class SetVisibleBtNodeParser extends ActionBtNodeParser<SetVisibleBtNodeVo>
{
    public doActionOnce(){
        let sourceID = BehaviorTreeUtils.getSourceId(this._skillVoList);
        this.blackboard?.setEntityVisible(sourceID, this._data.Visible);
    };
}