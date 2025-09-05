/**
 * @description: 
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { LookAtDirectionVo } from "../../data/action/LookAtDirectionVo";
import { BattleUtils } from "../../../../module/battle/utils/BattleUtils";
@RefClass
export class LookAtDirectionBtNodeParser extends ActionBtNodeParser<LookAtDirectionVo>
{
    public doActionOnce(){
        let sourceID = BehaviorTreeUtils.getSourceId(this._skillVoList);

        if(sourceID > 0){

            let campPos =this.blackboard.getEntityCampPosType(sourceID);
            let dir = BattleUtils.getDirectionByID(campPos);
            this.blackboard?.setEntityDirection(sourceID, this._data.Direction * dir);
        }
    };
}