import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { BtParserStatusType } from "../../../../../core/behavior_tree/types/BtParserStatusType";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { StoryUtils } from "../../../StoryUtils";
import { SMoveBtNodeVo } from "../../data/action/SMoveBtNodeVo";

/**
 * 角色移动
 * chenxia
 * @export
 * @class SMoveBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SMoveBtNodeParser extends ActionBtNodeParser<SMoveBtNodeVo> {
	private _moveDone: boolean = false;

	public doActionOnce() {
		console.log("SMoveBtNodeParser", this._data);
	}

	public onUpdate(deltaTime: number) {
		if (this._status == BtParserStatusType.Active) {
			if (this._moveDone) {
				this._status = BtParserStatusType.Complete;

				this.onDestory();
			}
		}
	}
}
