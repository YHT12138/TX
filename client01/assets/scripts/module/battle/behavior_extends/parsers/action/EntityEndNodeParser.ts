import { EntityEndBtNodeVo } from "../../data/action/EntityEndBtNodeVo";
import { BattleEntityData } from "../../../data/BattleDataDefine";
import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { List } from "../../../../../extension/basecore/List";
const { ccclass, property } = cc._decorator;

/**
 * 回合开始行为
 * chenxia
 * @export
 * @class RoundStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@ccclass("EntityEndNodeParser")
export class EntityEndNodeParser extends ActionBtNodeParser<EntityEndBtNodeVo>
{
    public doActionOnce()
    {
        // this.log("英雄收手", this._data.entityID, new Date().getTime());
        this.blackboard?.onEnitityEndAction(this._data.entityID);
        this.blackboard?.finishRecordHit();
        this.blackboard?.focusEntites(new List<number>());
        this.blackboard.writeStringData(`action_record_${this._data.entityID}`, "");
    }
}