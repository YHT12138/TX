import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { SStoryEndBtNodeVo } from "../../data/action/SStoryEndBtNodeVo";

/**
 * 剧情结束
 * chenxia
 * @export
 * @class SStoryEndBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SStoryEndBtNodeParser extends ActionBtNodeParser<SStoryEndBtNodeVo> {
	public doActionOnce() {
		// console.log("SStoryEndBtNodeParser", this._data);
		this.blackboard.endPlay();
		// UIMgr.Ins.open(MainView, CommonModule.Ins.mainViewVo.curLayer);
		// UIMgr.Ins.open(MainView, UILayerType.Menu);
	}
}
