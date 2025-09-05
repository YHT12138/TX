/**
 * @description: 
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PlayNextSkillBtNodeVo } from "../../data/action/PlayNextSkillBtNodeVo";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";

@RefClass
export class PlayNextSkillParser extends ActionBtNodeParser<PlayNextSkillBtNodeVo>
{
    public doActionOnce(){
        let key = "current_playing_sourceID";
        let value =  `${BehaviorTreeUtils.getSourceId(this._skillVoList)}`;
        // this.log("SY:PlayNextSkillParser", key, value);
        this.blackboard.writeStringData(key, value);
    };
} 