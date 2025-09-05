/**
 * @description:
 * @author: Zeros
 */
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { FocusEntityVo } from "../../data/action/FocusEntityVo";
import { List } from "../../../../extension/basecore/List";

@RefClass
export class FocusEntityBtNodeParser extends ActionBtNodeParser<FocusEntityVo>
{
    public doActionOnce() {
        let _skillVoList = this._skillVoList
        let entities = new List<number>()
        _skillVoList.forEach(e => {
            entities.push(e.baseResVo.entityId)
        })
        this.blackboard?.focusEntites(entities);
    };
}