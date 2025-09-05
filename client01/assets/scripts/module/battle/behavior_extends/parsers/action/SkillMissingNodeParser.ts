import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RoundStartBtNodeVo } from "../../data/action/RoundStartBtNodeVo";
const { ccclass, property } = cc._decorator;

/**
 * 技能缺失表现
 * chenxia
 * @export
 * @class RoundStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@ccclass("SkillMissingNodeParser")
export class SkillMissingNodeParser extends ActionBtNodeParser<RoundStartBtNodeVo>
{
    public doActionOnce()
    {
        // this.blackboard.setBattleRound(this._data.round);
        // this.log("缺失技能", this._skillVo.skillId)
    }
}