/**
 * @description: 
 * @author: chenxia
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { HasSkillEffectVo } from "../../data/condition/HasSkillEffectVo";
import { ConditionBtNodeParser } from "../base/ConditionBtNodeParser";

@RefClass
export class HasSkillEffectBtNodeParser extends ConditionBtNodeParser<HasSkillEffectVo>
{
    public doCondition(dt: number):boolean{
        

        let ret = false;
        if(this._data.SkillEffect != ""){
            let effects = this._data.SkillEffect.split(',');
            for (let i = 0; i < effects.length; i++) {
                const eidx = effects[i];
                for (let j = 0; j < this._skillVoList.length; j++) {
                    let effectId = this._skillVoList.get(j).effectId;
                    if(effectId == 0){
                        continue;
                    }
                    if(BehaviorTreeUtils.isEffectIDEnabled(this.blackboard, this._skillVoList.get(j), eidx)){
                        ret = true;
                        break;
                    }
                }
            }
        }

        return ret;
    }
}