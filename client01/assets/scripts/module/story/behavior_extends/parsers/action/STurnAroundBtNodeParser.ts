import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { STurnAroundBtNodeVo } from "../../data/action/STurnAroundBtNodeVo";

/**
 * 角色专心
 * chenxia
 * @export
 * @class STurnAroundBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class STurnAroundBtNodeParser extends ActionBtNodeParser<STurnAroundBtNodeVo> {
	public doActionOnce() {
		console.log("STurnAroundBtNodeParser", this._data);
	}
}
