/**
 * @description: 
 * @author: Zeros
 */

import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ResetEntityBtNodeVo } from "../../data/action/ResetEntityBtNodeVo";

@RefClass
export class ResetEntityBtNodeParser extends ActionBtNodeParser<ResetEntityBtNodeVo>
{
    public doActionOnce()
    {
        if(this._skillVoList.length > 0){
            let skillVo = this._skillVoList.get(0)
            if(skillVo && skillVo.sourceId){
                this._blackboard.resetEntity(skillVo.entityId, this._data.Time);
            }
        }
        this._duration = this._data.Time
    }
}