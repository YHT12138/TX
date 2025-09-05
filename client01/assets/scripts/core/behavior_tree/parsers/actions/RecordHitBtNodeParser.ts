/**
 * @description: 
 * @author: Zeros
 */

import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { RecordHitBtNodeVo } from "../../data/action/RecordHitBtNodeVo";
import { BattleUtils } from "../../../../module/battle/utils/BattleUtils";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";

@RefClass
export class RecordHitBtNodeParser extends ActionBtNodeParser<RecordHitBtNodeVo>
{
    public doActionOnce()
    {
        if(this._data.IsRecord){
            if(this._skillVoList.length > 0){
                let skillVo = this._skillVoList.get(0)
                if(skillVo && skillVo.sourceId){
                    let isOK = false;
                    if(this._data.SkillEffect != ""){
                        let effids = this._data.SkillEffect.split(',');
                        for (let i = 0; i < effids.length; i++) {
                            const id = effids[i];
                            if(BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, skillVo, id)){
                                isOK = true;
                                break;
                            }
                        }
                    }else{
                        isOK = true;
                    }

                    if(isOK){
                        this.blackboard.startRecordHit(skillVo.sourceId, skillVo.skillId);
                    }
                }
            }
        }else{
            this.blackboard.finishRecordHit();
        }
    }

    public onDestory(){
        super.onDestory()
    }
}