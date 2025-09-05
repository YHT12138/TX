import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { StoryUtils } from "../../../StoryUtils";
import { SSetVisibleBtNodeVo } from "../../data/action/SSetVisibleBtNodeVo";

/**
 * 角色显隐
 * chenxia
 * @export
 * @class SSetVisibleBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SSetVisibleBtNodeParser extends ActionBtNodeParser<SSetVisibleBtNodeVo> {
	public doActionOnce() {
		console.log("SSetVisibleBtNodeParser", this._data);
	}
}
