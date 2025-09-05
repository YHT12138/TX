/**
 * @description: 
 * @author: Zeros
 */

import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { PlayActionBtNodeVo } from "../../data/action/PlayActionBtNodeVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class PlayActionBtNodeParser extends ActionBtNodeParser<PlayActionBtNodeVo>
{
    public doActionOnce()
    {
        if(this._skillVoList.length > 0){
            let skillVo = this._skillVoList.get(0)
            if(skillVo && skillVo.sourceId){

                if(this._data.Action.indexOf(",") >= 0){

                    let actions = this._data.Action.split(',');
                    //循环播放
                    let oldstr = this.blackboard.readStringData(`action_record_${skillVo.sourceId}`);
                    let actionIndex = 0;
                    if(oldstr && oldstr != ""){
                        actionIndex = Number(oldstr);
                        actionIndex ++;
                        actionIndex = actionIndex % actions.length;
                    }
                    this.blackboard.writeStringData(`action_record_${skillVo.sourceId}`, actionIndex.toString());
                    this.blackboard?.playAction(skillVo.sourceId, actions[actionIndex], this._data.TimeScale, this._data.IsReset, this._data.Mix);
                }else{
                    this.blackboard?.playAction(skillVo.sourceId, this._data.Action, this._data.TimeScale, this._data.IsReset, this._data.Mix);    
                }
            }
        }
        this._duration = this._data.Duration
    }

    public onDestory(){
        super.onDestory()
    }
}