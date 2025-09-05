import { ActionBtNodeParser } from "../../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";
import { SCameraStopFollowBtNodeVo } from "../../../data/action/camera/SCameraStopFollowBtNodeVo";

/**
 * 镜头震动
 * chenxia
 * @export
 * @class SCameraStopFollowBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraStopFollowBtNodeParser extends ActionBtNodeParser<SCameraStopFollowBtNodeVo> {
	public doActionOnce() {
		console.log("SCameraStopFollowBtNodeParser", this._data);
	}
}
