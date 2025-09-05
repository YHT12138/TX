import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { BtParserStatusType } from "../../../../../core/behavior_tree/types/BtParserStatusType";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { SDialogueBtNodeVo } from "../../data/action/SDialogueBtNodeVo";

/**
 * 对话
 * chenxia
 * @export
 * @class SDialogueBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SDialogueBtNodeParser extends ActionBtNodeParser<SDialogueBtNodeVo> {
	public doActionOnce() {
		this.blackboard.showDialogue(this._data.ContentId, this._data.IsFirst, this._data.IsLast, () => {
			this._status = BtParserStatusType.Complete;
			this.onDestory();
		});
	}

	public onUpdate(deltaTime: number) {
		if (this._status == BtParserStatusType.Active) {
		}
	}
}
