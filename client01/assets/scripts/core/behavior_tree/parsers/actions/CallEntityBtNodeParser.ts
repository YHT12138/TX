/**
 * @description: 
 * @author: Zeros
 */

import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { CallEntityBtNodeVo } from "../../data/action/CallEntityBtNodeVo";

@RefClass
export class CallEntityBtNodeParser extends ActionBtNodeParser<CallEntityBtNodeVo>
{
    public doActionOnce()
    {
        if(this._skillVoList.length > 0){
            let skillVo = this._skillVoList.get(0)
            if(skillVo && skillVo.sourceId){
                this.blackboard?.callEntity(skillVo.entityId);
            }
        }
        this._duration = this._data.Duration
    }

    public onDestory(){
        super.onDestory()
    }
}