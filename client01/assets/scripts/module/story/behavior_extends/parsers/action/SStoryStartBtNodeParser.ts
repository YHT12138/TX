import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { SStoryStartBtNodeVo } from "../../data/action/SStoryStartBtNodeVo";

/**
 * 剧情开始行为
 * chenxia
 * @export
 * @class RoundStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SStoryStartBtNodeParser extends ActionBtNodeParser<SStoryStartBtNodeVo> {
	public doActionOnce() {
		console.log("SStoryStartBtNodeParser", this._data);
		// UIMgr.Ins.close(MainView);
        // UIMgr.Ins.close(MainTopToolsView);
		this.blackboard?.startPlay();
	}
}
