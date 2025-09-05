import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { EntityStartBtNodeVo } from "../../data/action/EntityStartBtNodeVo";
const { ccclass, property } = cc._decorator;

/**
 * 回合开始行为
 * chenxia
 * @export
 * @class RoundStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@ccclass("EntityStartNodeParser")
export class EntityStartNodeParser extends ActionBtNodeParser<EntityStartBtNodeVo>
{
    public doActionOnce()
    {
        // this.log("英雄出手", this._data.entityID, new Date().getTime());
        this.blackboard?.onEnitityBeiginAction(this._data.entityID);
    }
}