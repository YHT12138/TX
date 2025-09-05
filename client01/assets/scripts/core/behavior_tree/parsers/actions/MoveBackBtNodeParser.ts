/**
 * @description: 
 * @author: Zeros
 */
import { MoveBackBtNodeVo } from "../../data/action/MoveBackBtNodeVo";
import { BaseMoveToBtNodeParser } from "./BaseMoveToBtNodeParser";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BattleUtils } from "../../../../module/battle/utils/BattleUtils";
import { PosUtils } from "../../../utils/PosUtils";
import { SkillVo } from "../../BehaviorGloableDef";

@RefClass
export class MoveBackBtNodeParser extends BaseMoveToBtNodeParser<MoveBackBtNodeVo>
{
    // public init(node:MoveBackBtNodeVo, skillVo: SkillVo):void
    // {
    //     super.init(node, skillVo);
    //     console.trace("MoveBackBtNodeParser--stack");

    // }
    public doActionOnce(){
        let sourceID = BehaviorTreeUtils.getSourceId(this._skillVoList);
        if(sourceID > 0 && this.blackboard){
            let pos = this.blackboard.getEntityInitPos(sourceID);
            // this.log("MoveBackBtNodeParser", this._data, this._skillVoList, pos)
            this.playMoveTo(sourceID, pos, this._data.Speed);
            let campPos = this.blackboard.getEntityCampPosType(sourceID);
            let dir = BattleUtils.getDirectionByID(campPos);
            this._blackboard.setEntityDirection(sourceID, dir)
            PosUtils.Ins.recover(pos);
        }
    };
    
    public getCostTime(){
        return  0; //200 / this._data.Speed; //先忽略移动耗时
    }
}