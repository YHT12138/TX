/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:54
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-27 21:36:42
 */
/**
 * @description: 
 * @author: Zeros
 */
import { MoveToBtNodeVo } from "../../data/action/MoveToBtNodeVo";
import { BaseMoveToBtNodeParser } from "./BaseMoveToBtNodeParser";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { PosUtils } from "../../../utils/PosUtils";
import { BattleCampPosType } from "../../../../module/battle/define/BattleClientDef";

@RefClass
export class MoveToBtNodeParser extends BaseMoveToBtNodeParser<MoveToBtNodeVo>
{
    public doActionOnce()
    {
        let pos = PosUtils.Ins.impl();
        pos = BehaviorTreeUtils.movePositionSelecter(this.blackboard, this._skillVoList, this._data.Type, pos);
        if (pos != undefined)
        {
            let sourceID = BehaviorTreeUtils.getSourceId(this._skillVoList);
            if(sourceID > 0){
                let campPos =this.blackboard.getEntityCampPosType(sourceID)
                let scale = this.blackboard.getEnitiyScale(sourceID);
                let fix = campPos == BattleCampPosType.Left ? -1 : 1;

                let offset = PosUtils.Ins.impl(this._data.Offset);
                offset.mulSelf(scale);
                offset.x *= fix;
                pos.addSelf(offset);
                // this.log("MoveToBtNodeParser", sourceID, this._data, this._skillVoList, pos)
                this.playMoveTo(sourceID, pos, this._data.Speed);
                PosUtils.Ins.recover(offset);
            }
        }else{
            // this.log("异常", this._skillVoList)
            this._status = BtParserStatusType.Complete;
        }
        PosUtils.Ins.recover(pos);
    }

    public getCostTime(){
        return  0; //200 / this._data.Speed; //先忽略移动耗时
    }

}