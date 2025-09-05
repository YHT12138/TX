import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { SPlayActionBtNodeVo } from "../../data/action/SPlayActionBtNodeVo";

/**
 * 角色播放
 * chenxia
 * @export
 * @class SPlayActionBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SPlayActionBtNodeParser extends ActionBtNodeParser<SPlayActionBtNodeVo> {
	public doActionOnce() {
		console.log("SPlayActionBtNodeParser", this._data);
	}
}
